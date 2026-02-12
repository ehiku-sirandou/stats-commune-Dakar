#!/usr/bin/env python3
"""
Script to add data-department and id attributes to SVG paths based on their fill colors.
Color mapping (provided by user):
- Red (#E81E22) → Dakar
- Green (various shades) → Guédiawaye
- Blue (#0290D3) → Keur Massar
- Orange (#F18709) → Rufisque
- Yellow (#FCE805) → Pikine
"""

import re
import sys

# Color to department mapping - using reference colors
COLOR_TO_DEPT = {
    '#E81E22': 'Dakar',      # Red
    '#0290D3': 'Keur Massar', # Blue
    '#F18709': 'Rufisque',    # Orange
    '#FCE805': 'Pikine'       # Yellow
}

def is_green_color(hex_color):
    """Check if a color is a shade of green (for Guédiawaye)."""
    hex_color = hex_color.upper()
    
    # Convert hex to RGB
    r = int(hex_color[1:3], 16)
    g = int(hex_color[3:5], 16)
    b = int(hex_color[5:7], 16)
    
    # Green detection: green channel should be dominant
    # and significantly higher than red and blue
    if g > r and g > b:
        # Check if it's actually green (not just slightly greenish)
        if g - r > 20 and g - b > 20:
            return True
    
    return False

def is_similar_color(color1, color2, threshold=30):
    """Check if two hex colors are similar within a threshold."""
    if color1 == color2:
        return True
    
    # Convert hex to RGB
    r1, g1, b1 = int(color1[1:3], 16), int(color1[3:5], 16), int(color1[5:7], 16)
    r2, g2, b2 = int(color2[1:3], 16), int(color2[3:5], 16), int(color2[5:7], 16)
    
    # Calculate color distance
    distance = ((r1-r2)**2 + (g1-g2)**2 + (b1-b2)**2) ** 0.5
    return distance < threshold

def get_department_for_color(fill_color):
    """Get department name for a given fill color."""
    fill_color = fill_color.upper()
    
    # Check if it's green (Guédiawaye)
    if is_green_color(fill_color):
        return 'Guédiawaye'
    
    # Exact match first for other departments
    if fill_color in COLOR_TO_DEPT:
        return COLOR_TO_DEPT[fill_color]
    
    # Check for similar colors
    for ref_color, dept in COLOR_TO_DEPT.items():
        if is_similar_color(fill_color, ref_color, threshold=50):
            return dept
    
    return None

def process_svg(input_file, output_file):
    """Process SVG file and add department attributes to paths."""
    with open(input_file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Find all path elements - handle both self-closing and regular paths
    # Pattern matches: <path ... fill="#XXXXXX" ... />  or  <path ... fill="#XXXXXX" ...>
    path_pattern = r'<path\s+([^>]*?fill="(#[0-9A-Fa-f]{6})"[^>]*?)(/?)>'
    
    def replace_path(match):
        attributes = match.group(1).strip()
        fill_color = match.group(2)
        is_self_closing = match.group(3)  # Will be '/' if self-closing
        
        dept = get_department_for_color(fill_color)
        
        if dept:
            # Check if already has id or data-department
            if 'id=' not in attributes and 'data-department=' not in attributes:
                # Add id and data-department attributes BEFORE the closing
                dept_id = dept.lower().replace(' ', '-')
                dept_id = dept_id.replace('é', 'e')  # Handle special characters
                # Make sure there's a space before the new attributes
                new_attributes = f'{attributes} id="{dept_id}" data-department="{dept}"'
                return f'<path {new_attributes}{is_self_closing}>'
        
        return match.group(0)
    
    # Replace paths
    modified_content = re.sub(path_pattern, replace_path, content)
    
    # Write output
    with open(output_file, 'w', encoding='utf-8') as f:
        f.write(modified_content)
    
    print(f"SVG processed successfully!")
    print(f"Input: {input_file}")
    print(f"Output: {output_file}")
    
    # Count how many paths were modified
    dept_paths = re.findall(r'data-department="([^"]*)"', modified_content)
    print(f"\nDepartments found:")
    for dept in sorted(set(dept_paths)):
        count = dept_paths.count(dept)
        print(f"  - {dept}: {count} paths")

if __name__ == '__main__':
    input_svg = '/Users/mouhamadougueye/Documents/GitHub/mapcommune/onlydepart.svg'
    output_svg = '/Users/mouhamadougueye/Documents/GitHub/mapcommune/onlydepart_modified.svg'
    
    process_svg(input_svg, output_svg)
