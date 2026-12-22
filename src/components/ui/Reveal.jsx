import { useLayoutEffect, useRef } from "react";
import { revealElement } from "../../animations/reveal";

export default function Reveal({
  children,
  className = ""
}) {
  const element = useRef(null);

  useLayoutEffect(() => {
    return revealElement(element.current);
  }, []);

  return (
    <div className={className} ref={element}>
      {children}
    </div>
  );
}
