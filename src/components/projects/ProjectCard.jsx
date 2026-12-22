import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function ProjectCard({ project }) {
  return (
    <Link
      className="project-row"
      to={"/work/" + project.id}
    >

      <span className="project-number">
        {project.number}
      </span>

      <div className="project-info">

        <h3>{project.title}</h3>

        <p>{project.summary}</p>

        <div className="tag-list">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

      </div>

      <span className="project-category">
        {project.category}
      </span>

      <span className="project-arrow">
        <ArrowUpRight size={25} />
      </span>

    </Link>
  );
}
