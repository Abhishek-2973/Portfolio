import { useLayoutEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";

import Header from "./Header";
import Footer from "./Footer";

import { pageTransition } from "../../animations/pageTransition";

export default function Layout() {
  const location = useLocation();
  const main = useRef(null);

  useLayoutEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant"
    });

    const title = main.current?.querySelector("h1");

    document.title = location.pathname === "/"
      ? "Abhishek — Software Developer"
      : (title?.textContent || "Portfolio") + " — Abhishek";

    return pageTransition(main.current);
  }, [location.pathname]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Header />

      <main id="main" ref={main}>
        <Outlet />
      </main>

      <Footer />
    </>
  );
}
