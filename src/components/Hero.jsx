import { motion } from 'framer-motion'

function Hero() {
  return (
    <section id="home" className="hero">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <p className="intro">Hello, I’m</p>
        <h1>Nia Maray</h1>
        <h2>Digital Media Specialist</h2>
        <p>
          I create digital experiences through web design, social platforms,
          graphics, and content strategy.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn primary">View Projects</a>
          <a href="#contact" className="btn secondary">Contact Me</a>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero