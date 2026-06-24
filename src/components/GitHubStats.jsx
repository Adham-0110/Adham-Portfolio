import { githubStats, profile } from '../data/portfolioData';
import Reveal from './Reveal';

export default function GitHubStats() {
  return (
    <section id="github" className="sec sec-dark">
      <div className="container" style={{ textAlign: 'center' }}>
        <Reveal>
          <p className="sec-small" style={{ textAlign: 'center' }}>
            OPEN SOURCE
          </p>
          <h2 className="sec-title" style={{ textAlign: 'center' }}>
            GitHub Activity.
          </h2>
          <p className="sec-desc" style={{ margin: '0 auto 3rem', textAlign: 'center' }}>
            Building in public — 20+ repositories spanning full-stack apps, experiments, and
            tools.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="gh-stats" style={{ transitionDelay: '0.08s' }}>
            {githubStats.map((stat) => (
              <div className={`gh-stat ghs-${stat.theme}`} key={stat.id}>
                <span className="gh-ico">{stat.icon}</span>
                <span className="gh-num">{stat.value}</span>
                <div className="gh-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.18}>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="gh-btn"
            style={{ transitionDelay: '0.18s' }}
          >
            ⬡ &nbsp;Visit GitHub Profile →
          </a>
        </Reveal>
      </div>
    </section>
  );
}
