import heroImg from './assets/hero.png'
import './App.css'

const focusAreas = [
  {
    number: '01',
    title: 'Full stack development',
    description: 'Building thoughtful experiences from the interface through to the data and logic behind it.',
    tags: ['React', 'JavaScript', 'Node.js'],
  },
  {
    number: '02',
    title: 'Web applications',
    description: 'Creating responsive, accessible applications with clear structure and practical purpose.',
    tags: ['HTML & CSS', 'Responsive UI', 'Accessibility'],
  },
  {
    number: '03',
    title: 'Learning by building',
    description: 'Exploring new tools and turning classroom concepts into useful, real world projects.',
    tags: ['Problem solving', 'Git', 'Continuous learning'],
  },
]

function App() {
  return (
    <main>
      <header className="topbar shell">
        <a className="wordmark" href="#home" aria-label="Home"><span className="wordmark-mark">K</span><span>KYOKO<span className="wordmark-dot">.</span></span></a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#focus">Focus</a>
          <a className="nav-contact" href="https://github.com/kyokoh3" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <section className="hero shell" id="home">
        <div className="hero-copy">
          <h1>Full-Stack &amp; AI Application Developer</h1>
          <p className="hero-tagline">Building applications with purpose.</p>
          <p className="hero-intro">Building full-stack applications that integrate Artificial Intelligence (AI) and Machine Learning (ML) to solve real-world problems.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#focus">Explore my focus <span aria-hidden="true">↓</span></a>
            <a className="text-link" href="https://github.com/kyokoh3" target="_blank" rel="noreferrer">Find me on GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="hero-art" aria-label="Abstract blue geometric artwork" role="img">
          <div className="art-grid" />
          <img src={heroImg} alt="" />
          <span className="art-index">PORTFOLIO / 2026</span>
          <span className="art-coordinate">49° 15′ N<br />123° 07′ W</span>
          <span className="art-orbit" />
        </div>
        <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
      </section>

      <section className="about section shell" id="about">
        <div className="section-label"><span>01</span> / A LITTLE ABOUT ME</div>
        <div className="about-content">
          <h2>Grounded in curiosity.<br /><span>Growing through code.</span></h2>
          <div className="about-copy">
            <p>I’m studying Computer Systems Technology at <strong>BCIT</strong>, where I’m developing a strong foundation in software development, systems, and the tools that bring them together.</p>
            <p>I enjoy approaching problems with care, learning through hands-on work, and making things that feel as good to use as they are to build.</p>
            <div className="study-note"><span className="note-icon">✳</span><span><strong>Currently studying</strong><br />Computer Systems Technology · BCIT</span></div>
          </div>
        </div>
      </section>

      <section className="focus section" id="focus">
        <div className="shell">
          <div className="section-heading">
            <div><div className="section-label"><span>02</span> / WHAT I’M EXPLORING</div><h2>Areas of <span>focus.</span></h2></div>
            <p>A few things I’m learning, practicing, and looking forward to exploring further.</p>
          </div>
          <div className="focus-grid">
            {focusAreas.map((area) => (
              <article className="focus-card" key={area.number}>
                <div className="card-top"><span className="card-number">{area.number}</span><span className="card-arrow" aria-hidden="true">↗</span></div>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
                <ul>{area.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="closing shell">
        <div className="closing-mark">✳</div>
        <div><p className="eyebrow">THE NEXT CHAPTER</p><h2>This portfolio is<br /><span>under development.</span></h2><p className="closing-copy">I’m working on projects and documenting what I learn along the way. More to come soon.</p></div>
        <a className="button button-outline" href="https://github.com/kyokoh3" target="_blank" rel="noreferrer">Visit my GitHub <span aria-hidden="true">↗</span></a>
      </section>

      <footer className="footer shell">
        <a className="wordmark" href="#home"><span className="wordmark-mark">K</span><span>KYOKO<span className="wordmark-dot">.</span></span></a>
        <span>Designed & built with curiosity.</span>
        <span>© 2026 Kyoko</span>
      </footer>
    </main>
  )
}

export default App
