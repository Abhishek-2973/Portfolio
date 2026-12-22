import { gsap } from "gsap";

export function revealElement(element) {
  if (!element) return;

  if (
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  ) {
    return;
  }

  if (!("IntersectionObserver" in window)) {
    return;
  }

  const context = gsap.context(() => {
    gsap.set(element, {
      autoAlpha: 0,
      y: 20
    });
  });

  let animation;

  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries[0].isIntersecting) return;

      animation = gsap.to(element, {
        autoAlpha: 1,
        y: 0,
        duration: 0.65,
        ease: "power3.out",
        clearProps: "transform,opacity,visibility"
      });

      observer.disconnect();
    },
    {
      threshold: 0,
      rootMargin: "0px 0px -35px 0px"
    }
  );

  observer.observe(element);

  return () => {
    observer.disconnect();
    animation?.kill();
    context.revert();
  };
}
