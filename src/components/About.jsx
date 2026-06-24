import { overview, roles } from '../data/portfolioData';
import Reveal from './Reveal';

export default function About() {
  return (
    <section id="about" className="sec sec-dark">
      <div className="container">
        <Reveal>
          <p className="sec-small">{overview.label}</p>
          <h2 className="sec-title">{overview.title}</h2>
          <p className="sec-desc">{overview.description}</p>
        </Reveal>

        <div className="role-grid">
          {roles.map((role, index) => (
            <Reveal key={role.id} delay={0.05 + index * 0.05}>
              <div className="role-card" style={{ transitionDelay: `${0.05 + index * 0.05}s` }}>
                <span className="role-gem">{role.icon}</span>
                <div className="role-name">{role.name}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
