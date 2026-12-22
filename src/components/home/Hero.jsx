import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";

import { profile } from "../../data/profile";

import InterviewPreview from "../projects/InterviewPreview";

export default function Hero() {
  return (
    <section className="hero container">

      <div className="hero-meta">

        <span className="availability">
          <i />
          {profile.availability}
        </span>

        <span>India / CSE '27</span>

      </div>

      <div className="hero-grid">

        <div className="hero-content">

          <p className="hero-role">
            {profile.role}
          </p>

          <h1>
            {profile.name}<span>.</span>
          </h1>

          <h2>{profile.headline}</h2>

          <p className="hero-description">
            {profile.introduction}
          </p>

          <div className="action-row">

            <Link to="/work" className="button">
              Selected work
              <ArrowDownRight size={18} />
            </Link>

            <Link
              to="/contact"
              className="button button-secondary"
            >
              Get in touch
              <ArrowUpRight size={17} />
            </Link>

          </div>

          <div className="hero-socials">

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              GitHub <ArrowUpRight size={15} />
            </a>

            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                LinkedIn <ArrowUpRight size={15} />
              </a>
            )}

            <a
              href={"mailto:" + profile.email}
              className="text-link"
            >
              Email <ArrowUpRight size={15} />
            </a>

          </div>

        </div>

        <aside className="hero-showcase">

          <div className="showcase-label">
            <span>Featured project</span>
            <span>01 / 03</span>
          </div>

          <InterviewPreview />

          <Link
            to="/work/interview-iq"
            className="showcase-link"
          >
            Explore Interview IQ
            <ArrowUpRight size={17} />
          </Link>

        </aside>

      </div>

    </section>
  );
}
