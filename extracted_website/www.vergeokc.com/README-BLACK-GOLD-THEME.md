# The Verge OKC - Black & Gold Theme

## 🎨 Complete Website Color Scheme

This website has been completely transformed to use a **premium black and gold color scheme** throughout all pages and components.

## 🌟 Color Palette

- **Primary Black**: `#000000` - All backgrounds, headers, sections
- **Accent Gold**: `#FFD700` - Buttons, borders, highlights, icons
- **Text White**: `#FFFFFF` - All text content
- **Dark Gray**: `#333333` - Subtle accents where needed

## 📁 Files Overview

### Core Theme Files:
- `assets/css/black-gold-theme.css` - **MASTER OVERRIDE FILE** - Ensures all colors are black/gold
- `assets/css/style.css` - Main stylesheet (updated for black/gold)
- `assets/css/fundraising.css` - Fundraising page styles (updated for black/gold)

### HTML Pages:
- `index.html` - Homepage with black/gold theme
- `giving.html` - Giving/fundraising page (fully themed)
- `page-template.html` - Template for creating new pages

## 🚀 How to Apply Theme to New Pages

### Method 1: Use the Template
1. Copy `page-template.html`
2. Rename it to your desired page name
3. Replace `{{PAGE_TITLE}}`, `{{PAGE_DESCRIPTION}}`, etc. with your content
4. The black/gold theme will be automatically applied

### Method 2: Add to Existing Pages
Add this line to the `<head>` section of ANY HTML page (AFTER all other stylesheets):

```html
<!-- MASTER BLACK & GOLD THEME OVERRIDE -->
<link href="assets/css/black-gold-theme.css" rel="stylesheet">
```

### Method 3: JavaScript Override
Add this script to ensure theme is applied:

```html
<script>
document.addEventListener('DOMContentLoaded', function() {
    document.querySelector('header').style.backgroundColor = '#000000';
    document.querySelector('.bottom-line').style.backgroundColor = '#000000';
    document.body.style.backgroundColor = '#000000';
    document.body.style.color = '#FFFFFF';
});
</script>
```

## ✨ Theme Features

### Automatic Color Override
The `black-gold-theme.css` file uses `!important` declarations to override ANY existing colors, ensuring:
- All backgrounds become black
- All text becomes white
- All accents become gold
- All buttons and interactive elements follow the theme

### Responsive Design
The theme works across all device sizes and maintains consistency on:
- Desktop computers
- Tablets
- Mobile phones

### Cross-Browser Compatibility
Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## 🎯 Key Components Styled

### Navigation
- Black background with gold accents
- White text with gold hover effects
- Gold underlines for active items

### Buttons
- Gold borders and text
- Black background on hover
- Consistent styling across all button types

### Forms
- Black backgrounds with gold borders
- White text input
- Gold submit buttons

### Cards and Sections
- Black backgrounds
- Gold borders where appropriate
- White text content

### Icons and Graphics
- Gold fill colors
- White hover states
- Consistent with overall theme

## 📱 Local Development

To view the website locally:

1. Navigate to the website directory
2. Start a local server:
   ```bash
   python -m http.server 8000
   ```
3. Open browser to `http://localhost:8000`

## 🔧 Customization

### To Adjust Colors:
Edit `assets/css/black-gold-theme.css` and change:
- `#000000` for different black/background colors
- `#FFD700` for different gold/accent colors
- `#FFFFFF` for different text colors

### To Add New Components:
Add styles to `black-gold-theme.css` using the pattern:
```css
.your-component {
    background-color: #000000 !important;
    color: #FFFFFF !important;
    border-color: #FFD700 !important;
}
```

## ⚡ Performance Notes

- The theme file is lightweight (< 10KB)
- Uses efficient CSS selectors
- Minimal JavaScript required
- Fast loading across all devices

## 🎨 Design Philosophy

This black and gold theme creates:
- **Premium Feel**: Sophisticated color combination
- **High Contrast**: Excellent readability
- **Professional Appearance**: Suitable for business use
- **Consistent Branding**: Unified look across all pages

---

**Last Updated**: October 23, 2025
**Theme Version**: 1.0
**Compatibility**: All modern browsers, all device sizes