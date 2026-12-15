'use client';
import { useEffect, useState } from 'react';

// Side list on the Services page. It highlights the service currently on screen.
export default function ServiceIndex({ items }) {
  const [active, setActive] = useState(items[0].slug);

  useEffect(() => {
    const update = () => {
      // The active service is the last one whose top has passed the upper third of the screen.
      let current = items[0].slug;
      for (const { slug } of items) {
        const el = document.getElementById(slug);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) current = slug;
      }
      setActive(current);
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, [items]);

  return (
    <nav className="sindex" aria-label="Services on this page">
      <ul>
        {items.map((s, i) => (
          <li key={s.slug}>
            <a href={`#${s.slug}`} aria-current={active === s.slug ? 'true' : undefined}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              {s.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
