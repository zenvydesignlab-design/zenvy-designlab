# Zenvy Agency Website

> **We Build Brands That Stand Out**

A premium, modern digital agency website built with React, featuring 3D graphics, smooth animations, and a comprehensive showcase of services, portfolio, and contact capabilities.

![Zenvy Desktop](https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=80)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Design System](#design-system)
- [Pages & Sections](#pages--sections)
- [3D Elements](#3d-elements)
- [Installation](#installation)
- [Development](#development)
- [Deployment](#deployment)
- [Performance Optimizations](#performance-optimizations)
- [Contact](#contact)

---

## 🎯 Overview

**Zenvy** is a full-featured digital agency website that showcases web development, content production, marketing, and AI integration services. The site features:

- **Hash-based routing** for seamless single-page navigation
- **3D WebGL scenes** using React Three Fiber
- **Dark/Light theme** with localStorage persistence
- **Responsive design** optimized for all devices
- **Form integration** with Formspree for contact inquiries
- **Smooth animations** powered by Framer Motion

---

## ✨ Features

### Core Features
- **Multi-page SPA**: Home, Services, Work, Process, Tools, About, Contact
- **3D Hero Scene**: Interactive particle system with floating geometric shapes
- **3D Tools Scene**: Technology visualization with animated wireframe objects
- **Work Carousel**: 3D card carousel with swipe/drag navigation
- **Testimonial Slider**: Infinite scrolling testimonial track
- **Theme Toggle**: Dark/Light mode with system preference detection
- **Contact Form**: Formspree integration with validation
- **WhatsApp Integration**: Direct contact via WhatsApp

### UI/UX Features
- **Glassmorphism Design**: Frosted glass effects with backdrop blur
- **Micro-interactions**: Hover effects, button animations, card tilts
- **Scroll Animations**: Parallax effects and reveal animations
- **Loading States**: Graceful fallbacks for 3D scenes
- **Error Boundaries**: Robust error handling for React and 3D components

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 19.1.1 | UI framework |
| **Vite** | 7.1.2 | Build tool & dev server |
| **Tailwind CSS** | 3.4.17 | Utility-first CSS |
| **Framer Motion** | 12.23.12 | Animation library |

### 3D Graphics
| Technology | Version | Purpose |
|------------|---------|---------|
| **Three.js** | 0.179.1 | 3D rendering engine |
| **React Three Fiber** | 9.6.1 | React renderer for Three.js |
| **React Three Drei** | 10.7.7 | Helper utilities for R3F |

### Integrations
| Service | Purpose |
|---------|---------|
| **Formspree** | Contact form backend |
| **EmailJS** | Email service integration |

### Build & Development
| Tool | Purpose |
|------|---------|
| **PostCSS** | CSS processing |
| **Autoprefixer** | CSS vendor prefixes |

---

## 📁 Project Structure

```
zenvy/
├── index.html                 # Entry HTML file
├── package.json               # Dependencies & scripts
├── vite.config.js             # Vite configuration
├── tailwind.config.js         # Tailwind CSS configuration
├── postcss.config.js          # PostCSS configuration
├── .gitignore                 # Git ignore rules
│
├── src/
│   ├── main.jsx               # Main React entry point (903 lines)
│   ├── styles.css             # Global styles & Tailwind
│   │
│   └── components/
│       ├── WorkCarousel.jsx   # 3D project carousel component
│       └── 3d/
│           ├── HeroScene.jsx      # Hero section 3D scene
│           ├── TechScene.jsx      # Tools page 3D scene
│           └── SceneWrapper.jsx   # WebGL wrapper with fallback
│
└── public/                    # Static assets (if any)
```

---

## 🎨 Design System

### Color Palette

| Color Name | Hex Code | Usage |
|------------|----------|-------|
| **Ink** | `#0d0f14` | Primary text, dark backgrounds |
| **Paper** | `#f7f8f4` | Light background |
| **Ember** | `#ff6b35` | Accent, CTAs, highlights |
| **Mint** | `#6ee7b7` | Success states, accents |
| **Aqua** | `#67e8f9` | Primary accent, 3D elements |
| **Violet** | `#9b87f5` | Secondary accent, 3D elements |

### Typography

| Element | Font Family | Weight |
|---------|-------------|--------|
| **Body** | Inter | Regular, Semibold |
| **Display/Headings** | Satoshi, Inter | Black (900) |

### Spacing & Layout

- **Section Padding**: `py-20 md:py-28` (80px mobile, 112px desktop)
- **Max Width**: `max-w-7xl` (1280px)
- **Border Radius**: Rounded-lg to rounded-[2.5rem] for cards
- **Shadows**: Custom `shadow-soft` and `shadow-glow` utilities

### Custom Components

| Component | Description |
|-----------|-------------|
| `.section` | Standard section spacing |
| `.section-eyebrow` | Uppercase accent label |
| `.section-title` | Large display heading |
| `.nav-link` | Navigation pill button |
| `.primary-cta` | Filled action button |
| `.secondary-cta` | Outlined action button |
| `.tilt-card` | Glassmorphism card with 3D transform |
| `.glass-panel` | Frosted glass container |
| `.field` | Form input styling |

---

## 📄 Pages & Sections

### 1. Home Page
The main landing page with multiple sections:

| Section | Description |
|---------|-------------|
| **Hero** | 3D scene, headline, CTAs, proof pills |
| **About Strip** | Brief value proposition |
| **Services Preview** | 5-column service cards |
| **Featured Work** | Interactive carousel showcase |
| **Industries** | Target market grid |
| **Why Choose** | 4 key differentiators |
| **Testimonials** | Infinite scrolling quotes |
| **Pricing** | 3-tier pricing cards |
| **Final CTA** | Contact prompt |

### 2. Services Page
Detailed breakdown of all services with icons and descriptions:
- Web & App Development
- Creative & Media Production
- Content & Social Media
- Marketing & Branding
- AI Integration & Solution

### 3. Work Page
Portfolio showcase with:
- Interactive carousel
- Sample projects grid
- Live client work section

### 4. Process Page
4-step methodology:
1. Discovery
2. Strategy
3. Execution
4. Delivery

### 5. Tools Page
Technology stack visualization with 3D scene and categorized tools:
- Frontend (React, Next.js, Tailwind, Framer Motion)
- Backend (Node.js, Express, REST APIs, Auth Systems)
- Databases (MySQL, MongoDB)
- Design (Figma, Adobe XD)
- Creative (Premiere Pro, After Effects, Photoshop)
- AI Integrations (Chatbots, NLP, Voice AI, RAG systems)

### 6. About Page
Company vision, mission, and founder information.

### 7. Contact Page
- Formspree contact form
- WhatsApp direct link
- Phone numbers
- Email address

---

## 🧊 3D Elements

### Hero Scene (`HeroScene.jsx`)
- **280 particles** floating in 3D space (aqua color)
- **3 geometric shapes** with wireframe materials:
  - Torus (ember/orange)
  - Icosahedron (mint/green)
  - Octahedron (violet/purple)
- **Interactive rotation** based on mouse position
- **Floating animation** with sine wave movement

### Tech Scene (`TechScene.jsx`)
- **4 floating chips** representing technology categories
- **Central torus knot** as focal point
- **Wireframe materials** with varying opacity
- **Gentle floating animation** for each element

### SceneWrapper
- **WebGL detection** with graceful fallback
- **Performance optimization**:
  - DPR clamping `[1, 1.5]`
  - `powerPreference: 'high-performance'`
  - Performance min threshold `0.35`
- **Error boundary** integration

### Performance Considerations
- **Reduced motion detection** via `prefers-reduced-motion`
- **Mobile detection** (disables 3D below 820px)
- **Hardware detection** (memory & CPU cores)
- **Lazy loading** with React Suspense

---

## 🚀 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/zenvydesignlab-design/zenvy-designlab.git
   cd zenvy
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables** (if needed)
   - Formspree form ID is hardcoded as `mykozyvz`
   - Update in `main.jsx` line 661 if needed

---

## 💻 Development

### Start Development Server
```bash
npm run dev
```
- Runs on `http://127.0.0.1:5173`
- Hot module replacement enabled
- Strict port mode disabled (tries other ports if busy)

### Build for Production
```bash
npm run build
```
- Creates optimized build in `dist/` folder
- Minification and code splitting enabled

### Preview Production Build
```bash
npm run preview
```
- Serves production build locally

---

## 🌐 Deployment

### Vercel (Recommended)
1. Connect GitHub repository
2. Deploy automatically on push
3. Environment variables in Vercel dashboard

### GitHub Pages
1. Build the project: `npm run build`
2. Deploy `dist/` folder to gh-pages branch
3. Update `vite.config.js` base path if needed

### Netlify
1. Connect repository
2. Build command: `npm run build`
3. Publish directory: `dist`

---

## ⚡ Performance Optimizations

### Code Splitting
- Lazy loading of 3D scenes with `React.lazy()`
- Suspense boundaries with custom loaders

### Asset Optimization
- Lazy loading images with `loading="lazy"`
- WebP/optimized image formats from Unsplash
- Minimal external dependencies

### Rendering Optimization
- `React.memo()` for 3D scene components
- Error boundaries prevent full app crashes
- CSS containment for 3D canvas elements

### Responsive 3D
- Automatic 3D disabling on mobile
- Reduced motion support
- Hardware capability detection

---

## 📞 Contact

**Zenvy Design Lab**
- **Founders**: Rohit & Riddhi
- **WhatsApp**: [+91 7397973352](https://wa.me/917397973352)
- **Phone**: +91 7397973352, +91 8652212671
- **Email**: [zenvy.designlab@gmail.com](mailto:zenvy.designlab@gmail.com)

---

## 📄 License

This project is proprietary. All rights reserved to Zenvy Design Lab.

---

## 🙏 Acknowledgments

- **Unsplash** for high-quality stock images
- **Vercel** for hosting and deployment
- **Formspree** for contact form backend
- **React Three Fiber** community for 3D tools

---

*Built with ❤️ by Zenvy Design Lab*