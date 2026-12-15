'use client';

import { motion } from 'framer-motion';
import SectionHeading from '@/components/SectionHeading';
import { homepageData } from '@/data/homepage';
import { skillCategories } from '@/data/portfolio';

export default function Skills() {
  return (
    <div className="section-pad">
      <SectionHeading
        label="Expertise"
        title="Skills in practice"
        subtitle="The technologies I used and the work I delivered with them."
      />

      <div className="mb-16 grid gap-5 lg:grid-cols-3">
        {homepageData.selectedWork.map((project) => (
          <article key={project.id} className="card-glass p-6">
            <h2 className="font-display text-lg font-bold">{project.title}</h2>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
              {project.bullets[0]}
            </p>
            <p className="mt-4 font-mono text-xs leading-relaxed">{project.stack.join(' · ')}</p>
          </article>
        ))}
      </div>

      <section className="card-glass mb-16 p-6" aria-labelledby="engineering-workflow">
        <h2 id="engineering-workflow" className="font-display text-lg font-bold">Engineering workflow</h2>
        <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
          I use Claude Code to explore codebases, trace failures, and draft tests. I verify changes with
          repeatable checks and use GitHub Actions and Kubernetes in the release workflow.
        </p>
        <p className="mt-4 font-mono text-xs leading-relaxed">{homepageData.howIWork.tools.join(' · ')}</p>
      </section>

      <SectionHeading
        label="Toolbox"
        title="Full stack map"
        subtitle="Technologies I've used across insurtech, automotive, EdTech, and platform work."
        align="left"
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skillCategories.map((category, index) => (
          <motion.div
            key={category.title}
            className="card-glass p-5"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
          >
            <h3 className="flex items-center gap-2 font-display text-sm font-bold">
              <span>{category.icon}</span> {category.title}
            </h3>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {category.items.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md px-2 py-0.5 text-xs"
                  style={{ background: 'rgba(34, 211, 238, 0.08)', color: 'var(--muted)' }}
                >
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
