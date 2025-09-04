#!/usr/bin/env python3
"""
Create simple SVG icons that can be converted to PNG
"""

import os

def create_svg_icon(size, output_path):
    svg_content = f'''<?xml version="1.0" encoding="UTF-8"?>
<svg width="{size}" height="{size}" viewBox="0 0 {size} {size}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <!-- Circular background -->
  <circle cx="{size//2}" cy="{size//2}" r="{size//2-2}" fill="url(#grad1)" stroke="white" stroke-width="1"/>
  
  <!-- Book icon -->
  <g transform="translate({size//2-8},{size//2-8})">
    <rect x="2" y="4" width="12" height="8" fill="white" rx="1"/>
    <rect x="3" y="5" width="10" height="1" fill="#667eea"/>
    <rect x="3" y="7" width="8" height="1" fill="#667eea"/>
    <rect x="3" y="9" width="9" height="1" fill="#667eea"/>
  </g>
</svg>'''
    
    with open(output_path, 'w') as f:
        f.write(svg_content)
    print(f"Created SVG icon: {output_path}")

def create_html_icons():
    """Create a simple HTML file to view the icons"""
    html_content = '''<!DOCTYPE html>
<html>
<head>
    <title>Study Buddy Icons</title>
    <style>
        body { font-family: Arial, sans-serif; padding: 20px; background: #f5f5f5; }
        .icon-preview { 
            display: inline-block; 
            margin: 20px; 
            text-align: center;
            background: white;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .icon-preview h3 { margin-top: 10px; color: #333; }
        .instructions {
            background: #e8f2ff;
            padding: 20px;
            border-radius: 10px;
            margin-bottom: 30px;
        }
    </style>
</head>
<body>
    <h1>📚 Study Buddy Extension Icons</h1>
    
    <div class="instructions">
        <h3>To use these icons:</h3>
        <ol>
            <li>Open each SVG file in your browser</li>
            <li>Right-click and "Save as" to convert to PNG</li>
            <li>Or use an online SVG to PNG converter</li>
            <li>Save as icon16.png, icon32.png, etc. in the icons/ folder</li>
        </ol>
    </div>
    
    <div class="icon-preview">
        <img src="icon16.svg" width="64" height="64" alt="16x16 icon scaled up">
        <h3>icon16.svg</h3>
        <p>Save as: icon16.png</p>
    </div>
    
    <div class="icon-preview">
        <img src="icon32.svg" width="64" height="64" alt="32x32 icon scaled up">
        <h3>icon32.svg</h3>
        <p>Save as: icon32.png</p>
    </div>
    
    <div class="icon-preview">
        <img src="icon48.svg" width="64" height="64" alt="48x48 icon">
        <h3>icon48.svg</h3>
        <p>Save as: icon48.png</p>
    </div>
    
    <div class="icon-preview">
        <img src="icon128.svg" width="64" height="64" alt="128x128 icon scaled down">
        <h3>icon128.svg</h3>
        <p>Save as: icon128.png</p>
    </div>
    
    <div style="margin-top: 40px; padding: 20px; background: #fff3cd; border-radius: 10px;">
        <h3>Quick Test Instructions:</h3>
        <ol>
            <li>Create PNG versions of these icons</li>
            <li>Open Chrome and go to <code>chrome://extensions/</code></li>
            <li>Enable "Developer mode" (toggle in top right)</li>
            <li>Click "Load unpacked" and select the study-buddy-extension folder</li>
            <li>Your Study Buddy extension should appear!</li>
        </ol>
    </div>
</body>
</html>'''
    
    with open('icons/preview.html', 'w') as f:
        f.write(html_content)
    print("Created icon preview: icons/preview.html")

def main():
    # Create icons directory
    icons_dir = "icons"
    if not os.path.exists(icons_dir):
        os.makedirs(icons_dir)
    
    # Create SVG icons
    sizes = [16, 32, 48, 128]
    for size in sizes:
        output_path = os.path.join(icons_dir, f"icon{size}.svg")
        create_svg_icon(size, output_path)
    
    # Create preview HTML
    create_html_icons()
    
    print(f"\n✅ Created SVG icons and preview file!")
    print(f"📁 Files created in: {os.path.abspath(icons_dir)}")
    print(f"\n🚀 Next steps:")
    print(f"1. Convert SVG files to PNG (use online converter or browser)")
    print(f"2. Save as icon16.png, icon32.png, icon48.png, icon128.png")
    print(f"3. Load extension in Chrome (chrome://extensions/)")

if __name__ == "__main__":
    main()