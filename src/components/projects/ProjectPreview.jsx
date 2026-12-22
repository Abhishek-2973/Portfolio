import InterviewPreview from "./InterviewPreview";
import WorkflowPreview from "./WorkflowPreview";
import SortingPreview from "./SortingPreview";

const previews = {
  interview: InterviewPreview,
  workflow: WorkflowPreview,
  sorting: SortingPreview
};

export default function ProjectPreview({ project }) {
  const Preview = previews[project.preview];

  return (
    <div className="project-preview">

      {project.image && (
        <img
          className="project-image"
          src={project.image}
          alt={project.title + " application screenshot"}
        />
      )}

      {Preview && <Preview />}

    </div>
  );
}
