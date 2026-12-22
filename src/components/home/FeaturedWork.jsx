import { projects } from "../../data/projects";

import ProjectCard from "../projects/ProjectCard";
import SectionLabel from "../ui/SectionLabel";
import Reveal from "../ui/Reveal";

export default function FeaturedWork() {
  return (
    <section className="section container" id="work">

      <Reveal>
        <SectionLabel>01 / Selected work</SectionLabel>

        <div className="section-heading">
          <h2>Selected projects.</h2>

          <p>
            A closer look at what I've built and
            the problems behind each project.
          </p>
        </div>
      </Reveal>

      <div className="project-list">
        {projects.map((project) => (
          <Reveal key={project.id}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>

    </section>
  );
}
