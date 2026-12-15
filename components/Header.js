'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  ['/services', 'Services'],
  ['/agriculture', 'Agriculture'],
  ['/projects', 'Projects'],
  ['/about', 'About'],
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false); // mobile menu
  const [scrolled, setScrolled] = useState(false); // solid background once the page moves

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    const close = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);

  return (
    <header className={scrolled || open ? 'solid' : undefined}>
      <div className="wrap nav">
        <Link className="brand" href="/" aria-label="HorizonAI Tech home" onClick={() => setOpen(false)}>
          <img src="/images/logo.png" alt="HorizonAITech" height="52" />
        </Link>
        <button className="menu-btn" type="button" aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(!open)}>
          <span className="sr">Menu</span>
          <i aria-hidden="true" />
        </button>
        <nav id="primary-nav" aria-label="Primary" className={open ? 'open' : undefined}>
          <ul>
            {links.map(([href, label]) => (
              <li key={href}>
                <Link href={href} aria-current={path.startsWith(href) ? 'page' : undefined} onClick={() => setOpen(false)}>
                  {label}
                </Link>
              </li>
            ))}
            <li className="mo">
              <Link href="/contact" aria-current={path === '/contact' ? 'page' : undefined} onClick={() => setOpen(false)}>
                Contact
              </Link>
            </li>
          </ul>
        </nav>
        <Link className="btn nav-cta" href="/contact">Contact us</Link>
      </div>
    </header>
  );
}
