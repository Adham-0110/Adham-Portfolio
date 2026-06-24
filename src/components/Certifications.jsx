import { certifications } from '../data/portfolioData';
import Reveal from './Reveal';

export default function Certifications() {
  return (
    <section id="certs" className="sec">
      <div className="container">
        <Reveal>
          <p className="sec-small">MY CREDENTIALS</p>
          <h2 className="sec-title">Certifications.</h2>
        </Reveal>

        <div className="certs-grid">
          {certifications.map((cert, index) => (
            <Reveal key={cert.id} delay={0.05 + index * 0.05}>
              <div className="cert-card" style={{ transitionDelay: `${0.05 + index * 0.05}s` }}>
                <div className="cert-ico" style={{ background: cert.iconBg }}>
                  {cert.icon}
                </div>
                <div>
                  <div className="cert-title">{cert.title}</div>
                  <div className="cert-org">{cert.org}</div>
                  <div
                    className="cert-badge"
                    style={{
                      background: cert.badgeBg,
                      border: `1px solid ${cert.badgeBorder}`,
                      color: cert.badgeColor,
                    }}
                  >
                    {cert.badge}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
