import Link from 'next/link';
import { services } from '@/data/content';

export default function Footer() {
  return (
    <footer>
      <div className="wrap fgrid">
        <div>
          <img src="/images/logo.png" alt="HorizonAITech" height="64" />
          <p>Applied AI, computer vision and software engineering from Pakistan.</p>
        </div>
        <div>
          <h2>Services</h2>
          <ul>
            {services.map((s) => (
              <li key={s.slug}><Link href={`/services#${s.slug}`}>{s.title}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Company</h2>
          <ul>
            <li><Link href="/agriculture">Agriculture AI</Link></li>
            <li><Link href="/projects">Projects</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h2>Get in touch</h2>
          <ul>
            <li><a href="mailto:info@horizonaitechnologies.com">info@horizonaitechnologies.com</a></li>
            <li><a href="tel:+923336781336">0333 6781336</a></li>
          </ul>
        </div>
      </div>
      <div className="wrap fbase">
        <span>© 2026 HORIZONAI TECHNOLOGIES (SMC-PRIVATE) LIMITED</span>
        <span>Intelligence, above all.</span>
      </div>
    </footer>
  );
}
