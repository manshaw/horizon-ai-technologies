import Link from 'next/link';
import Reveal from '@/components/Reveal';
import ServiceArt from '@/components/ServiceArt';
import { services, projects } from '@/data/content';

const TITLE = 'HorizonAI Tech';
const HIGHLIGHT = [TITLE.indexOf('AI'), TITLE.indexOf('AI') + 1]; // letters shown in the accent colour

export default function Home() {
  return (
    <>
      <div className="hero">
        <div className="hbg">
          <img src="/images/hero.jpg" alt="Drone flying over a canola field" />
        </div>
        <div className="wrap mk">
          <h1 className="mark" aria-label={TITLE}>
            {[...TITLE].map((c, i) => (
              <span key={i} aria-hidden="true" className={HIGHLIGHT.includes(i) ? 'hl' : undefined} style={{ animationDelay: `${0.25 + i * 0.05}s` }}>
                {c === ' ' ? ' ' : c}
              </span>
            ))}
          </h1>
          <p>Intelligence, above all. We build AI, computer vision and software solutions, starting with agriculture.</p>
          <div className="cta">
            <Link className="btn" href="/services">Explore our services</Link>
            <Link className="btn alt" href="/contact">Talk to our team</Link>
          </div>
        </div>
      </div>

      <section id="services">
        <div className="wrap">
          <div className="shead">
            <div>
              <span className="eyebrow">Services</span>
              <h2 className="h2">From raw data to a working product</h2>
              <p className="lead">Six services from one team. Start with a single model or hand us the whole platform.</p>
            </div>
            <Link className="btn solid" href="/services">View all services</Link>
          </div>

          <div className="bento">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 0.08}>
                <Link className="sc" href={`/services#${s.slug}`}>
                  <ServiceArt kind={s.slug} />
                  <div className="sc-body">
                    <h3>{s.title}</h3>
                    <p>{s.short}</p>
                    <span className="more">Learn more <span aria-hidden="true">→</span></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="field">
        <div className="wrap fsplit">
          <Reveal>
            <span className="eyebrow">Flagship work</span>
            <h2 className="h2">Agriculture is where we started</h2>
            <p>Drone imagery becomes plant counts, weed locations, crop health maps and inspection reports.</p>
            <ul className="ticks">
              {projects.map((p) => <li key={p.title}>{p.title}</li>)}
            </ul>
            <div className="cta">
              <Link className="btn" href="/agriculture">Explore agriculture AI</Link>
              <Link className="btn alt" href="/projects">See projects</Link>
            </div>
          </Reveal>
          <Reveal className="tiles" delay={0.1}>
            {projects.map((p) => (
              <figure key={p.title}>
                <div className="vf"><img src={p.img} alt={p.alt} loading="lazy" /></div>
                <figcaption>{p.title}</figcaption>
              </figure>
            ))}
          </Reveal>
        </div>
      </section>

      <section>
        <div className="wrap">
          <Reveal className="band">
            <div>
              <h2 className="h2">Have a workflow or a dataset in mind?</h2>
              <p>Tell us what you want to improve and we will reply with next steps.</p>
            </div>
            <Link className="btn" href="/contact">Start a conversation</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
