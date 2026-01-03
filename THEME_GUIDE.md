# The Verge OKC - Black & Gold Theme Guide

> Comprehensive documentation for the premium Black & Gold brand theme

## 🎨 Complete Design System

### Color Palette

| Color | Hex Code | Usage | CSS Variable |
|-------|----------|-------|--------------|
| **Primary Black** | `#000000` | Backgrounds, headers, primary text | `--color-black` |
| **Accent Gold** | `#F1B13E` | Buttons, borders, highlights, primary accents | `--color-gold` |
| **Secondary Gold** | `#FFD700` | Alternative gold shade for depth | `--color-gold-alt` |
| **Off-White** | `#E5E5E5` | Body text, content | `--color-text` |
| **Dark Gray** | `#1A1A1A` | Subtle backgrounds, borders | `--color-dark-gray` |
| **Accent Cyan** | `#00CED1` | Secondary accent highlights | `--color-cyan` |
| **Accent Purple** | `#1E40AF` | Tertiary accent | `--color-purple` |
| **Accent Pink** | `#FFB8B8` | Special highlights | `--color-pink` |

### Typography System

#### Font Families
- **Headings**: `Roboto Condensed` (font-weight: 700)
  - Used for: H1, H2, H3, H4, H5, H6, strong, bold
  - Character: Bold, geometric, professional
  
- **Body Text**: `Inter` (font-weights: 300, 400, 500, 600)
  - Used for: Paragraphs, links, general content
  - Character: Clean, readable, modern
  
- **Display/Accent**: `Space Grotesk` (font-weights: 300, 400, 700)
  - Used for: Special feature text, modern accents
  - Character: Contemporary, geometric, eye-catching

#### Font Sizes & Weights
```css
/* Headings */
h1 { font-size: 3rem; font-weight: 700; }      /* 48px */
h2 { font-size: 2.25rem; font-weight: 700; }   /* 36px */
h3 { font-size: 1.875rem; font-weight: 700; }  /* 30px */
h4 { font-size: 1.5rem; font-weight: 700; }    /* 24px */
h5 { font-size: 1.25rem; font-weight: 700; }   /* 20px */
h6 { font-size: 1rem; font-weight: 700; }      /* 16px */

/* Body */
p { font-size: 1rem; font-weight: 400; }       /* 16px */
small { font-size: 0.875rem; font-weight: 400; }/* 14px */
```

## 📐 Key UI Elements

### Buttons
- **Primary Button**: Black background, gold text, gold border
- **Secondary Button**: Gold background, black text
- **Hover State**: Scale 1.05 transform, enhanced shadow
- **Active State**: Darker background, lighter text

```css
/* Primary Button */
background: #000000;
color: #F1B13E;
border: 2px solid #F1B13E;

/* Secondary Button */
background: #F1B13E;
color: #000000;
border: none;
```

### Glass Morphism Elements
- Background: `rgba(241, 177, 62, 0.08)` (Gold with 8% opacity)
- Backdrop Filter: `blur(12px)`
- Border: `1px solid rgba(241, 177, 62, 0.2)`
- Creates elegant, modern card effects

### Glow Effects
- Gold Glow: `box-shadow: 0 0 20px rgba(241, 177, 62, 0.4)`
- Used for: Featured cards, CTAs, interactive elements

### Gradient Text
- Gradient: `linear-gradient(135deg, #F1B13E 0%, #FFD700 100%)`
- Applied to: Section titles, emphasis text
- Effect: Premium, eye-catching headings

## 🎬 Animations & Interactions

### Float Animation
```css
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

.animate-float {
  animation: float 6s ease-in-out infinite;
}
```
Used for: Hero elements, feature highlights

### Hover Effects
```css
.hover-lift {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.hover-lift:hover {
  transform: translateY(-5px);
}
```
Used for: Cards, buttons, interactive elements

### Sticky CTA (Call-to-Action)
- Initially hidden below viewport
- Appears on scroll with smooth slide-up animation
- Fixed positioning for persistent visibility
- Z-index: 40 for proper layering

## 📱 Responsive Design

### Breakpoints (Tailwind CSS)
- **sm**: 640px
- **md**: 768px
- **lg**: 1024px
- **xl**: 1280px
- **2xl**: 1536px

### Mobile-First Approach
```html
<!-- Mobile: 1 column, Tablet: 2 columns, Desktop: 3 columns -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
```

### Vision-Specific Optimizations
- High contrast: Black on Off-white, Gold accents
- Large touch targets: Minimum 48x48px for mobile
- Clear visual hierarchy using gold accents
- Smooth animations (reduce-motion support recommended)

## 🎯 Implementation Guide

### Method 1: Using Master Override (Recommended)
Include this in your HTML `<head>`:
```html
<!-- Master Black & Gold Theme Override -->
<link rel="stylesheet" href="assets/css/black-gold-theme.css">
```

**Pros:**
- Guaranteed consistency across all pages
- Easy to update all pages at once
- Override mechanism ensures theme application

### Method 2: Page-Specific Styling
Create page-specific CSS files:
```css
/* assets/css/[page-name].css */
/* Inherits from black-gold-theme.css */
```

### Method 3: Tailwind CSS Classes
Directly use Tailwind utilities in HTML:
```html
<button class="bg-black text-yellow-400 border-2 border-yellow-400 px-6 py-3 hover:bg-gray-900 transition">
  Action
</button>
```

## 🔄 Maintaining Theme Consistency

### Checklist for New Pages
- [ ] Include `black-gold-theme.css` in `<head>`
- [ ] Use color variables instead of hardcoded colors
- [ ] Apply hover effects to interactive elements
- [ ] Test on dark background with gold accents
- [ ] Verify mobile responsiveness
- [ ] Check contrast ratios for accessibility

### Common Modifications

#### Change Primary Color (if needed)
Update in `black-gold-theme.css`:
```css
:root {
  --primary: #F1B13E;  /* Change here */
  --primary-dark: #D4940A;
  --primary-light: #FFE082;
}
```

#### Add New Component
```css
.new-component {
  background: var(--color-black);
  color: var(--color-gold);
  border: 1px solid var(--color-gold);
  /* Add transitions for interactions */
  transition: all 0.3s ease;
}

.new-component:hover {
  box-shadow: 0 0 20px rgba(241, 177, 62, 0.4);
}
```

## 📊 Design Resources

### External Libraries Integrated
- **Tailwind CSS**: Utility-first framework
- **Font Awesome 6.4**: Icon system
- **Google Fonts**: Typography
- **Swiper.js**: Carousel functionality

### Asset Organization
```
assets/
├── css/
│   ├── black-gold-theme.css  ← MASTER FILE
│   ├── style.css             ← Main styles
│   ├── home.css              ← Homepage specific
│   ├── fundraising.css       ← Fundraising specific
│   └── libs/
│       └── swiper.css        ← Third-party
├── js/
│   ├── main.js               ← Main scripts
│   └── libs/
│       └── swiper.js         ← Third-party
├── fonts/                    ← Custom fonts
├── icons/                    ← SVG icons
└── ecosystem/                ← Section-specific images
```

## 🚀 Best Practices

### Performance
- Use CSS variables for easy theming
- Minimize custom CSS (use Tailwind utilities)
- Lazy load images and videos
- Optimize hero images for web

### Accessibility
- Maintain color contrast ratios (WCAG AA minimum)
- Use semantic HTML (proper heading hierarchy)
- Include alt text for all images
- Test with screen readers

### Maintenance
- Keep theme centralized in `black-gold-theme.css`
- Document any custom color usage
- Comment complex CSS rules
- Regularly audit for consistency

## 📝 Theme Versioning

**Current Version**: 1.0 - Black & Gold Premium  
**Last Updated**: January 2026  
**Status**: Active & Production-Ready

### Version History
- **1.0**: Initial black & gold implementation with responsive design
- **0.9**: Original theme (backup available in -old.html files)

## 🤝 Troubleshooting

### Issue: Colors not applying correctly
**Solution**: Ensure `black-gold-theme.css` is loaded AFTER other stylesheets in the `<head>`

### Issue: Animations laggy on mobile
**Solution**: Use `transform: translateZ(0)` for GPU acceleration
```css
.animate-element {
  will-change: transform;
  transform: translateZ(0);
}
```

### Issue: Text contrast issues
**Solution**: Always use `#E5E5E5` or white text on black backgrounds
```css
background: #000000;
color: #E5E5E5;  /* Not #CCCCCC or other grays */
```

## 📞 Questions?

For theme-related questions or modifications, refer to:
- `README.md` - Project overview
- `src/assets/css/black-gold-theme.css` - Master theme file
- Individual page CSS files for specific customizations

---

**Created**: January 2026  
**Maintained by**: The Verge OKC Development Team  
**Last Review**: January 2, 2026
