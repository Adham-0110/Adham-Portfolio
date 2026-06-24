import { techStack } from '../data/portfolioData';
import Reveal from './Reveal';

export default function Skills() {
  return (
    <section id="skills" className="sec sec-dark">
      <div className="container" style={{ textAlign: 'center' }}>
        <Reveal>
          <p className="sec-small" style={{ textAlign: 'center' }}>
            MY TOOLKIT
          </p>
          <h2 className="sec-title" style={{ textAlign: 'center' }}>
            Technologies.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="tech-wrap" style={{ transitionDelay: '0.1s' }}>
            {techStack.map((tech) => (
              <div className="tech-b" key={tech.id}>
                <div className="tech-hex">{tech.icon}</div>
                <span className="tech-label">{tech.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
