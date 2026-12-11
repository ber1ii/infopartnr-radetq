import React from 'react';

type Client = { name: string; photo: string };

const clients: Client[] = [
  { name: 'Noah Kent', photo: 'Noah Kent.jpg' },
  { name: 'Andres Contreras Grassi', photo: 'Andres Contreras Grassi.jpg' },
  { name: 'Gavin Herman', photo: 'Gavin Herman.jpg' },
  { name: 'Damaris Trades', photo: 'Damaris Trades.jpg' },
  { name: 'Baker Blends', photo: 'BakerBlends.jpg' },
  { name: 'Jonny Miller', photo: 'Jonny Miller.jpg' },
  { name: 'Sajjaad Khader', photo: 'Sajjaad Khader.jpg' },
  { name: 'Baxate', photo: 'Baxate.jpg' },
  { name: 'Dan Bolton', photo: 'Dan Bolton.jpg' },
  { name: 'Jayden Adamson', photo: 'Jayden Adamson.jpg' },
  { name: 'Tech with Soleyman', photo: 'Tech with Soleyman.jpg' },
  { name: 'DMac', photo: 'DMac.jpg' },
  { name: 'Dylan Wilson', photo: 'Dylan Wilson.jpg' },
  { name: 'Nathan Nazareth', photo: 'Nathan Nazareth.jpg' },
  { name: 'Timoté Chanut', photo: 'Timoté Chanut.png' },
];

// Duplicated so the loop covers wide screens seamlessly
const marqueeItems = [...clients, ...clients, ...clients];

export const ClientStrip: React.FC = () => {
  return (
    <section className="py-8 md:py-12 overflow-hidden bg-zinc-50 dark:bg-[#09090B] border-y border-zinc-100 dark:border-zinc-900 transition-colors duration-300">
      <div className="relative flex overflow-x-hidden">
        <div className="absolute inset-y-0 left-0 w-12 sm:w-32 bg-gradient-to-r from-zinc-50 dark:from-[#09090B] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-12 sm:w-32 bg-gradient-to-l from-zinc-50 dark:from-[#09090B] to-transparent z-10 pointer-events-none" />

        <div
          className="animate-marquee-ltr flex w-max items-center gap-3 md:gap-4 hover:[animation-play-state:paused]"
          style={{ animationDuration: '60s' }}
        >
          {marqueeItems.map((client, idx) => (
            <div
              key={idx}
              className="flex shrink-0 items-center gap-2 md:gap-3 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 md:px-3 md:py-2"
            >
              <img
                src={`/assets/clients/${client.photo}`}
                alt={client.name}
                className="h-8 w-8 rounded-full object-cover"
                loading="lazy"
              />
              <span className="whitespace-nowrap text-sm md:text-base font-medium text-zinc-700 dark:text-zinc-300">
                {client.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};