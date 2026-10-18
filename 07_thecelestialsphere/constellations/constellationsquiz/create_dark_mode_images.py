#!/usr/bin/env python3
"""
Create dark mode versions of constellation images by inverting colors.
Converts light background images to dark background for better dark mode contrast.
"""

import os
from PIL import Image, ImageOps
import sys

def create_dark_mode_images():
    """Invert all images from images/ and save to images-dark/"""

    source_dir = 'images'
    target_dir = 'images-dark'

    # Create target directory if it doesn't exist
    if not os.path.exists(target_dir):
        os.makedirs(target_dir)
        print(f"✓ Created {target_dir}/ directory")

    # Get all image files
    image_files = [f for f in os.listdir(source_dir) if f.endswith(('.jpg', '.jpeg', '.png'))]
    image_files.sort()

    if not image_files:
        print(f"✗ No images found in {source_dir}/")
        return False

    print(f"Processing {len(image_files)} images...")

    for filename in image_files:
        source_path = os.path.join(source_dir, filename)
        target_path = os.path.join(target_dir, filename)

        try:
            # Open and invert image
            img = Image.open(source_path)

            # Invert colors; for images with transparency, invert only the
            # color channels and keep the alpha channel intact
            if img.mode == 'RGBA':
                r, g, b, a = img.split()
                rgb_inverted = ImageOps.invert(Image.merge('RGB', (r, g, b)))
                inverted = Image.merge('RGBA', (*rgb_inverted.split(), a))
            else:
                inverted = ImageOps.invert(img.convert('RGB'))

            # Save to dark mode directory (quality applies to JPEG only)
            if filename.lower().endswith(('.jpg', '.jpeg')):
                inverted.save(target_path, quality=95)
            else:
                inverted.save(target_path)
            print(f"  ✓ {filename}")

        except Exception as e:
            print(f"  ✗ {filename}: {e}")
            return False

    print(f"\n✓ Successfully created {len(image_files)} dark mode images in {target_dir}/")
    return True

if __name__ == '__main__':
    try:
        success = create_dark_mode_images()
        sys.exit(0 if success else 1)
    except Exception as e:
        print(f"✗ Error: {e}")
        sys.exit(1)
