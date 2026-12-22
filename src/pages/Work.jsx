import { projects } from "../data/projects";

import SectionLabel from "../components/ui/SectionLabel";
import Reveal from "../components/ui/Reveal";
import ProjectCard from "../components/projects/ProjectCard";
import ContactCTA from "../components/home/ContactCTA";

export default function Work() {
  return (
    <>
      <section className="container page-section">

        <SectionLabel>Project archive</SectionLabel>

        <h1 className="page-title">
          Selected work.
        </h1>

        <p className="page-intro">
          A collection of projects in AI integration,
          full-stack engineering and interactive learning.
        </p>

        <div className="project-list">
          {projects.map((project) => (
            <Reveal key={project.id}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

      </section>

      <ContactCTA />
    </>
  );
}
