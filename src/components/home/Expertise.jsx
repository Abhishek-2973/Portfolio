import { skills } from "../../data/skills";

import SectionLabel from "../ui/SectionLabel";
import Reveal from "../ui/Reveal";

export default function Expertise() {
  return (
    <section className="section container">

      <Reveal>
        <SectionLabel>02 / Expertise</SectionLabel>

        <div className="section-heading">
          <h2>My toolkit.</h2>

          <p>
            Technologies I use across the application stack.
          </p>
        </div>
      </Reveal>

      <div className="skill-grid">

        {skills.map((skill, index) => (
          <Reveal key={skill.title}>
            <article className="skill-item">

              <span className="skill-number">
                {"0" + (index + 1)}
              </span>

              <h3>{skill.title}</h3>

              <p>{skill.items.join(" · ")}</p>

            </article>
          </Reveal>
        ))}

      </div>

    </section>
  );
}
