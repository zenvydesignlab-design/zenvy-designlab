import React, { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const WorkCarousel = ({ projects }) => {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(0)
  const containerRef = useRef(null)

  const handleNext = () => {
    setDirection(1)
    setIndex((prev) => (prev + 1) % projects.length)
  }

  const handlePrev = () => {
    setDirection(-1)
    setIndex((prev) => (prev - 1 + projects.length) % projects.length)
  }

  const getCardIndex = (offset) => {
    return (index + offset + projects.length) % projects.length
  }

  // Animation variants for the cards
  const cardVariants = {
    center: {
      zIndex: 10,
      x: 0,
      scale: 1,
      rotateY: 0,
      opacity: 1,
      filter: 'blur(0px)',
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
    left: {
      zIndex: 5,
      x: '-60%',
      scale: 0.85,
      rotateY: 25,
      opacity: 0.6,
      filter: 'blur(2px)',
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
    right: {
      zIndex: 5,
      x: '60%',
      scale: 0.85,
      rotateY: -25,
      opacity: 0.6,
      filter: 'blur(2px)',
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
    hiddenLeft: {
      zIndex: 1,
      x: '-100%',
      scale: 0.7,
      rotateY: 45,
      opacity: 0,
      filter: 'blur(4px)',
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
    hiddenRight: {
      zIndex: 1,
      x: '100%',
      scale: 0.7,
      rotateY: -45,
      opacity: 0,
      filter: 'blur(4px)',
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  }

  // Determine the status of each card based on its relative index to the current active index
  const getVariant = (cardIdx) => {
    const diff = (cardIdx - index + projects.length) % projects.length
    if (diff === 0) return 'center'
    if (diff === 1 || (index === projects.length - 1 && cardIdx === 0)) return 'right'
    if (diff === projects.length - 1 || (index === 0 && cardIdx === projects.length - 1)) return 'left'
    if (diff > 1 && diff <= projects.length / 2) return 'hiddenRight'
    return 'hiddenLeft'
  }

  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden py-20" ref={containerRef}>
      <div className="relative flex h-[450px] w-full max-w-5xl items-center justify-center perspective-1000">
        <AnimatePresence initial={false} mode="popLayout">
          {projects.map((project, i) => {
            const variant = getVariant(i)
            return (
              <motion.div
                key={project.title}
                variants={cardVariants}
                animate={variant}
                initial={direction > 0 ? 'hiddenRight' : 'hiddenLeft'}
                exit={direction > 0 ? 'hiddenLeft' : 'hiddenRight'}
                className="absolute w-[300px] sm:w-[400px] cursor-pointer"
                onClick={() => {
                  if (variant === 'left') handlePrev()
                  if (variant === 'right') handleNext()
                }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -50) handleNext()
                  else if (info.offset.x > 50) handlePrev()
                }}
              >
                <div 
                  className="group relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/20 bg-white/10 shadow-2xl backdrop-blur-md dark:bg-black/20"
                  onClick={(e) => {
                    if (variant === 'center' && window.innerWidth < 1024) {
                      window.open(project.link, '_blank', 'noopener,noreferrer')
                    }
                  }}
                >
                  {/* Project Image */}
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />
                  
                  {/* Content */}
                  <div className="absolute bottom-0 left-0 w-full p-8 text-white">
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      <div className="mb-3 inline-block rounded-full bg-white/20 px-3 py-1 text-[10px] font-black uppercase tracking-widest backdrop-blur-md">
                        {project.tag}
                      </div>
                      <h3 className="mb-2 text-2xl font-black leading-tight sm:text-3xl">
                        {project.title}
                      </h3>
                      {project.descriptor && (
                        <p className="mb-3 text-[10px] font-black uppercase tracking-widest text-ember">
                          {project.descriptor}
                        </p>
                      )}
                      <p className="line-clamp-2 text-sm font-medium text-white/70">
                        {project.description}
                      </p>
                      
                      <motion.a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative z-30 mt-6 inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-white/90 transition-colors hover:text-white"
                        whileHover={{ x: 5 }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        View Project <span>→</span>
                      </motion.a>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>

      {/* Navigation Controls */}
      <div className="mt-12 flex items-center gap-6">
        <button
          onClick={handlePrev}
          className="grid size-12 place-items-center rounded-full border border-black/10 bg-white/50 text-xl shadow-soft transition-all hover:bg-white hover:shadow-glow dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
          aria-label="Previous project"
        >
          ←
        </button>
        <div className="flex gap-2">
          {projects.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? 'w-8 bg-ink dark:bg-white' : 'w-2 bg-ink/20 dark:bg-white/20'
              }`}
            />
          ))}
        </div>
        <button
          onClick={handleNext}
          className="grid size-12 place-items-center rounded-full border border-black/10 bg-white/50 text-xl shadow-soft transition-all hover:bg-white hover:shadow-glow dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
          aria-label="Next project"
        >
          →
        </button>
      </div>
    </div>
  )
}

export default WorkCarousel
