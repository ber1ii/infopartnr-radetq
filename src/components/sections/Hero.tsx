import React from "react";
import { motion } from "framer-motion";
import { WistiaEmbed } from "../ui/WistiaEmbed";
import { BookCallButton } from "../ui/BookCallButton";

const MAIN_VIDEO_ID = "f8u2z5dxmp";

export const Hero: React.FC = () => (
  <section className="section-x relative bg-white dark:bg-[#0A0A0A] pt-6 pb-12 md:pt-8 md:pb-20 border-b border-zinc-200 dark:border-zinc-900 transition-colors duration-300">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto flex max-w-4xl flex-col items-center text-center"
    >
      <img src="/assets/logo/infopartnr.svg" alt="Infopartnr" className="mb-5 h-16 md:mb-6 md:h-20 dark:hidden" />
      <img src="/assets/logo/infopartnr-white.svg" alt="Infopartnr" className="mb-5 hidden h-16 md:mb-6 md:h-20 dark:block" />

      <p className="mb-1.5 text-xs text-zinc-500 dark:text-zinc-400 sm:text-sm md:mb-2">
        For business owners and educational creators
      </p>

      <h1 className="text-2xl font-medium leading-[1.2] tracking-tight text-zinc-900 dark:text-white sm:text-3xl md:text-4xl lg:text-5xl">
        We’ll run your <span className="text-[#4D65FF]">YouTube channel</span>
        <br className="hidden sm:block" /> completely done-for-you
        <br className="hidden sm:block" /> so you can generate more{" "}
        <span className="text-[#4D65FF]">revenue</span>
        <br className="hidden sm:block" /> for your business
      </h1>

      <div className="mt-5 w-full max-w-3xl md:mt-6">
        <WistiaEmbed id={MAIN_VIDEO_ID} title="Infopartnr overview" />
      </div>

      <BookCallButton className="mt-5 w-full sm:w-auto md:mt-6" />
    </motion.div>
  </section>
);