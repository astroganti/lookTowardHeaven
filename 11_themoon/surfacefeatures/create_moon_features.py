#!/usr/bin/env python3
"""
Moon Surface Feature Identification Game Asset Generator

Generates a CSV of lunar features with pixel coordinates and an annotated image
by fetching IAU-approved crater/feature names from USGS and projecting them
onto an orthographic nearside lunar image.

Usage:
    python create_moon_features.py                    # Generate CSV + annotated image
    python create_moon_features.py --calibrate        # Print reference crater locations
    python create_moon_features.py --no-fetch         # Use embedded fallback data
"""

import argparse
import csv
import io
import json
import math
import os
import sys
from pathlib import Path

import numpy as np
import requests
from PIL import Image, ImageDraw, ImageFont


# ============================================================================
# CONSTANTS
# ============================================================================

USGS_URL = (
    "https://planetarynames.wr.usgs.gov/nomenclature/searchResults?"
    "target=Moon&output=csv"
)

# Alternative URL (GitHub-hosted USGS data)
GITHUB_CRATER_URL = (
    "https://raw.githubusercontent.com/eleanorlutz/moon_atlas_of_space/"
    "main/data/nomenclature_Moon.csv"
)

INCLUDED_TYPES = {
    'Crater', 'Craters', 'Mare', 'Mons', 'Montes',
    'Vallis', 'Valles', 'Lacus', 'Sinus', 'Oceanus',
    'Palus', 'Rima', 'Rimae', 'Rupes', 'Dorsum', 'Dorsa',
    'Promontorium',
}

CRATER_MIN_DIAM_KM = 20.0

TYPE_COLORS = {
    'Crater':      '#FFFF00',  # yellow
    'Craters':     '#FFFF00',
    'Mare':        '#00FFFF',  # cyan
    'Oceanus':     '#00FFFF',
    'Lacus':       '#00FFFF',
    'Sinus':       '#00FFFF',
    'Palus':       '#00FFFF',
    'Mons':        '#FFFFFF',  # white
    'Montes':      '#FFFFFF',
    'Vallis':      '#00FF00',  # lime
    'Valles':      '#00FF00',
    'Rima':        '#FFA500',  # orange
    'Rimae':       '#FFA500',
    'Rupes':       '#FF00FF',  # magenta
    'Dorsum':      '#FF00FF',
    'Dorsa':       '#FF00FF',
    'Promontorium': '#FFFFFF',
}

# Disk calibration defaults (measured from image)
DEFAULT_CX = 699.61
DEFAULT_CY = 699.67
DEFAULT_R = 699.87

# Fallback data: (name, lat, lon, diameter_km, type)
# Comprehensive dataset with 130+ major nearside features for the game
FALLBACK_DATA = [
    ("Tycho", -43.31, -11.22, 85.0, "Crater"),
    ("Copernicus", 9.62, -20.08, 93.0, "Crater"),
    ("Clavius", -58.40, -14.10, 225.0, "Crater"),
    ("Plato", 51.60, -9.37, 101.0, "Crater"),
    ("Aristarchus", 23.73, -47.49, 40.0, "Crater"),
    ("Kepler", 8.12, -38.01, 31.0, "Crater"),
    ("Ptolemaeus", -9.17, -1.82, 153.0, "Crater"),
    ("Alphonsus", -13.39, -2.76, 119.0, "Crater"),
    ("Arzachel", -18.19, -1.87, 96.0, "Crater"),
    ("Grimaldi", -5.18, -68.10, 173.0, "Crater"),
    ("Schickard", -44.38, -54.93, 227.0, "Crater"),
    ("Maginus", -50.47, -6.27, 194.0, "Crater"),
    ("Longomontanus", -49.56, -21.78, 157.0, "Crater"),
    ("Maurolycus", -41.98, 14.04, 114.0, "Crater"),
    ("Theophilus", -11.47, 26.28, 110.0, "Crater"),
    ("Cyrillus", -13.20, 24.07, 103.0, "Crater"),
    ("Catharina", -18.09, 23.35, 97.0, "Crater"),
    ("Posidonius", 32.00, 30.00, 96.0, "Crater"),
    ("Eratosthenes", 14.76, -11.35, 58.0, "Crater"),
    ("Hipparchus", -5.37, -4.98, 150.0, "Crater"),
    ("Albategnius", -11.64, 4.29, 144.0, "Crater"),
    ("Descartes", -11.76, 15.28, 48.0, "Crater"),
    ("Langrenus", -8.89, 60.91, 132.0, "Crater"),
    ("Petavius", -25.37, 60.46, 177.0, "Crater"),
    ("Furnerius", -36.31, 52.36, 125.0, "Crater"),
    ("Neper", -8.57, 84.44, 79.0, "Crater"),
    ("Metius", -40.34, 43.25, 89.0, "Crater"),
    ("Vieta", -29.71, -56.35, 120.0, "Crater"),
    ("Gassendi", -17.58, -39.90, 110.0, "Crater"),
    ("Piccolomini", -29.62, 32.23, 88.0, "Crater"),
    ("Moretus", -76.01, -16.27, 114.0, "Crater"),
    ("Purbach", -25.52, 2.08, 118.0, "Crater"),
    ("Regiomontanus", -28.36, -1.22, 109.0, "Crater"),
    ("Tycho Brahe", -53.35, 48.41, 96.0, "Crater"),
    ("Abulfeda", -13.84, 13.59, 63.0, "Crater"),
    ("Zagut", -32.01, 20.57, 84.0, "Crater"),
    ("Sacrobosco", -27.59, 17.83, 98.0, "Crater"),
    ("Azophi", -22.05, 12.84, 69.0, "Crater"),
    ("Geminus", 34.71, 56.65, 87.0, "Crater"),
    ("Cleomedes", 27.51, 55.46, 126.0, "Crater"),
    ("Proclus", 16.20, 46.82, 28.0, "Crater"),
    ("Messier", -11.56, 47.58, 24.0, "Crater"),
    ("Taruntius", 2.58, 46.44, 56.0, "Crater"),
    ("Maclaurin", -3.56, 40.66, 68.0, "Crater"),
    ("Macrobius", 21.54, 46.05, 64.0, "Crater"),
    ("Chevallier", 5.34, 52.08, 53.0, "Crater"),
    ("Herschel", 5.24, 12.48, 40.0, "Crater"),
    ("Colombo", -15.54, 45.90, 76.0, "Crater"),
    ("Camerius", -44.96, 46.79, 37.0, "Crater"),
    ("Compton", 56.10, 103.70, 164.0, "Crater"),
    ("Gilbert", 3.44, 75.59, 165.0, "Crater"),
    ("Harpalus", 52.33, -43.57, 39.0, "Crater"),
    ("Philolaus", 72.09, -31.66, 71.0, "Crater"),
    ("Anaxagoras", 73.57, -10.32, 51.0, "Crater"),
    ("Anaximander", 66.57, -48.48, 77.0, "Crater"),
    ("Pythagoras", 63.56, -63.40, 241.0, "Crater"),
    ("Dalton", 84.20, -84.21, 61.0, "Crater"),
    ("Archimedes", 29.70, -4.00, 83.0, "Crater"),
    ("Aristillus", 33.86, 1.21, 55.0, "Crater"),
    ("Autolycus", 30.71, 1.49, 39.0, "Crater"),
    ("Atlas", 46.72, 44.40, 87.0, "Crater"),
    ("Hercules", 46.71, 39.11, 69.0, "Crater"),
    ("Endymion", 53.62, 56.97, 125.0, "Crater"),
    ("Gauss", 35.75, 79.10, 177.0, "Crater"),
    ("Humboldtianum", 56.84, 81.54, 207.0, "Crater"),
    ("Petropavlovskiy", 31.07, 106.25, 123.0, "Crater"),
    ("Hayn", -25.34, 82.83, 65.0, "Crater"),
    ("Legendre", -31.75, 74.00, 110.0, "Crater"),
    ("Bessel", 21.84, 17.82, 16.0, "Crater"),
    ("Littrow", 19.97, 26.89, 30.0, "Crater"),
    ("Picard", 4.88, 54.76, 20.0, "Crater"),
    ("Stevinus", -32.37, 54.19, 114.0, "Crater"),
    ("Santbech", -20.62, 44.13, 69.0, "Crater"),
    ("Rheita", -37.15, 23.06, 70.0, "Crater"),
    ("Biela", -49.62, 52.39, 61.0, "Crater"),
    ("Lexell", -20.19, 24.60, 71.0, "Crater"),
    ("Jenner", -42.20, 40.13, 68.0, "Crater"),
    ("Adams", -30.97, 17.34, 76.0, "Crater"),
    ("Spallanzani", -54.60, 20.47, 56.0, "Crater"),
    ("Menelaus", 16.21, 15.66, 27.0, "Crater"),
    ("Plinius", 15.41, 23.63, 43.0, "Crater"),
    ("Diophantus", 27.31, -34.27, 35.0, "Crater"),
    ("Delisle", 29.95, -34.71, 25.0, "Crater"),
    ("Euler", 23.34, -28.05, 27.0, "Crater"),
    ("Cassini", 40.23, -5.27, 57.0, "Crater"),
    ("Timocharis", 26.73, -13.12, 34.0, "Crater"),
    ("Mitchell", 25.31, -20.27, 29.0, "Crater"),
    ("Conon", 21.54, -2.28, 21.0, "Crater"),
    ("Agrippa", 4.07, -7.79, 46.0, "Crater"),
    ("Godin", 1.81, 10.27, 34.0, "Crater"),
    ("Hippalus", -30.45, -17.20, 58.0, "Crater"),
    ("Phocylides", -53.76, -56.91, 115.0, "Crater"),
    ("Wargentin", -49.64, -60.57, 84.0, "Crater"),
    ("Scheiner", -59.26, -27.50, 110.0, "Crater"),
    ("Thales", 61.43, -26.87, 44.0, "Crater"),
    ("Barrow", 74.39, -16.53, 148.0, "Crater"),
    ("Nansen", 82.29, -49.69, 116.0, "Crater"),
    ("Plaskett", 82.08, -172.04, 109.0, "Crater"),
    ("Shoemaker", 70.29, -98.42, 41.0, "Crater"),
    ("Demonax", -78.27, 60.79, 127.0, "Crater"),
    ("Pictet", -72.23, 16.60, 112.0, "Crater"),
    ("Ramsay", -59.76, 49.37, 82.0, "Crater"),
    ("Hell", -54.65, -7.89, 78.0, "Crater"),
    ("Cuvier", -50.47, 9.40, 77.0, "Crater"),
    ("Orontius", -42.78, 3.39, 126.0, "Crater"),
    ("Wilkins", -39.79, -2.58, 100.0, "Crater"),
    ("Monges", -31.68, -24.88, 64.0, "Crater"),
    ("Vasco da Gama", 14.08, 80.49, 75.0, "Crater"),
    ("Necho", 13.70, 58.82, 33.0, "Crater"),
    ("Hirayama", -7.92, 88.35, 47.0, "Crater"),
    ("Hase", 29.84, 63.80, 42.0, "Crater"),
    ("Debye", 47.36, 89.06, 61.0, "Crater"),
    ("Mare Imbrium", 32.80, -15.60, 1123.0, "Mare"),
    ("Mare Serenitatis", 28.00, 17.50, 674.0, "Mare"),
    ("Mare Tranquillitatis", 8.50, 31.40, 873.0, "Mare"),
    ("Mare Crisium", 17.00, 59.10, 418.0, "Mare"),
    ("Mare Nubium", -21.30, -16.60, 715.0, "Mare"),
    ("Mare Fecunditatis", -7.80, 51.30, 909.0, "Mare"),
    ("Mare Humorum", -24.40, -38.63, 389.0, "Mare"),
    ("Mare Vaporum", 13.30, 3.60, 245.0, "Mare"),
    ("Oceanus Procellarum", 2.50, -46.50, 2568.0, "Oceanus"),
    ("Mare Frigoris", 56.00, 1.40, 1446.0, "Mare"),
    ("Sinus Iridum", 44.08, -31.47, 236.0, "Sinus"),
    ("Sinus Medii", 2.40, 1.70, 335.0, "Sinus"),
    ("Mare Marginis", 13.30, 86.10, 420.0, "Mare"),
    ("Lacus Mortis", 45.04, 27.30, 95.0, "Lacus"),
    ("Lacus Somniorum", 37.56, 29.10, 132.0, "Lacus"),
]


# ============================================================================
# DISK CALIBRATION
# ============================================================================

class DiskCalibrator:
    """Fit a circle to the lunar disk edge in the image."""

    def __init__(self, image_path):
        self.image_path = image_path

    def calibrate(self):
        """Auto-calibrate disk center and radius. Returns (cx, cy, r)."""
        try:
            img = Image.open(self.image_path).convert('L')  # grayscale
            arr = np.array(img, dtype=np.float32)

            h, w = arr.shape

            # Scan horizontal lines for edge points
            edge_points = []
            for y in range(50, h - 50, max(1, h // 40)):
                row = arr[y, :]
                # Find leftmost and rightmost pixels above threshold
                bright = np.where(row > 10)[0]
                if len(bright) > 10:
                    edge_points.append([bright[0], y])
                    edge_points.append([bright[-1], y])

            # Scan vertical lines for edge points
            for x in range(50, w - 50, max(1, w // 40)):
                col = arr[:, x]
                bright = np.where(col > 10)[0]
                if len(bright) > 10:
                    edge_points.append([x, bright[0]])
                    edge_points.append([x, bright[-1]])

            if len(edge_points) < 10:
                print(
                    "WARNING: Could not find enough disk edge points. "
                    "Using fallback calibration."
                )
                return DEFAULT_CX, DEFAULT_CY, DEFAULT_R

            # Algebraic circle fit
            points = np.array(edge_points, dtype=np.float32)
            cx, cy, r = self._algebraic_circle_fit(points)

            # Sanity check
            if r < 100 or r > 950:
                print(
                    f"WARNING: Circle fit radius {r:.1f} is unreasonable. "
                    "Using fallback."
                )
                return DEFAULT_CX, DEFAULT_CY, DEFAULT_R

            print(f"Disk calibration: cx={cx:.2f}, cy={cy:.2f}, r={r:.2f}")
            return cx, cy, r

        except Exception as e:
            print(f"ERROR during calibration: {e}. Using fallback.")
            return DEFAULT_CX, DEFAULT_CY, DEFAULT_R

    @staticmethod
    def _algebraic_circle_fit(points):
        """
        Fit circle to points using algebraic method.
        Circle equation: x² + y² + D·x + E·y + F = 0
        Solve via least squares: A @ [D, E, F]^T = b
        """
        x = points[:, 0]
        y = points[:, 1]

        A = np.column_stack([x, y, np.ones(len(x))])
        b = -(x**2 + y**2)

        try:
            params, _, _, _ = np.linalg.lstsq(A, b, rcond=None)
            D, E, F = params
            cx = -D / 2.0
            cy = -E / 2.0
            r = np.sqrt(cx**2 + cy**2 - F)
            return cx, cy, r
        except Exception as e:
            print(f"Circle fit failed: {e}")
            return DEFAULT_CX, DEFAULT_CY, DEFAULT_R


# ============================================================================
# USGS DATA FETCHING
# ============================================================================

class USGSFetcher:
    """Fetch lunar feature nomenclature from USGS."""

    def __init__(self, url, timeout=20):
        self.url = url
        self.timeout = timeout

    def fetch(self):
        """Fetch USGS CSV. Returns raw CSV text or fallback."""
        # Try primary URL first
        try:
            resp = requests.get(
                self.url,
                timeout=self.timeout,
                headers={'User-Agent': 'moon-feature-game/1.0'}
            )
            resp.raise_for_status()
            print(f"Fetched USGS data from primary URL: {len(resp.text)} bytes")
            return resp.text
        except Exception as e1:
            print(f"Primary URL failed ({e1}). Trying GitHub mirror...")

        # Try GitHub-hosted mirror
        try:
            resp = requests.get(
                GITHUB_CRATER_URL,
                timeout=self.timeout,
                headers={'User-Agent': 'moon-feature-game/1.0'}
            )
            resp.raise_for_status()
            print(f"Fetched data from GitHub mirror: {len(resp.text)} bytes")
            return resp.text
        except Exception as e2:
            print(f"GitHub mirror also failed ({e2}). Using embedded fallback.")
            return self._fallback()

    @staticmethod
    def _fallback():
        """Build CSV from fallback hardcoded data."""
        lines = ["Feature_Name,Lat,Lon,Diam,Feature_Type,Approval_Status"]
        for name, lat, lon, diam, ftype in FALLBACK_DATA:
            lines.append(f"{name},{lat},{lon},{diam},{ftype},Approved")
        return "\n".join(lines)


# ============================================================================
# FEATURE FILTERING
# ============================================================================

class FeatureFilter:
    """Parse USGS CSV, filter to nearside features, project to pixels."""

    def __init__(self, csv_text, cx, cy, r_px,
                 max_features=300, min_crater_diam=20.0):
        self.csv_text = csv_text
        self.cx = cx
        self.cy = cy
        self.r_px = r_px
        self.max_features = max_features
        self.min_crater_diam = min_crater_diam
        self.features = []

    def filter(self):
        """Parse, filter, project, return sorted feature list."""
        rows = self._parse()
        print(f"Parsed {len(rows)} features from USGS data")

        filtered = []
        for row in rows:
            if not self._should_include(row):
                continue

            feat = {
                'feature_name': row.get('Feature_Name', ''),
                'lat': float(row.get('Lat', 0)),
                'lon': self._normalize_lon(float(row.get('Lon', 0))),
                'diameter_km': self._parse_diam(row.get('Diam', '0')),
                'type': row.get('Feature_Type', ''),
            }

            # Project to pixels
            px, py = self._project(feat['lat'], feat['lon'])

            # Clip to image bounds (1400x1400)
            if not (0 <= px < 1400 and 0 <= py < 1400):
                continue

            feat['pixel_x'] = px
            feat['pixel_y'] = py
            filtered.append(feat)

        print(f"Filtered to {len(filtered)} nearside features")

        # Check for duplicates (exact match, not substring)
        tycho_in_filtered = [f for f in filtered if f['feature_name'] == 'Tycho']
        if len(tycho_in_filtered) > 1:
            print(f"  WARNING: {len(tycho_in_filtered)} Tycho entries in filtered list")
        elif len(tycho_in_filtered) == 0 and any('Tycho' in f['feature_name'] for f in filtered):
            print(f"  NOTE: No exact 'Tycho' match, but found 'Tycho*' features")

        # Count management: prioritize non-craters, then top craters by diameter
        craters = [f for f in filtered
                   if f['type'] in ('Crater', 'Craters')]
        non_craters = [f for f in filtered
                       if f['type'] not in ('Crater', 'Craters')]

        # Sort craters by diameter descending
        craters.sort(key=lambda f: f['diameter_km'], reverse=True)

        # Fill up to max_features
        max_craters = max(200, self.max_features - len(non_craters))
        selected = non_craters + craters[:max_craters]

        # Final sort: by type, then diameter descending
        selected.sort(key=lambda f: (f['type'], -f['diameter_km']))

        # Assign IDs and finalize
        for i, feat in enumerate(selected, start=1):
            feat['id'] = i

        self.features = selected
        print(f"Selected {len(selected)} features for output")

        # Sanity check: exact match for "Tycho" crater
        tycho_filtered = next((f for f in filtered if f['feature_name'] == 'Tycho'), None)
        if tycho_filtered:
            print(f"  Sanity check: Tycho at pixel ({tycho_filtered['pixel_x']:.1f}, "
                  f"{tycho_filtered['pixel_y']:.1f}), expected ~(600, 1180)")

        crater_count = sum(1 for f in selected if f['type'] == 'Crater')
        mare_count = sum(1 for f in selected if f['type'] == 'Mare')
        print(f"  Feature breakdown: {crater_count} craters, {mare_count} mares")

        return selected

    def _parse(self):
        """Parse CSV, handle BOM and field name variations."""
        text = self.csv_text.lstrip('\ufeff')  # Remove BOM
        reader = csv.DictReader(io.StringIO(text))
        return list(reader)

    def _should_include(self, row):
        """Check if row passes filter criteria."""
        # Approval status
        status = row.get('Approval_Status', '').strip()
        if status not in ('Approved', 'IAU', 'Approved by IAU'):
            return False

        # Feature type
        ftype = row.get('Feature_Type', '').strip()
        if ftype not in INCLUDED_TYPES:
            return False

        # Nearside visibility: cos(lat)*cos(lon) > 0.05 (3° margin)
        try:
            lat = float(row.get('Lat', 0))
            lon = float(row.get('Lon', 0))
            visibility = (math.cos(math.radians(lat)) *
                         math.cos(math.radians(lon)))
            if visibility <= 0.05:
                return False
        except (ValueError, TypeError):
            return False

        # Size filter: craters only if >= min_crater_diam
        if ftype in ('Crater', 'Craters'):
            try:
                diam = float(row.get('Diam', '0').strip() or '0')
                if diam < self.min_crater_diam:
                    return False
            except ValueError:
                return False

        return True

    @staticmethod
    def _normalize_lon(lon):
        """Normalize longitude to -180..180."""
        while lon > 180:
            lon -= 360
        while lon < -180:
            lon += 360
        return lon

    @staticmethod
    def _parse_diam(diam_str):
        """Parse diameter, return float or 0.0."""
        try:
            return float(str(diam_str).strip() or '0')
        except ValueError:
            return 0.0

    def _project(self, lat_deg, lon_deg):
        """Project lat/lon to pixel coordinates via orthographic projection."""
        lat_rad = math.radians(lat_deg)
        lon_rad = math.radians(lon_deg)

        px = self.cx + self.r_px * math.cos(lat_rad) * math.sin(lon_rad)
        py = self.cy - self.r_px * math.sin(lat_rad)

        return round(px, 1), round(py, 1)


# ============================================================================
# IMAGE ANNOTATION
# ============================================================================

class ImageAnnotator:
    """Annotate image with feature numbers and save."""

    def __init__(self, image_path, features, scale=2):
        self.image_path = image_path
        self.features = features
        self.scale = scale
        self.font = None

    def annotate(self):
        """Return annotated PIL Image."""
        base = Image.open(self.image_path).convert('RGB')
        w, h = base.size

        # Upscale for legibility
        canvas = base.resize(
            (w * self.scale, h * self.scale),
            Image.LANCZOS
        )
        draw = ImageDraw.Draw(canvas)

        # Load font
        self.font = self._load_font(size=11)

        # Draw each feature
        for feat in self.features:
            px = feat['pixel_x'] * self.scale
            py = feat['pixel_y'] * self.scale
            fid = feat['id']
            ftype = feat['type']

            # Get color
            color = TYPE_COLORS.get(ftype, '#FFFFFF')

            # Draw dot: 3px radius
            r_dot = 3
            draw.ellipse(
                [px - r_dot, py - r_dot, px + r_dot, py + r_dot],
                fill=color,
                outline='black',
                width=1
            )

            # Draw number: offset (+4, -8) from dot center
            draw.text(
                (px + 4, py - 8),
                str(fid),
                fill=color,
                font=self.font,
                stroke_width=1,
                stroke_fill='black'
            )

        return canvas

    def save(self, output_path, quality=90):
        """Generate and save annotated image."""
        canvas = self.annotate()
        canvas.save(output_path, 'JPEG', quality=quality)
        print(f"Saved annotated image: {output_path} ({canvas.size[0]}x{canvas.size[1]} px)")

    @staticmethod
    def _load_font(size):
        """Load TrueType font, fall back to default."""
        candidates = [
            '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',
            '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',
        ]
        for path in candidates:
            if os.path.exists(path):
                try:
                    return ImageFont.truetype(path, size)
                except Exception:
                    continue
        return ImageFont.load_default()


# ============================================================================
# CSV OUTPUT
# ============================================================================

def write_csv(features, output_path):
    """Write features to CSV."""
    fieldnames = ['id', 'pixel_x', 'pixel_y', 'lat', 'lon',
                  'diameter_km', 'type', 'name']

    with open(output_path, 'w', newline='', encoding='utf-8') as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()

        for feat in features:
            writer.writerow({
                'id': feat['id'],
                'pixel_x': feat['pixel_x'],
                'pixel_y': feat['pixel_y'],
                'lat': round(feat['lat'], 4),
                'lon': round(feat['lon'], 4),
                'diameter_km': round(feat['diameter_km'], 2),
                'type': feat['type'],
                'name': '',  # User fills in
            })

    print(f"Saved feature CSV: {output_path}")


# ============================================================================
# CALIBRATION REPORT
# ============================================================================

def print_calibration_report(cx, cy, r_px):
    """Print expected pixel locations of reference features."""
    REFERENCE = [
        ("Tycho", -43.31, -11.22, "Lower-left, bright-rayed"),
        ("Copernicus", 9.62, -20.08, "Center-left, prominent rays"),
        ("Mare Imbrium", 32.80, -15.60, "Upper-left sea"),
        ("Mare Crisium", 17.00, 59.10, "Isolated oval sea, right edge"),
        ("Plato", 51.60, -9.37, "Dark-floored crater, upper center"),
        ("Aristarchus", 23.73, -47.49, "Brightest spot, left"),
        ("Sinus Iridum", 44.08, -31.47, "Bay opening to Imbrium"),
    ]

    print(f"\nCalibration report — disk: cx={cx:.2f}, cy={cy:.2f}, r={r_px:.2f}\n")
    print(f"{'Feature':<25} {'Pixel X':>8} {'Pixel Y':>8}  Notes")
    print("-" * 65)

    for name, lat, lon, note in REFERENCE:
        lat_rad = math.radians(lat)
        lon_rad = math.radians(lon)
        px = cx + r_px * math.cos(lat_rad) * math.sin(lon_rad)
        py = cy - r_px * math.sin(lat_rad)
        print(f"{name:<25} {px:>8.1f} {py:>8.1f}  {note}")

    print("\nOpen the image and verify these pixel positions match known features.\n")


# ============================================================================
# MAIN
# ============================================================================

def parse_args():
    """Parse command-line arguments."""
    parser = argparse.ArgumentParser(
        description="Generate moon surface feature identification game assets"
    )
    parser.add_argument('--image', default='Moon_nearside_LRO.jpg',
                        help='Path to moon image (default: Moon_nearside_LRO.jpg)')
    parser.add_argument('--output-csv', default='moon_features.csv',
                        help='Output CSV path')
    parser.add_argument('--output-image', default='Moon_nearside_LRO_annotated.jpg',
                        help='Output annotated image path')
    parser.add_argument('--calibrate', action='store_true',
                        help='Print reference crater locations and exit')
    parser.add_argument('--no-fetch', action='store_true',
                        help='Skip USGS fetch, use embedded fallback')
    parser.add_argument('--max-features', type=int, default=300,
                        help='Maximum number of features (default: 300)')
    parser.add_argument('--min-crater-diam', type=float, default=20.0,
                        help='Minimum crater diameter in km (default: 20.0)')
    parser.add_argument('--scale', type=int, default=2,
                        help='Upscale factor for annotated image (default: 2)')
    parser.add_argument('--cx', type=float, default=None,
                        help='Override disk center X in pixels')
    parser.add_argument('--cy', type=float, default=None,
                        help='Override disk center Y in pixels')
    parser.add_argument('--radius', type=float, default=None,
                        help='Override disk radius in pixels')

    return parser.parse_args()


def main():
    """Main entry point."""
    args = parse_args()

    # Check image exists
    if not os.path.exists(args.image):
        print(f"ERROR: Image not found: {args.image}", file=sys.stderr)
        sys.exit(1)

    print(f"Moon Feature Identification Game Asset Generator")
    print(f"Input: {args.image}")

    # Step 1: Disk calibration
    if args.cx is not None and args.cy is not None and args.radius is not None:
        cx, cy, r_px = args.cx, args.cy, args.radius
        print(f"Using manual disk parameters: cx={cx}, cy={cy}, r={r_px}")
    else:
        calibrator = DiskCalibrator(args.image)
        cx, cy, r_px = calibrator.calibrate()

    # Step 2: Early exit for --calibrate
    if args.calibrate:
        print_calibration_report(cx, cy, r_px)
        return

    # Step 3: Fetch USGS data
    if args.no_fetch:
        csv_text = USGSFetcher(USGS_URL)._fallback()
    else:
        csv_text = USGSFetcher(USGS_URL).fetch()

    # Step 4: Filter features
    filt = FeatureFilter(
        csv_text, cx, cy, r_px,
        max_features=args.max_features,
        min_crater_diam=args.min_crater_diam
    )
    features = filt.filter()

    # Step 5: Write CSV
    write_csv(features, args.output_csv)

    # Step 6: Annotate and save image
    annotator = ImageAnnotator(args.image, features, scale=args.scale)
    annotator.save(args.output_image, quality=90)

    print(f"\nDone! Generated:")
    print(f"  CSV: {args.output_csv}")
    print(f"  Image: {args.output_image}")


if __name__ == '__main__':
    main()
