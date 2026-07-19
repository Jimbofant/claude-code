import { useRef, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
  useInView,
  animate,
} from 'motion/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const img = (seed) => `https://picsum.photos/seed/${seed}/1200/800`

const SECTIONS = ['home', 'about', 'work', 'skills', 'contact']

/* ---------------- 3D background ---------------- */

function Shapes({ reduced }) {
  const group = useRef()
  const scroll = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const max = document.body.scrollHeight - window.innerHeight
      scroll.current = max > 0 ? window.scrollY / max : 0
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useFrame((state) => {
    const g = group.current
    if (!g) return
    const t = state.clock.elapsedTime
    const s = scroll.current
    g.rotation.y = (reduced ? 0 : t * 0.06) + s * Math.PI * 0.7
    g.rotation.x = s * 0.5
    // gentle mouse parallax
    const tx = reduced ? 0 : state.pointer.x * 0.5
    const ty = reduced ? 0 : state.pointer.y * 0.35
    g.position.x += (tx - g.position.x) * 0.04
    g.position.y += (ty - g.position.y) * 0.04
  })

  return (
    <group ref={group}>
      <Float speed={reduced ? 0 : 1.3} rotationIntensity={reduced ? 0 : 0.5} floatIntensity={reduced ? 0 : 0.9}>
        <mesh castShadow>
          <icosahedronGeometry args={[1.7, 6]} />
          <MeshDistortMaterial
            color="#a78bfa"
            roughness={0.2}
            metalness={0.45}
            distort={reduced ? 0 : 0.34}
            speed={reduced ? 0 : 1.4}
          />
        </mesh>
      </Float>

      <Float speed={reduced ? 0 : 2} rotationIntensity={reduced ? 0 : 1} floatIntensity={reduced ? 0 : 1.4}>
        <mesh position={[2.8, 1.3, -1]}>
          <torusGeometry args={[0.6, 0.22, 24, 80]} />
          <meshStandardMaterial color="#ffd60a" roughness={0.3} metalness={0.6} />
        </mesh>
      </Float>

      <Float speed={reduced ? 0 : 1.7} rotationIntensity={reduced ? 0 : 0.8} floatIntensity={reduced ? 0 : 1.1}>
        <mesh position={[-2.9, -1.4, -0.5]}>
          <dodecahedronGeometry args={[0.7, 0]} />
          <meshStandardMaterial color="#c4b5fd" roughness={0.35} metalness={0.4} />
        </mesh>
      </Float>

      <Float speed={reduced ? 0 : 2.3} rotationIntensity={reduced ? 0 : 1.2} floatIntensity={reduced ? 0 : 1.3}>
        <mesh position={[2.2, -1.8, 0.4]}>
          <octahedronGeometry args={[0.45, 0]} />
          <meshStandardMaterial color="#ffd60a" roughness={0.25} metalness={0.5} />
        </mesh>
      </Float>
    </group>
  )
}

function Background({ reduced }) {
  return (
    <div className="bg-canvas" aria-hidden="true">
      <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 5.4], fov: 50 }}>
        <ambientLight intensity={0.35} />
        <directionalLight position={[4, 5, 4]} intensity={2.2} color="#ffd60a" />
        <pointLight position={[-5, -3, 2]} intensity={40} color="#a78bfa" />
        <pointLight position={[0, 3, -4]} intensity={18} color="#c4b5fd" />
        <Shapes reduced={reduced} />
      </Canvas>
    </div>
  )
}

/* ---------------- Micro-interaction helpers ---------------- */

function Magnetic({ children, className, strength = 0.4, ...rest }) {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const x = useSpring(useMotionValue(0), { stiffness: 250, damping: 18 })
  const y = useSpring(useMotionValue(0), { stiffness: 250, damping: 18 })

  const onMove = (e) => {
    if (reduced || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.a
      ref={ref}
      className={className}
      style={{ x, y }}
      onMouseMove={onMove}
      onMouseLeave={reset}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      {...rest}
    >
      {children}
    </motion.a>
  )
}

function Counter({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [val, setVal] = useState(0)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!inView) return
    if (reduced) {
      setVal(to)
      return
    }
    const controls = animate(0, to, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setVal(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, to, reduced])

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  )
}

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

const Mail = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
)

/* ---------------- Content ---------------- */

const PROJECTS = [
  { tag: 'WebGL · React', title: 'Nebula Commerce', desc: 'An immersive product configurator with real-time 3D materials.', seed: 'nebula' },
  { tag: 'Motion · UX', title: 'Pulse Analytics', desc: 'A dashboard where every transition carries meaning.', seed: 'pulse' },
  { tag: 'Brand · Interaction', title: 'Aurora Studio', desc: 'A studio site built around scroll-choreographed storytelling.', seed: 'aurora' },
  { tag: 'Creative · Shader', title: 'Field Notes', desc: 'A generative journal driven by GLSL noise fields.', seed: 'fieldnotes' },
]

const SKILLS = ['React', 'Three.js', 'GLSL', 'GSAP', 'Framer Motion', 'TypeScript', 'Node', 'Design Systems', 'WebGL', 'Accessibility']

const BARS = [
  { label: 'Creative frontend', v: 96 },
  { label: '3D & WebGL', v: 88 },
  { label: 'Motion design', v: 92 },
  { label: 'Design systems', v: 84 },
]

function Nav() {
  const [active, setActive] = useState('home')
  return (
    <nav className="nav">
      <a href="#home" className="nav-brand">
        aria<span>.</span>vale
      </a>
      <ul className="nav-links">
        {SECTIONS.map((id) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className="nav-link"
              onMouseEnter={() => setActive(id)}
              onFocus={() => setActive(id)}
            >
              {id}
              {active === id && (
                <motion.span className="nav-underline" layoutId="nav-underline" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />
              )}
            </a>
          </li>
        ))}
      </ul>
      <Magnetic href="#contact" className="btn btn-primary" strength={0.3}>
        Let's talk <Arrow />
      </Magnetic>
    </nav>
  )
}

export default function App() {
  const reduced = useReducedMotion()
  const root = useRef(null)

  useGSAP(
    () => {
      // Hero headline: words rise in
      gsap.from('.hero-title .word', {
        yPercent: 120,
        opacity: 0,
        rotateX: -60,
        stagger: 0.08,
        duration: 0.9,
        ease: 'power3.out',
        delay: 0.15,
      })
      gsap.from('.hero-fade', {
        opacity: 0,
        y: 24,
        stagger: 0.12,
        duration: 0.7,
        ease: 'power2.out',
        delay: 0.7,
      })

      if (reduced) return

      // Per-section staggered reveals
      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.from(el.children, {
          opacity: 0,
          y: 28,
          stagger: 0.08,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 80%' },
        })
      })

      // Skill bars fill on scroll
      gsap.utils.toArray('.bar-fill').forEach((el) => {
        gsap.from(el, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%' },
        })
      })

      // GSAP scroll-snap between full-viewport sections
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        snap: {
          snapTo: 1 / (SECTIONS.length - 1),
          duration: { min: 0.2, max: 0.5 },
          ease: 'power1.inOut',
        },
      })

      // Recompute once images have loaded (layout is reserved, but be safe)
      window.addEventListener('load', () => ScrollTrigger.refresh())
    },
    { scope: root, dependencies: [reduced] }
  )

  return (
    <div ref={root}>
      <Background reduced={reduced} />
      <Nav />

      <main id="scroller">
        {/* Hero */}
        <section id="home" className="section">
          <div className="hero-inner">
            <span className="eyebrow hero-fade">
              <span className="eyebrow-dot" /> Creative developer · WebGL
            </span>
            <h1 className="hero-title" aria-label="I craft immersive web worlds">
              <span className="word">I</span>
              <span className="word">craft</span>
              <span className="word accent">immersive</span>
              <span className="word">web</span>
              <span className="word">worlds.</span>
            </h1>
            <p className="hero-sub hero-fade">
              I'm Aria Vale — a developer and motion designer building fast, tactile,
              three-dimensional interfaces that feel alive without ever getting in the way.
            </p>
            <div className="hero-actions hero-fade">
              <Magnetic href="#work" className="btn btn-primary">
                View work <Arrow />
              </Magnetic>
              <Magnetic href="#contact" className="btn btn-ghost" strength={0.25}>
                Get in touch
              </Magnetic>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="section">
          <div className="section-inner">
            <div className="about-grid">
              <div className="reveal">
                <p className="section-label">About</p>
                <h2 className="section-title">Design engineering with a pulse.</h2>
                <p className="section-text">
                  For eight years I've lived at the seam between design and code — shipping
                  interfaces where the motion, the material, and the millisecond all matter.
                  I care about craft you can feel: honest performance, real accessibility, and
                  that small moment of delight when something responds exactly how you hoped.
                </p>
                <div className="stat-row">
                  <div>
                    <div className="stat-num"><Counter to={8} suffix="+" /></div>
                    <div className="stat-label">Years shipping</div>
                  </div>
                  <div>
                    <div className="stat-num"><Counter to={60} suffix="+" /></div>
                    <div className="stat-label">Projects launched</div>
                  </div>
                  <div>
                    <div className="stat-num"><Counter to={12} /></div>
                    <div className="stat-label">Awards & features</div>
                  </div>
                </div>
              </div>
              <motion.figure
                className="figure"
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <img src={img('aria-portrait')} alt="Abstract portrait placeholder representing Aria Vale" loading="lazy" />
                <span className="figure-glow" />
              </motion.figure>
            </div>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="section">
          <div className="section-inner">
            <div className="work-head reveal">
              <div>
                <p className="section-label">Selected work</p>
                <h2 className="section-title">Things I've built lately.</h2>
              </div>
              <p className="section-text" style={{ marginTop: 0 }}>
                A few projects where 3D and motion do real work — not decoration.
              </p>
            </div>
            <div className="work-grid">
              {PROJECTS.map((p, i) => (
                <ProjectCard key={p.seed} project={p} index={i} reduced={reduced} />
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="section">
          <div className="section-inner">
            <div className="skills-grid">
              <div className="reveal">
                <p className="section-label">Toolkit</p>
                <h2 className="section-title">The stack behind the feel.</h2>
                <p className="section-text">
                  I reach for the lightest tool that gets the job done, then obsess over the
                  last 10% — the timing curves, the focus states, the frame budget.
                </p>
                <div className="chips">
                  {SKILLS.map((s, i) => (
                    <motion.span
                      key={s}
                      className="chip"
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: reduced ? 0 : i * 0.04 }}
                      whileHover={{ y: -4, borderColor: 'rgba(255,214,10,0.6)' }}
                    >
                      {s}
                    </motion.span>
                  ))}
                </div>
              </div>
              <div>
                <motion.figure
                  className="figure"
                  style={{ marginBottom: 28 }}
                  initial={{ opacity: 0, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  <img src={img('studio-desk')} alt="Placeholder image of a creative studio workspace" loading="lazy" />
                  <span className="figure-glow" />
                </motion.figure>
                <div className="bars">
                  {BARS.map((b) => (
                    <div className="bar-row" key={b.label}>
                      <div className="bar-top">
                        <span>{b.label}</span>
                        <span style={{ color: 'var(--yellow)' }}>{b.v}%</span>
                      </div>
                      <div className="bar-track">
                        <div className="bar-fill" style={{ width: `${b.v}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section">
          <div className="contact-inner">
            <motion.figure
              className="figure"
              style={{ maxWidth: 520, margin: '0 auto 40px', aspectRatio: '16 / 7' }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <img src={img('lets-build')} alt="Placeholder image evoking collaboration and building together" loading="lazy" />
              <span className="figure-glow" />
            </motion.figure>
            <p className="section-label" style={{ textAlign: 'center' }}>Contact</p>
            <h2 className="contact-title">
              Let's build something <span className="accent">worth feeling.</span>
            </h2>
            <div className="contact-links">
              <Magnetic href="mailto:hello@ariavale.dev" className="btn btn-primary">
                <Mail /> hello@ariavale.dev
              </Magnetic>
              <Magnetic href="#home" className="btn btn-ghost" strength={0.25}>
                Back to top
              </Magnetic>
            </div>
            <div className="footer">
              <span>© 2026 Aria Vale — built with React, Three.js & GSAP.</span>
              <span>Design engineering · WebGL · Motion</span>
            </div>
          </div>
        </section>
      </main>

      {!reduced && (
        <motion.div
          className="scroll-hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
        >
          <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}>
            scroll
          </motion.span>
        </motion.div>
      )}
    </div>
  )
}

function ProjectCard({ project, index, reduced }) {
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 })
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 })

  const onMove = (e) => {
    if (reduced) return
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    ry.set(px * 12)
    rx.set(-py * 12)
  }
  const reset = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <motion.article
      className="card"
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onMouseMove={onMove}
      onMouseLeave={reset}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: reduced ? 0 : (index % 2) * 0.1 }}
    >
      <div className="card-media">
        <img src={img(project.seed)} alt={`Placeholder cover for ${project.title}`} loading="lazy" />
      </div>
      <div className="card-body">
        <span className="card-tag">{project.tag}</span>
        <h3 className="card-title">{project.title}</h3>
        <p className="card-desc">{project.desc}</p>
      </div>
    </motion.article>
  )
}
