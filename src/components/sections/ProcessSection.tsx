import React from "react";

const steps = [
  { title: "Research & Content Strategy", text: "We identify high-potential video ideas in your niche and build a content strategy around your business goals." },
  { title: "Scripting & Recording", text: "We turn each idea into a compelling script and give you everything you need to record with confidence." },
  { title: "Production & Packaging", text: "We handle the video editing, thumbnail design and title development to maximize clicks and retention." },
  { title: "Distribution & Growth", text: "We manage publishing, monitor performance and continuously refine your strategy to drive better business results." },
];

export const ProcessSection: React.FC = () => (
  <section className="section-x bg-white py-12 transition-colors duration-300 dark:bg-[#0A0A0A] md:py-24">
    <div className="mx-auto max-w-6xl">
      <div className="mb-8 text-center md:mb-12">
        <span className="eyebrow mb-3 block text-zinc-500 dark:text-zinc-400">HOW IT WORKS</span>
        <h2 className="text-3xl font-medium tracking-tight text-zinc-900 dark:text-white md:text-4xl">
          Your expertise. Our <span className="text-[#4D65FF]">execution</span>.
        </h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <div
            key={s.title}
            className="rounded-md border border-zinc-200 p-5 dark:border-zinc-800"
          >
            <p className="eyebrow mb-2 text-[#4D65FF]">0{i + 1}</p>
            <h3 className="text-base font-semibold text-zinc-900 dark:text-white">{s.title}</h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{s.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);