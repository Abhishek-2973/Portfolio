import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight
} from "lucide-react";

import { projects } from "../data/projects";
import { profile } from "../data/profile";

import ProjectPreview from "../components/projects/ProjectPreview";
import SectionLabel from "../components/ui/SectionLabel";
import Reveal from "../components/ui/Reveal";

import NotFound from "./NotFound";

export default function ProjectDetails() {
  const { id } = useParams();

  const project = projects.find((item) => item.id === id);

  if (!project) return <NotFound />;

  const index = projects.indexOf(project);

  const next = projects[(index + 1) % projects.length];

  return (
    <article className="container page-section">

      <Link to="/work" className="text-link project-back">
        <ArrowLeft size={17} />
        All projects
      </Link>

      <SectionLabel>
        {project.number} / {project.category}
      </SectionLabel>

      <h1 className="page-title">
        {project.title}.
      </h1>

      <p className="page-intro">
        {project.summary}
      </p>

      <div className="action-row">

        <a
          className="button"
          href={project.github || profile.github}
          target="_blank"
          rel="noreferrer"
        >
          {project.github ? "Source code" : "GitHub profile"}
          <ArrowUpRight size={17} />
        </a>

        {project.live && (
          <a
            className="button button-secondary"
            href={project.live}
            target="_blank"
            rel="noreferrer"
          >
            Live website
            <ArrowUpRight size={17} />
          </a>
        )}

      </div>

      <ProjectPreview key={project.id} project={project} />

      <div className="case-study">

        <Reveal className="case-row">
          <h2>The problem</h2>
          <p>{project.challenge}</p>
        </Reveal>

        <Reveal className="case-row">
          <h2>The solution</h2>
          <p>{project.solution}</p>
        </Reveal>

        <Reveal className="case-row">
          <h2>My contribution</h2>
          <p>{project.contribution}</p>
        </Reveal>

        <Reveal className="case-row">
          <h2>Key features</h2>

          <ul>
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="case-row">
          <h2>What I learned</h2>
          <p>{project.learning}</p>
        </Reveal>

        <Reveal className="case-row">
          <h2>Technologies & concepts</h2>

          <div className="tag-list">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </Reveal>

      </div>

      <Link
        to={"/work/" + next.id}
        className="next-project"
      >
        <div>
          <SectionLabel>Next project</SectionLabel>
          <h2>{next.title}</h2>
        </div>

        <ArrowRight size={34} />
      </Link>

    </article>
  );
}
