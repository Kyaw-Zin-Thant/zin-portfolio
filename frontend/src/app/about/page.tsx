'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import CompanyLogo from '@/components/CompanyLogo';
import SectionHeading from '@/components/SectionHeading';
import { certificates, education, experience, profile } from '@/data/portfolio';

export default function About() {
  return (
    <div className="section-pad mx-auto max-w-4xl">
      <SectionHeading
        label="About"
        title="About me"
        subtitle={`${profile.title} at CoverGo · ${profile.location}`}
      />

      <motion.div
        className="card-glass space-y-4 p-6 leading-relaxed sm:p-8"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <p style={{ color: 'var(--muted)' }}>
          I have {profile.yearsExperience} years of experience across insurance, automotive, education,
          and telecom. At CoverGo, I helped build the Apeiron Distribution Platform with the engineering
          team, from setting up the monorepo to delivering frontend features, backend workflows, and
          production releases. My work includes insurance applications, policy issuance, AI document
          extraction, and audit history.
        </p>
        <p style={{ color: 'var(--muted)' }}>
          At FPT Software, I built dealer operations features for Cox Automotive’s Workbench and led
          its Datadog to New Relic migration. Earlier, I built classroom and publishing services at
          Amdon and exam practice software at Alchemist Academy.
        </p>
      </motion.div>

      <div className="mt-20">
        <SectionHeading
          label="Career"
          title="Experience"
          align="left"
        />

        <ol className="relative border-l pl-8" style={{ borderColor: 'var(--card-border)' }}>
          {experience.map((job, index) => (
            <motion.li
              key={job.company}
              className="pb-10 last:pb-0"
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <span className="absolute -left-[5px] mt-2 h-2.5 w-2.5 rounded-full bg-cyan-400 ring-4 ring-[var(--background)]" />
              <div className="card-glass -ml-2 p-5 sm:ml-0">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <CompanyLogo src={job.logo} company={job.company} />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wide text-cyan-500">
                      {job.period}
                    </p>
                    <h3 className="font-display mt-1 text-lg font-bold">{job.role}</h3>
                    <a
                      href={job.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium opacity-70 hover:text-cyan-500"
                    >
                      {job.company}
                    </a>
                    <p className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>
                      {job.summary}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {job.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md px-2 py-0.5 text-xs"
                          style={{ background: 'rgba(34, 211, 238, 0.1)', color: 'var(--accent)' }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>

      <motion.div
        className="card-glass mt-12 p-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h3 className="font-display text-lg font-bold">Education</h3>
        <p className="mt-2 font-medium">{education.degree}</p>
        <p className="text-sm" style={{ color: 'var(--muted)' }}>
          {education.school} · {education.period} · {education.country}
        </p>
      </motion.div>

      <div className="mt-20">
        <SectionHeading label="Credentials" title="Certifications" align="left" />
        <div className="grid gap-6 sm:grid-cols-2">
          {certificates.map((cert) => (
            <motion.a
              key={cert.title}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="card-glass group block overflow-hidden p-4 transition hover:shadow-lg hover:shadow-cyan-500/10"
              whileHover={{ y: -2 }}
            >
              <Image
                src={cert.image}
                alt={cert.title}
                width={480}
                height={144}
                className="h-36 w-full rounded-lg object-contain"
                style={{ border: '1px solid var(--card-border)' }}
              />
              <h3 className="mt-3 font-display font-semibold group-hover:text-cyan-500">{cert.title}</h3>
              <p className="text-sm" style={{ color: 'var(--muted)' }}>
                Udacity · {cert.year}
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  );
}
