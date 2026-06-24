import { useEffect, useRef, useState } from 'react';

/**
 * Reveal
 * Simple wrapper that fades/slides an element into view when it
 * enters the viewport. Replaces the original useScrollReveal hook
 * for a beginner-friendly component-only approach.
 */
export default function Reveal({ children, className = '', direction = 'up', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.09, rootMargin: '0px 0px -50px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const dirClass = direction === 'left' ? 'rev-l' : direction === 'right' ? 'rev-r' : 'rev';

  return (
    <div
      ref={ref}
      className={`${dirClass} ${visible ? 'in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}
