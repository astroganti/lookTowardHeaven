#!/usr/bin/env python3
"""Serve the repo's pages over the home Wi-Fi for phone review, behind a token.

    python3 tools/phone_server.py              # port 8000, reuses the saved token
    python3 tools/phone_server.py --new-token  # make a new token (locks out old phones)

Unlike a bare `python3 -m http.server`, this
  * asks for a token: open the printed unlock link once on the phone, then a
    cookie keeps that phone unlocked (the token lives in ~/.config, never in the repo);
  * serves only page files (html, css, js, csv, images, …) that git tracks or would
    track. It never serves .git, .claude, _mobile_compact, notes, Python or Markdown.
  * shows no folder listings.
"""
import argparse
import hmac
import http.server
import os
import re
import secrets
import subprocess
import sys
import time
from http import cookies
from pathlib import Path
from urllib.parse import parse_qsl, unquote, urlencode, urlsplit

ROOT = Path(__file__).resolve().parent.parent
TOKEN_FILE = Path.home() / '.config' / 'lookTowardHeaven' / 'phone-server-token'
COOKIE = 'lth_token'
WEB_EXT = {'.html', '.css', '.js', '.csv', '.json', '.jpg', '.jpeg', '.gif', '.png',
           '.svg', '.webp', '.ico', '.pdf', '.mp4', '.webm', '.woff', '.woff2'}
PAGE = ('<!doctype html><meta charset="utf-8"><meta name="viewport" '
        'content="width=device-width,initial-scale=1"><body style="font:1.3rem sans-serif;'
        'padding:1rem;background:#111;color:#eee"><p>{he}</p><p dir="ltr">{en}</p>')


def load_token(new):
    if not new and TOKEN_FILE.exists():
        return TOKEN_FILE.read_text().strip()
    TOKEN_FILE.parent.mkdir(parents=True, exist_ok=True)
    token = secrets.token_urlsafe(18)
    TOKEN_FILE.write_text(token + '\n')
    TOKEN_FILE.chmod(0o600)
    return token


_allowed, _allowed_at = set(), 0.0


def allowed_files():
    """Tracked files plus untracked-but-not-ignored ones (new pages), re-read every 2 s."""
    global _allowed, _allowed_at
    if time.monotonic() - _allowed_at > 2:
        out = subprocess.run(['git', 'ls-files', '-z', '--cached', '--others', '--exclude-standard'],
                             cwd=ROOT, capture_output=True, check=True).stdout
        _allowed = {p for p in out.decode().split('\0')
                    if p and Path(p).suffix.lower() in WEB_EXT
                    and not any(s.startswith(('.', '_')) for s in p.split('/'))}
        _allowed_at = time.monotonic()
    return _allowed


class Handler(http.server.SimpleHTTPRequestHandler):
    token = ''

    def __init__(self, *a, **kw):
        super().__init__(*a, directory=str(ROOT), **kw)

    def do_GET(self):
        if self._gate():
            super().do_GET()

    def do_HEAD(self):
        if self._gate():
            super().do_HEAD()

    def _gate(self):
        """True → let SimpleHTTPRequestHandler serve self.path; False → response already sent."""
        url = urlsplit(self.path)
        query = parse_qsl(url.query, keep_blank_values=True)
        given = dict(query).get('t')
        if given is not None:                      # unlock link: set the cookie, drop the token from the URL
            if not hmac.compare_digest(given.encode(), self.token.encode()):   # bytes: str with non-ASCII raises TypeError
                return self._page(403, 'הקישור שגוי.', 'Wrong token.')
            rest = urlencode([(k, v) for k, v in query if k != 't'])
            self.send_response(302)
            self.send_header('Location', url.path + ('?' + rest if rest else ''))
            self.send_header('Set-Cookie', f'{COOKIE}={self.token}; Max-Age=31536000; '
                                           'Path=/; HttpOnly; SameSite=Lax')   # Strict locked out links tapped in another app or site
            self.end_headers()
            return False
        jar = cookies.SimpleCookie(self.headers.get('Cookie', ''))
        if COOKIE not in jar or not hmac.compare_digest(jar[COOKIE].value.encode(), self.token.encode()):
            return self._page(403, 'נעול — פתחו פעם אחת את קישור הפתיחה (עם ‎?t=‎) בטלפון.',
                              'Locked — open the unlock link (with ?t=) once on this phone.')
        rel = unquote(url.path).lstrip('/')
        if rel == '':
            return self._page(200, '🔓 הטלפון פתוח — אפשר לפתוח את הקישורים.',
                              '🔓 This phone is unlocked — the page links will work now.')
        files = allowed_files()
        if rel.endswith('/'):
            rel += 'index.html'
        elif rel + '/index.html' in files:         # folder without the trailing slash
            self.send_response(301)
            self.send_header('Location', url.path + '/' + ('?' + url.query if url.query else ''))
            self.end_headers()
            return False
        if rel not in files:
            return self._page(404, 'לא נמצא.', 'Not found.')
        self.path = '/' + rel + ('?' + url.query if url.query else '')
        return True

    def _page(self, code, he, en):
        body = PAGE.format(he=he, en=en).encode()
        self.send_response(code)
        self.send_header('Content-Type', 'text/html; charset=utf-8')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        if self.command != 'HEAD':
            self.wfile.write(body)
        return False

    def list_directory(self, path):                # belt and braces: never list folders
        self.send_error(404)
        return None

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')   # phone always sees the latest edit
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.send_header('Referrer-Policy', 'no-referrer')
        super().end_headers()

    def log_message(self, fmt, *args):             # keep the token out of the log
        sys.stderr.write(re.sub(r'([?&]t=)[^&\s"]+', r'\1***', fmt % args) + '\n')


def lan_ip():
    try:
        out = subprocess.run(['hostname', '-I'], capture_output=True, text=True).stdout.split()
        return out[0] if out else 'localhost'
    except OSError:
        return 'localhost'


def main():
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('--port', type=int, default=8000)
    ap.add_argument('--bind', default='0.0.0.0')
    ap.add_argument('--new-token', action='store_true', help='replace the saved token')
    args = ap.parse_args()
    Handler.token = load_token(args.new_token)
    server = http.server.ThreadingHTTPServer((args.bind, args.port), Handler)
    print(f'Unlock link (open once on the phone): http://{lan_ip()}:{args.port}/?t={Handler.token}',
          flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == '__main__':
    main()
