import { useEffect, useState } from "react";

import {
  Link,
  NavLink,
  useLocation
} from "react-router-dom";

import { Menu, X } from "lucide-react";

import ResumeLink from "../ui/ResumeLink";

const links = [
  { name: "Work", path: "/work" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" }
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function closeMenu(event) {
      if (event.key === "Escape") setOpen(false);
    }

    window.addEventListener("keydown", closeMenu);

    return () => {
      window.removeEventListener("keydown", closeMenu);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="container header-inner">

        <Link
          to="/"
          className="wordmark"
          aria-label="Abhishek home"
        >
          Abhishek<span>.</span>
        </Link>

        <nav
          id="navigation"
          className={"navigation " + (open ? "open" : "")}
        >
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {link.name}
            </NavLink>
          ))}

          <ResumeLink className="header-resume" />
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="navigation"
        >
          {open ? <X /> : <Menu />}
        </button>

      </div>
    </header>
  );
}
