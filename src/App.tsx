import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import { Loader } from './components/Loader'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Education } from './sections/Education'
import { Experience } from './sections/Experience'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-accent to-accent-2"
    />
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)
  const finishLoading = useCallback(() => setLoading(false), [])

  // The page content mounts after the loader, so honour a #section in the URL afterwards
  useEffect(() => {
    if (loading || !window.location.hash) return
    const id = decodeURIComponent(window.location.hash.slice(1))
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
  }, [loading])

  return (
    // Respect the visitor's "reduce motion" OS setting for every animation
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <Loader key="loader" onDone={finishLoading} />}</AnimatePresence>

      {/* Content mounts as the loader's curtain lifts, so the hero entrance plays underneath it */}
      {!loading && (
        <>
          <ScrollProgress />
          <Navbar />
          <main id="main" className="overflow-x-clip">
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Education />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </MotionConfig>
  )
}
