import React from 'react';

export const WistiaEmbed: React.FC<{ id: string; title?: string }> = ({ id, title = 'Video' }) => (
  <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-2xl">
    <iframe
      src={`https://fast.wistia.net/embed/iframe/${id}?seo=false&videoFoam=true`}
      title={title}
      allow="autoplay; fullscreen"
      allowFullScreen
      loading="lazy"
      className="absolute inset-0 h-full w-full"
    />
  </div>
);