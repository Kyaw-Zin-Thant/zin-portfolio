import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CopyEmail, HomepageShortcuts } from '@/components/home/HomepageActions';
import { homepageData } from '@/data/homepage';
import { profile } from '@/data/portfolio';

const { meta, hero, selectedWork, technologies, valueAreas, howIWork, credentials, writing, contact } =
  homepageData;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: meta.url },
  openGraph: { ...meta, type: 'website' },
};

export default function Home() {
  return (
    <div data-portfolio-home className="folio mx-auto max-w-5xl px-5 sm:px-8">
      <section className="py-14 sm:py-24" aria-labelledby="home-name">
        <div className="grid items-center gap-7 md:grid-cols-[minmax(0,1fr)_minmax(0,15rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,19rem)] lg:gap-10">
          <div>
            <h1 id="home-name" className="text-4xl font-semibold tracking-tight sm:text-6xl">{hero.name}</h1>
            <p className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">{hero.role}</p>
            <p className="folio-muted mt-5 max-w-2xl leading-relaxed">{hero.summary}</p>
            <div className="folio-muted mt-5 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs">
              <span>{hero.status}</span>
              <span>{hero.location}</span>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
              {hero.links.map(({ label, href }, index) => (
                <a key={href} href={href} className={index === 0 ? 'folio-primary' : 'folio-link px-2 py-2'}>
                  {label}
                </a>
              ))}
            </div>
          </div>
          <div className="folio-rule relative aspect-[4/3] w-full max-w-xs overflow-hidden rounded-xl border md:justify-self-end">
            <Image
              src={profile.profileImage}
              alt={hero.name}
              fill
              priority
              sizes="(min-width: 1024px) 304px, (min-width: 768px) 240px, (min-width: 365px) 320px, calc(100vw - 40px)"
              className="object-cover object-center"
            />
          </div>
        </div>
        <dl className="folio-rule mt-9 grid grid-cols-2 border-y sm:grid-cols-4">
          {hero.metrics.map(({ value, label }) => (
            <div key={label} className="folio-metric">
              <dt className="folio-muted mt-1 text-xs leading-relaxed">{label}</dt>
              <dd className="order-first font-mono text-sm font-semibold sm:text-base">{value}</dd>
            </div>
          ))}
        </dl>
        <HomepageShortcuts />
      </section>

      <section id="work" tabIndex={-1} className="folio-section" aria-labelledby="work-heading">
        <h2 id="work-heading" className="folio-heading">Selected work</h2>
        <div className="mt-6 space-y-5">
          {selectedWork.map((project) => (
            <article key={project.id} className="folio-rule rounded-xl border p-5 sm:p-7">
              <header>
                <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
                <p className="mt-2 text-sm">{project.role}{project.subtitle && ` · ${project.subtitle}`}</p>
                <p className="folio-muted mt-1 font-mono text-xs">
                  {project.period}{project.location && ` · ${project.location}`}
                </p>
              </header>
              <p className="folio-muted mt-4 max-w-3xl leading-relaxed">{project.summary}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed">
                {project.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-2 font-mono text-xs" aria-label="Project stack">
                {project.stack.map((item) => <li key={item} className="folio-rule rounded-md border px-2 py-1">{item}</li>)}
              </ul>
              <details className="folio-rule mt-5 border-t pt-3">
                <summary className="folio-link w-fit cursor-pointer py-1 text-sm">View architecture</summary>
                <ol className="folio-muted mt-3 flex flex-wrap gap-x-2 gap-y-2 font-mono text-xs leading-relaxed" aria-label="Architecture pipeline">
                  {project.architectureFlow.map((node, index) => (
                    <li key={node} className="inline-flex items-baseline gap-2">
                      {index > 0 && <span aria-hidden="true">→</span>}
                      <span>{node}</span>
                    </li>
                  ))}
                </ol>
              </details>
              {project.caseStudy && (
                <div className="folio-surface mt-5 rounded-lg p-4">
                  <Link href={project.caseStudy.href} className="folio-link font-semibold">{project.caseStudy.title} <span aria-hidden="true">↗</span></Link>
                  <p className="folio-muted mt-2 text-sm leading-relaxed">{project.caseStudy.outcome}</p>
                </div>
              )}
            </article>
          ))}
        </div>
        <p className="folio-muted mt-5 font-mono text-xs leading-relaxed">
          <span className="folio-foreground">Technologies</span> · {technologies.join(' · ')}
        </p>
      </section>

      <section id="value" tabIndex={-1} className="folio-section" aria-labelledby="value-heading">
        <h2 id="value-heading" className="folio-heading">Where I create value</h2>
        <dl className="folio-rule mt-6 border-y">
          {valueAreas.map(({ area, description }) => (
            <div key={area} className="folio-rule grid gap-y-1 py-4 not-first:border-t sm:grid-cols-[1fr_2fr] sm:gap-x-6">
              <dt className="text-sm font-medium">{area}</dt>
              <dd className="folio-muted text-sm leading-relaxed">{description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="process" tabIndex={-1} className="folio-section" aria-labelledby="process-heading">
        <h2 id="process-heading" className="folio-heading">How I work</h2>
        <ul className="mt-6 space-y-4 text-sm leading-relaxed">
          {howIWork.principles.map(({ title, detail }) => (
            <li key={title} className="folio-muted"><span className="folio-foreground">{title}</span> — {detail}</li>
          ))}
        </ul>
        <dl className="folio-rule mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-2 border-t pt-4">
          <dt className="text-sm font-medium">Tools</dt>
          <dd className="folio-muted font-mono text-xs leading-relaxed">{howIWork.tools.join(' · ')}</dd>
        </dl>
      </section>

      <section id="writing" tabIndex={-1} className="folio-section" aria-labelledby="writing-heading">
        <h2 id="writing-heading" className="folio-heading">Writing</h2>
        <ul className="folio-rule mt-6 border-y">
          {writing.map(({ title, platform, href }) => (
            <li key={title} className="folio-rule not-first:border-t">
              <a href={href} className="folio-link flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-4 text-sm">
                <span>{title}</span>
                <span className="folio-muted font-mono text-xs">{platform} <span aria-hidden="true">↗</span></span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="folio-section" aria-labelledby="credentials-heading">
        <h2 id="credentials-heading" className="folio-heading">Credentials</h2>
        <p className="mt-5 text-sm">{credentials.education.degree}</p>
        <p className="folio-muted mt-1 text-sm">{credentials.education.institution}</p>
        <ul className="folio-muted mt-4 space-y-1 text-sm">
          {credentials.certifications.map((name) => <li key={name}>{name}</li>)}
        </ul>
      </section>

      <section id="contact" tabIndex={-1} className="folio-section" aria-labelledby="contact-heading">
        <h2 id="contact-heading" className="folio-heading">{contact.heading}</h2>
        <p className="folio-muted mt-4 max-w-2xl leading-relaxed">{contact.summary}</p>
        <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
          <CopyEmail email={contact.email} />
          {contact.links.map(({ label, href }) => <a className="folio-link" key={href} href={href}>{label}</a>)}
        </div>
      </section>
    </div>
  );
}
