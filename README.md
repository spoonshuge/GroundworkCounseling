# Groundwork Counseling Website

A premium, static website for Groundwork Counseling built with Astro and Tailwind CSS, optimized for GitHub Pages deployment.

## 🎯 Overview

This is a production-grade static website featuring:
- **Experiential therapy services** presentation
- **Mobile-first responsive design** with calm, professional aesthetic
- **Accessibility-focused** implementation (WCAG 2.1 AA)
- **Fast performance** with optimized images and minimal JavaScript
- **SEO-optimized** with structured data and meta tags

## 🛠️ Tech Stack

### Core Framework
- **Astro 5.0** - Modern static site generator
  - Chosen for excellent static output, performance, and component ergonomics
  - Built-in GitHub Pages support with proper base path handling
  - Automatic sitemap generation
  - Zero JavaScript by default (progressive enhancement)

### Styling
- **Tailwind CSS 3.4** - Utility-first CSS framework
  - Custom design system with warm, professional color palette
  - Responsive breakpoints for mobile-first design
  - Consistent spacing and typography scales

### Additional Features
- TypeScript for type safety
- Sitemap generation for SEO
- Accessibility features (focus states, semantic HTML, ARIA labels)

## 🎨 Design System

### Color Palette
- **Primary Neutral**: Warm off-white (#F5F3F0)
- **Mid Neutral**: Soft gray (#E8E5E1)
- **Charcoal**: Deep text color (#2C2C2C)
- **Slate Deep**: Secondary text (#3A4347)
- **Sage**: Primary accent (#8B9B8E)
- **Clay**: Secondary accent (#A4877D)

### Typography
- **Headings**: Playfair Display (serif)
- **Body**: Inter (sans-serif)
- Clear typographic hierarchy with accessible contrast ratios

### Visual Tone
- Calm, grounded, relational, experiential
- Premium but warm - not corporate or clinical
- Editorial feel with generous white space

## 📁 Project Structure

```
charitySite/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions deployment
├── public/
│   ├── images/                 # All site images
│   │   ├── about/
│   │   ├── approach/
│   │   ├── contactFAQ/
│   │   ├── main/
│   │   └── services/
│   ├── robots.txt
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Footer.astro        # Site footer with links
│   │   └── Navigation.astro    # Responsive navigation
│   ├── layouts/
│   │   └── Layout.astro        # Base layout with SEO
│   └── pages/
│       ├── index.astro         # Home page
│       ├── about.astro         # About page
│       ├── services.astro      # Services page
│       ├── faq.astro           # FAQ & Fees page
│       └── contact.astro       # Contact page
├── astro.config.mjs            # Astro configuration
├── tailwind.config.mjs         # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js 20+ (recommended)
- npm or yarn package manager

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/spoonshuge/GroundworkCounseling.git
   cd GroundworkCounseling
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   The site will be available at `http://localhost:4321`

4. **Build for production**
   ```bash
   npm run build
   ```
   Output will be in the `dist/` directory

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 📄 Page Structure

### Home (`/`)
- Hero section with practice positioning
- "Two Promises" component (custom designed)
- Service overview cards with images
- Location & accessibility information
- Prominent CTAs for free consultation

### About (`/about`)
- Professional introduction
- Journey timeline (visual stepper)
- Areas of focus (grid layout)
- Experiential modalities overview
- Approach methodology

### Services (`/services`)
- Individual Therapy
- Intensives (1-4 day programs)
- Therapy Groups
- Experiential Consultation
- Professional Training
- Retreats & Workshops

### FAQ & Fees (`/faq`)
- Comprehensive FAQ section
- Pricing table (desktop and mobile-friendly)
- Insurance information
- Payment methods
- Location & accessibility details

### Contact (`/contact`)
- Contact form (mailto fallback)
- Contact information
- Office location with map link
- Accessibility notice
- "What to Expect" section

## 🌐 GitHub Pages Deployment

### Automatic Deployment

The site automatically deploys to GitHub Pages when changes are pushed to the `main` branch.

### GitHub Pages Setup

1. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Source: "GitHub Actions"

2. **Configure Base Path**
   The site is configured for the repository path:
   ```
   https://spoonshuge.github.io/GroundworkCounseling/
   ```

3. **Base Path Configuration**
   Already configured in `astro.config.mjs`:
   ```javascript
   export default defineConfig({
     site: 'https://spoonshuge.github.io',
     base: '/GroundworkCounseling',
   });
   ```

### Manual Deployment

If needed, you can manually trigger deployment:
1. Go to Actions tab in GitHub
2. Select "Deploy to GitHub Pages" workflow
3. Click "Run workflow"

## 🔧 Configuration

### Update Base URL
If deploying to a different repository, update `astro.config.mjs`:
```javascript
export default defineConfig({
  site: 'https://YOUR-USERNAME.github.io',
  base: '/YOUR-REPO-NAME',
});
```

### Update Contact Information
Edit contact details in:
- `src/pages/contact.astro` - Form and contact info
- `src/components/Footer.astro` - Footer address
- `src/layouts/Layout.astro` - JSON-LD schema

### Customize Colors
Modify the color palette in `tailwind.config.mjs`:
```javascript
colors: {
  'neutral-warm': '#F5F3F0',
  'sage': '#8B9B8E',
  // ... other colors
}
```

## ♿ Accessibility Features

- Semantic HTML5 elements throughout
- Logical heading hierarchy (h1 → h2 → h3)
- ARIA labels and landmarks
- Visible focus states with 2px outline
- Color contrast meets WCAG 2.1 AA standards
- `prefers-reduced-motion` support
- Alt text for all images
- Keyboard navigation support
- Mobile-friendly forms and navigation

## 🎯 Performance Optimizations

- Static site generation (no runtime JavaScript)
- Optimized image formats and sizes
- Minimal CSS (Tailwind purges unused styles)
- Lazy loading where appropriate
- Efficient asset bundling
- Fast page loads (target: Lighthouse 90+)

## 📊 SEO Features

- Unique title and meta description per page
- Open Graph tags for social sharing
- Twitter Card support
- Canonical URLs
- Sitemap.xml (auto-generated)
- robots.txt
- JSON-LD structured data (LocalBusiness schema)
- Semantic HTML for better crawling

## 🔒 Privacy & Security

- No tracking or analytics (privacy-first)
- No external API calls
- All assets served from same domain
- Contact form uses mailto (no data collection)
- HTTPS enforced via GitHub Pages

## 📝 Content Management

All content is sourced from `primarySource_formatted.md` and hard-coded into page components. To update content:

1. Edit the relevant `.astro` file in `src/pages/`
2. Commit and push changes
3. GitHub Actions will automatically rebuild and deploy

## 🐛 Troubleshooting

### Build Fails
- Ensure Node.js 20+ is installed
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check for TypeScript errors: `npm run astro check`

### Images Not Loading
- Verify image paths use the base URL: `/drivingRange/images/...`
- Ensure images are in the `public/images/` directory
- Check image file extensions match exactly

### 404 Errors on GitHub Pages
- Verify the base path in `astro.config.mjs` matches your repository name
- Wait a few minutes after deployment for DNS propagation
- Check GitHub Pages settings are correct

## 📈 Future Enhancements

Potential improvements for future versions:
- Contact form backend integration (Netlify Forms, Formspree, etc.)
- Blog section for therapy insights
- Client testimonials (with consent)
- Online booking system integration
- Accessibility widget
- Performance monitoring

## 📄 License

This project is private and proprietary. All rights reserved.

## 🙏 Acknowledgments

- Content sourced from `primarySource_formatted.md`
- Images provided in `public.zip`
- Built with [Astro](https://astro.build)
- Styled with [Tailwind CSS](https://tailwindcss.com)
- Fonts from [Google Fonts](https://fonts.google.com)

---

**Site URL**: https://spoonshuge.github.io/GroundworkCounseling/

**Last Updated**: January 2026
