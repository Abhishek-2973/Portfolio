import { useEffect, useRef, useState } from "react";

import { Play, Shuffle } from "lucide-react";

const initial = [
  45, 85, 35, 62, 91, 24, 75, 41, 56, 32, 68, 49
];

export default function SortingPreview() {
  const [values, setValues] = useState(initial);

  const [running, setRunning] = useState(false);

  const [active, setActive] = useState(-1);

  const [done, setDone] = useState(false);

  const cancelled = useRef(false);

  useEffect(() => {
    cancelled.current = false;

    return () => {
      cancelled.current = true;
    };
  }, []);

  function shuffle() {
    const next = [...values];

    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [next[i], next[j]] = [next[j], next[i]];
    }

    setValues(next);
    setDone(false);
    setActive(-1);
  }

  async function sort() {
    if (running) return;

    setRunning(true);

    const next = [...values];

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    for (let i = 0; i < next.length; i++) {
      let swapped = false;

      for (let j = 0; j < next.length - i - 1; j++) {
        if (cancelled.current) return;

        setActive(j);

        if (!reduced) {
          await new Promise((resolve) =>
            setTimeout(resolve, 90)
          );
        }

        if (cancelled.current) return;

        if (next[j] > next[j + 1]) {
          [next[j], next[j + 1]] = [
            next[j + 1],
            next[j]
          ];

          swapped = true;

          setValues([...next]);
        }
      }

      if (!swapped) break;
    }

    setActive(-1);
    setRunning(false);
    setDone(true);
  }

  return (
    <div className="sorting-preview">

      <div className="preview-top">
        <strong>Visual Sort</strong>

        <span className="preview-badge">
          Bubble sort
        </span>
      </div>

      <div
        className="bars"
        role="img"
        aria-label="Sorting algorithm visualization"
      >
        {values.map((value, index) => (
          <div
            key={index}
            className={
              "bar " +
              (done
                ? "complete"
                : active >= 0 &&
                  (active === index || active + 1 === index)
                  ? "comparing"
                  : "")
            }
            style={{ height: value + "%" }}
          />
        ))}
      </div>

      <div className="sort-actions">

        <button
          className="preview-button"
          onClick={sort}
          disabled={running || done}
        >
          <Play size={15} />
          {running ? "Sorting..." : done ? "Sorted" : "Run sort"}
        </button>

        <button
          className="text-link"
          disabled={running}
          onClick={shuffle}
        >
          <Shuffle size={15} />
          Shuffle
        </button>

      </div>

    </div>
  );
}
