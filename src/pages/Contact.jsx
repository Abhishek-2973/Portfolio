import { ArrowUpRight } from "lucide-react";

import { profile } from "../data/profile";

import CopyEmail from "../components/ui/CopyEmail";
import ResumeLink from "../components/ui/ResumeLink";
import SectionLabel from "../components/ui/SectionLabel";

export default function Contact() {
  return (
    <section className="container page-section contact-page">

      <SectionLabel>Contact</SectionLabel>

      <h1 className="page-title">
        Let's talk.
      </h1>

      <p className="page-intro">
        I'm interested in internships and opportunities
        in software engineering, full-stack development
        and Generative AI.
      </p>

      <a
        className="contact-email"
        href={"mailto:" + profile.email}
      >
        {profile.email}
        <ArrowUpRight />
      </a>

      <div className="action-row">

        <a
          className="button"
          href={
            "mailto:" + profile.email +
            "?subject=Opportunity%20for%20Abhishek"
          }
        >
          Send email
          <ArrowUpRight size={17} />
        </a>

        <CopyEmail />

      </div>

      <div className="contact-list">

        <div>
          <span>GitHub</span>

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            Abhishek-2973 <ArrowUpRight size={16} />
          </a>
        </div>

        {profile.linkedin && (
          <div>
            <span>LinkedIn</span>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              View profile <ArrowUpRight size={16} />
            </a>
          </div>
        )}

        {profile.phone && (
          <div>
            <span>Phone</span>

            <a
              href={"tel:" + profile.phone.split(" ").join("")}
              className="text-link"
            >
              {profile.phone}
            </a>
          </div>
        )}

        <div>
          <span>Résumé</span>
          <ResumeLink />
        </div>

        <div>
          <span>Location</span>
          <strong>{profile.location}</strong>
        </div>

      </div>

    </section>
  );
}
