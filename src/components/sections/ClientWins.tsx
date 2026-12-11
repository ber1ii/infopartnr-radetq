import React from "react";
import { WistiaEmbed } from "../ui/WistiaEmbed";

type Study = {
  name: string;
  photo: string;
  title: string;
  bullets: React.ReactNode[];
  id?: string; // Wistia ID
  image?: string; // used when there's no video
};

const studies: Study[] = [
  {
    name: "Damaris Avila",
    photo: "Damaris Trades.jpg",
    id: "4dlocr0hw5",
    title: "$60K–70K in Revenue From YouTube",
    bullets: [
      <>
        Generated <b>50,000 views and 200+ applications</b> from a single
        YouTube video.
      </>,
      <>
        Scaled from 800 to <b>4,800 subscribers in under a month</b>, turning
        organic content into a consistent source of sales calls.
      </>,
    ],
  },
  {
    name: "Nathan Nazareth",
    photo: "Nathan Nazareth.jpg",
    id: "qyxi7tbbfw",
    title: "300K to 550K Subscribers in 6 Months",
    bullets: [
      <>
        Generated <b>400+ booked sales calls per month</b> through YouTube.
      </>,
      <>
        Built a YouTube-driven acquisition system that generated{" "}
        <b>$120K in cash collected in a single month</b>.
      </>,
    ],
  },
  {
    
    name: "Baxate",
    photo: "Baxate.jpg",
    id: "gazyu7ro7g",
    title: "3,500 to 12,000+ YouTube Subscribers",
    bullets: [
      <>
        Grew monthly YouTube views by <b>6x</b>, from 2,500 to 15,000+.
      </>,
      <>
        Monetized his YouTube channel in under two months and generated{" "}
        <b>1M+ short-form views</b>.
      </>,
    ],
  },
  {
    
    name: "DMAC",
    photo: "DMac.jpg",
    id: "ylf4tu9pre",
    title: "60,000 to 166,000+ Subscribers",
    bullets: [
      <>
        Scaled monthly ad revenue from $750 to <b>$2,500+</b>, without
        sponsorships during the initial growth period.
      </>,
      <>
        Generated <b>1M+ long-form views in just 3 months</b>, expanding beyond
        his short-form audience.
      </>,
    ],
  },
  {
    name: "Sajjaad Khader",
    photo: "Sajjaad Khader.jpg",
    image: "/assets/wins/whenwestartedsajjaad.jpg",
    title: "From 5,000 to 372,000 Subscribers & 6x+ Monthly ROI",
    bullets: [
      <>
        Generates <b>multiple five figures per month</b> through brand
        sponsorships alone.
      </>,
      <>
        Achieves a <b>6x+ monthly return on his investment</b> with us.
      </>,
      <>
        Scaled his YouTube channel by <b>74x</b> since partnering in November
        2023, reaching <b>645,000+ monthly viewers</b>.
      </>,
    ],
  },
];

export const ClientWins: React.FC = () => (
  <section
    id="results"
    className="section-x py-12 md:py-24 bg-white dark:bg-[#0A0A0A] transition-colors duration-300"
  >
    <div className="mx-auto max-w-6xl">
      <div className="mb-8 md:mb-16">
        <span className="eyebrow mb-3 block text-[#4D65FF]">Proof</span>
        <h2 className="display-md text-zinc-900 dark:text-white">
          CASE STUDIES
        </h2>
      </div>

      <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
        {studies.map((s, i) => (
          <article
            key={s.name}
            className={
              i === studies.length - 1
                ? "md:col-span-2 md:mx-auto md:w-[calc(50%-1rem)]"
                : ""
            }
          >
            {s.id ? (
              <WistiaEmbed id={s.id} title={`${s.name} case study`} />
            ) : (
              <img
                src={s.image}
                alt={`${s.name} results`}
                className="aspect-video w-full rounded-xl border border-zinc-200 dark:border-zinc-800 object-cover object-top"
              />
            )}
            <div className="mt-4 flex items-center gap-3 md:mt-5">
              <img
                src={`/assets/clients/${s.photo}`}
                alt={s.name}
                className="h-10 w-10 shrink-0 rounded-full object-cover"
              />
              <div>
                <p className="eyebrow text-[#4D65FF]">Case study 0{i + 1}</p>
                <p className="font-semibold text-zinc-900 dark:text-white">
                  {s.name}
                </p>
              </div>
            </div>
            <h3 className="mt-3 text-base font-semibold text-zinc-900 dark:text-white md:text-lg">
              {s.title}
            </h3>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-zinc-600 dark:text-zinc-300 md:text-base">
              {s.bullets.map((b, j) => (
                <li key={j}>{b}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  </section>
);
