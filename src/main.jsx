import React, { Component, Suspense, lazy, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useScroll, useTransform } from 'framer-motion'
import './styles.css'
import WorkCarousel from './components/WorkCarousel.jsx'
import emailjs from '@emailjs/browser'

const HeroScene = lazy(() => import('./components/3d/HeroScene.jsx'))
const TechScene = lazy(() => import('./components/3d/TechScene.jsx'))

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error) {
    console.error(error)
  }

  render() {
    if (this.state.error) {
      return (
        <div className="grid min-h-screen place-items-center bg-paper p-6 text-ink dark:bg-ink dark:text-white">
          <div className="max-w-xl rounded-lg border border-black/10 bg-white/80 p-6 shadow-soft dark:border-white/10 dark:bg-white/10">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-ember">Zenvy render error</p>
            <h1 className="mt-3 text-3xl font-black">The app hit a runtime error.</h1>
            <p className="mt-3 text-sm leading-6 text-ink/70 dark:text-white/70">
              {this.state.error?.message || 'Check the browser console for details.'}
            </p>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    console.warn('3D scene disabled:', error)
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || null
    }

    return this.props.children
  }
}

const navItems = [
  { label: 'Home', path: 'home' },
  { label: 'Services', path: 'services' },
  { label: 'Work', path: 'work' },
  { label: 'Process', path: 'process' },
  { label: 'Tools', path: 'tools' },
  { label: 'About', path: 'about' },
  { label: 'Contact', path: 'contact' },
]

const services = [
  {
    title: 'Web & App Development',
    icon: '⌘',
    desc: 'Custom websites, cross-platform apps, and polished UI systems built to convert.',
    items: ['Website Design & Development', 'Application Development', 'UI/UX Design'],
  },
  {
    title: 'Creative & Media Production',
    icon: '◐',
    desc: 'Cinematic content, product visuals, editing, and media assets with brand gravity.',
    items: ['Video Editing & Post-Production', 'Professional Videography', 'Product Photography'],
  },
  {
    title: 'Content & Social Media',
    icon: '✦',
    desc: 'Scroll-stopping social systems, content calendars, and authentic UGC production.',
    items: ['Social Media Design & Content', 'UGC Content Creation'],
  },
  {
    title: 'Marketing & Branding',
    icon: '◈',
    desc: 'Integrated campaigns, brand positioning, and growth strategy for sharper demand.',
    items: ['Integrated Marketing Campaigns', 'Brand Strategy & Consulting'],
  },
  {
    title: 'AI Integration & Solution',
    icon: '⬡',
    desc: 'Chatbots, AI attendance, automations, and intelligent systems for leaner operations.',
    items: ['Chatbot Integration', 'AI Attendance', 'Automation Workflows'],
  },
]

const sampleProjects = [
  {
    title: 'Restaurant Website',
    description: 'Modern responsive website for a restaurant business with a polished dining experience.',
    tag: 'Website',
    link: 'https://rohit3576.github.io/resturant.ELYSIUM.restro/',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Cafe Website',
    description: 'Warm, modern cafe website designed to present the brand, menu, and ambience clearly.',
    tag: 'Website',
    link: 'https://rohit3576.github.io/auracafe.cf/',
    image:
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Hospital Website',
    description: 'Clean healthcare website built for trust, service discovery, and easy patient access.',
    tag: 'Website',
    link: 'https://hospital-health.vercel.app/',
    image:
      'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Gym Website',
    description: 'High-energy fitness website for showcasing programs, facilities, and member conversion.',
    tag: 'Website',
    link: 'https://rohit3576.github.io/ApexGym.fit/',
    image:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Restaurant Ordering App (Admin)',
    description: 'Full-stack ordering system with an admin dashboard for restaurant operations.',
    tag: 'App',
    link: 'https://restaurant-ordering-app-ten.vercel.app/admin',
    image:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80',
  },
]

const clientProjects = [
  {
    title: 'Yuvas Film Production',
    description: 'Creative portfolio website for a media production brand with a cinematic client presence.',
    tag: 'Client',
    link: 'https://yuvasfilmproduction.com/',
    image:
      'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Vibe Oracle Galaxy',
    description: 'Immersive live client website with a distinct visual identity and interactive brand feel.',
    tag: 'Client',
    link: 'https://rohit3576.github.io/Vibe-Oracle.galaxy/',
    image:
      'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=900&q=80',
  },
]

const projects = [...sampleProjects, ...clientProjects]

const tools = {
  Frontend: ['React', 'Next.js', 'Tailwind', 'Framer Motion'],
  Backend: ['Node.js', 'Express', 'REST APIs', 'Auth Systems'],
  Databases: ['MySQL', 'MongoDB'],
  Design: ['Figma', 'Adobe XD'],
  Creative: ['Premiere Pro', 'After Effects', 'Photoshop'],
  'AI Integrations & Solutions': [
    'AI Chatbots',
    'NLP systems',
    'Voice AI',
    'Recommendation engines',
    'RAG systems',
    'AI automation workflows',
  ],
}

function useHashRoute() {
  const [route, setRoute] = useState(() => window.location.hash.replace('#/', '') || 'home')

  useEffect(() => {
    const onHashChange = () => setRoute(window.location.hash.replace('#/', '') || 'home')
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return navItems.some((item) => item.path === route) ? route : 'home'
}

function useTheme() {
  const [dark, setDark] = useState(() => localStorage.getItem('zenvy-theme') !== 'light')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('zenvy-theme', dark ? 'dark' : 'light')
  }, [dark])

  return [dark, setDark]
}

function useReduced3D() {
  const [reduced, setReduced] = useState(true)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mobile = window.matchMedia('(max-width: 820px)')
    const lowMemory = navigator.deviceMemory && navigator.deviceMemory <= 4
    const lowCores = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4
    setReduced(media.matches || mobile.matches || lowMemory || lowCores)
  }, [])

  return reduced
}

function App() {
  const route = useHashRoute()
  const [dark, setDark] = useTheme()
  const reduced3D = useReduced3D()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [route])

  return (
    <div className="min-h-screen overflow-x-hidden bg-paper text-ink antialiased dark:bg-ink dark:text-white">
      <AmbientBackground />
      <Header dark={dark} setDark={setDark} route={route} />
      <main>
        {route === 'home' && <Home reduced3D={reduced3D} />}
        {route === 'services' && <ServicesPage />}
        {route === 'work' && <WorkPage />}
        {route === 'process' && <ProcessPage />}
        {route === 'tools' && <ToolsPage reduced3D={reduced3D} />}
        {route === 'about' && <AboutPage />}
        {route === 'contact' && <ContactPage />}
      </main>
      <Footer />
    </div>
  )
}

function Header({ dark, setDark, route }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 py-4">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full border border-black/10 bg-white/80 px-3 py-3 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-ink/80 sm:px-4">
        <a href="#/home" className="flex min-w-0 items-center gap-2 sm:gap-3" onClick={() => setOpen(false)}>
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ink text-sm font-black text-white dark:bg-white dark:text-ink sm:size-10">
            Z
          </span>
          <span className="min-w-0">
            <span className="block font-display text-lg font-black tracking-[0.16em]">ZENVY</span>
            <span className="block text-[9px] uppercase tracking-[0.24em] text-ink/60 dark:text-white/60 sm:text-[10px] sm:tracking-[0.3em]">
              Design Lab
            </span>
          </span>
        </a>
        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a key={item.path} className={`nav-link ${route === item.path ? 'nav-link-active' : ''}`} href={`#/${item.path}`}>
              {item.label}
            </a>
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button className="icon-button hidden min-[430px]:grid" aria-label="Toggle theme" onClick={() => setDark(!dark)}>
            {dark ? '☼' : '◑'}
          </button>
          <a className="hidden rounded-full bg-ink px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 dark:bg-white dark:text-ink sm:inline-flex" href="#/contact">
            Book a Call
          </a>
          <button className="icon-button lg:hidden" aria-label="Open menu" onClick={() => setOpen(!open)}>
            {open ? '×' : '☰'}
          </button>
        </div>
      </nav>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-3 grid max-w-7xl gap-2 rounded-lg border border-black/10 bg-white/90 p-4 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-ink/90 lg:hidden"
        >
          {navItems.map((item) => (
            <a key={item.path} className={`mobile-link ${route === item.path ? 'bg-ink text-white dark:bg-white dark:text-ink' : ''}`} href={`#/${item.path}`} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </motion.div>
      )}
    </header>
  )
}

function AmbientBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_18%,rgba(103,232,249,.18),transparent_28%),radial-gradient(circle_at_78%_8%,rgba(255,107,53,.14),transparent_26%),radial-gradient(circle_at_65%_82%,rgba(110,231,183,.16),transparent_30%)] dark:bg-[radial-gradient(circle_at_12%_18%,rgba(103,232,249,.12),transparent_30%),radial-gradient(circle_at_78%_8%,rgba(255,107,53,.12),transparent_28%),radial-gradient(circle_at_65%_82%,rgba(155,135,245,.12),transparent_30%)]" />
      <div className="absolute inset-0 bg-grid bg-[length:72px_72px] opacity-[0.04] dark:opacity-[0.09]" />
    </div>
  )
}

function Home({ reduced3D }) {
  return (
    <>
      <Hero reduced3D={reduced3D} />
      <AboutStrip />
      <ServicesPreview />
      <FeaturedWork />
      <Industries />
      <WhyChoose />
      <Testimonials />
      <Pricing />
      <FinalCta />
    </>
  )
}

function Hero({ reduced3D }) {
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 0.35], [0, 140])
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0.72])

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-4 pb-10 pt-28 md:pb-0">
      {!reduced3D && (
        <SceneErrorBoundary fallback={<div className="absolute inset-0 hero-fallback" aria-hidden="true" />}>
          <Suspense fallback={<div className="scene-loader hero-scene-loader" aria-hidden="true" />}>
            <HeroScene />
          </Suspense>
        </SceneErrorBoundary>
      )}
      {reduced3D && <div className="absolute inset-0 hero-fallback" />}
      <HeroDepthLayer />
      <motion.div style={{ y, opacity }} className="relative z-10 mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[1.08fr_.92fr] lg:items-center">
        <Reveal className="max-w-4xl">
          <div className="mb-6 inline-flex rounded-full border border-black/10 bg-white/60 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-ink/65 backdrop-blur-xl dark:border-white/10 dark:bg-white/10 dark:text-white/70">
            Zenvy by Rohit & Riddhi
          </div>
          <h1 className="max-w-[21rem] font-display text-4xl font-black leading-[1.02] min-[430px]:max-w-4xl min-[430px]:text-5xl md:text-7xl lg:text-8xl lg:leading-[0.95]">
            We Build Brands That Stand Out
          </h1>
          <p className="mt-7 max-w-2xl text-xl font-semibold leading-8 text-ink/70 dark:text-white/70 md:text-2xl">Web • Content • Growth</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a className="primary-cta" href="#/work">View Work</a>
            <a className="secondary-cta" href="#/contact">Book a Call</a>
          </div>
          <div className="mt-6 hidden max-w-2xl gap-3 min-[360px]:grid sm:grid-cols-3">
            {['Fast websites', 'Content systems', 'AI-ready growth'].map((item) => (
              <div key={item} className="hero-proof-pill">{item}</div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.18} className="hidden lg:block">
          <div className="glass-panel rotate-1 p-5 xl:p-6">
            <div className="aspect-[4/5] overflow-hidden rounded-lg">
              <img
                className="h-full w-full object-cover"
                src="https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=900&q=80"
                alt="Premium brand design workspace"
              />
            </div>
            <div className="-mt-16 ml-auto w-56 rounded-lg border border-white/25 bg-ink/85 p-5 text-white shadow-glow backdrop-blur-xl">
              <p className="text-4xl font-black">5x</p>
              <p className="text-sm text-white/70">Sharper digital presence across web, social, and campaigns.</p>
            </div>
          </div>
        </Reveal>
      </motion.div>
    </section>
  )
}

function HeroDepthLayer() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden" aria-hidden="true">
      <div className="hero-slab hero-slab-a" />
      <div className="hero-slab hero-slab-b" />
      <div className="hero-line-plane" />
    </div>
  )
}

function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function SectionHeader({ eyebrow, title, text }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-3xl text-center">
      <p className="section-eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {text && <p className="mt-4 text-lg text-ink/65 dark:text-white/65">{text}</p>}
    </Reveal>
  )
}

function AboutStrip() {
  return (
    <section className="section">
      <Reveal className="mx-auto max-w-5xl text-center">
        <p className="text-2xl font-semibold leading-relaxed text-ink/75 dark:text-white/75 md:text-4xl">
          We help businesses grow with powerful websites, engaging content, and creative strategies.
        </p>
      </Reveal>
    </section>
  )
}

function ServicesPreview() {
  return (
    <section className="section">
      <SectionHeader eyebrow="Services" title="Digital systems built for attention and action" />
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-5">
        {services.map((service, index) => (
          <Reveal key={service.title} delay={index * 0.04}>
            <ServiceCard service={service} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function ServiceCard({ service }) {
  return (
    <motion.article whileHover={{ y: -8, scale: 1.015, rotateX: 2, rotateY: -2 }} transition={{ duration: 0.22 }} className="tilt-card h-full">
      <span className="mb-6 grid size-12 place-items-center rounded-2xl bg-ink text-xl text-white dark:bg-white dark:text-ink">
        {service.icon}
      </span>
      <h3 className="text-xl font-black">{service.title}</h3>
      <p className="mt-3 text-sm leading-6 text-ink/70 dark:text-white/70">{service.desc}</p>
    </motion.article>
  )
}

function FeaturedWork() {
  return (
    <section className="section overflow-hidden">
      <SectionHeader eyebrow="Featured Work" title="Case-ready creative, engineered for results" />
      <WorkCarousel projects={projects} />
    </section>
  )
}

function ProjectGrid({ compact = false, items = projects }) {
  const visibleProjects = items.slice(0, compact ? 3 : items.length)

  return (
    <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
      {visibleProjects.map((project, index) => (
        <Reveal key={project.title} delay={index * 0.06}>
          <motion.article whileHover={{ y: -8, scale: 1.01 }} transition={{ duration: 0.22 }} className="group overflow-hidden rounded-lg border border-black/10 bg-white/80 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-white/10">
            <div className="aspect-[4/3] overflow-hidden">
              <img className="h-full w-full object-cover transition duration-700 group-hover:scale-110" src={project.image} alt={project.title} loading="lazy" />
            </div>
            <div className="flex h-full flex-col p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h3 className="text-2xl font-black">{project.title}</h3>
                <span className="rounded-full bg-mint/20 px-3 py-1 text-xs font-black uppercase tracking-[0.14em] text-ink dark:text-mint">{project.tag}</span>
              </div>
              <p className="mt-4 text-sm font-semibold leading-6 text-ink/65 dark:text-white/65">{project.description}</p>
              <a className="secondary-cta mt-6 w-full sm:w-fit" href={project.link} target="_blank" rel="noreferrer">
                View Live
              </a>
            </div>
          </motion.article>
        </Reveal>
      ))}
    </div>
  )
}

function Industries() {
  const industries = ['Clinics', 'Cafes', 'Fitness', 'Restaurants', 'Startups', 'Local Businesses']
  return (
    <section className="section">
      <SectionHeader eyebrow="Industries" title="Built for businesses ready to be remembered" />
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-3">
        {industries.map((industry, index) => (
          <Reveal key={industry} delay={index * 0.04}>
            <div className="rounded-lg border border-black/10 bg-white/70 p-6 text-center text-lg font-black shadow-soft backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-glow dark:border-white/10 dark:bg-white/10">
              {industry}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function WhyChoose() {
  const reasons = ['Modern Design', 'Fast Delivery', 'Result-Focused', 'End-to-End Service']
  return (
    <section className="section">
      <div className="mx-auto grid max-w-7xl gap-8 rounded-[2rem] border border-black/10 bg-ink p-8 text-white shadow-glow dark:border-white/10 dark:bg-white/10 md:p-12 lg:grid-cols-[.8fr_1.2fr]">
        <Reveal>
          <p className="section-eyebrow text-aqua">Why Choose Zenvy</p>
          <h2 className="text-4xl font-black md:text-6xl">Premium execution without the slow agency drag.</h2>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {reasons.map((reason, index) => (
            <Reveal key={reason} delay={index * 0.04}>
            <div className="rounded-lg border border-white/10 bg-white/10 p-6 transition hover:-translate-y-1 hover:bg-white/15">
                <span className="text-3xl font-black text-mint">0{index + 1}</span>
                <h3 className="mt-6 text-xl font-black">{reason}</h3>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  const quotes = [
    'Zenvy gave our brand the premium feeling we were missing and turned our site into a real sales asset.',
    'The content system finally made our social presence consistent, sharp, and easier to manage.',
    'Fast, strategic, and incredibly clear. The new funnel brought better leads within weeks.',
  ]

  return (
    <section className="section overflow-hidden">
      <SectionHeader eyebrow="Testimonials" title="What growth-focused teams say" />
      <div className="testimonial-track">
        {[...quotes, ...quotes].map((quote, index) => (
          <div key={`${quote}-${index}`} className="min-w-[300px] rounded-lg border border-black/10 bg-white/80 p-6 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-white/10 sm:min-w-[360px] md:min-w-[460px]">
            <p className="text-lg font-semibold leading-8">“{quote}”</p>
            <p className="mt-6 text-sm font-black uppercase tracking-[0.2em] text-ink/50 dark:text-white/50">Client Partner</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Pricing() {
  const plans = [
    ['Starter', 'Launch-ready digital presence', 'Website foundation', 'Brand visuals', 'Basic social kit'],
    ['Growth', 'Conversion and content engine', 'Website + campaigns', 'Content calendar', 'Lead strategy'],
    ['Premium', 'End-to-end scale system', 'Advanced web/app', 'AI integrations', 'Full creative engine'],
  ]

  return (
    <section className="section">
      <SectionHeader eyebrow="Pricing" title="Simple paths for different growth stages" />
      <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-3">
        {plans.map(([name, desc, ...features], index) => (
          <Reveal key={name} delay={index * 0.05}>
            <div className={`h-full rounded-lg border p-7 shadow-soft backdrop-blur-xl transition hover:-translate-y-2 ${index === 1 ? 'border-ember/50 bg-ink text-white dark:bg-white dark:text-ink' : 'border-black/10 bg-white/80 dark:border-white/10 dark:bg-white/10'}`}>
              <h3 className="text-3xl font-black">{name}</h3>
              <p className={`mt-3 ${index === 1 ? 'text-white/70 dark:text-ink/65' : 'text-ink/65 dark:text-white/65'}`}>{desc}</p>
              <div className="mt-8 space-y-3">
                {features.map((feature) => (
                  <p key={feature} className="rounded-lg border border-current/10 px-4 py-3 text-sm font-bold">✓ {feature}</p>
                ))}
              </div>
              <a href="#/contact" className={`mt-8 inline-flex rounded-full px-5 py-3 text-sm font-black ${index === 1 ? 'bg-white text-ink dark:bg-ink dark:text-white' : 'bg-ink text-white dark:bg-white dark:text-ink'}`}>
                Start with {name}
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function FinalCta() {
  return (
    <section className="section">
      <Reveal className="mx-auto max-w-6xl rounded-[2.5rem] border border-black/10 bg-white/70 p-8 text-center shadow-glow backdrop-blur-xl dark:border-white/10 dark:bg-white/10 md:p-14">
        <h2 className="text-4xl font-black md:text-7xl">Let’s Build Something Great</h2>
        <a className="primary-cta mt-8" href="#/contact">Contact / WhatsApp</a>
      </Reveal>
    </section>
  )
}

function PageHero({ eyebrow, title, text }) {
  return (
    <section className="px-4 pb-16 pt-36">
      <Reveal className="mx-auto max-w-5xl text-center">
        <p className="section-eyebrow">{eyebrow}</p>
        <h1 className="font-display text-5xl font-black leading-tight md:text-7xl">{title}</h1>
        {text && <p className="mx-auto mt-6 max-w-3xl text-lg text-ink/65 dark:text-white/65 md:text-xl">{text}</p>}
      </Reveal>
    </section>
  )
}

function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Services" title="End-to-end digital solutions" text="We offer end-to-end digital solutions to help brands grow, scale, and stand out." />
      <section className="section pt-0">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2">
          {services.map((service, index) => (
          <Reveal key={service.title} delay={index * 0.04}>
              <div className="tilt-card h-full">
                <div className="flex items-center gap-4">
                  <span className="grid size-12 place-items-center rounded-2xl bg-ink text-xl text-white dark:bg-white dark:text-ink">{service.icon}</span>
                  <h2 className="text-2xl font-black">{service.title}</h2>
                </div>
                <div className="mt-6 grid gap-3">
                  {service.items.map((item) => (
                    <p key={item} className="rounded-lg border border-black/10 bg-white/60 p-4 font-semibold leading-6 dark:border-white/10 dark:bg-white/5">{item}</p>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}

function WorkPage() {
  return (
    <>
      <PageHero eyebrow="Work" title="Project systems with measurable outcomes" text="Selected websites, apps, and live client work built with clean presentation and practical business value." />
      <section className="section overflow-hidden pt-0">
        <SectionHeader eyebrow="Portfolio" title="Interactive Showcase" />
        <WorkCarousel projects={projects} />
      </section>
      <section className="section pt-0">
        <SectionHeader eyebrow="Sample Projects" title="Website and app samples" />
        <ProjectGrid items={sampleProjects} />
      </section>
      <section className="section pt-0">
        <SectionHeader eyebrow="Live Client Work" title="Published client projects" />
        <ProjectGrid items={clientProjects} />
      </section>
    </>
  )
}

function ProcessPage() {
  const steps = ['Discovery', 'Strategy', 'Execution', 'Delivery']
  return (
    <>
      <PageHero eyebrow="Process" title="A clean path from idea to launch" />
      <section className="section pt-0">
        <div className="mx-auto max-w-5xl">
          {steps.map((step, index) => (
            <Reveal key={step} delay={index * 0.05}>
              <div className="relative border-l border-black/15 pb-12 pl-8 last:pb-0 dark:border-white/15">
                <span className="absolute -left-5 top-0 grid size-10 place-items-center rounded-full bg-ink text-sm font-black text-white dark:bg-white dark:text-ink">{index + 1}</span>
                <div className="rounded-lg border border-black/10 bg-white/80 p-7 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-white/10">
                  <h2 className="text-3xl font-black">{step}</h2>
                  <p className="mt-3 text-ink/65 dark:text-white/65">
                    {index === 0 && 'We clarify goals, audience, market position, constraints, and the highest-value opportunities.'}
                    {index === 1 && 'We map the creative direction, conversion flow, content system, and build priorities.'}
                    {index === 2 && 'We design, develop, produce, test, and refine with speed and precision.'}
                    {index === 3 && 'We launch cleanly, hand over the system, and guide next-stage optimization.'}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}

function ToolsPage({ reduced3D }) {
  return (
    <>
      <PageHero eyebrow="Tools & Technology" title="Technologies & Solutions We Use to Build Scalable Digital Products" />
      <section className="section overflow-hidden pt-0">
        {!reduced3D && (
          <SceneErrorBoundary fallback={<div className="tools-fallback" aria-hidden="true" />}>
            <Suspense fallback={<div className="scene-loader tools-scene-loader" aria-hidden="true" />}>
              <TechScene />
            </Suspense>
          </SceneErrorBoundary>
        )}
        {reduced3D && <div className="tools-fallback" aria-hidden="true" />}
        <div className="relative z-10 mx-auto grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-3">
          {Object.entries(tools).map(([group, items], index) => (
            <Reveal key={group} delay={index * 0.04}>
              <div className="tilt-card h-full">
                <h2 className="text-2xl font-black">{group}</h2>
                <div className="mt-5 flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span key={item} className="rounded-full border border-black/10 bg-white/60 px-4 py-2 text-sm font-bold dark:border-white/10 dark:bg-white/10">{item}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}

function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Zenvy" title="Creative growth systems for brands with ambition" text="Zenvy blends premium design, conversion strategy, content production, and modern technology into digital experiences that feel sharp and perform cleanly." />
      <section className="section pt-0">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-3">
          {[
            ['Vision', 'To make high-quality digital growth accessible to ambitious businesses that want to look established, move fast, and stand apart.'],
            ['Mission', 'To build websites, content, campaigns, and AI systems that create clarity, trust, and measurable momentum.'],
            ['Founders', 'Founded by Rohit & Riddhi, Zenvy is built around creative taste, practical execution, and long-term client growth.'],
          ].map(([title, text], index) => (
            <Reveal key={title} delay={index * 0.05}>
              <div className="tilt-card h-full">
                <h2 className="text-3xl font-black">{title}</h2>
                <p className="mt-4 leading-7 text-ink/65 dark:text-white/65">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    business: '',
    message: '',
  })
  const [status, setStatus] = useState({ type: '', message: '' }) // type: 'loading', 'success', 'error'
  const [showWhatsApp, setShowWhatsApp] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const validate = () => {
    if (!formData.name.trim()) return 'Name is required'
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) return 'Valid email is required'
    if (!formData.message.trim()) return 'Message is required'
    return null
  }

  const getWhatsAppLink = (data) => {
    const text = `*New Inquiry for Zenvy*\n\n*Name:* ${data.name}\n*Email:* ${data.email}\n*Business:* ${data.business || 'N/A'}\n*Message:* ${data.message}`
    return `https://wa.me/917397973352?text=${encodeURIComponent(text)}`
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const error = validate()
    if (error) {
      setStatus({ type: 'error', message: error })
      return
    }

    const currentData = { ...formData }
    setStatus({ type: 'loading', message: 'Sending inquiry...' })

    try {
      // EmailJS send: serviceID, templateID, data, publicKey
      await emailjs.send(
        'service_0n2qntm', // Replace with your Service ID
        'template_h1v0vbe', // Replace with your Template ID
        {
          name: currentData.name,
          email: currentData.email,
          business: currentData.business,
          message: currentData.message,
        },
        '0M8q9uD0ZzL8zZ-zH' // Replace with your Public Key
      )

      setStatus({ type: 'success', message: 'Inquiry sent successfully!' })
      setShowWhatsApp(true)
      setFormData({ name: '', email: '', business: '', message: '' })
    } catch (err) {
      console.error('EmailJS Error:', err)
      setStatus({ type: 'error', message: 'Email failed. Redirecting to WhatsApp...' })
      
      // Automatic fallback to WhatsApp
      setTimeout(() => {
        window.open(getWhatsAppLink(currentData), '_blank')
        setStatus({ type: 'error', message: 'Redirected to WhatsApp for fallback.' })
      }, 1500)
    }
  }

  return (
    <>
      <PageHero eyebrow="Contact" title="Tell us what you want to build" text="Start with a short brief. We’ll help shape it into the highest-impact digital move." />
      <section className="section pt-0">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1.1fr_.9fr]">
          <Reveal>
            <form onSubmit={handleSubmit} className="rounded-lg border border-black/10 bg-white/80 p-6 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-white/10">
              <div className="grid gap-4 md:grid-cols-2">
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="field"
                  placeholder="Name"
                  autoComplete="name"
                />
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="field"
                  placeholder="Email"
                  type="email"
                  autoComplete="email"
                />
              </div>
              <input
                name="business"
                value={formData.business}
                onChange={handleChange}
                className="field mt-4"
                placeholder="Business / Brand"
              />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="field mt-4 min-h-36 resize-none"
                placeholder="What do you want Zenvy to build?"
              />
              
              {status.message && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mt-4 text-sm font-bold ${status.type === 'error' ? 'text-ember' : 'text-mint'}`}
                >
                  {status.message}
                </motion.p>
              )}

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  className="primary-cta disabled:opacity-50 disabled:cursor-not-allowed"
                  type="submit"
                  disabled={status.type === 'loading'}
                >
                  {status.type === 'loading' ? 'Sending...' : 'Send Inquiry'}
                </button>
                
                {showWhatsApp && (
                  <motion.button
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    type="button"
                    onClick={() => window.open(getWhatsAppLink(formData), '_blank')}
                    className="secondary-cta flex items-center gap-2 border-mint/30 text-mint hover:bg-mint/5"
                  >
                    Continue on WhatsApp <span>→</span>
                  </motion.button>
                )}
              </div>
            </form>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="tilt-card h-full">
              <h2 className="text-3xl font-black">Contact Zenvy</h2>
              <p className="mt-3 text-sm font-bold uppercase tracking-[0.18em] text-ember">Available on WhatsApp</p>
              <div className="mt-6 space-y-4">
                <a className="contact-link" href="https://wa.me/917397973352" target="_blank" rel="noreferrer">
                  WhatsApp: +91 7397973352
                </a>
                <a className="contact-link" href="tel:+917397973352">
                  Call: +91 7397973352
                </a>
                <a className="contact-link" href="tel:+918652212671">
                  Call: +91 8652212671
                </a>
                <a className="contact-link" href="mailto:zenvy.designlab@gmail.com">
                  zenvy.designlab@gmail.com
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

function Footer() {
  return (
    <footer className="relative px-4 pb-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 rounded-lg border border-black/10 bg-white/60 p-6 text-sm text-ink/60 backdrop-blur-xl dark:border-white/10 dark:bg-white/10 dark:text-white/60 md:flex-row md:items-center md:justify-between">
        <p>© 2026 Zenvy. We Build Brands That Stand Out.</p>
        <p>Rohit & Riddhi</p>
      </div>
    </footer>
  )
}

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element #root was not found.')
}

createRoot(rootElement).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>,
)
