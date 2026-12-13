'use client';

import { type MouseEvent } from 'react';
import { PlayCircle } from 'lucide-react';
import Reveal from '@/components/effects/Reveal';
import VideoPlayer from '@/components/media/VideoPlayer';
import { getMessages, type Locale } from '@/i18n/messages';

export default function VideoSection({ locale }: { locale: Locale }) {
  const text = getMessages(locale).video;
  // Versão em inglês: mesma montagem, telas e narração (voz clonada do Leon) em inglês.
  const base = locale === 'en' ? '/video/apresentacao-leon-en' : '/video/apresentacao-leon';

  const handleCardMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="apresentacao" aria-labelledby="video-title" className="section-shell pb-6 pt-2 md:pb-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6 md:mb-10">
        <Reveal delay={0.05}>
          <p className="eyebrow mb-5">
            <PlayCircle size={13} aria-hidden="true" className="text-primary" />
            {text.eyebrow}
          </p>
          <h2 id="video-title" className="section-heading">
            {text.headingA} <span className="serif-accent text-[1.05em]">{text.headingB}</span>
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{text.description}</p>
        </Reveal>
      </div>

      <Reveal delay={0.18}>
        <div
          onMouseMove={handleCardMouseMove}
          className="spotlight-card overflow-hidden rounded-2xl border border-border bg-card p-2 transition-colors hover:border-primary/40 md:p-3"
        >
          <VideoPlayer
            title={text.label}
            key={locale}
            poster={`${base}-poster.jpg`}
            sources={[
              { label: '1080p', height: 1080, src: `${base}-1080p.mp4` },
              { label: '720p', height: 720, src: `${base}-720p.mp4` },
              { label: '480p', height: 480, src: `${base}-480p.mp4` },
            ]}
            thumbnails={{ src: `${base}-thumbs.jpg`, interval: 2, columns: 10, width: 192, height: 108 }}
            labels={text.player}
          />
        </div>
      </Reveal>

      {text.note ? (
        <p className="mt-4 font-mono text-[10px] tracking-[.12em] uppercase text-muted-foreground">{text.note}</p>
      ) : null}
    </section>
  );
}
