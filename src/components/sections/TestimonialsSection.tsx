'use client';

import { useState, type MouseEvent } from 'react';
import { ChevronDown, ChevronUp, Star } from 'lucide-react';
import { motion } from 'motion/react';
import type { Testimonial } from '@/core/domain/types';
import { Button } from '@/components/ui/button';
import Reveal from '@/components/effects/Reveal';
import { getMessages, type Locale } from '@/i18n/messages';
import {
  INITIAL_VISIBLE_TESTIMONIALS,
  formatIndexBadge,
  getExpansionState,
  shouldSpanFullGridRow,
} from '@/lib/collectionExpansion';

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
  locale: Locale;
  initialLimit?: number;
}

export default function TestimonialsSection({
  testimonials,
  locale,
  initialLimit = INITIAL_VISIBLE_TESTIMONIALS,
}: TestimonialsSectionProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (testimonials.length === 0) {
    return null;
  }

  const text = getMessages(locale).testimonials;
  const { visibleItems, hasMore, hiddenCount, canCollapse } = getExpansionState(
    testimonials,
    initialLimit,
    isExpanded,
  );

  const handleCardMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="comentarios" aria-labelledby="testimonials-title" className="section-shell py-14 md:py-24">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <Reveal delay={0.05}>
          <p className="eyebrow mb-5">
            <span className="text-primary">02 /</span> {text.eyebrow}
          </p>
          <h2 id="testimonials-title" className="section-heading">
            {text.heading}
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="max-w-[260px] text-sm leading-relaxed text-muted-foreground">
            {text.description}
          </p>
        </Reveal>
      </div>

      <ul role="list" className="grid gap-7 md:grid-cols-2">
        {visibleItems.map((item, index) => {
          const spanFull = shouldSpanFullGridRow(index, visibleItems.length, false);
          const indexBadge = formatIndexBadge(index);

          const card = (
            <motion.article
              onMouseMove={handleCardMouseMove}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 380, damping: 28 }}
              className="surface-panel spotlight-card flex h-full flex-col justify-between rounded-[28px] p-6 transition-colors hover:border-primary/40 md:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div
                    role="img"
                    aria-label={text.starsLabel(item.rating)}
                    className="flex items-center gap-1"
                  >
                    {Array.from({ length: item.rating }, (_, starIdx) => (
                      <Star
                        key={starIdx}
                        size={16}
                        className="fill-primary text-primary"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[10px] tracking-[.16em] text-muted-foreground">
                    {indexBadge}
                  </span>
                </div>

                <blockquote className="mt-5 max-w-[65ch] text-base leading-relaxed text-foreground/90 md:text-lg">
                  <p>{item.comment[locale]}</p>
                </blockquote>
              </div>

              <footer className="mt-7 flex items-center gap-3 border-t border-border/70 pt-4">
                <span className="h-px w-6 bg-primary/70" aria-hidden="true" />
                <cite className="not-italic text-sm font-medium tracking-tight text-foreground">
                  {item.author}
                </cite>
              </footer>
            </motion.article>
          );

          if (index >= initialLimit) {
            return (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, ease: [0.2, 0.8, 0.2, 1] }}
                className={spanFull ? 'md:col-span-2' : ''}
              >
                {card}
              </motion.li>
            );
          }

          return (
            <li key={item.id} className={spanFull ? 'md:col-span-2' : ''}>
              <Reveal delay={0.1 + (index % 2) * 0.12} className="h-full">
                {card}
              </Reveal>
            </li>
          );
        })}
      </ul>

      {(hasMore || canCollapse) && (
        <div className="mt-10 flex justify-center">
          <Button
            type="button"
            variant="outline"
            onClick={() => setIsExpanded(prev => !prev)}
            aria-expanded={isExpanded}
          >
            {isExpanded ? (
              <>
                <span>{text.showLess}</span>
                <ChevronUp aria-hidden="true" />
              </>
            ) : (
              <>
                <span>{text.showMore}</span>
                <span className="rounded-full border border-border/80 bg-card/80 px-2 py-0.5 font-mono text-[10px] tracking-wider text-primary">
                  +{hiddenCount}
                </span>
                <ChevronDown aria-hidden="true" />
              </>
            )}
          </Button>
        </div>
      )}
    </section>
  );
}
