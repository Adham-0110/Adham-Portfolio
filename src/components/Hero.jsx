import { useEffect, useRef, useState } from 'react';
import { profile, heroStats } from '../data/portfolioData';
import heroBgImage from '../assets/hero-bg.jpg';
import Reveal from './Reveal';

export default function Hero() {
  const handleDownloadResume = (e) => {
    e.preventDefault();
    const link = document.createElement('a');
    link.href = profile.resumeUrl;
    link.download = 'Adham_M_Resume.pdf';
    link.click();
  };

  return (
    <section id="hero">
      <div
        className="hero-photo-bg"
        style={{ '--hero-bg-image': `url(${heroBgImage})` }}
      />
      <div className="nebula-cloud nc1" />
      <div className="nebula-cloud nc2" />

      <div className="hero-vline">
        <div className="vline-dot" />
        <div className="vline-bar" />
        <div className="vline-dot2" />
      </div>

      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-blink" />
          &nbsp;Available for hire
        </div>

        <h1 className="hero-h">
          <span className="white-part">Hi, I&apos;m</span>
          <span className="pink-part">{profile.name}</span>
        </h1>

        <p className="hero-role">
          {profile.role}
          <span className="sep">|</span>
          {profile.roleSecondary}
        </p>

        <div className="hero-actions">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-btn hb-primary"
          >
            ⚡ View My Work
          </a>
          <a href="#" className="hero-btn hb-secondary" onClick={handleDownloadResume}>
            ⬇ Download CV
          </a>
        </div>

        <div className="hero-stats">
          {heroStats.map((stat) => (
            <div className="hstat" key={stat.id}>
              <div className="hstat-num">
                {stat.animated ? <CountUp target={stat.value} suffix={stat.suffix} /> : stat.value}
              </div>
              <div className="hstat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="scroll-mouse">
        <div className="mouse-box">
          <div className="mouse-wheel" />
        </div>
        <span className="scroll-label">scroll</span>
      </div>
    </section>
  );
}

function CountUp({ target, suffix = '' }) {
  const [value, setValue] = useState('0');
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let current = 0;
          const timer = setInterval(() => {
            current += 1;
            if (current >= target) {
              setValue(`${target}${suffix}`);
              clearInterval(timer);
            } else {
              setValue(String(current));
            }
          }, 60);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target, suffix]);

  return <span ref={ref}>{value}</span>;
}
