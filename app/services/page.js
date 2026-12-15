import Link from 'next/link';
import Reveal from '@/components/Reveal';
import ServiceArt from '@/components/ServiceArt';
import ServiceIndex from '@/components/ServiceIndex';
import { services, fieldAnalytics, processSteps, plans, industries } from '@/data/content';

export const metadata = {
  title: 'Services | HorizonAI Tech',
  description:
    'Computer vision, AI and machine learning, data engineering, automation, software development, cloud and IT consulting from HorizonAI Technologies.',
};

export default function Services() {
  return (
    <>
      <div className="phead">
        <div className="wrap">
          <h1>Services</h1>
          <p>Practical AI and software, from the first question to a system your team runs every day.</p>
          <div className="cta">
            <Link className="btn" href="/contact">Discuss your project</Link>
            <a className="btn alt" href="#agriculture-ai">See agriculture AI</a>
          </div>
        </div>
      </div>

      <section>
        <div className="wrap slayout">
          <ServiceIndex items={services.map(({ slug, title }) => ({ slug, title }))} />
          <div className="slist">
            {services.map((s) => (
              <Reveal as="article" key={s.slug} id={s.slug} className="sp">
                <ServiceArt kind={s.slug} />
                <div className="sp-body">
                  <h2>{s.title}</h2>
                  <p>{s.text}</p>
                  <div className="sp-cols">
                    <div>
                      <h3>What you get</h3>
                      <ul className="ticks">{s.gets.map((g) => <li key={g}>{g}</li>)}</ul>
                    </div>
                    <div>
                      <h3>Typical uses</h3>
                      <ul className="chips">{s.uses.map((u) => <li key={u}>{u}</li>)}</ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="field" id="agriculture-ai">
        <div className="wrap">
          <span className="eyebrow">Flagship work</span>
          <h2 className="h2">Field intelligence for agriculture</h2>
          <p className="lead">Built for quality assurance in oilseed and general seed production in Pakistan.</p>
          <div className="agrid">
            {fieldAnalytics.map((a, i) => (
              <Reveal as="figure" key={a.title} delay={(i % 3) * 0.08}>
                <div className="vf"><img src={a.img} alt={a.alt} className={a.cls} loading="lazy" /></div>
                <figcaption>
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                </figcaption>
              </Reveal>
            ))}
          </div>
          <div className="cta">
            <Link className="btn" href="/agriculture">How the workflow runs</Link>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <span className="eyebrow">How we work</span>
          <h2 className="h2">Five steps, no surprises</h2>
          <ol className="steps">
            {processSteps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.08}>
                <span className="dot">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="tint">
        <div className="wrap">
          <span className="eyebrow">Ways to work with us</span>
          <h2 className="h2">Start as small as you like</h2>
          <div className="plans">
            {plans.map((p, i) => (
              <Reveal key={p.title} className="plan" delay={i * 0.08}>
                <span className={`sunrise s${i + 1}`} aria-hidden="true" />
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <span className="eyebrow">Where it applies</span>
          <h2 className="h2">One toolkit, many fields</h2>
          <div className="ind">
            {industries.map(([title, text], i) => (
              <Reveal key={title} delay={i * 0.08}>
                <b>{title}</b>
                {text}
              </Reveal>
            ))}
          </div>

          <Reveal className="band">
            <div>
              <h2 className="h2">Not sure which service fits?</h2>
              <p>Describe the problem in a few lines and we will suggest where to start.</p>
            </div>
            <Link className="btn" href="/contact">Contact us</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
