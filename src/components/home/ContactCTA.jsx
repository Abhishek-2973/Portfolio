import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../ui/Reveal";
import SectionLabel from "../ui/SectionLabel";
import { profile } from "../../data/profile";

export default function ContactCTA() {
  return (
    <section className="container section">

      <Reveal className="contact-cta">

        <SectionLabel>03 / Contact</SectionLabel>

        <h2>
          Let's build something useful.
        </h2>

        <p>
          Interested in full-stack development,
          software engineering and AI internship opportunities.
        </p>

        <div className="action-row">

          <Link to="/contact" className="button">
            Get in touch
            <ArrowUpRight size={18} />
          </Link>

          <a
            href={"mailto:" + profile.email}
            className="text-link"
          >
            {profile.email}
          </a>

        </div>

      </Reveal>

    </section>
  );
}
