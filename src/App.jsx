import { motion, useReducedMotion } from 'motion/react'
import ThemeProvider from './theme/ThemeContext'
import SmoothScroll from './components/ui/SmoothScroll'
import ScrollProgress from './components/ui/ScrollProgress'
import CustomCursor from './components/ui/CustomCursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/ui/Marquee'
import Brand from './components/Brand'
import About from './components/About'
import Services from './components/Services'
import Projects from './components/Projects'
import Process from './components/Process'
import Why from './components/Why'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

export default function App() {
  const reduce = useReducedMotion()

  return (
    <ThemeProvider>
      <SmoothScroll>
        <ScrollProgress />
        <CustomCursor />
        <div className="noise" aria-hidden="true" />
        <motion.main
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <Navbar />
          <Hero />
          <Marquee />
          <Brand />
          <About />
          <Services />
          <Projects />
          <Process />
          <Why />
          <Contact />
        </motion.main>
        <Footer />
      </SmoothScroll>
    </ThemeProvider>
  )
}
