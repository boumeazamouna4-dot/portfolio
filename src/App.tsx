import {
  ArrowRight,
  ArrowUp,
  BriefcaseBusiness,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'
import {
  certifications,
  education,
  experience,
  profile,
  personalSkills,
  projects,
  services,
  skills,
} from './portfolioData'
import type { Project } from './types'

const navItems = [
  ['accueil', 'Accueil'],
  ['apropos', 'À propos'],
  ['competences', 'Compétences'],
  ['projets', 'Projets'],
  ['experience', 'Expériences académiques'],
  ['formation', 'Formation'],
  ['certifications', 'Certifications'],
  ['contact', 'Contact'],
] as const
const currentYear = new Date().getFullYear()

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('portfolio-theme')
    return saved === 'light' ? 'light' : 'dark'
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('accueil')
  const [showTop, setShowTop] = useState(false)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Toutes')
  const [status, setStatus] = useState('Tous')
  const [technology, setTechnology] = useState('Toutes')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [formStatus, setFormStatus] = useState('')
  const [fallbackMailto, setFallbackMailto] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [photoFailed, setPhotoFailed] = useState(false)
  const modalRef = useRef<HTMLDivElement>(null)
  const modalTriggerRef = useRef<HTMLElement | null>(null)

  const openProject = (project: Project) => {
    modalTriggerRef.current = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null
    setSelectedProject(project)
  }

  const closeProject = () => setSelectedProject(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
    const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
    if (themeColor) themeColor.content = theme === 'dark' ? '#0c1726' : '#f1e9d9'
  }, [theme])

  useEffect(() => {
    const closeMenuOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const closeMenuOnWideScreen = () => {
      if (window.innerWidth > 980) setMenuOpen(false)
    }
    window.addEventListener('keydown', closeMenuOnEscape)
    window.addEventListener('resize', closeMenuOnWideScreen)
    return () => {
      window.removeEventListener('keydown', closeMenuOnEscape)
      window.removeEventListener('resize', closeMenuOnWideScreen)
    }
  }, [])

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-25% 0px -65%', threshold: [0.05, 0.25, 0.5] },
    )
    navItems.forEach(([id]) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    const revealObserver = new IntersectionObserver(
      (entries, reveal) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            reveal.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    document.querySelectorAll('.reveal').forEach((item) => revealObserver.observe(item))
    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
      revealObserver.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!selectedProject) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    modalRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null)
        return
      }
      if (event.key !== 'Tab' || !modalRef.current) return

      const focusableElements = Array.from(
        modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => !element.hasAttribute('hidden'))

      if (focusableElements.length === 0) {
        event.preventDefault()
        modalRef.current.focus()
        return
      }

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]
      if (event.shiftKey && (
        document.activeElement === firstElement ||
        document.activeElement === modalRef.current
      )) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && (
        document.activeElement === lastElement ||
        document.activeElement === modalRef.current
      )) {
        event.preventDefault()
        firstElement.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      modalTriggerRef.current?.focus()
    }
  }, [selectedProject])

  const categories = useMemo(
    () => ['Toutes', ...Array.from(new Set(projects.map((project) => project.category)))],
    [],
  )
  const technologies = useMemo(
    () =>
      ['Toutes', ...Array.from(new Set(projects.flatMap((project) => project.technologies)))],
    [],
  )
  const statuses = ['Tous', 'Concept', 'Prototype', 'En cours', 'Terminé']
  const filteredProjects = useMemo(
    () =>
      projects.filter((project) => {
        const matchesSearch = project.title.toLowerCase().includes(search.toLowerCase())
        const matchesCategory = category === 'Toutes' || project.category === category
        const matchesStatus = status === 'Tous' || project.status === status
        const matchesTechnology =
          technology === 'Toutes' || project.technologies.includes(technology)
        return matchesSearch && matchesCategory && matchesStatus && matchesTechnology
      }),
    [search, category, status, technology],
  )

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.checkValidity()) {
      setFallbackMailto('')
      setFormStatus('Veuillez compléter tous les champs correctement.')
      form.reportValidity()
      return
    }
    if (!profile.formEndpoint) {
      const data = new FormData(form)
      const subject = String(data.get('subject') ?? '')
      const body = [
        `Nom : ${String(data.get('name') ?? '')}`,
        `Adresse e-mail : ${String(data.get('email') ?? '')}`,
        '',
        String(data.get('message') ?? ''),
      ].join('\n')
      const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setFallbackMailto(mailtoUrl)
      setFormStatus(
        'Aucun service d’envoi n’est configuré. Le message ne sera pas envoyé automatiquement.',
      )
      return
    }
    setFallbackMailto('')
    const data = new FormData(form)
    setIsSubmitting(true)
    try {
      setFormStatus('Envoi en cours…')
      const response = await fetch(profile.formEndpoint, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (!response.ok) throw new Error('Request failed')
      form.reset()
      setFormStatus('Votre message a bien été envoyé.')
    } catch {
      setFormStatus('L’envoi a échoué. Vous pouvez réessayer ou utiliser mon adresse e-mail.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleContactChange = () => {
    setFallbackMailto('')
    setFormStatus('')
  }

  return (
    <>
      <a className="skip-link" href="#contenu-principal">Aller au contenu principal</a>
      <header className="header">
        <div className="header-inner">
          <button className="brand" type="button" onClick={() => scrollTo('accueil')} aria-label="Retour à l’accueil">
            <span className="brand-mark">{profile.monogram}</span>
            <span className="brand-name">{profile.firstName} {profile.lastName}</span>
          </button>
          <nav id="navigation-principale" className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Navigation principale">
            {navItems.map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={activeSection === id ? 'nav-link active' : 'nav-link'}
                aria-current={activeSection === id ? 'location' : undefined}
                onClick={() => scrollTo(id)}
              >
                {label}
              </button>
            ))}
          </nav>
          <div className="header-actions">
            <button
              type="button"
              className="icon-button"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              aria-label={theme === 'light' ? 'Activer le mode sombre' : 'Activer le mode clair'}
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <button
              type="button"
              className="icon-button menu-button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={menuOpen}
              aria-controls="navigation-principale"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <main id="contenu-principal" tabIndex={-1}>
        <section id="accueil" className="hero section">
          <div className="hero-content reveal">
            <p className="eyebrow">Bonjour, je suis</p>
            <h1>
              {profile.firstName} <span>{profile.lastName}</span>
            </h1>
            <h2>{profile.title}</h2>
            <p className="hero-intro">{profile.introduction}</p>
            <div className="hero-actions">
              <button type="button" className="button button-primary" onClick={() => scrollTo('projets')}>
                Découvrir mes projets <ArrowRight size={17} />
              </button>
              {profile.cvUrl ? (
                <a className="button button-secondary" href={`${import.meta.env.BASE_URL}${profile.cvUrl}`} download>
                  Télécharger mon CV <Download size={17} />
                </a>
              ) : (
                <span className="button button-secondary cv-unavailable" aria-disabled="true" title="Le CV n’est pas encore ajouté">
                  CV bientôt disponible <Download size={17} />
                </span>
              )}
            </div>
            <div className="socials" aria-label="Liens professionnels">
              {profile.social.github && (
                <a href={profile.social.github} target="_blank" rel="noreferrer" aria-label="GitHub"><span className="social-icon-text" aria-hidden="true">GH</span></a>
              )}
              {profile.social.linkedin && (
                <a href={profile.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><span className="social-icon-text" aria-hidden="true">in</span></a>
              )}
              <a href={`mailto:${profile.email}`} aria-label="Envoyer un e-mail"><Mail size={20} /></a>
            </div>
            <div className="hero-stats" aria-label="Repères académiques">
              <div><strong>{String(projects.length).padStart(2, '0')}</strong><span>Projets académiques</span></div>
              <div><strong>{education[0]?.period ?? profile.availability}</strong><span>Niveau d’études</span></div>
              <div><strong>{education[0]?.title ?? profile.title}</strong><span>Filière</span></div>
            </div>
          </div>
          <div className="hero-portrait reveal">
            <figure className="portrait-frame portrait-frame-photo">
              {photoFailed ? (
                <span className="portrait-fallback" role="img" aria-label="Portrait professionnel indisponible">
                  {profile.monogram}
                </span>
              ) : (
                <img
                  src={`${import.meta.env.BASE_URL}${profile.photoUrl}`}
                  alt="Portrait professionnel de Mouna Boumeaza"
                  width="1402"
                  height="1122"
                  loading="eager"
                  fetchPriority="high"
                  onError={() => setPhotoFailed(true)}
                />
              )}
            </figure>
            <div className="availability"><span /> {profile.availability}</div>
          </div>
        </section>

        <section id="apropos" className="section">
          <div className="section-heading reveal">
            <p>À propos</p>
            <h2>Profil académique</h2>
          </div>
          <div className="about-grid">
            <article className="about-copy reveal">
              <p>{profile.about}</p>
              <div className="profile-facts">
                {profile.location && <span><MapPin size={17} /> {profile.location}</span>}
                <span><BriefcaseBusiness size={17} /> {profile.availability}</span>
              </div>
            </article>
            <div className="about-cards reveal">
              <article><h3>Centre d’intérêt</h3><ul>{profile.interests.map((item) => <li key={item}>{item}</li>)}</ul></article>
              <article><h3>Valeurs</h3><ul>{profile.values.map((item) => <li key={item}>{item}</li>)}</ul></article>
              <article><h3>Méthode de travail</h3><p>{profile.method}</p></article>
            </div>
          </div>
        </section>

        <section id="competences" className="section section-tinted">
          <div className="section-heading reveal">
            <p>Compétences</p>
            <h2>Ma boîte à outils</h2>
          </div>
          <div className="skills-grid">
            {skills.map((category) => (
              <article className={category.learning ? 'skill-card learning reveal' : 'skill-card reveal'} key={category.title}>
                <h3>{category.title}</h3>
                <div className="skill-tags">{category.items.map((item) => <span key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
          <div className="personal-skills reveal">
            <h3>Compétences personnelles</h3>
            <div className="personal-skills-list">
              {personalSkills.map((item) => <span key={item}>{item}</span>)}
            </div>
          </div>
        </section>

        <section id="projets" className="section">
          <div className="section-heading reveal">
            <p>Projets</p>
            <h2>Projets académiques</h2>
          </div>
          <div className="project-controls reveal">
            <label className="search-field">
              <Search size={18} />
              <span className="sr-only">Rechercher un projet</span>
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Rechercher un projet" />
            </label>
            <label>
              <span>Catégorie</span>
              <select value={category} onChange={(event) => setCategory(event.target.value)}>
                {categories.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label>
              <span>Statut</span>
              <select value={status} onChange={(event) => setStatus(event.target.value)}>
                {statuses.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label>
              <span>Technologie</span>
              <select value={technology} onChange={(event) => setTechnology(event.target.value)}>
                {technologies.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
          </div>
          {filteredProjects.length ? (
            <div className="projects-grid">
              {filteredProjects.map((project) => (
                <article className="project-card reveal" key={project.id}>
                  <button type="button" className={`project-visual ${project.imageClass}`} onClick={() => openProject(project)} aria-label={`Voir les détails de ${project.title}`}>
                    <span className="project-status">{project.status}</span>
                    <span className="project-placeholder">Aucune capture d’écran fournie</span>
                  </button>
                  <div className="project-card-body">
                    <p className="project-category">{project.category}</p>
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                    <div className="skill-tags">{project.technologies.map((item) => <span key={item}>{item}</span>)}</div>
                    <div className="project-links">
                      <button type="button" className="text-button" onClick={() => openProject(project)}>Voir le projet <ArrowRight size={16} /></button>
                      {project.sourceUrl && <a href={project.sourceUrl} target="_blank" rel="noreferrer">GH Code source</a>}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">Aucun projet ne correspond à ces critères.</div>
          )}
        </section>

        <section id="experience" className="section section-tinted">
          <div className="section-heading reveal"><p>Expériences académiques</p><h2>Travaux pratiques et apprentissage</h2></div>
          <div className="timeline">
            {experience.map((item) => (
              <article className="timeline-item reveal" key={item.title}>
                <div className="timeline-mark" />
                <div><p className="timeline-period">{item.period}</p><h3>{item.title}</h3><p className="timeline-org">{item.organization}</p><p>{item.description}</p>{item.result && <p className="timeline-result">{item.result}</p>}</div>
              </article>
            ))}
          </div>
        </section>

        <section id="formation" className="section">
          <div className="section-heading reveal"><p>Formation</p><h2>Mon parcours académique</h2></div>
          <div className="education-grid">
            {education.map((item) => (
              <article className="education-card reveal" key={item.title}><p>{item.period}</p><h3>{item.title}</h3><h4>{item.organization}</h4><p>{item.description}</p></article>
            ))}
          </div>
        </section>

        <section id="certifications" className="section section-tinted">
          <div className="section-heading reveal"><p>Certifications & réalisations</p><h2>Apprentissage continu</h2></div>
          {certifications.length ? (
            <div className="certification-grid">
              {certifications.map((item) => (
                <article className="certification-card reveal" key={item.title}>
                  <p>{item.date}</p><h3>{item.title}</h3><h4>{item.organization}</h4><p>{item.description}</p>
                  {item.verificationUrl && <a href={item.verificationUrl} target="_blank" rel="noreferrer">Vérifier <ExternalLink size={15} /></a>}
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state reveal">Aucune certification renseignée pour le moment.</div>
          )}
        </section>

        {services.length > 0 && (
          <section id="services" className="section">
            <div className="section-heading reveal"><p>Services</p><h2>Comment puis-je vous aider ?</h2></div>
            <div className="services-grid">{services.map((service) => <article className="service-card reveal" key={service.title}><h3>{service.title}</h3><p>{service.description}</p></article>)}</div>
          </section>
        )}

        <section id="contact" className="section contact-section">
          <div className="section-heading reveal"><p>Contact</p><h2>Échangeons à propos d’une opportunité</h2></div>
          <div className="contact-grid">
            <div className="contact-copy reveal">
              <p>Pour toute opportunité professionnelle ou collaboration, n’hésitez pas à me contacter.</p>
              <a href={`mailto:${profile.email}`}><Mail size={18} /> {profile.email}</a>
            </div>
            <form className="contact-form reveal" onSubmit={handleSubmit} noValidate={false}>
              <div className="form-row">
                <label>Nom<input name="name" type="text" required minLength={2} autoComplete="name" onChange={handleContactChange} /></label>
                <label>Adresse e-mail<input name="email" type="email" required autoComplete="email" onChange={handleContactChange} /></label>
              </div>
              <label>Objet<input name="subject" type="text" required minLength={3} onChange={handleContactChange} /></label>
              <label>Message<textarea name="message" required minLength={10} rows={6} onChange={handleContactChange} /></label>
              <button type="submit" className="button button-primary" disabled={isSubmitting}>
                {isSubmitting ? 'Envoi en cours…' : 'Envoyer'} <ArrowRight size={17} />
              </button>
              <p className="form-privacy">Les informations saisies ne sont utilisées que pour répondre à votre demande.</p>
              {formStatus && <p className="form-status" role="status" aria-live="polite">{formStatus}</p>}
              {fallbackMailto && (
                <a className="form-mailto-link" href={fallbackMailto}>
                  Préparer le courriel dans mon application de messagerie
                </a>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <button type="button" className="brand footer-brand" onClick={() => scrollTo('accueil')}><span className="brand-mark">{profile.monogram}</span></button>
          <p>© {currentYear} {profile.firstName} {profile.lastName}. Tous droits réservés.</p>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
      </footer>

      {showTop && <button type="button" className="back-to-top" onClick={() => scrollTo('accueil')} aria-label="Retour en haut"><ArrowUp size={19} /></button>}

      {selectedProject && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeProject() }}>
          <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" tabIndex={-1} ref={modalRef}>
            <button type="button" className="modal-close" onClick={closeProject} aria-label="Fermer les détails"><X size={20} /></button>
            <p className="project-category">{selectedProject.category} · {selectedProject.status}</p>
            <h2 id="project-modal-title">{selectedProject.title}</h2>
            <p className="modal-summary">{selectedProject.description}</p>
            <div className="modal-grid">
              <article><h3>Fonctionnalités</h3><ul>{selectedProject.features.map((item) => <li key={item}>{item}</li>)}</ul></article>
              <article><h3>Rôle personnel</h3><p>{selectedProject.role}</p></article>
              <article><h3>Problème</h3><p>{selectedProject.problem}</p></article>
              <article><h3>Choix techniques</h3><p>{selectedProject.choices}</p></article>
              <article><h3>Difficultés</h3><p>{selectedProject.difficulties}</p></article>
              <article><h3>Solution mise en place</h3><p>{selectedProject.solution}</p></article>
            </div>
            <div className="modal-tech"><span>Technologies</span><div className="skill-tags">{selectedProject.technologies.map((item) => <span key={item}>{item}</span>)}</div></div>
            <div className="modal-actions">
              {selectedProject.demoUrl && <a className="button button-primary" href={selectedProject.demoUrl} target="_blank" rel="noreferrer">Voir la démonstration <ExternalLink size={16} /></a>}
              {selectedProject.sourceUrl && <a className="button button-secondary" href={selectedProject.sourceUrl} target="_blank" rel="noreferrer">Code GitHub <ExternalLink size={16} /></a>}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default App
