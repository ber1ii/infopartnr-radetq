import React from "react";
import { motion } from "framer-motion";
import { BookCallButton } from "../ui/BookCallButton";

export const CTASection: React.FC = () => (
  <section
    id="cta-section"
    className="section-x relative overflow-hidden border-t border-zinc-200 bg-white py-16 text-center transition-colors duration-300 dark:border-zinc-900 dark:bg-[#0A0A0A] md:py-28"
  >
    <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(77,101,255,0.10),transparent_60%)] md:h-[600px] md:w-[600px]" />

    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto flex max-w-3xl flex-col items-center"
    >
      <span className="eyebrow mb-4 block text-[#4D65FF]">Next step</span>

      <h2 className="text-[1.75rem] font-medium leading-[1.2] tracking-tight text-zinc-900 dark:text-white sm:text-4xl md:text-5xl">
        Ready to make YouTube your{" "}
        <span className="text-[#4D65FF]">#1 source of clients?</span>
      </h2>

      <p className="mt-5 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 md:mt-6 md:text-lg">
        Book a call and we'll look at your offer and your audience, then map out
        exactly what your channel and funnel could look like. You'll know
        whether it's a fit by the end of the call.
      </p>

      <BookCallButton className="mt-8 w-full sm:w-auto md:mt-10" />

      <p className="mt-6 text-xs tracking-wide text-zinc-400 dark:text-zinc-600">
        90-day guarantee · By application only · Month to month
      </p>
    </motion.div>
  </section>
);