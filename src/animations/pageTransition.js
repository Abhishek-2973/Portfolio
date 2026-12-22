import { gsap } from "gsap";

export function pageTransition(element) {
  if (
    !element ||
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  ) {
    return;
  }

  const context = gsap.context(() => {
    gsap.from(element, {
      opacity: 0,
      y: 8,
      duration: 0.42,
      ease: "power2.out",
      clearProps: "opacity,transform"
    });
  });

  return () => context.revert();
}
