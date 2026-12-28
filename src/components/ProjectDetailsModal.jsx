import { useEffect, useRef } from 'react'

function getYouTubeVideoId(value) {
  if (!value || typeof value !== 'string') return null

  const input = value.trim()
  if (/^[A-Za-z0-9_-]{11}$/.test(input)) return input

  try {
    const url = new URL(input)
    const host = url.hostname.replace(/^www\./, '')
    let videoId = null

    if (host === 'youtu.be') {
      videoId = url.pathname.split('/').filter(Boolean)[0]
    } else if (['youtube.com', 'm.youtube.com', 'youtube-nocookie.com'].includes(host)) {
      if (url.pathname === '/watch') {
        videoId = url.searchParams.get('v')
      } else {
        const pathParts = url.pathname.split('/').filter(Boolean)
        if (['embed', 'shorts', 'live'].includes(pathParts[0])) videoId = pathParts[1]
      }
    }

    return videoId && /^[A-Za-z0-9_-]{11}$/.test(videoId) ? videoId : null
  } catch {
    return null
  }
}

function ProjectDetailsModal({ project, onClose }) {
  const dialogRef = useRef(null)
  const triggerRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current

    if (project && dialog && !dialog.open) {
      triggerRef.current = document.activeElement
      dialog.showModal()
    } else if (!project && dialog?.open) {
      dialog.close()
      triggerRef.current?.focus()
      triggerRef.current = null
    }
  }, [project])

  if (!project) {
    return <dialog ref={dialogRef} className="project-modal" aria-label="Project details" />
  }

  const details = project.details
  const videoId = getYouTubeVideoId(project.youtubeUrl ?? project.youtubeVideoId)
  const hasMedia = videoId || project.image || details?.showMediaPlaceholder

  return (
    <dialog
      ref={dialogRef}
      className="project-modal"
      aria-labelledby="project-modal-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose()
      }}
    >
      <div className="project-modal-content">
        <header className="project-modal-header">
          <div>
            <p className="project-modal-kicker">{project.areaOfFocus ?? project.category}</p>
            <h2 id="project-modal-title">{project.title}</h2>
            <p className="project-modal-course">
              {[project.course, project.term, project.assignment].filter(Boolean).join(' · ')}
            </p>
          </div>
          <button className="project-modal-close" type="button" onClick={onClose} aria-label="Close project details">×</button>
        </header>

        <section className="project-modal-intro" aria-labelledby="project-overview-title">
          <p id="project-overview-title" className="project-modal-eyebrow">PROJECT OVERVIEW</p>
          <p>{details?.overview ?? project.description}</p>
          {details?.objectives?.length > 0 && (
            <div className="project-modal-objectives">
              <h3>Technical learning objectives</h3>
              <ul>{details.objectives.map((objective) => <li key={objective}>{objective}</li>)}</ul>
            </div>
          )}
        </section>

        {hasMedia && (
          <section className="project-modal-section project-modal-media" aria-labelledby="project-media-title">
            <div className="project-modal-section-heading">
              <p className="project-modal-eyebrow">DEMONSTRATION</p>
              <h3 id="project-media-title">Project walkthrough</h3>
            </div>
            {videoId ? (
              <div className="project-video-frame">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${videoId}`}
                  title={`${project.title} walkthrough video`}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            ) : project.image ? (
              <img className="project-modal-image" src={project.image} alt={`${project.title} project screenshot`} />
            ) : (
              <div className="project-media-placeholder">Walkthrough video not yet available.</div>
            )}
          </section>
        )}

        {details?.architecture?.length > 0 && (
          <section className="project-modal-section" aria-labelledby="project-architecture-title">
            <div className="project-modal-section-heading">
              <p className="project-modal-eyebrow">SYSTEM DESIGN</p>
              <h3 id="project-architecture-title">Architecture and engineering concepts</h3>
            </div>
            <div className="project-modal-info-grid">
              {details.architecture.map((item) => (
                <article className="project-modal-info-card" key={item.title}>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {details?.implementation?.length > 0 && (
          <section className="project-modal-section" aria-labelledby="project-implementation-title">
            <div className="project-modal-section-heading">
              <p className="project-modal-eyebrow">APPLICATION DEVELOPMENT</p>
              <h3 id="project-implementation-title">Implementation</h3>
            </div>
            <div className="project-modal-prose-list">
              {details.implementation.map((item) => (
                <article key={item.title}>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                  {item.points?.length > 0 && <ul>{item.points.map((point) => <li key={point}><code>{point}</code></li>)}</ul>}
                </article>
              ))}
            </div>
          </section>
        )}

        {details?.deployment?.length > 0 && (
          <section className="project-modal-section" aria-labelledby="project-deployment-title">
            <div className="project-modal-section-heading">
              <p className="project-modal-eyebrow">CONTAINER AND INFRASTRUCTURE</p>
              <h3 id="project-deployment-title">Docker and Kubernetes</h3>
            </div>
            <div className="project-modal-info-grid">
              {details.deployment.map((item) => (
                <article className="project-modal-info-card" key={item.title}>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {details?.transferableSkills?.length > 0 && (
          <section className="project-modal-section" aria-labelledby="project-skills-title">
            <div className="project-modal-section-heading">
              <p className="project-modal-eyebrow">PRACTICAL APPLICATION</p>
              <h3 id="project-skills-title">Skills and transferable learning</h3>
            </div>
            <ul className="project-modal-skills">
              {details.transferableSkills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </section>
        )}

        {project.deliverables?.length > 0 && (
          <section className="project-modal-section" aria-labelledby="project-deliverables-title">
            <div className="project-modal-section-heading">
              <p className="project-modal-eyebrow">PROJECT OUTPUTS</p>
              <h3 id="project-deliverables-title">Deliverables</h3>
            </div>
            <ul className="project-modal-skills">
              {project.deliverables.map((deliverable) => <li key={deliverable}>{deliverable}</li>)}
            </ul>
          </section>
        )}

        <section className="project-modal-section" aria-labelledby="project-technologies-title">
          <div className="project-modal-section-heading">
            <p className="project-modal-eyebrow">TOOLS</p>
            <h3 id="project-technologies-title">Technologies</h3>
          </div>
          <ul className="project-modal-tags">{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
        </section>

        {details?.privateSourceNotice && (
          <section className="project-modal-resources" aria-labelledby="project-resources-title">
            <h3 id="project-resources-title">Resources</h3>
            <p>{details.privateSourceNotice}</p>
          </section>
        )}
      </div>
    </dialog>
  )
}

export default ProjectDetailsModal
