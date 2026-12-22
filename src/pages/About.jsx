import { profile } from "../data/profile";

import {
  education,
  certifications
} from "../data/education";

import Reveal from "../components/ui/Reveal";
import SectionLabel from "../components/ui/SectionLabel";
import ResumeLink from "../components/ui/ResumeLink";
import ContactCTA from "../components/home/ContactCTA";

export default function About() {
  return (
    <>
      <section className="container page-section">

        <SectionLabel>About me</SectionLabel>

        <h1 className="page-title">
          A little about me.
        </h1>

        <div className="about-grid">

          <aside className="about-sidebar">

            {profile.portrait && (
              <img
                src={profile.portrait}
                alt="Abhishek"
                className="portrait"
              />
            )}

            <h2>{profile.name}</h2>

            <p>{profile.role}</p>

            <p>{profile.location}</p>

            <ResumeLink />

          </aside>

          <div className="about-copy">

            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

          </div>

        </div>

        <Reveal className="background-section">

          <SectionLabel>01 / Education</SectionLabel>

          <h2>Education.</h2>

          {education.map((item) => (
            <article
              className="background-row"
              key={item.degree}
            >
              <span>{item.period}</span>

              <div>
                <h3>{item.degree}</h3>
                <p>{item.institution}</p>
                <p>{item.location}</p>
              </div>
            </article>
          ))}

        </Reveal>

        <Reveal className="background-section">

          <SectionLabel>02 / Certifications</SectionLabel>

          <h2>Certifications.</h2>

          {certifications.map((item) => (
            <article
              className="background-row"
              key={item.title}
            >
              <span>{item.date}</span>

              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}

        </Reveal>

      </section>

      <ContactCTA />
    </>
  );
}
