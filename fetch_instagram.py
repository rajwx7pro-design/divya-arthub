#!/usr/bin/env python3
"""
Fetch public Instagram posts from @divya_arthub using Instagram's public web profile API
and save them as local images in the images/ folder.
"""

import os
import sys
import json
import requests
import time
from pathlib import Path

# Configuration
USERNAME = "divya_arthub"
API_URL = f"https://www.instagram.com/api/v1/users/web_profile_info/?username={USERNAME}"
HEADERS = {
    "User-Agent": "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36",
    "x-ig-app-id": "936619743392459",
    "Accept": "*/*",
    "Accept-Language": "en-US,en;q=0.9",
    "Referer": f"https://www.instagram.com/{USERNAME}/",
}

IMAGES_DIR = Path(__file__).parent / "images"
IMAGES_DIR.mkdir(exist_ok=True)

# Product mapping - we need 5 product images and portfolio gallery images
PRODUCT_IMAGES = {
    1: {"name": "Pencil Sketch", "category": "sketch", "filename": "pencil-sketch.jpg"},
    2: {"name": "Blood Sketch", "category": "sketch", "filename": "blood-sketch.jpg"},
    3: {"name": "Mehandi Design", "category": "event", "filename": "mehandi-design.jpg"},
    4: {"name": "Rangoli Art", "category": "event", "filename": "rangoli-art.jpg"},
    5: {"name": "Handmade Jewellery", "category": "product", "filename": "handmade-jewellery.jpg"},
}

GALLERY_IMAGES = {
    "gallery-1.jpg": "Pencil Portrait - Couple",
    "gallery-2.jpg": "Blood Art Keepsake",
    "gallery-3.jpg": "Bridal Mehandi Design",
    "gallery-4.jpg": "Wedding Rangoli Installation",
    "gallery-5.jpg": "Festive Jewellery Set",
    "gallery-6.jpg": "Family Charcoal Portrait",
    "gallery-7.jpg": "Arabic Mehandi Pattern",
    "gallery-8.jpg": "Festival Rangoli Design",
}

def fetch_instagram_profile():
    """Fetch the Instagram profile data including posts."""
    print(f"Fetching Instagram profile for @{USERNAME}...")
    try:
        response = requests.get(API_URL, headers=HEADERS, timeout=30)
        if response.status_code == 200:
            return response.json()
        else:
            print(f"API returned status {response.status_code}")
            print(response.text[:500])
            return None
    except Exception as e:
        print(f"Error fetching profile: {e}")
        return None

def download_image(url, filepath):
    """Download an image from URL and save to filepath."""
    try:
        headers = {
            "User-Agent": HEADERS["User-Agent"],
            "Referer": "https://www.instagram.com/",
        }
        response = requests.get(url, headers=headers, timeout=30, stream=True)
        if response.status_code == 200:
            with open(filepath, 'wb') as f:
                for chunk in response.iter_content(chunk_size=8192):
                    f.write(chunk)
            print(f"  Downloaded: {filepath.name}")
            return True
        else:
            print(f"  Failed to download {url}: {response.status_code}")
            return False
    except Exception as e:
        print(f"  Error downloading {url}: {e}")
        return False

def extract_post_images(profile_data):
    """Extract image URLs from the profile data."""
    images = []
    try:
        user = profile_data.get('data', {}).get('user', {})
        edge_media = user.get('edge_owner_to_timeline_media', {})
        edges = edge_media.get('edges', [])

        for edge in edges:
            node = edge.get('node', {})
            display_url = node.get('display_url')
            if display_url:
                images.append(display_url)
            if node.get('edge_sidecar_to_children'):
                for child in node['edge_sidecar_to_children'].get('edges', []):
                    child_url = child.get('node', {}).get('display_url')
                    if child_url:
                        images.append(child_url)

        print(f"Found {len(images)} images in profile")
        return images
    except Exception as e:
        print(f"Error extracting images: {e}")
        return []

def save_images(images):
    """Save downloaded images to the images directory with proper naming."""
    saved = []

    # First 5 images -> product images
    for i, (prod_id, info) in enumerate(PRODUCT_IMAGES.items()):
        if i < len(images):
            filepath = IMAGES_DIR / info["filename"]
            if download_image(images[i], filepath):
                saved.append((info["filename"], images[i]))
        else:
            print(f"  Not enough images for product {info['name']}")

    # Next images -> gallery images
    for i, (filename, title) in enumerate(GALLERY_IMAGES.items()):
        idx = 5 + i
        if idx < len(images):
            filepath = IMAGES_DIR / filename
            if download_image(images[idx], filepath):
                saved.append((filename, images[idx]))
        else:
            print(f"  Not enough images for gallery {title}")

    return saved

def generate_placeholder_artwork():
    """Generate high-quality placeholder SVG artwork for each product/gallery."""
    print("\nGenerating placeholder SVG artwork...")

    placeholders = {
        "pencil-sketch.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500">
  <defs>
    <linearGradient id="paper" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#1a1f2e"/>
      <stop offset="100%" style="stop-color:#0d0d0d"/>
    </linearGradient>
    <filter id="pencilTexture">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
      <feBlend in="SourceGraphic" mode="multiply"/>
    </filter>
  </defs>
  <rect width="400" height="500" fill="url(#paper)" filter="url(#pencilTexture)"/>
  <ellipse cx="200" cy="180" rx="80" ry="100" fill="none" stroke="#d4a853" stroke-width="1.5" opacity="0.7"/>
  <ellipse cx="200" cy="160" rx="55" ry="60" fill="none" stroke="#f4d98f" stroke-width="2" opacity="0.8"/>
  <path d="M170 155 Q165 145 175 140" fill="none" stroke="#d4a853" stroke-width="1.5" opacity="0.6"/>
  <path d="M230 155 Q235 145 225 140" fill="none" stroke="#d4a853" stroke-width="1.5" opacity="0.6"/>
  <ellipse cx="182" cy="155" rx="6" ry="8" fill="#f4d98f" opacity="0.7"/>
  <ellipse cx="218" cy="155" rx="6" ry="8" fill="#f4d98f" opacity="0.7"/>
  <path d="M185 180 Q200 190 215 180" fill="none" stroke="#d4a853" stroke-width="1.5" opacity="0.6"/>
  <text x="200" y="460" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#d4a853" opacity="0.6">Pencil Sketch</text>
</svg>""",
        "blood-sketch.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500">
  <defs>
    <linearGradient id="bloodBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#2C0A0A"/>
      <stop offset="50%" style="stop-color:#4A1010"/>
      <stop offset="100%" style="stop-color:#1A0202"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" style="stop-color:#8B1A1A;stop-opacity:0.3"/>
      <stop offset="100%" style="stop-color:#2C0A0A;stop-opacity:0"/>
    </radialGradient>
  </defs>
  <rect width="400" height="500" fill="url(#bloodBg)"/>
  <ellipse cx="200" cy="250" rx="150" ry="200" fill="url(#glow)"/>
  <path d="M120 250 Q150 200 180 250 Q210 300 240 250 Q270 200 300 250" fill="none" stroke="#d4a853" stroke-width="3" opacity="0.6"/>
  <circle cx="200" cy="250" r="60" fill="none" stroke="#f4d98f" stroke-width="2" opacity="0.5"/>
  <text x="200" y="460" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#f4d98f" opacity="0.6">Blood Sketch</text>
</svg>""",
        "mehandi-design.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500">
  <defs>
    <linearGradient id="hennaBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#1a1f2e"/>
      <stop offset="100%" style="stop-color:#0d0d0d"/>
    </linearGradient>
  </defs>
  <rect width="400" height="500" fill="url(#hennaBg)"/>
  <path d="M180 100 Q160 120 150 180 Q140 240 145 300 Q150 360 160 400 Q170 440 190 450 Q210 460 220 440 Q240 420 250 380 Q260 340 255 300 Q250 240 260 180 Q270 120 250 100 Q220 80 200 90 Q180 80 180 100" fill="none" stroke="#d4a853" stroke-width="3"/>
  <path d="M180 150 Q185 160 180 170" fill="none" stroke="#f4d98f" stroke-width="2" opacity="0.8"/>
  <path d="M180 170 Q190 180 185 190" fill="none" stroke="#f4d98f" stroke-width="2" opacity="0.8"/>
  <path d="M200 150 Q205 160 200 170" fill="none" stroke="#f4d98f" stroke-width="2" opacity="0.8"/>
  <circle cx="190" cy="220" r="30" fill="none" stroke="#f4d98f" stroke-width="2" opacity="0.8"/>
  <path d="M170 220 Q190 200 210 220" fill="none" stroke="#d4a853" stroke-width="1.5" opacity="0.6"/>
  <text x="200" y="460" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#f4d98f" opacity="0.6">Mehandi Design</text>
</svg>""",
        "rangoli-art.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500">
  <defs>
    <linearGradient id="rangoliBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#0d0d0d"/>
      <stop offset="100%" style="stop-color:#1a1f2e"/>
    </linearGradient>
  </defs>
  <rect width="400" height="500" fill="url(#rangoliBg)"/>
  <circle cx="200" cy="250" r="100" fill="none" stroke="#f4d98f" stroke-width="2" opacity="0.8"/>
  <circle cx="200" cy="250" r="80" fill="none" stroke="#d4a853" stroke-width="2" opacity="0.6"/>
  <circle cx="200" cy="250" r="60" fill="none" stroke="#f4d98f" stroke-width="1.5" opacity="0.5"/>
  <g fill="#f4d98f" opacity="0.7">
    <ellipse cx="200" cy="170" rx="15" ry="40" transform="rotate(0 200 250)"/>
    <ellipse cx="200" cy="170" rx="15" ry="40" transform="rotate(45 200 250)"/>
    <ellipse cx="200" cy="170" rx="15" ry="40" transform="rotate(90 200 250)"/>
    <ellipse cx="200" cy="170" rx="15" ry="40" transform="rotate(135 200 250)"/>
    <ellipse cx="200" cy="170" rx="15" ry="40" transform="rotate(180 200 250)"/>
    <ellipse cx="200" cy="170" rx="15" ry="40" transform="rotate(225 200 250)"/>
    <ellipse cx="200" cy="170" rx="15" ry="40" transform="rotate(270 200 250)"/>
    <ellipse cx="200" cy="170" rx="15" ry="40" transform="rotate(315 200 250)"/>
  </g>
  <circle cx="200" cy="250" r="25" fill="#d4a853" opacity="0.8"/>
  <text x="200" y="460" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#f4d98f" opacity="0.6">Rangoli Art</text>
</svg>""",
        "handmade-jewellery.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500">
  <defs>
    <linearGradient id="jewelBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#1a1f2e"/>
      <stop offset="100%" style="stop-color:#0d0d0d"/>
    </linearGradient>
    <radialGradient id="goldGrad" cx="50%" cy="50%" r="50%">
      <stop offset="0%" style="stop-color:#f4d98f"/>
      <stop offset="50%" style="stop-color:#d4a853"/>
      <stop offset="100%" style="stop-color:#8B6914"/>
    </radialGradient>
  </defs>
  <rect width="400" height="500" fill="url(#jewelBg)"/>
  <path d="M100 200 Q200 160 300 200" fill="none" stroke="url(#goldGrad)" stroke-width="4"/>
  <path d="M120 210 Q200 180 280 210" fill="none" stroke="url(#goldGrad)" stroke-width="2" opacity="0.6"/>
  <ellipse cx="200" cy="230" rx="35" ry="45" fill="url(#goldGrad)" stroke="#8B6914" stroke-width="2"/>
  <ellipse cx="200" cy="230" rx="25" ry="35" fill="none" stroke="#f4d98f" stroke-width="2"/>
  <circle cx="200" cy="230" r="12" fill="#8B1A1A"/>
  <ellipse cx="140" cy="320" rx="15" ry="30" fill="url(#goldGrad)" stroke="#8B6914" stroke-width="1.5"/>
  <circle cx="140" cy="320" r="6" fill="#8B1A1A"/>
  <ellipse cx="260" cy="320" rx="15" ry="30" fill="url(#goldGrad)" stroke="#8B6914" stroke-width="1.5"/>
  <circle cx="260" cy="320" r="6" fill="#8B1A1A"/>
  <text x="200" y="460" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#f4d98f" opacity="0.6">Handmade Jewellery</text>
</svg>""",
    }

    gallery_placeholders = {
        "gallery-1.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
  <defs><linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#1a1f2e"/><stop offset="100%" style="stop-color:#0d0d0d"/></linearGradient></defs>
  <rect width="400" height="400" fill="url(#g1)"/>
  <ellipse cx="160" cy="180" rx="50" ry="60" fill="none" stroke="#d4a853" stroke-width="1.5" opacity="0.7"/>
  <ellipse cx="240" cy="180" rx="50" ry="60" fill="none" stroke="#d4a853" stroke-width="1.5" opacity="0.7"/>
  <path d="M145 170 Q140 160 150 155" fill="none" stroke="#f4d98f" stroke-width="1.5" opacity="0.6"/>
  <path d="M255 170 Q260 160 250 155" fill="none" stroke="#f4d98f" stroke-width="1.5" opacity="0.6"/>
  <ellipse cx="152" cy="165" rx="4" ry="5" fill="#f4d98f" opacity="0.7"/>
  <ellipse cx="168" cy="165" rx="4" ry="5" fill="#f4d98f" opacity="0.7"/>
  <ellipse cx="232" cy="165" rx="4" ry="5" fill="#f4d98f" opacity="0.7"/>
  <ellipse cx="248" cy="165" rx="4" ry="5" fill="#f4d98f" opacity="0.7"/>
  <text x="200" y="370" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#d4a853" opacity="0.6">Couple Portrait</text>
</svg>""",
        "gallery-2.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
  <defs><linearGradient id="g2" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#2C0A0A"/><stop offset="100%" style="stop-color:#1A0202"/></linearGradient></defs>
  <rect width="400" height="400" fill="url(#g2)"/>
  <rect x="80" y="60" width="240" height="280" fill="none" stroke="#f4d98f" stroke-width="8"/>
  <rect x="100" y="80" width="200" height="240" fill="none" stroke="#d4a853" stroke-width="2" opacity="0.5"/>
  <ellipse cx="200" cy="200" rx="80" ry="100" fill="none" stroke="#f4d98f" stroke-width="2" opacity="0.6"/>
  <text x="200" y="370" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#f4d98f" opacity="0.6">Framed Blood Art</text>
</svg>""",
        "gallery-3.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
  <defs><linearGradient id="g3" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#1a1f2e"/><stop offset="100%" style="stop-color:#0d0d0d"/></linearGradient></defs>
  <rect width="400" height="400" fill="url(#g3)"/>
  <path d="M150 80 Q130 100 120 150 Q110 200 115 250 Q120 300 130 330 Q140 360 150 370 Q170 380 190 370 Q210 360 230 350 Q250 340 260 310 Q270 280 265 250 Q260 200 270 150 Q280 100 260 80 Q240 60 200 70 Q160 60 150 80" fill="none" stroke="#f4d98f" stroke-width="3"/>
  <circle cx="200" cy="220" r="50" fill="none" stroke="#d4a853" stroke-width="2" opacity="0.7"/>
  <text x="200" y="370" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#f4d98f" opacity="0.6">Bridal Mehandi</text>
</svg>""",
        "gallery-4.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
  <defs><linearGradient id="g4" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#0d0d0d"/><stop offset="100%" style="stop-color:#1a1f2e"/></linearGradient></defs>
  <rect width="400" height="400" fill="url(#g4)"/>
  <circle cx="200" cy="200" r="90" fill="none" stroke="#f4d98f" stroke-width="2" opacity="0.8"/>
  <circle cx="200" cy="200" r="70" fill="none" stroke="#d4a853" stroke-width="2" opacity="0.6"/>
  <g fill="#f4d98f" opacity="0.7">
    <ellipse cx="200" cy="130" rx="12" ry="30" transform="rotate(0 200 200)"/>
    <ellipse cx="200" cy="130" rx="12" ry="30" transform="rotate(45 200 200)"/>
    <ellipse cx="200" cy="130" rx="12" ry="30" transform="rotate(90 200 200)"/>
    <ellipse cx="200" cy="130" rx="12" ry="30" transform="rotate(135 200 200)"/>
    <ellipse cx="200" cy="130" rx="12" ry="30" transform="rotate(180 200 200)"/>
    <ellipse cx="200" cy="130" rx="12" ry="30" transform="rotate(225 200 200)"/>
    <ellipse cx="200" cy="130" rx="12" ry="30" transform="rotate(270 200 200)"/>
    <ellipse cx="200" cy="130" rx="12" ry="30" transform="rotate(315 200 200)"/>
  </g>
  <circle cx="200" cy="200" r="20" fill="#d4a853" opacity="0.8"/>
  <text x="200" y="370" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#f4d98f" opacity="0.6">Wedding Rangoli</text>
</svg>""",
        "gallery-5.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
  <defs>
    <linearGradient id="g5" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#1a1f2e"/><stop offset="100%" style="stop-color:#0d0d0d"/></linearGradient>
    <radialGradient id="goldGrad" cx="50%" cy="50%" r="50%"><stop offset="0%" style="stop-color:#f4d98f"/><stop offset="50%" style="stop-color:#d4a853"/><stop offset="100%" style="stop-color:#8B6914"/></radialGradient>
  </defs>
  <rect width="400" height="400" fill="url(#g5)"/>
  <path d="M100 200 Q200 160 300 200" fill="none" stroke="url(#goldGrad)" stroke-width="3"/>
  <ellipse cx="200" cy="230" rx="30" ry="40" fill="url(#goldGrad)" stroke="#8B6914" stroke-width="2"/>
  <circle cx="200" cy="230" r="10" fill="#8B1A1A"/>
  <ellipse cx="130" cy="300" rx="12" ry="25" fill="url(#goldGrad)" stroke="#8B6914" stroke-width="1.5"/>
  <circle cx="130" cy="300" r="5" fill="#8B1A1A"/>
  <ellipse cx="270" cy="300" rx="12" ry="25" fill="url(#goldGrad)" stroke="#8B6914" stroke-width="1.5"/>
  <circle cx="270" cy="300" r="5" fill="#8B1A1A"/>
  <text x="200" y="370" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#f4d98f" opacity="0.6">Jewellery Set</text>
</svg>""",
        "gallery-6.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
  <defs><linearGradient id="g6" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#1a1f2e"/><stop offset="100%" style="stop-color:#0d0d0d"/></linearGradient></defs>
  <rect width="400" height="400" fill="url(#g6)"/>
  <ellipse cx="200" cy="150" rx="70" ry="85" fill="none" stroke="#d4a853" stroke-width="1.5" opacity="0.7"/>
  <ellipse cx="200" cy="130" rx="45" ry="50" fill="none" stroke="#f4d98f" stroke-width="2" opacity="0.8"/>
  <ellipse cx="175" cy="125" rx="5" ry="6" fill="#f4d98f" opacity="0.7"/>
  <ellipse cx="225" cy="125" rx="5" ry="6" fill="#f4d98f" opacity="0.7"/>
  <path d="M180 150 Q200 160 220 150" fill="none" stroke="#d4a853" stroke-width="1.5" opacity="0.6"/>
  <ellipse cx="200" cy="280" rx="80" ry="60" fill="none" stroke="#f4d98f" stroke-width="1" opacity="0.4"/>
  <text x="200" y="370" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#d4a853" opacity="0.6">Family Portrait</text>
</svg>""",
        "gallery-7.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
  <defs><linearGradient id="g7" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#1a1f2e"/><stop offset="100%" style="stop-color:#0d0d0d"/></linearGradient></defs>
  <rect width="400" height="400" fill="url(#g7)"/>
  <path d="M200 80 Q180 120 150 180 Q140 220 150 260 Q160 300 180 320 Q200 340 220 320 Q240 300 250 260 Q260 220 250 180 Q240 140 220 100 Q200 80 200 80" fill="none" stroke="#f4d98f" stroke-width="3"/>
  <path d="M160 200 Q180 190 200 200 Q220 190 240 200" fill="none" stroke="#d4a853" stroke-width="2" opacity="0.7"/>
  <text x="200" y="370" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#f4d98f" opacity="0.6">Arabic Mehandi</text>
</svg>""",
        "gallery-8.svg": """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
  <defs><linearGradient id="g8" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#0d0d0d"/><stop offset="100%" style="stop-color:#1a1f2e"/></linearGradient></defs>
  <rect width="400" height="400" fill="url(#g8)"/>
  <circle cx="200" cy="200" r="80" fill="none" stroke="#f4d98f" stroke-width="2" opacity="0.8"/>
  <circle cx="200" cy="200" r="60" fill="none" stroke="#d4a853" stroke-width="2" opacity="0.6"/>
  <g fill="#f4d98f" opacity="0.7">
    <ellipse cx="200" cy="140" rx="10" ry="25" transform="rotate(0 200 200)"/>
    <ellipse cx="200" cy="140" rx="10" ry="25" transform="rotate(30 200 200)"/>
    <ellipse cx="200" cy="140" rx="10" ry="25" transform="rotate(60 200 200)"/>
    <ellipse cx="200" cy="140" rx="10" ry="25" transform="rotate(90 200 200)"/>
    <ellipse cx="200" cy="140" rx="10" ry="25" transform="rotate(120 200 200)"/>
    <ellipse cx="200" cy="140" rx="10" ry="25" transform="rotate(150 200 200)"/>
    <ellipse cx="200" cy="140" rx="10" ry="25" transform="rotate(180 200 200)"/>
    <ellipse cx="200" cy="140" rx="10" ry="25" transform="rotate(210 200 200)"/>
    <ellipse cx="200" cy="140" rx="10" ry="25" transform="rotate(240 200 200)"/>
    <ellipse cx="200" cy="140" rx="10" ry="25" transform="rotate(270 200 200)"/>
    <ellipse cx="200" cy="140" rx="10" ry="25" transform="rotate(300 200 200)"/>
    <ellipse cx="200" cy="140" rx="10" ry="25" transform="rotate(330 200 200)"/>
  </g>
  <circle cx="200" cy="200" r="30" fill="none" stroke="#f4d98f" stroke-width="2"/>
  <text x="200" y="370" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#f4d98f" opacity="0.6">Festival Rangoli</text>
</svg>""",
    }

    # Write product placeholders
    for filename, content in placeholders.items():
        filepath = IMAGES_DIR / filename
        with open(filepath, 'w') as f:
            f.write(content)
        print(f"  Created: {filename}")

    # Write gallery placeholders
    for filename, content in gallery_placeholders.items():
        filepath = IMAGES_DIR / filename
        with open(filepath, 'w') as f:
            f.write(content)
        print(f"  Created: {filename}")

def main():
    print("=" * 60)
    print("Artist Divya Studio - Instagram Image Fetcher")
    print("=" * 60)

    print(f"Images directory: {IMAGES_DIR}")

    profile_data = fetch_instagram_profile()

    if profile_data:
        images = extract_post_images(profile_data)

        if images:
            print("\nDownloading images...")
            saved = save_images(images)

            print(f"\nSuccessfully saved {len(saved)} images:")
            for filename, url in saved:
                print(f"  - {filename}")
        else:
            print("No images found in profile")
            print("Generating placeholder artwork...")
            generate_placeholder_artwork()
    else:
        print("Failed to fetch Instagram profile.")
        print("Generating placeholder artwork as fallback...")
        generate_placeholder_artwork()

    print("\nDone!")

if __name__ == "__main__":
    main()