'use client';

import ProjectCard from '@/components/ProjectCard';
import SectionHeading from '@/components/SectionHeading';
import { homepageData } from '@/data/homepage';
import { projects, type Project } from '@/data/portfolio';

export default function Projects() {
  const featured = homepageData.selectedWork.map<Project>((project) => ({
    title: project.title,
    domain: project.domain,
    role: project.role,
    description: project.summary,
    impacts: project.bullets,
    stack: project.stack,
    caseStudyPath: project.caseStudy?.href,
  }));
  const others = projects.filter((p) => !p.featured);

  return (
    <div className="section-pad">
      <SectionHeading
        label="Portfolio"
        title="Projects & impact"
        subtitle="Selected work across insurance, automotive operations, and education."
      />

      <p className="tag mb-6 w-fit">Featured</p>
      <div className="mb-16 grid gap-6 lg:grid-cols-2">
        {featured.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} featured />
        ))}
      </div>

      <p className="tag mb-6 w-fit">More work</p>
      <div className="grid gap-6 md:grid-cols-2">
        {others.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </div>
  );
}
