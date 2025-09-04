#!/usr/bin/env python3
"""
Simple script to create placeholder icons for the Study Buddy extension
"""

from PIL import Image, ImageDraw, ImageFont
import os

def create_icon(size, output_path):
    # Create image with gradient background
    image = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(image)
    
    # Create circular background with gradient effect
    for i in range(size):
        for j in range(size):
            # Calculate distance from center
            center = size // 2
            distance = ((i - center) ** 2 + (j - center) ** 2) ** 0.5
            
            if distance <= center:
                # Create gradient from purple to blue
                ratio = distance / center
                r = int(102 * (1 - ratio) + 118 * ratio)  # 102 -> 118
                g = int(126 * (1 - ratio) + 75 * ratio)   # 126 -> 75
                b = int(234 * (1 - ratio) + 162 * ratio)  # 234 -> 162
                
                image.putpixel((i, j), (r, g, b, 255))
    
    # Add emoji/text in center
    try:
        # Try to use a system font
        if size >= 32:
            font_size = size // 3
            font = ImageFont.truetype("/System/Library/Fonts/Arial.ttf", font_size)
        else:
            font = ImageFont.load_default()
    except:
        font = ImageFont.load_default()
    
    # Add study buddy emoji/symbol
    if size >= 32:
        text = "📚"
        bbox = draw.textbbox((0, 0), text, font=font)
        text_width = bbox[2] - bbox[0]
        text_height = bbox[3] - bbox[1]
        
        x = (size - text_width) // 2
        y = (size - text_height) // 2 - 2
        
        draw.text((x, y), text, fill=(255, 255, 255, 255), font=font)
    else:
        # For smaller sizes, just draw a simple circle
        margin = size // 6
        draw.ellipse([margin, margin, size-margin, size-margin], 
                    fill=(255, 255, 255, 180))
    
    # Save the image
    image.save(output_path, 'PNG')
    print(f"Created icon: {output_path}")

def main():
    # Create icons directory if it doesn't exist
    icons_dir = "icons"
    if not os.path.exists(icons_dir):
        os.makedirs(icons_dir)
    
    # Create icons in different sizes
    sizes = [16, 32, 48, 128]
    
    for size in sizes:
        output_path = os.path.join(icons_dir, f"icon{size}.png")
        create_icon(size, output_path)
    
    print("\nAll icons created successfully!")
    print("You can now load the extension in Chrome by:")
    print("1. Open chrome://extensions/")
    print("2. Enable 'Developer mode'")
    print("3. Click 'Load unpacked'")
    print("4. Select the study-buddy-extension folder")

if __name__ == "__main__":
    main()