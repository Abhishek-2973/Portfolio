import { useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";

const initialTasks = [
  { id: 1, title: "Design API", stage: 0 },
  { id: 2, title: "Connect database", stage: 1 },
  { id: 3, title: "Authentication", stage: 2 },
  { id: 4, title: "Build dashboard", stage: 0 }
];

const columns = ["To do", "In progress", "Done"];

export default function WorkflowPreview() {
  const [tasks, setTasks] = useState(initialTasks);

  function moveTask(id) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id
          ? { ...task, stage: Math.min(task.stage + 1, 2) }
          : task
      )
    );
  }

  return (
    <div className="workflow-preview">

      <div className="preview-top">

        <strong>BIFlow</strong>

        <button
          className="text-link"
          onClick={() => setTasks(initialTasks)}
        >
          Reset <RotateCcw size={15} />
        </button>

      </div>

      <div className="workflow-grid">

        {columns.map((column, index) => (
          <div key={column} className="workflow-column">

            <h4>{column}</h4>

            {tasks
              .filter((task) => task.stage === index)
              .map((task) => (
                <div className="workflow-task" key={task.id}>

                  <span>{task.title}</span>

                  {task.stage < 2 && (
                    <button
                      onClick={() => moveTask(task.id)}
                      aria-label={"Move " + task.title}
                    >
                      <ArrowRight size={15} />
                    </button>
                  )}

                </div>
              ))}

          </div>
        ))}

      </div>

      <p className="demo-caption">
        Illustrative workflow demo. Use the arrows to move tasks.
      </p>

    </div>
  );
}
