import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import './Projects.css';
import projects from '../data/projectsData';

const DESKTOP_QUERY = '(min-width: 768px)';

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(DESKTOP_QUERY).matches,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(DESKTOP_QUERY);
    const updateLayout = (event) => setIsDesktop(event.matches);

    setIsDesktop(mediaQuery.matches);
    mediaQuery.addEventListener('change', updateLayout);
    return () => mediaQuery.removeEventListener('change', updateLayout);
  }, []);

  return isDesktop;
}

function ProjectLinks({ project, onClick }) {
  return (
    <div className="project-actions">
      <a
        className="project-action project-action--secondary"
        href={project.githubLink}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
      >
        GitHub
      </a>
      {project.liveLink && (
        <a
          className="project-action project-action--secondary"
          href={project.liveLink}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClick}
        >
          Live
        </a>
      )}
    </div>
  );
}

function ProjectRow({ project, onOpen }) {
  const handleKeyDown = (event) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onOpen(project, event.currentTarget);
    }
  };

  return (
    <article
      className="project-row"
      tabIndex={0}
      role="group"
      aria-label={`${project.title}. Press Enter to view details.`}
      onClick={(event) => onOpen(project, event.currentTarget)}
      onKeyDown={handleKeyDown}
    >
      <img className="project-row-image" src={project.image} alt={project.title} />
      <div className="project-row-content">
        <span className="project-category">{project.category}</span>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-summary">{project.summary}</p>
        <ul className="project-tech-list" aria-label="Technologies">
          {project.tech.map((technology) => (
            <li className="project-tech-chip" key={technology}>{technology}</li>
          ))}
        </ul>
        <p className="project-outcome">
          <strong>Outcome:</strong> {project.outcome}
        </p>
        <div className="project-row-actions">
          <button
            className="project-action project-action--primary"
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onOpen(project, event.currentTarget);
            }}
          >
            Details
          </button>
          <ProjectLinks
            project={project}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      </div>
    </article>
  );
}

function ProjectModal({ project, triggerRef, onClose }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusableElements = dialogRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusableElements?.length) {
        event.preventDefault();
        dialogRef.current?.focus();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const activeElement = document.activeElement;
      const focusIsInsideDialog = dialogRef.current?.contains(activeElement);
      if (event.shiftKey && (activeElement === firstElement || !focusIsInsideDialog)) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && (activeElement === lastElement || !focusIsInsideDialog)) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      triggerRef.current?.focus();
    };
  }, [onClose, triggerRef]);

  return (
    <div
      className="project-modal-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        tabIndex={-1}
        ref={dialogRef}
      >
        <button
          className="project-modal-close"
          type="button"
          aria-label="Close project details"
          onClick={onClose}
          ref={closeButtonRef}
        >
          <span aria-hidden="true">&times;</span>
        </button>
        <img className="project-modal-image" src={project.image} alt={project.title} />
        <div className="project-modal-content">
          <span className="project-category">{project.category}</span>
          <h2 id="project-modal-title">{project.title}</h2>
          <div className="project-detail-block" aria-labelledby="project-problem-label">
            <h3 id="project-problem-label">Problem</h3>
            <p>{project.problem}</p>
          </div>
          <div className="project-detail-block" aria-labelledby="project-solution-label">
            <h3 id="project-solution-label">Solution</h3>
            <p>{project.solution}</p>
          </div>
          <div className="project-detail-block" aria-labelledby="project-tech-label">
            <h3 id="project-tech-label">Tech</h3>
            <ul className="project-tech-list" aria-label="Technologies">
              {project.tech.map((technology) => (
                <li className="project-tech-chip" key={technology}>{technology}</li>
              ))}
            </ul>
          </div>
          <div className="project-detail-block" aria-labelledby="project-outcome-label">
            <h3 id="project-outcome-label">Outcome</h3>
            <p>{project.outcome}</p>
          </div>
          <ProjectLinks project={project} />
        </div>
      </div>
    </div>
  );
}

function ProjectSlide({ project, index, total }) {
  return (
    <article
      className="project-slide"
      aria-label={`${project.title}, project ${index + 1} of ${total}`}
    >
      <img className="project-slide-image" src={project.image} alt={project.title} />
      <dl className="project-slide-details">
        <div>
          <dt>Title</dt>
          <dd>{project.title}</dd>
        </div>
        <div>
          <dt>Problem</dt>
          <dd>{project.problem}</dd>
        </div>
        <div>
          <dt>Solution</dt>
          <dd>{project.solution}</dd>
        </div>
        <div>
          <dt>Tech</dt>
          <dd>{project.tech.join(', ')}</dd>
        </div>
        <div>
          <dt>Outcome</dt>
          <dd>{project.outcome}</dd>
        </div>
      </dl>
      <ProjectLinks project={project} />
    </article>
  );
}

function ProjectCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef(null);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return undefined;

    let animationFrame = 0;
    const updateActiveIndex = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(() => {
        const slideWidth = carousel.clientWidth;
        if (!slideWidth) return;
        const nextIndex = Math.round(carousel.scrollLeft / slideWidth);
        setActiveIndex(Math.max(0, Math.min(nextIndex, projects.length - 1)));
      });
    };

    carousel.addEventListener('scroll', updateActiveIndex, { passive: true });
    window.addEventListener('resize', updateActiveIndex);
    updateActiveIndex();
    return () => {
      carousel.removeEventListener('scroll', updateActiveIndex);
      window.removeEventListener('resize', updateActiveIndex);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  const scrollToSlide = (index) => {
    const carousel = carouselRef.current;
    const slide = carousel?.children[index];
    if (!carousel || !slide) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    carousel.scrollTo({
      left: slide.offsetLeft,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  };

  const scrollBySlide = (direction) => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    carousel.scrollBy({
      left: carousel.clientWidth * direction,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <div className="projects-mobile">
      <div
        className="project-carousel"
        ref={carouselRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Projects"
      >
        {projects.map((project, index) => (
          <ProjectSlide
            key={project.title}
            project={project}
            index={index}
            total={projects.length}
          />
        ))}
      </div>
      <div className="project-carousel-controls">
        <button
          className="project-carousel-arrow"
          type="button"
          aria-label="Previous project"
          disabled={activeIndex === 0}
          onClick={() => scrollBySlide(-1)}
        >
          <span aria-hidden="true">&larr;</span>
        </button>
        <div className="project-carousel-dots" role="group" aria-label="Choose a project">
          {projects.map((project, index) => (
            <button
              key={project.title}
              className={`project-carousel-dot${activeIndex === index ? ' is-active' : ''}`}
              type="button"
              aria-label={`Go to project ${index + 1}: ${project.title}`}
              aria-current={activeIndex === index ? 'true' : undefined}
              onClick={() => scrollToSlide(index)}
            />
          ))}
        </div>
        <button
          className="project-carousel-arrow"
          type="button"
          aria-label="Next project"
          disabled={activeIndex === projects.length - 1}
          onClick={() => scrollBySlide(1)}
        >
          <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
      <p className="project-carousel-counter" aria-live="polite">
        {activeIndex + 1} / {projects.length}
      </p>
    </div>
  );
}

function Projects() {
  const isDesktop = useIsDesktop();
  const [visibleCount, setVisibleCount] = useState(3);
  const [selectedProject, setSelectedProject] = useState(null);
  const triggerRef = useRef(null);
  const headingRef = useRef(null);
  const closeModal = useCallback(() => setSelectedProject(null), []);
  const visibleProjects = projects.slice(0, visibleCount);
  const showingAllProjects = visibleCount >= projects.length;

  useLayoutEffect(() => {
    setVisibleCount(3);
    setSelectedProject(null);
    triggerRef.current = null;
  }, [isDesktop]);

  const openProject = (project, trigger) => {
    triggerRef.current = trigger;
    setSelectedProject(project);
  };

  const handleProjectCount = () => {
    if (showingAllProjects) {
      setVisibleCount(3);
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      headingRef.current?.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
      return;
    }

    setVisibleCount((count) => Math.min(count + 3, projects.length));
  };

  return (
    <section id="projects" className="projects">
      <h2 className="projects-heading" ref={headingRef}>PROJECTS</h2>
      <p className="projects-subtitle">A selection of my recent work.</p>

      {isDesktop ? (
        <div className="projects-desktop">
          <div className="project-list">
            {visibleProjects.map((project) => (
              <ProjectRow
                key={project.title}
                project={project}
                onOpen={openProject}
              />
            ))}
          </div>
          <div className="project-list-footer">
            <p className="project-count">Showing {visibleProjects.length} of {projects.length}</p>
            <button
              className="project-action project-action--primary project-count-toggle"
              type="button"
              onClick={handleProjectCount}
              aria-expanded={visibleCount > 3}
            >
              {showingAllProjects ? 'Show Less Projects' : 'Show More Projects'}
              {' '}
              <span className="project-toggle-arrow" aria-hidden="true">
                {showingAllProjects ? '\u2191' : '\u2193'}
              </span>
            </button>
          </div>
          {selectedProject && (
            <ProjectModal
              project={selectedProject}
              triggerRef={triggerRef}
              onClose={closeModal}
            />
          )}
        </div>
      ) : (
        <ProjectCarousel />
      )}
    </section>
  );
}

export default Projects;
