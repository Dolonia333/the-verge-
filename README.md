# The Verge OKC

> **Where Ideas Take Flight** - A thriving innovation ecosystem in Oklahoma City

## 🎯 About The Verge OKC

The Verge OKC is a dynamic innovation and entrepreneurship hub dedicated to fostering growth, collaboration, and excellence in Oklahoma City's business community. Our website serves as the digital gateway to our services, events, and community resources.

## 🌟 Key Features

- **Professional Black & Gold Brand Theme** - Premium, sophisticated design
- **Responsive Design** - Optimized for desktop, tablet, and mobile devices
- **Dynamic Content** - Multiple sections including About, Ecosystem, Features, News & Events, Giving, Membership, and FAQs
- **Tailwind CSS Framework** - Modern, utility-first styling
- **Professional Typography** - Custom font family integration (Inter, Roboto Condensed, Space Grotesk)

## 📁 Project Structure

```
the-verge-okc/
├── src/
│   ├── html/                      # All HTML pages
│   │   ├── index.html             # Homepage
│   │   ├── about.html             # About page
│   │   ├── ecosystem.html         # Ecosystem page
│   │   ├── features-amenities.html# Features page
│   │   ├── giving.html            # Giving/fundraising page
│   │   ├── membership.html        # Membership page
│   │   ├── news-events.html       # News & Events page
│   │   ├── getting-started.html   # Getting Started guide
│   │   └── faqs.html              # FAQs
│   │
│   ├── assets/
│   │   ├── css/
│   │   │   ├── black-gold-theme.css    # Master theme override
│   │   │   ├── style.css               # Main stylesheet
│   │   │   ├── fundraising.css         # Fundraising page styles
│   │   │   ├── home.css                # Homepage styles
│   │   │   └── libs/
│   │   │       └── swiper.css          # Carousel library
│   │   │
│   │   ├── js/
│   │   │   ├── main.js            # Main JavaScript
│   │   │   └── libs/
│   │   │       └── swiper.js      # Carousel library
│   │   │
│   │   ├── fonts/                 # Custom fonts
│   │   ├── icons/                 # SVG icons
│   │   ├── favicon/               # Favicon & manifest
│   │   └── ecosystem/             # Ecosystem section images
│   │
│   └── images/
│       ├── headshots/             # Team member photos
│       ├── hero/                  # Hero section backgrounds
│       ├── logo/                  # Brand logos
│       └── top-bar/               # Top bar images
│
├── docs/
│   └── THEME.md                   # Black & Gold theme documentation
│
├── extracted-resources/           # External dependencies & cached assets
│   ├── cdn-images.mailchimp.com/
│   ├── fonts.googleapis.com/
│   ├── s3.amazonaws.com/
│   ├── verge-okc.files.svdcdn.com/
│   ├── verge-okc.transforms.svdcdn.com/
│   └── eep.io/
│
├── .gitignore
└── README.md                      # This file
```

## 🎨 Design & Branding

### Color Scheme
- **Primary Black**: `#000000` - Main backgrounds and headers
- **Accent Gold**: `#F1B13E` / `#FFD700` - Highlights, buttons, accents
- **Text**: Off-white (`#E5E5E5`) for optimal readability
- **Accents**: Purple, cyan, and pink for secondary elements

### Typography
- **Headers**: Roboto Condensed (700 weight)
- **Body**: Inter (300-600 weights)
- **Display**: Space Grotesk (for modern accent text)

### Theme Application
The `black-gold-theme.css` file contains master overrides ensuring consistent theming across all pages. Every HTML page includes this stylesheet to maintain brand consistency.

## 📋 Pages Overview

| Page | Purpose | Key Features |
|------|---------|--------------|
| **index.html** | Homepage | Hero section, feature highlights, CTA |
| **about.html** | Organization info | Mission, vision, history |
| **ecosystem.html** | Member directory | Partner showcase, ecosystem map |
| **features-amenities.html** | Facilities & Services | Amenities listing, benefits |
| **getting-started.html** | Onboarding guide | Quick start guide, resources |
| **giving.html** | Fundraising & Donations | Donation options, campaign info |
| **membership.html** | Membership info | Membership tiers, benefits, signup |
| **news-events.html** | News & Events | Blog posts, event calendar |
| **faqs.html** | FAQ Section | Common questions, support info |

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Basic knowledge of HTML/CSS (for modifications)
- Tailwind CSS CDN (loaded via CDN in HTML files)

### Running Locally
1. Clone this repository:
   ```bash
   git clone https://github.com/yourusername/the-verge-okc.git
   cd the-verge-okc
   ```

2. Open any HTML file directly in your browser:
   ```bash
   # macOS
   open src/html/index.html
   
   # Windows
   start src/html/index.html
   
   # Linux
   xdg-open src/html/index.html
   ```

3. Or use a local development server:
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js/npm
   npx http-server
   ```
   Then visit `http://localhost:8000`

## 🛠️ Development

### Modifying Pages
1. All HTML pages are in `src/html/`
2. Styles are in `src/assets/css/`
3. JavaScript is in `src/assets/js/`
4. Always include `black-gold-theme.css` in your page's `<head>` section

### Adding New Pages
1. Copy `src/html/page-template.html` (if available)
2. Or copy an existing page as a template
3. Update the page title and content
4. Ensure `black-gold-theme.css` is included in the `<head>`

### Updating Styles
- **Global theme changes**: Modify `src/assets/css/black-gold-theme.css`
- **Page-specific styles**: Update respective CSS files
- **Responsive design**: Use Tailwind CSS classes or custom media queries

## 📚 Documentation

- [Theme Documentation](docs/THEME.md) - Detailed black & gold theme guide
- [Black & Gold Theme README](docs/THEME_README.md) - Theme implementation details

## 🔄 Version History

- **Current**: Black & Gold Theme Implementation
- **Previous**: Original theme files with `-old.html` backups

## 📦 Dependencies

### External Libraries (via CDN)
- **Tailwind CSS** - Utility-first CSS framework
- **Font Awesome 6.4.0** - Icon library
- **Google Fonts** - Inter, Roboto Condensed, Space Grotesk
- **Swiper.js** - Carousel functionality

### Cached External Resources
External resources are cached in `extracted-resources/` for offline development if needed.

## 🤝 Contributing

1. Create a new branch for your changes
2. Make your modifications in the `src/` directory
3. Test your changes in multiple browsers
4. Ensure the black & gold theme is maintained
5. Submit a pull request with a clear description

## 📞 Support & Contact

For questions or issues regarding The Verge OKC website:
- **Website**: www.vergeokc.com
- **Email**: Contact through website
- **Social Media**: Follow The Verge OKC

## 📄 License

[Add appropriate license here - e.g., MIT, Apache 2.0, or proprietary]

## ✨ Credits

- **Design**: Black & Gold Premium Theme
- **Framework**: Tailwind CSS
- **Icons**: Font Awesome
- **Fonts**: Google Fonts
- **Carousel**: Swiper.js

---

**Last Updated**: January 2026  
**Maintained by**: [Your Name/Team]  
**Status**: Active & Maintained ✓
