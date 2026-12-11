import React from "react";
import { motion } from "framer-motion";
import { WistiaEmbed } from "../ui/WistiaEmbed";
import { BookCallButton } from "../ui/BookCallButton";

const MAIN_VIDEO_ID = "f8u2z5dxmp";

export const Hero: React.FC = () => (
  <section className="section-x relative bg-white dark:bg-[#0A0A0A] pt-8 pb-12 md:pt-14 md:pb-20 border-b border-zinc-200 dark:border-zinc-900 transition-colors duration-300">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto flex max-w-4xl flex-col items-center text-center"
    >
      <img src="/assets/logo/infopartnr.svg" alt="Infopartnr" className="mb-6 h-7 md:mb-8 md:h-8 dark:hidden" />
      <img src="/assets/logo/infopartnr-white.svg" alt="Infopartnr" className="mb-6 hidden h-7 md:mb-8 md:h-8 dark:block" />

      <p className="mb-3 text-xs text-zinc-500 dark:text-zinc-400 sm:text-sm md:mb-4">
        For business owners and educational creators
      </p>

      <h1 className="text-[1.75rem] font-medium leading-[1.2] tracking-tight text-zinc-900 dark:text-white sm:text-4xl md:text-5xl lg:text-6xl">
        We’ll run your <span className="text-[#4D65FF]">YouTube channel</span>{" "}
        completely done-for-you so you can generate more{" "}
        <span className="text-[#4D65FF]">revenue</span> for your business
      </h1>

      <div className="mt-8 w-full max-w-3xl md:mt-10">
        <WistiaEmbed id={MAIN_VIDEO_ID} title="Infopartnr overview" />
      </div>

      <BookCallButton className="mt-6 w-full sm:w-auto md:mt-8" />
    </motion.div>
  </section>
);