import { profile } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="foot-logo">&lt; Adham M /&gt;</div>
      <p>
        Full Stack MERN Developer · <span>{profile.email}</span> · <span>{year}</span>
      </p>
    </footer>
  );
}
