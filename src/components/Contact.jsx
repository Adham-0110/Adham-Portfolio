import { profile, socialLinks } from '../data/portfolioData';
import Reveal from './Reveal';

export default function Contact() {
  const handleDownloadResume = (e) => {
    e.preventDefault();
    const link = document.createElement('a');
    link.href = profile.resumeUrl;
    link.download = 'Adham_M_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="contact" className="sec">
      <div className="container">
        <div className="contact-grid">
          <Reveal direction="left">
            <div className="contact-panel">
              <p className="sec-small">GET IN TOUCH</p>
              <h2 className="contact-h">Contact.</h2>
              <p className="contact-sub">
                I&apos;m actively looking for full-stack development opportunities. Whether it&apos;s
                a full-time role, freelance project, or collaboration — reach out anytime.
              </p>

              <p className="connect-label">Connect with Me</p>
              <ul className="social-list">
                {socialLinks.map((link) => (
                  <li className="social-item" key={link.id}>
                    <a
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    >
                      <span className="soc-icon">{link.icon}</span>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="contact-actions">
                <a href={`mailto:${profile.email}`} className="contact-btn email-btn">
                  ✉ Email Me
                </a>
                <a
                  href={profile.resumeUrl}
                  className="contact-btn resume-btn"
                  onClick={handleDownloadResume}
                >
                  ⬇ Download Resume
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
