# Zenvy Agency Website — Complete Project Documentation

---

## Executive Summary

Zenvy is a premium digital agency website built with modern React architecture, featuring immersive 3D graphics, smooth animations, and a comprehensive showcase of services. The project demonstrates advanced frontend engineering with performance optimizations, responsive design, and seamless user experience across all devices.

**Project**: Zenvy Agency Website  
**Version**: 1.0.0  
**Repository**: https://github.com/zenvydesignlab-design/zenvy-designlab.git  
**Tech Stack**: React 19, Vite 7, Tailwind CSS 3, Three.js, Framer Motion  
**Status**: Production Ready

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Architecture & Structure](#architecture--structure)
3. [Technical Implementation](#technical-implementation)
4. [Design System](#design-system)
5. [User Experience Flow](#user-experience-flow)
6. [Features & Functionality](#features--functionality)
7. [3D Graphics Implementation](#3d-graphics-implementation)
8. [Performance Strategy](#performance-strategy)
9. [Development Workflow](#development-workflow)
10. [Deployment Guide](#deployment-guide)
11. [Maintenance & Support](#maintenance--support)

---

## 1. Project Overview

### 1.1 Purpose
Zenvy serves as a comprehensive digital presence for a creative agency offering web development, content production, marketing, and AI integration services. The website functions as both a portfolio showcase and a lead generation platform.

### 1.2 Target Audience
- Small to medium businesses seeking digital transformation
- Startups requiring comprehensive web and branding solutions
- Established businesses looking for AI integration and automation
- Creative professionals needing media production services

### 1.3 Core Objectives
- Showcase agency capabilities through interactive portfolio
- Generate qualified leads through contact forms and WhatsApp integration
- Demonstrate technical expertise through 3D graphics and animations
- Provide clear service information and pricing structure
- Establish brand authority in digital solutions

---

## 2. Architecture & Structure

### 2.1 Application Architecture

The project follows a **Single Page Application (SPA)** architecture with hash-based routing:

```
User Interaction → Hash Change → Route Detection → Component Render
```

**Key Architectural Decisions:**
- **Hash Routing**: Enables SPA navigation without server configuration
- **Component-Based**: Modular React components for maintainability
- **Lazy Loading**: 3D scenes loaded on demand to improve initial load time
- **Error Boundaries**: Graceful degradation for 3D rendering failures

### 2.2 File Structure

```
zenvy/
├── Configuration Files
│   ├── vite.config.js          # Build tool configuration
│   ├── tailwind.config.js      # Design system tokens
│   ├── postcss.config.js       # CSS processing pipeline
│   └── .gitignore              # Version control rules
│
├── Entry Points
│   ├── index.html              # HTML entry point
│   └── src/main.jsx            # React application root
│
├── Core Application (src/)
│   ├── main.jsx                # 903 lines - Main application logic
│   ├── styles.css              # Global styles and Tailwind
│   │
│   └── components/
│       ├── WorkCarousel.jsx    # Portfolio carousel component
│       └── 3d/                 # Three.js scene components
│           ├── HeroScene.jsx   # Hero section 3D visualization
│           ├── TechScene.jsx   # Tools page 3D visualization
│           └── SceneWrapper.jsx # WebGL abstraction layer
│
└── Dependencies
    └── package.json            # Project metadata and scripts
```

### 2.3 Component Hierarchy

```
App (Root)
├── ErrorBoundary (Error handling)
├── AmbientBackground (Visual effects)
├── Header (Navigation)
│   ├── Logo
│   ├── NavLinks (Desktop)
│   ├── MobileMenu (Mobile)
│   └── ThemeToggle
│
├── Main Content (Route-based)
│   ├── Home
│   │   ├── Hero (with 3D Scene)
│   │   ├── AboutStrip
│   │   ├── ServicesPreview
│   │   ├── FeaturedWork (Carousel)
│   │   ├── Industries
│   │   ├── WhyChoose
│   │   ├── Testimonials
│   │   ├── Pricing
│   │   └── FinalCta
│   │
│   ├── ServicesPage
│   ├── WorkPage
│   ├── ProcessPage
│   ├── ToolsPage (with 3D Scene)
│   ├── AboutPage
│   └── ContactPage
│
└── Footer
```

---

## 3. Technical Implementation

### 3.1 Routing System

**Implementation**: Hash-based routing using custom `useHashRoute()` hook

```javascript
// Route detection logic
const route = window.location.hash.replace('#/', '') || 'home'

// Navigation triggers hash change
<a href="#/services">Services</a>

// Component renders based on route
{route === 'services' && <ServicesPage />}
```

**Benefits:**
- No server configuration required
- Works with static hosting (GitHub Pages, Netlify)
- Browser back/forward navigation supported
- Bookmarkable URLs

### 3.2 Theme System

**Implementation**: CSS class-based dark mode with localStorage persistence

```javascript
const [dark, setDark] = useState(() => 
  localStorage.getItem('zenvy-theme') !== 'light'
)

useEffect(() => {
  document.documentElement.classList.toggle('dark', dark)
  localStorage.setItem('zenvy-theme', dark ? 'dark' : 'light')
}, [dark])
```

**Features:**
- System preference detection
- Persistent user choice
- Smooth transitions between themes
- CSS variable updates

### 3.3 Form Integration

**Service**: Formspree  
**Form ID**: `mykozyvz`  
**Features:**
- Client-side validation
- Success state handling
- Error display
- Loading states

```javascript
const [state, handleSubmit] = useForm('mykozyvz')

<form onSubmit={handleSubmit}>
  <input name="name" required />
  <input name="email" type="email" required />
  <textarea name="message" required />
  <button disabled={state.submitting}>Send</button>
</form>
```

### 3.4 Animation System

**Library**: Framer Motion  
**Animation Types:**
- **Scroll-triggered**: Reveal animations on viewport entry
- **Hover effects**: Card lifts, button interactions
- **Page transitions**: Smooth route changes
- **Continuous**: Floating 3D elements

```javascript
<motion.div
  initial={{ opacity: 0, y: 28 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.65 }}
>
  {children}
</motion.div>
```

---

## 4. Design System

### 4.1 Color Palette

The design system uses a carefully curated color palette that balances professionalism with creativity:

| Token | Value | Usage | Psychological Impact |
|-------|-------|-------|---------------------|
| `ink` | #0d0f14 | Primary text, dark backgrounds | Authority, sophistication |
| `paper` | #f7f8f4 | Light backgrounds | Cleanliness, clarity |
| `ember` | #ff6b35 | Primary accent, CTAs | Energy, action |
| `mint` | #6ee7b7 | Success states | Growth, positivity |
| `aqua` | #67e8f9 | Primary accent | Innovation, trust |
| `violet` | #9b87f5 | Secondary accent | Creativity, luxury |

**Color Strategy:**
- High contrast for readability (WCAG AA compliant)
- Warm accents (ember) for CTAs to drive action
- Cool accents (aqua, mint) for trust and innovation
- Neutral base (ink, paper) for professionalism

### 4.2 Typography

**Font Stack:**
- **Primary**: Inter (Google Fonts)
- **Display**: Satoshi (fallback: Inter)

**Hierarchy:**
```
H1: 4xl-8xl (2.25rem - 6rem) - Hero headlines
H2: 4xl-6xl (2.25rem - 3.75rem) - Section titles
H3: 2xl-3xl (1.5rem - 1.875rem) - Card titles
Body: base-xl (1rem - 1.25rem) - Paragraphs
Small: xs-sm (0.75rem - 0.875rem) - Labels, captions
```

**Font Weights:**
- Black (900): Headlines, emphasis
- Bold (700): Subheadings, buttons
- Semibold (600): Body text emphasis
- Regular (400): Body text

### 4.3 Spacing System

Based on Tailwind's default scale:

```
1 = 0.25rem (4px)
2 = 0.5rem (8px)
3 = 0.75rem (12px)
4 = 1rem (16px)
5 = 1.25rem (20px)
6 = 1.5rem (24px)
8 = 2rem (32px)
10 = 2.5rem (40px)
12 = 3rem (48px)
16 = 4rem (64px)
20 = 5rem (80px)
28 = 7rem (112px)
```

**Section Spacing:**
- Mobile: `py-20` (80px)
- Desktop: `md:py-28` (112px)

### 4.4 Component Library

**Buttons:**
- `.primary-cta`: Filled, high emphasis
- `.secondary-cta`: Outlined, medium emphasis
- `.icon-button`: Icon-only, circular

**Cards:**
- `.tilt-card`: Glassmorphism with 3D hover
- `.glass-panel`: Frosted glass container
- `.field`: Form input styling

**Navigation:**
- `.nav-link`: Desktop navigation pill
- `.mobile-link`: Mobile menu item
- `.section-eyebrow`: Category label

---

## 5. User Experience Flow

### 5.1 Primary User Journey

```
Landing (Home)
    ↓
Hero Section → Value Proposition
    ↓
Services Preview → Interest Generation
    ↓
Featured Work → Credibility Building
    ↓
Testimonials → Trust Establishment
    ↓
Pricing → Qualification
    ↓
Contact → Conversion
```

### 5.2 Navigation Patterns

**Desktop Navigation:**
- Fixed header with glassmorphism effect
- Active state highlighting
- "Book a Call" CTA button
- Theme toggle

**Mobile Navigation:**
- Hamburger menu
- Full-screen overlay
- Touch-optimized links
- Simplified hierarchy

### 5.3 Interaction Design

**Micro-interactions:**
- Button hover: Lift effect with shadow
- Card hover: 3D tilt transformation
- Link hover: Background color transition
- Form focus: Border color accent

**Macro-interactions:**
- Page transitions: Smooth scroll to top
- Route changes: Fade transitions
- Theme toggle: Instant color swap
- Form submission: Loading → Success state

---

## 6. Features & Functionality

### 6.1 Home Page Sections

**Hero Section:**
- 3D particle system with geometric shapes
- Main value proposition headline
- Dual CTAs (View Work, Book a Call)
- Proof pills (Fast websites, Content systems, AI-ready growth)
- Parallax scroll effect

**Services Preview:**
- 5-column grid of service cards
- Icon + title + description format
- Hover animation (lift + scale)
- Links to full services page

**Featured Work:**
- Interactive 3D carousel
- Project cards with images
- Click-through to live sites
- Navigation controls + indicators

**Industries:**
- Target market showcase
- 6 industry categories
- Hover effects
- Clear visual hierarchy

**Why Choose:**
- 4 key differentiators
- Dark background section
- Numbered items
- Benefit-focused copy

**Testimonials:**
- Infinite scrolling track
- Client quotes
- Hover to pause animation
- Glassmorphism cards

**Pricing:**
- 3-tier structure (Starter, Growth, Premium)
- Feature comparison
- Highlighted middle tier
- CTA buttons

**Final CTA:**
- Large rounded container
- Bold headline
- Primary action button

### 6.2 Dedicated Pages

**Services Page:**
- Detailed service breakdown
- Icon + title + itemized lists
- 2-column responsive grid

**Work Page:**
- Carousel showcase
- Sample projects grid
- Client work section
- External links

**Process Page:**
- 4-step methodology
- Vertical timeline
- Numbered steps
- Detailed descriptions

**Tools Page:**
- 3D technology visualization
- Categorized tool lists
- 3-column grid
- Interactive elements

**About Page:**
- Vision, Mission, Founders
- 3-column layout
- Company philosophy
- Team introduction

**Contact Page:**
- Formspree form
- Contact information
- WhatsApp integration
- Success state handling

---

## 7. 3D Graphics Implementation

### 7.1 Technology Stack

**Three.js Ecosystem:**
- **Three.js** (v0.179.1): Core 3D rendering engine
- **React Three Fiber** (v9.6.1): React renderer for Three.js
- **React Three Drei** (v10.7.7): Helper utilities and abstractions

### 7.2 Hero Scene Details

**Components:**
- **Particles**: 280 points in aqua color (#67e8f9)
- **Torus**: Orange wireframe (#ff6b35), rotation [0.45, 0.2, -0.28]
- **Icosahedron**: Green wireframe (#6ee7b7), rotation [0.24, -0.34, 0.18]
- **Octahedron**: Violet wireframe (#9b87f5), rotation [0.4, 0.3, 0.1]

**Animation:**
- Mouse tracking: Rotation follows cursor
- Floating: Sine wave vertical movement
- Individual float: Different speeds and intensities

**Camera:**
- Position: [0, 0, 8.4]
- FOV: 52 degrees
- DPR: [1, 1.5] (performance optimization)

### 7.3 Tech Scene Details

**Components:**
- **4 Floating Chips**: Different geometries and colors
- **Central Torus Knot**: Aqua wireframe, focal point

**Animation:**
- Individual floating with varying speeds
- Gentle rotation
- Different float intensities

**Camera:**
- Position: [0, 0, 6.2]
- FOV: 48 degrees

### 7.4 Performance Optimizations

**WebGL Detection:**
```javascript
function hasWebGL() {
  const canvas = document.createElement('canvas')
  return Boolean(canvas.getContext('webgl2') || 
                 canvas.getContext('webgl'))
}
```

**Device Capability Detection:**
- Reduced motion preference
- Mobile viewport detection (< 820px)
- Device memory check (≤ 4GB)
- CPU cores check (≤ 4 cores)

**Rendering Optimizations:**
- DPR clamping to 1.5 maximum
- Power preference: high-performance
- Performance min threshold: 0.35
- Frustum culling for particles
- React.memo() for scene components

**Fallback Strategy:**
- Error boundaries catch rendering errors
- Graceful degradation to CSS animations
- Loading states during initialization
- WebGL support check before rendering

---

## 8. Performance Strategy

### 8.1 Loading Performance

**Code Splitting:**
- 3D scenes lazy-loaded with React.lazy()
- Suspense boundaries with custom loaders
- Route-based code splitting

**Asset Optimization:**
- Images from Unsplash with auto-format
- Lazy loading for below-fold images
- Minimal external dependencies
- Tree shaking for unused code

### 8.2 Runtime Performance

**Rendering:**
- React.memo() for expensive components
- CSS containment for 3D canvas
- will-change for animated elements
- GPU acceleration for transforms

**Memory Management:**
- Proper cleanup in useEffect
- Event listener removal
- Three.js disposal
- No memory leaks in animations

### 8.3 Network Performance

**Bundle Size:**
- Vite optimization and minification
- Compression with gzip/brotli
- CDN for common dependencies
- Minimal polyfills

**Caching Strategy:**
- Static asset caching
- Service worker ready
- Cache-control headers
- ETag validation

---

## 9. Development Workflow

### 9.1 Getting Started

**Prerequisites:**
- Node.js 18 or higher
- npm or yarn package manager
- Git for version control

**Installation:**
```bash
# Clone repository
git clone https://github.com/zenvydesignlab-design/zenvy-designlab.git
cd zenvy

# Install dependencies
npm install

# Start development server
npm run dev
```

### 9.2 Development Commands

```bash
# Start development server (hot reload)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### 9.3 Development Server

**Configuration:**
- Host: 127.0.0.1 (localhost)
- Port: 5173 (auto-fallback if busy)
- HMR: Enabled for instant updates
- CORS: Enabled for API calls

### 9.4 Code Organization

**Component Structure:**
```javascript
// 1. Imports
import React, { useState } from 'react'
import { motion } from 'framer-motion'

// 2. Constants/Data
const DATA = [...]

// 3. Helper functions
function helper() {}

// 4. Sub-components
function SubComponent() {}

// 5. Main component
export default function Component() {
  // Hooks
  // Event handlers
  // Render
}
```

### 9.5 Styling Approach

**Tailwind CSS:**
- Utility-first approach
- Custom utilities in styles.css
- Component classes for complex patterns
- Dark mode with class strategy

**Custom CSS:**
- 3D scene styles
- Animation keyframes
- Component-specific styles
- Responsive breakpoints

---

## 10. Deployment Guide

### 10.1 Build Process

**Production Build:**
```bash
npm run build
```

**Output:**
- `dist/` folder with optimized assets
- Minified JavaScript bundles
- Optimized CSS with PurgeCSS
- Compressed images

### 10.2 Vercel Deployment (Recommended)

**Steps:**
1. Push code to GitHub
2. Import project in Vercel dashboard
3. Configure environment variables
4. Deploy automatically on push

**Benefits:**
- Automatic HTTPS
- Global CDN
- Preview deployments
- Analytics integration

### 10.3 GitHub Pages Deployment

**Steps:**
```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts
"deploy": "npm run build && gh-pages -d dist"

# Deploy
npm run deploy
```

**Configuration:**
- Update `vite.config.js` base path
- Enable GitHub Pages in repository settings
- Custom domain support

### 10.4 Netlify Deployment

**Steps:**
1. Connect GitHub repository
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Configure environment variables

**Features:**
- Form handling (alternative to Formspree)
- Serverless functions
- Split testing
- Rollback capability

### 10.5 Environment Configuration

**Required Variables:**
- Formspree Form ID: `mykozyvz` (update if needed)
- WhatsApp number: `917397973352`
- Email: `zenvy.designlab@gmail.com`

**Optional Variables:**
- Google Analytics ID
- Custom domain
- API endpoints

---

## 11. Maintenance & Support

### 11.1 Content Updates

**Easy Updates:**
- Service descriptions in `main.jsx` (services array)
- Project portfolio in `main.jsx` (projects array)
- Contact information in ContactPage component
- Testimonials in Testimonials component

**Image Updates:**
- Unsplash URLs in project data
- Replace with optimized images
- Maintain aspect ratios

### 11.2 Performance Monitoring

**Metrics to Track:**
- Page load time (target: < 3s)
- First Contentful Paint (target: < 1.5s)
- Time to Interactive (target: < 3.5s)
- Lighthouse score (target: > 90)

**Tools:**
- Google PageSpeed Insights
- WebPageTest
- Lighthouse CI
- Vercel Analytics

### 11.3 Browser Support

**Supported Browsers:**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Graceful Degradation:**
- 3D scenes fallback to CSS animations
- Modern CSS with fallbacks
- Progressive enhancement approach

### 11.4 Troubleshooting

**Common Issues:**

1. **3D scenes not loading:**
   - Check WebGL support
   - Verify device capability detection
   - Check browser console for errors

2. **Form not submitting:**
   - Verify Formspree form ID
   - Check network connectivity
   - Review Formspree dashboard

3. **Build failures:**
   - Clear node_modules and reinstall
   - Check Node.js version
   - Review build logs

### 11.5 Future Enhancements

**Potential Features:**
- Blog section with CMS integration
- Case study detailed pages
- Client testimonial videos
- Live chat integration
- Multi-language support
- Advanced analytics dashboard

**Technical Improvements:**
- TypeScript migration
- Unit testing with Vitest
- E2E testing with Playwright
- Storybook for component documentation
- CI/CD pipeline automation

---

## Contact Information

**Zenvy Design Lab**  
**Founders**: Rohit & Riddhi  
**WhatsApp**: +91 7397973352  
**Phone**: +91 7397973352, +91 8652212671  
**Email**: zenvy.designlab@gmail.com  
**Website**: https://github.com/zenvydesignlab-design/zenvy-designlab

---

*This documentation was generated on May 3, 2026.  
For the most current information, please refer to the live repository.*