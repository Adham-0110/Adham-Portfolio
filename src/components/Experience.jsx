import { timeline } from '../data/portfolioData';
import Reveal from './Reveal';

export default function Experience() {
  return (
    <section id="experience" className="sec">
      <div className="container">
        <Reveal>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <p className="sec-small" style={{ textAlign: 'center' }}>
              WHAT I HAVE DONE SO FAR
            </p>
            <h2 className="sec-title" style={{ textAlign: 'center' }}>
              Education & Training.
            </h2>
          </div>
        </Reveal>

        <div className="tl-outer">
          <div className="tl-spine" />
          <ul className="tl-list">
            {timeline.map((entry, index) => (
              <TimelineItem key={entry.id} entry={entry} delay={index * 0.1} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ entry, delay }) {
  const isFlipped = entry.side === 'right';
  const dateParts = entry.date.split(' – ');

  const card = (
    <div className="te-card">
      <h3>{entry.title}</h3>
      <div className="org">{entry.org}</div>
      <ul>
        {entry.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </div>
  );

  const node = (
    <div className="te-mid">
      <div className="te-node">{entry.icon}</div>
      <div className="te-date">
        {dateParts.map((part, i) => (
          <span key={part}>
            {i > 0 && '– '}
            {part}
            {i < dateParts.length - 1 && <br />}
          </span>
        ))}
      </div>
    </div>
  );

  return (
    <Reveal direction="up" delay={delay}>
      <li className={`tl-entry ${isFlipped ? 'flip' : ''}`} style={{ transitionDelay: `${delay}s` }}>
        {isFlipped ? (
          <>
            <div className="te-left te-empty" />
            {node}
            <div className="te-right">{card}</div>
          </>
        ) : (
          <>
            <div className="te-left">{card}</div>
            {node}
            <div className="te-right te-empty" />
          </>
        )}
      </li>
    </Reveal>
  );
}
