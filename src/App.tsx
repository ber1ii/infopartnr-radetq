import { ThemeProvider } from "./context/ThemeContext";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { ClientStrip } from "./components/sections/ClientStrip";
import { WallOfWins } from "./components/sections/WallOfWins";
import { ClientWins } from "./components/sections/ClientWins";
import { CTASection } from "./components/sections/CTASection";
import { Analytics } from "@vercel/analytics/react";
import { TypeformSection } from "./components/sections/TypeformSection";
import { ProcessSection } from "./components/sections/ProcessSection";

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-[#0A0A0A] text-zinc-900 dark:text-white transition-colors duration-300 selection:bg-[#4D65FF] selection:text-white">
        <main id="top">
          <Hero />
          <ClientStrip />
          <TypeformSection />
          <ProcessSection />
          <WallOfWins />
          <ClientWins />
          <CTASection />
        </main>
        <Footer />
      </div>
      <Analytics />
    </ThemeProvider>
  );
}

export default App;