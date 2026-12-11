import React, { useEffect, useRef, useState } from "react";
import { BookCallButton } from "../ui/BookCallButton";

const screenshots = Array.from({ length: 18 }, (_, i) => `metric${i + 1}.png`);
const SPEED = 40; // px per second, same for every column

const split = (cols: number) =>
  Array.from({ length: cols }, (_, c) => screenshots.filter((_, i) => i % cols === c));

const Column: React.FC<{ files: string[] }> = ({ files }) => {
  const setRef = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(0);

  useEffect(() => {
    const el = setRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setH(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="overflow-hidden">
      <div
        className="flex flex-col hover:[animation-play-state:paused]"
        style={
          h
            ? ({
                "--h": `${h}px`,
                animation: `wall-down ${h / SPEED}s linear infinite`,
              } as React.CSSProperties)
            : undefined
        }
      >
        {[0, 1, 2, 3].map((n) => (
          <div
            key={n}
            ref={n === 0 ? setRef : undefined}
            className="flex flex-col gap-2 pb-2 md:gap-3 md:pb-3"
          >
            {files.map((file) => (
              <img
                key={file}
                src={`/assets/metrics/${file}`}
                alt="Client analytics"
                className="h-auto w-full rounded-lg border border-zinc-200 dark:border-zinc-800"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

const mask = "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)";

export const WallOfWins: React.FC = () => (
  <section className="section-x py-16 md:py-24 bg-white dark:bg-[#0A0A0A] transition-colors duration-300">
    <div className="mx-auto max-w-7xl">
      <div className="mb-10 text-center md:mb-12">
        <span className="eyebrow mb-3 block text-[11px] text-[#4D65FF]">Wall of Wins</span>
        <h2 className="display-md text-zinc-900 dark:text-white">
          $3M+ collected with YouTube.
          <br />
          Here's what our clients have to say.
        </h2>
        <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400 md:text-base">
          Real screenshots. Real analytics. Every single one from a client channel we manage.
        </p>
      </div>

      <div
        className="h-[520px] overflow-hidden md:h-[700px]"
        style={{ maskImage: mask, WebkitMaskImage: mask }}
      >
        {/* Mobile: 2 columns */}
        <div className="grid h-full grid-cols-2 gap-2 md:hidden">
          {split(2).map((files, c) => (
            <Column key={c} files={files} />
          ))}
        </div>
        {/* Desktop: 4 columns */}
        <div className="hidden h-full grid-cols-4 gap-3 md:grid">
          {split(4).map((files, c) => (
            <Column key={c} files={files} />
          ))}
        </div>
      </div>
    </div>

    <div className="mt-12 text-center"><BookCallButton /></div>
  </section>
);