import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";

import { profile } from "../../data/profile";

export default function Footer() {
  return (
    <footer className="site-footer">

      <div className="container footer-inner">

        <div>
          <Link to="/" className="wordmark">
            Abhishek<span>.</span>
          </Link>

          <p className="footer-note">
            © {new Date().getFullYear()} Abhishek
          </p>
        </div>

        <div className="footer-links">

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          {profile.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          )}

          <a href={"mailto:" + profile.email}>
            Email
          </a>

        </div>

        <button
          className="back-top"
          onClick={() => window.scrollTo({ top: 0 })}
        >
          Back to top
          <ArrowUp size={16} />
        </button>

      </div>

    </footer>
  );
}
