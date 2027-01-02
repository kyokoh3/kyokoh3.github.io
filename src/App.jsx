import { useEffect, useMemo, useRef, useState } from 'react'
import heroImg from './assets/hero.png'
import { projects, projectCategories } from './data/projects'
import ProjectDetailsModal from './components/ProjectDetailsModal'
import './App.css'

const focusAreas = [
  {
    number: '01',
    title: 'Full-Stack Application Development',
    description: 'Building thoughtful experiences across the interface, application logic, and supporting systems.',
    tags: ['React', 'JavaScript', 'Node.js'],
  },
  {
    number: '02',
    title: 'AI/ML Application Development',
    description: 'Exploring how AI and ML can be integrated into applications to address practical problems.',
    tags: ['Machine Learning', 'Python', 'TTS', 'Tkinter'],
  },
  {
    number: '03',
    title: 'Database & Data Engineering in Cloud',
    description: 'Developing a foundation in database systems, data management, and data processing to support reliable applications and data-driven solutions.',
    tags: ['Azure Data Factory (ADF)', 'Azure SQL Database', 'Data Management', 'Data Pipelines', 'Data Integration', 'Azure Blob Storage'],
  },
  {
    number: '04',
    title: 'Business Intelligence & Data Analytics',
    description: 'Exploring how data can be transformed into meaningful insights through analysis, modeling, and visualization.',
    tags: ['Data Analysis', 'Data Modeling', 'Microsoft Power BI', 'DAX (Data Analysis Expressions)', 'Dashboard Design'],
  },
  {
    number: '05',
    title: 'DevOps & Kubernetes',
    description: 'Exploring the tools and practices involved in building, deploying, and maintaining software.',
    tags: ['DevOps', 'Kubernetes', 'Docker', 'REST API'],
  },
]

const statuses = ['All', 'Completed', 'In Progress']
const projectTechnologies = [...new Set(projects.flatMap((project) => project.technologies ?? []))]
const MULTIPLE_MATCHING_CATEGORIES = '__multiple_matching_categories__'

function getSynchronizedFiltersForTechnology(selectedTechnology) {
  const matchingProjects = projects.filter((project) => project.technologies?.includes(selectedTechnology))
  const matchingCategories = [...new Set(matchingProjects.map((project) => project.category))]
  const matchingStatuses = [...new Set(matchingProjects.map((project) => project.status))]

  return {
    category: matchingCategories.length === 1
      ? matchingCategories[0]
      : matchingCategories.length > 1
        ? MULTIPLE_MATCHING_CATEGORIES
        : 'All Projects',
    status: matchingStatuses.length === 1 ? matchingStatuses[0] : 'All',
  }
}

function applyAutomaticFilters(selectedTechnology, setCategory, setStatus, filterOriginsRef) {
  const synchronizedFilters = getSynchronizedFiltersForTechnology(selectedTechnology)
  setCategory(synchronizedFilters.category)
  setStatus(synchronizedFilters.status)
  filterOriginsRef.current = { category: 'automatic', status: 'automatic' }
}

function recomputeAutomaticFilters(selectedTechnology, setCategory, setStatus, filterOriginsRef) {
  const synchronizedFilters = getSynchronizedFiltersForTechnology(selectedTechnology)
  const nextOrigins = { ...filterOriginsRef.current }

  if (nextOrigins.category === 'automatic') setCategory(synchronizedFilters.category)
  if (nextOrigins.status === 'automatic') setStatus(synchronizedFilters.status)
  filterOriginsRef.current = nextOrigins
}

function resetAutomaticFilters(setCategory, setStatus, filterOriginsRef) {
  const nextOrigins = { ...filterOriginsRef.current }

  if (nextOrigins.category === 'automatic') {
    setCategory('All Projects')
    nextOrigins.category = 'default'
  }
  if (nextOrigins.status === 'automatic') {
    setStatus('All')
    nextOrigins.status = 'default'
  }

  filterOriginsRef.current = nextOrigins
}

const technologySlug = (technology) => technology
  .replace(/\s*\([^)]*\)/g, '')
  .toLowerCase()
  .trim()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '')

const previousTechnologySlug = (technology) => technology
  .toLowerCase()
  .trim()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '')

const technologyBySlug = new Map(projectTechnologies.flatMap((technology) => [
  [technologySlug(technology), technology],
  [previousTechnologySlug(technology), technology],
]))

function readTechnologyFromHash() {
  const [route, ...queryParts] = window.location.hash.slice(1).split('?')
  const params = new URLSearchParams(queryParts.join('?'))

  if (route !== 'projects' || !params.has('technology')) {
    return { technology: 'All', hasTechnology: false, invalid: false }
  }

  const technology = technologyBySlug.get(params.get('technology'))
  return { technology: technology ?? 'All', hasTechnology: true, invalid: !technology }
}

function writeTechnologyToHash(technology, replace = false) {
  const hash = technology === 'All'
    ? '#projects'
    : `#projects?technology=${encodeURIComponent(technologySlug(technology))}`

  if (window.location.hash === hash) return

  const url = `${window.location.pathname}${window.location.search}${hash}`
  const historyMethod = replace ? 'replaceState' : 'pushState'
  window.history[historyMethod](window.history.state, '', url)
}

function App() {
  const [category, setCategory] = useState('All Projects')
  const [technology, setTechnology] = useState('All')
  const [status, setStatus] = useState('All')
  const [selectedProjectId, setSelectedProjectId] = useState(null)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuToggleRef = useRef(null)
  const activeTechnologyRef = useRef('All')
  const filterOriginsRef = useRef({ category: 'default', status: 'default' })
  const selectedProject = projects.find((project) => project.id === selectedProjectId) ?? null

  const technologies = useMemo(
    () => [...new Set(projects.flatMap((project) => project.technologies ?? []))].sort(),
    [],
  )

  useEffect(() => {
    const restoreTechnologyFromUrl = () => {
      const previousTechnology = activeTechnologyRef.current
      const result = readTechnologyFromHash()
      setTechnology(result.technology)
      activeTechnologyRef.current = result.technology

      if (result.hasTechnology && !result.invalid) {
        applyAutomaticFilters(result.technology, setCategory, setStatus, filterOriginsRef)
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else if (result.invalid || previousTechnology !== 'All') {
        resetAutomaticFilters(setCategory, setStatus, filterOriginsRef)
      }

      if (result.invalid) writeTechnologyToHash('All', true)
    }

    restoreTechnologyFromUrl()
    window.addEventListener('popstate', restoreTechnologyFromUrl)
    window.addEventListener('hashchange', restoreTechnologyFromUrl)

    return () => {
      window.removeEventListener('popstate', restoreTechnologyFromUrl)
      window.removeEventListener('hashchange', restoreTechnologyFromUrl)
    }
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
        menuToggleRef.current?.focus()
      }
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isMenuOpen])

  const filteredProjects = projects.filter((project) =>
    (category === 'All Projects' || category === MULTIPLE_MATCHING_CATEGORIES || project.category === category)
    && (technology === 'All' || project.technologies?.includes(technology))
    && (status === 'All' || project.status === status),
  )

  const clearFilters = () => {
    setCategory('All Projects')
    setTechnology('All')
    activeTechnologyRef.current = 'All'
    filterOriginsRef.current = { category: 'default', status: 'default' }
    writeTechnologyToHash('All')
    setStatus('All')
  }

  const changeTechnology = (nextTechnology, shouldScroll = false, synchronizeFilters = false) => {
    if (nextTechnology === 'All') {
      resetAutomaticFilters(setCategory, setStatus, filterOriginsRef)
    } else if (synchronizeFilters) {
      applyAutomaticFilters(nextTechnology, setCategory, setStatus, filterOriginsRef)
    } else {
      recomputeAutomaticFilters(nextTechnology, setCategory, setStatus, filterOriginsRef)
    }

    setTechnology(nextTechnology)
    activeTechnologyRef.current = nextTechnology
    writeTechnologyToHash(nextTechnology)

    if (shouldScroll) {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const selectTechnologyFromFocus = (selectedTechnology) => {
    if (!projectTechnologies.includes(selectedTechnology)) return

    changeTechnology(selectedTechnology, true, true)
  }

  const changeCategory = (nextCategory) => {
    setCategory(nextCategory)
    filterOriginsRef.current = { ...filterOriginsRef.current, category: 'manual' }
  }

  const changeStatus = (nextStatus) => {
    setStatus(nextStatus)
    filterOriginsRef.current = { ...filterOriginsRef.current, status: 'manual' }
  }

  const technologyMatchingCategories = technology === 'All'
    ? new Set()
    : new Set(projects
      .filter((project) => project.technologies?.includes(technology))
      .map((project) => project.category))

  const openProjectDetails = (project) => setSelectedProjectId(project.id)

  return (
    <main>
      <header className={`topbar shell${isMenuOpen ? ' menu-open' : ''}`}>
        <a className="wordmark" href="#home" aria-label="Home"><span className="wordmark-mark">K</span><span>KYOKO<span className="wordmark-dot">.</span></span></a>
        <button
          ref={menuToggleRef}
          className="menu-toggle"
          type="button"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="main-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
        <nav id="main-navigation" className={`main-navigation${isMenuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
          <a href="#focus" onClick={() => setIsMenuOpen(false)}>Focus</a>
          <a href="#projects" onClick={() => setIsMenuOpen(false)}>Projects</a>
          <a className="nav-contact" href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
          <a className="nav-github" href="https://github.com/kyokoh3" target="_blank" rel="noreferrer" onClick={() => setIsMenuOpen(false)}>GitHub <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <section className="hero shell" id="home">
        <div className="hero-copy">
          <h1>FULL-STACK &amp; AI/ML APP DEVELOPER</h1>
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
                <ul>{area.tags.map((tag) => {
                  const hasMatchingProject = projects.some((project) => project.technologies?.includes(tag))

                  return (
                    <li key={tag}>
                      {hasMatchingProject ? (
                        <button className="focus-tag-button" type="button" onClick={() => selectTechnologyFromFocus(tag)}>{tag}</button>
                      ) : tag}
                    </li>
                  )
                })}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="projects section" id="projects">
        <div className="shell">
          <div className="section-heading">
            <div><div className="section-label"><span>03</span> / SELECTED WORK</div><h2>Projects in <span>progress.</span></h2></div>
            <p>Coursework and professional-development projects will appear here as they are added.</p>
          </div>

          <div className="project-categories" role="group" aria-label="Filter projects by category">
            {['All Projects', ...projectCategories].map((item) => {
              const isActive = technology === 'All'
                ? category === item
                : item !== 'All Projects' && technologyMatchingCategories.has(item)

              return (
                <button className={isActive ? 'category-button active' : 'category-button'} type="button" key={item} onClick={() => changeCategory(item)} aria-pressed={isActive}>{item}</button>
              )
            })}
          </div>

          <div className="project-filter-row">
            <label className="filter-control">Category
              <select value={category} onChange={(event) => changeCategory(event.target.value)}>
                {category === MULTIPLE_MATCHING_CATEGORIES && <option value={MULTIPLE_MATCHING_CATEGORIES}>Multiple matching categories</option>}
                {['All Projects', ...projectCategories].map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label className="filter-control">Technology
              <select value={technology} onChange={(event) => changeTechnology(event.target.value)}>
                <option>All</option>
                {technologies.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label className="filter-control">Status
              <select value={status} onChange={(event) => changeStatus(event.target.value)}>
                {statuses.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <button className="clear-filters" type="button" onClick={clearFilters} disabled={category === 'All Projects' && technology === 'All' && status === 'All'}>Clear filters</button>
          </div>

          <div className="project-results" aria-live="polite">
            <p className="project-count">{filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}</p>
            {filteredProjects.length > 0 ? (
              <div className="project-grid">
                {filteredProjects.map((project) => <ProjectCard key={project.id} project={project} onOpenDetails={openProjectDetails} />)}
              </div>
            ) : (
              <div className="project-empty">
                <span className="empty-mark" aria-hidden="true">✳</span>
                <h3>{projects.length === 0 ? 'Projects are on the way.' : 'No projects match these filters.'}</h3>
                <p>{projects.length === 0 ? 'There are no project entries yet. Check back as work is added to the portfolio.' : 'Try another category, technology, or status.'}</p>
                {projects.length > 0 && <button className="clear-filters" type="button" onClick={clearFilters}>Clear filters</button>}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="closing shell">
        <div className="closing-mark">✳</div>
        <div><p className="eyebrow">THE NEXT CHAPTER</p><h2>This portfolio is<br /><span>under development.</span></h2><p className="closing-copy">I’m working on projects and documenting what I learn along the way. More to come soon.</p></div>
        <a className="button button-outline" href="https://github.com/kyokoh3" target="_blank" rel="noreferrer">Visit my GitHub <span aria-hidden="true">↗</span></a>
      </section>

      <section className="contact section shell" id="contact" aria-labelledby="contact-title">
        <div className="section-label"><span>04</span> / CONTACT</div>
        <div className="contact-content">
          <div className="contact-intro">
            <h2 id="contact-title">Let's Connect.</h2>
            <p>Interested in my work or opportunities to collaborate? Feel free to connect.</p>
          </div>
          <ul className="contact-list">
            <li className="contact-item">
              <h3>LinkedIn</h3>
              <span className="contact-placeholder">LinkedIn profile URL to be configured.</span>
            </li>
            <li className="contact-item">
              <h3>GitHub</h3>
              <a href="https://github.com/kyokoh3" target="_blank" rel="noreferrer">github.com/kyokoh3 <span aria-hidden="true">↗</span></a>
            </li>
            <li className="contact-item">
              <h3>Email</h3>
              <span className="contact-placeholder">Email link to be configured.</span>
            </li>
          </ul>
        </div>
      </section>

      <footer className="footer shell">
        <a className="wordmark" href="#home"><span className="wordmark-mark">K</span><span>KYOKO<span className="wordmark-dot">.</span></span></a>
        <span>Designed &amp; built with curiosity.</span>
        <span>© 2026 Kyoko</span>
      </footer>
      <ProjectDetailsModal project={selectedProject} onClose={() => setSelectedProjectId(null)} />
    </main>
  )
}

function ProjectCard({ project, onOpenDetails }) {
  const courseLabel = [project.course, project.term, project.assignment].filter(Boolean).join(' · ')

  return (
    <article className="project-card">
      {project.image && <img className="project-image" src={project.image} alt={`${project.title} screenshot`} />}
      <div className="project-card-content">
        <div className="project-card-meta"><span>{project.category}</span><span className={`project-status ${project.status === 'Completed' ? 'is-completed' : ''}`}>{project.statusLabel ?? project.status}</span></div>
        {courseLabel && <p className="project-course">{courseLabel}</p>}
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <ul className="project-tags">{project.technologies.map((item) => <li key={item}>{item}</li>)}</ul>
        {project.details && (
          <button className="project-details-button" type="button" onClick={() => onOpenDetails(project)}>
            View project details <span aria-hidden="true">↗</span>
          </button>
        )}
        {project.focus?.length > 0 && (
          <div className="project-details-list">
            <h4>Project focus</h4>
            <ul>{project.focus.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        )}
        {project.deliverables?.length > 0 && (
          <div className="project-details-list">
            <h4>Deliverables</h4>
            <ul>{project.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        )}
        <div className="project-links">
          {project.youtubeUrl && <a href={project.youtubeUrl} target="_blank" rel="noreferrer">YouTube demo <span aria-hidden="true">↗</span></a>}
          {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer">GitHub source <span aria-hidden="true">↗</span></a>}
          {project.detailsUrl && <a href={project.detailsUrl}>Project details <span aria-hidden="true">↗</span></a>}
        </div>
      </div>
    </article>
  )
}

export default App
