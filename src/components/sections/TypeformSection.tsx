import React from "react";
import { Widget } from "@typeform/embed-react";

export const TypeformSection: React.FC = () => (
  <section id="book" className="section-x scroll-mt-4 bg-white py-12 transition-colors duration-300 dark:bg-[#0A0A0A] md:py-24">
    <div className="mx-auto max-w-3xl">
      <div className="mb-8 text-center md:mb-10">
        <h2 className="text-2xl font-medium tracking-tight text-zinc-900 dark:text-white sm:text-3xl md:text-4xl">
          Ready to <span className="text-[#4D65FF]">grow</span> your channel?
        </h2>
        <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400 md:text-base">
          Answer a few quick questions and lock in your free strategy call. Takes under a minute.
        </p>
      </div>
      <Widget id="umn1pnWL" style={{ height: 600 }} />
    </div>
  </section>
);