import { useState, useEffect, useRef } from 'react'
import { Menu, X, ArrowRight, Layout, Camera, PenTool, Code, Monitor, Smartphone, Mail, MapPin, Phone } from 'lucide-react'
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion'

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] }
  }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3
    }
  }
}

const scaleIn = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.5, ease: "backOut" }
  }
}

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    const mouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })

      // Check if hovering over a clickable element
      const target = e.target;
      const isClickable = target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button');
      setHovering(!!isClickable);
    }
    window.addEventListener("mousemove", mouseMove)
    return () => window.removeEventListener("mousemove", mouseMove)
  }, [])

  const variants = {
    default: {
      x: mousePosition.x - 4,
      y: mousePosition.y - 4,
      backgroundColor: "var(--color-text)"
    },
    hover: {
      x: mousePosition.x - 4,
      y: mousePosition.y - 4,
      backgroundColor: "var(--color-primary)",
      scale: 1.5
    }
  }

  const outlineVariants = {
    default: {
      x: mousePosition.x - 20,
      y: mousePosition.y - 20,
      height: 40,
      width: 40,
      border: '2px solid var(--color-text)',
      backgroundColor: "transparent"
    },
    hover: {
      x: mousePosition.x - 30,
      y: mousePosition.y - 30,
      height: 60,
      width: 60,
      border: '2px solid var(--color-primary)',
      backgroundColor: "rgba(255, 77, 77, 0.1)"
    }
  }

  return (
    <>
      <motion.div
        className="cursor-dot"
        variants={variants}
        animate={hovering ? "hover" : "default"}
        transition={{ type: "tween", ease: "backOut", duration: 0.1 }}
        style={{ position: 'fixed', top: 0, left: 0, pointerEvents: 'none', borderRadius: '50%', zIndex: 9999 }}
      />
      <motion.div
        className="cursor-outline"
        variants={outlineVariants}
        animate={hovering ? "hover" : "default"}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
        style={{ position: 'fixed', top: 0, left: 0, pointerEvents: 'none', borderRadius: '50%', zIndex: 9998 }}
      />
    </>
  )
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="app" style={{ cursor: 'none' }}> {/* Hide default cursor here if possible, or via CSS */}
      <CustomCursor />
      <div className="grid-overlay"></div>
      <div className="noise-overlay"></div>

      {/* Scroll Progress Bar */}
      <motion.div
        className="progress-bar"
        style={{
          scaleX,
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '5px',
          background: 'var(--color-primary)',
          transformOrigin: '0%',
          zIndex: 1000
        }}
      />

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          background: 'var(--color-bg)',
          borderBottom: 'var(--border)',
          zIndex: 100,
          padding: '1rem 0'
        }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
            <div style={{ width: '20px', height: '20px', background: 'var(--color-primary)', border: '2px solid black' }}></div>
            CODEXBLAZE
          </motion.div>

          <div className="desktop-menu" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            {['Home', 'Services', 'Portfolio', 'Blog'].map((item, i) => (
              <motion.a
                href={`#${item.toLowerCase()}`}
                key={item}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                whileHover={{ y: -3, color: 'var(--color-primary)' }}
                style={{
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  borderBottom: '2px solid transparent',
                  position: 'relative'
                }}
              >
                {item}
                <motion.span
                  style={{
                    position: 'absolute', bottom: -5, left: 0, width: '100%', height: '2px', background: 'black'
                  }}
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.2 }}
                />
              </motion.a>
            ))}
            <motion.a
              href="#contact"
              className="neo-btn"
              whileHover={{ x: 5, y: 5, boxShadow: '2px 2px 0px 0px var(--color-text)' }}
              whileTap={{ x: 8, y: 8, boxShadow: '0px 0px 0px 0px var(--color-text)' }}
              style={{ padding: '0.5rem 1.5rem', fontSize: '1rem' }}
            >
              Let's Talk
            </motion.a>
          </div>

          <button
            className="mobile-toggle"
            style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="mobile-menu-overlay"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
          >
            {['Home', 'Services', 'Portfolio', 'Blog'].map((item, i) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsMenuOpen(false)}
                style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', fontWeight: 700, textTransform: 'uppercase' }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + (i * 0.1) }}
                whileHover={{ scale: 1.1, color: 'var(--color-primary)' }}
              >
                {item}
              </motion.a>
            ))}
            <motion.a
              href="#contact"
              onClick={() => setIsMenuOpen(false)}
              className="neo-btn"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              style={{ marginTop: '2rem', fontSize: '1.5rem', width: '100%', textAlign: 'center' }}
            >
              Let's Talk
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <header id="home" className="container section-padding" style={{ marginTop: '60px', minHeight: '90vh', display: 'flex', alignItems: 'center' }}>
        <motion.div
          style={{ maxWidth: '800px' }}
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.div
            variants={fadeInUp}
            style={{
              display: 'inline-block',
              background: 'var(--color-secondary)',
              color: 'white',
              padding: '0.5rem 1rem',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              marginBottom: '1rem',
              border: 'var(--border)',
              boxShadow: 'var(--shadow-hover)'
            }}>
            WELCOME TO THE FUTURE
          </motion.div>
          <div className="overflow-hidden">
            <motion.h1 style={{ lineHeight: 1 }} variants={fadeInUp}>
              WE CREATE <motion.span
                animate={{ color: ['#FF4D4D', '#5D5DFF', '#F8E71C', '#FF4D4D'] }}
                transition={{ duration: 4, repeat: Infinity }}
              >AMAZING</motion.span> DIGITAL <span style={{ textDecoration: 'underline', textDecorationThickness: '5px', textDecorationColor: 'var(--color-accent)' }}>IDENTITIES</span>.
            </motion.h1>
          </div>
          <motion.p variants={fadeInUp} style={{ fontSize: '1.25rem', margin: '2rem 0', maxWidth: '600px' }}>
            Codexblaze is a digital agency that works smart to deliver top-notch UI/UX, web design, and creative solutions. We don't just build websites; we build experiences.
          </motion.p>
          <motion.div variants={fadeInUp} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <motion.a
              href="#contact"
              className="neo-btn primary"
              whileHover={{ scale: 1.05, rotate: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Start a Project <ArrowRight style={{ display: 'inline', verticalAlign: 'middle' }} />
            </motion.a>
            <motion.a
              href="#portfolio"
              className="neo-btn"
              style={{ background: 'white' }}
              whileHover={{ scale: 1.05, rotate: 2 }}
              whileTap={{ scale: 0.95 }}
            >
              View Work
            </motion.a>
          </motion.div>
        </motion.div>
      </header>

      {/* Marquee */}
      <div className="marquee-container" onMouseEnter={(e) => {
        // Can define pause logic via Animation Play State if accessed via ref, 
        // but CSS hover is handled in CSS typically for marquee.
      }}>
        <div className="marquee-content">
          WEB DESIGN • UI/UX • BRANDING • PHOTOGRAPHY • DEVELOPMENT • STRATEGY • WEB DESIGN • UI/UX • BRANDING • PHOTOGRAPHY • DEVELOPMENT • STRATEGY •
        </div>
      </div>

      {/* Services Section */}
      <section id="services" className="section-padding" style={{ background: 'white', borderBottom: 'var(--border)' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: '3rem' }}
          >
            <h2>Our Services</h2>
            <p style={{ maxWidth: '400px', textAlign: 'right' }}>Comprehensive digital solutions tailored to your unique brand needs.</p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {[
              { icon: <Monitor size={48} />, title: 'Web Design', desc: 'Custom, responsive websites that tell your story and drive conversions.' },
              { icon: <PenTool size={48} />, title: 'UI/UX Design', desc: 'User-centric interfaces designed for optimal engagement and usability.' },
              { icon: <Camera size={48} />, title: 'Photography', desc: 'High-quality visual assets to elevate your brand aesthetic.' },
              { icon: <Layout size={48} />, title: 'Wireframing', desc: 'Structural blueprints to visualize layout and functionality.' },
              { icon: <Code size={48} />, title: 'Development', desc: 'Clean, efficient code using modern technologies and best practices.' },
              { icon: <Smartphone size={48} />, title: 'Mobile Apps', desc: 'Native and cross-platform mobile experiences.' }
            ].map((service, index) => (
              <motion.div
                key={index}
                className="service-card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -10, boxShadow: '8px 8px 0px 0px var(--color-text)' }}
                style={{ background: index % 2 === 0 ? 'var(--color-bg)' : '#E0F7FA' }}
              >
                <div style={{
                  width: '80px', height: '80px',
                  background: 'white', border: 'var(--border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '1rem',
                  boxShadow: '4px 4px 0px 0px black'
                }}>
                  {service.icon}
                </div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <motion.a
                  href="#"
                  style={{ marginTop: 'auto', fontWeight: 700, textDecoration: 'underline', display: 'inline-block' }}
                  whileHover={{ x: 5 }}
                >
                  Learn More
                </motion.a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding" style={{ background: 'var(--color-primary)', color: 'white', borderBottom: 'var(--border)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', textAlign: 'center' }}>
          {[
            { num: '500+', label: 'Projects Done' },
            { num: '98%', label: 'Happy Clients' },
            { num: '10+', label: 'Years Experience' },
            { num: '24/7', label: 'Support' }
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, delay: idx * 0.1 }}
            >
              <div style={{ fontSize: '4rem', fontFamily: 'var(--font-display)', fontWeight: 700 }}>{stat.num}</div>
              <div style={{ fontSize: '1.2rem', textTransform: 'uppercase' }}>{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="section-padding">
        <div className="container">
          <motion.h2
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
          >Selected Works</motion.h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
            {[1, 2, 3, 4].map((item, i) => (
              <motion.div
                key={item}
                className="portfolio-item neo-box"
                style={{ padding: 0 }}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div style={{ aspectRatio: '4/3', background: '#e0e0e0', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: 'var(--border)', overflow: 'hidden' }}>
                  <motion.div
                    style={{ fontSize: '2rem', fontWeight: 700, color: '#555' }}
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >PROJECT {item}</motion.div>
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <h3>Creative Project Name</h3>
                  <p>Web Design / Development</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <motion.a
              href="#"
              className="neo-btn secondary"
              whileHover={{ scale: 1.1, rotate: -3 }}
              whileTap={{ scale: 0.9 }}
            >View All Projects</motion.a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding" style={{ background: 'var(--color-accent)', borderTop: 'var(--border)' }}>
        <div className="container">
          <motion.div
            className="neo-box"
            style={{ background: 'white', maxWidth: '800px', margin: '0 auto' }}
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring" }}
          >
            <h2 style={{ textAlign: 'center' }}>Start Your Project</h2>
            <p style={{ textAlign: 'center', marginBottom: '2rem' }}>Ready to create something amazing? Reach out to us today.</p>

            <form style={{ display: 'grid', gap: '1.5rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                {['NAME', 'EMAIL'].map((label) => (
                  <div key={label}>
                    <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.5rem' }}>{label}</label>
                    <motion.input
                      type={label === 'EMAIL' ? 'email' : 'text'}
                      style={{ width: '100%', padding: '1rem', border: 'var(--border)', background: '#f8f8f8', fontSize: '1rem', fontFamily: 'inherit' }}
                      whileFocus={{ scale: 1.02, boxShadow: '5px 5px 0px 0px var(--color-primary)' }}
                    />
                  </div>
                ))}
              </div>
              <div>
                <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.5rem' }}>SUBJECT</label>
                <motion.select
                  style={{ width: '100%', padding: '1rem', border: 'var(--border)', background: '#f8f8f8', fontSize: '1rem', fontFamily: 'inherit', appearance: 'none' }}
                  whileFocus={{ scale: 1.02, boxShadow: '5px 5px 0px 0px var(--color-primary)' }}
                >
                  <option>Web Design Project</option>
                  <option>SEO Services</option>
                  <option>Just saying hi</option>
                </motion.select>
              </div>
              <div>
                <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.5rem' }}>MESSAGE</label>
                <motion.textarea
                  rows="5"
                  style={{ width: '100%', padding: '1rem', border: 'var(--border)', background: '#f8f8f8', fontSize: '1rem', fontFamily: 'inherit' }}
                  whileFocus={{ scale: 1.02, boxShadow: '5px 5px 0px 0px var(--color-primary)' }}
                ></motion.textarea>
              </div>
              <motion.button
                type="button"
                className="neo-btn primary"
                style={{ width: '100%' }}
                whileHover={{ scale: 1.02, boxShadow: '5px 5px 0px 0px black' }}
                whileTap={{ scale: 0.98, boxShadow: 'none', transform: 'translate(5px, 5px)' }}
              >Send Message</motion.button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: 'black', color: 'white', padding: '4rem 0', borderTop: 'var(--border)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem' }}>
          <div>
            <div style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '1rem' }}>CODEXBLAZE</div>
            <p style={{ color: '#ccc' }}>
              A digital agency focused on delivering quality, innovation, and creativity in every project.
            </p>
          </div>
          <div>
            <h4>Contact</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><MapPin size={20} /> 123 Innovation Dr, Tech City</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Phone size={20} /> +1 (555) 123-4567</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Mail size={20} /> hello@codexblaze.online</div>
            </div>
          </div>
          <div>
            <h4>Socials</h4>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {['Twitter', 'Instagram', 'LinkedIn', 'Dribbble'].map(social => (
                <motion.a
                  key={social}
                  href="#"
                  style={{ fontWeight: 700, textDecoration: 'underline' }}
                  whileHover={{ color: 'var(--color-primary)', scale: 1.1 }}
                >{social}</motion.a>
              ))}
            </div>
          </div>
        </div>
        <div className="container" style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid #333', textAlign: 'center', color: '#777' }}>
          © 2024 Codexblaze. All Rights Reserved.
        </div>
      </footer>
    </div>
  )
}

export default App
