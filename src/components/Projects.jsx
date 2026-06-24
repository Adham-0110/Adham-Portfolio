import { useEffect, useRef } from 'react';
import { projects } from '../data/portfolioData';
import Reveal from './Reveal';

export default function Projects() {
  return (
    <section id="projects" className="sec">
      <div className="container">
        <Reveal>
          <p className="sec-small">MY WORK</p>
          <h2 className="sec-title">Projects.</h2>
          <p className="sec-desc">
            These projects showcase my skills and experience through real-world examples. Each is
            briefly described with links to code repositories and live demos — reflecting my
            ability to solve complex problems, work across the full stack, and ship polished
            products.
          </p>
        </Reveal>

        <div className="proj-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} delay={0.05 + index * 0.05} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, delay }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const node = cardRef.current;
    if (!node) return;

    const handleMouseMove = (e) => {
      const rect = node.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = (y / rect.height - 0.5) * 8;
      const rotateY = -(x / rect.width - 0.5) * 8;
      node.style.transform = `translateY(-8px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      node.style.transformStyle = 'preserve-3d';
    };

    const handleMouseLeave = () => {
      node.style.transform = '';
      node.style.transition = 'transform .5s cubic-bezier(.16,1,.3,1)';
      setTimeout(() => {
        node.style.transition = '';
      }, 500);
    };

    node.addEventListener('mousemove', handleMouseMove);
    node.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      node.removeEventListener('mousemove', handleMouseMove);
      node.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <Reveal delay={delay}>
      <div ref={cardRef} className="proj-card" style={{ transitionDelay: `${delay}s` }}>
        <div className="proj-img">
          <div className={`proj-img-inner proj-img-${project.theme}`} />
          <span className="proj-emoji">{project.emoji}</span>
          <div className="proj-shine" />
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="proj-gh"
            title="GitHub"
          >
            ⬡
          </a>
        </div>

        <div className="proj-body">
          {project.live && (
            <div className="proj-live-badge">
              <span className="proj-live-dot" />
              Live
            </div>
          )}
          <div className="proj-title">{project.title}</div>
          <p className="proj-desc">{project.description}</p>
          <div className="proj-tags">
            {project.tags.map((tag) => (
              <span className="ptag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
          <div className="proj-links">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="plink pl-code"
            >
              ⬡ Code
            </a>
            <a
              href={project.liveUrl}
              target={project.liveUrl.startsWith('http') ? '_blank' : undefined}
              rel={project.liveUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="plink pl-live"
            >
              ↗ {project.liveUrl === '#hero' ? "You're Here" : 'Live Demo'}
            </a>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
