'use client';

import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Section } from '@/components/section';

export function Community() {
  return (
    <Section id="unirse">
      <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-foreground/[0.02] px-6 py-20 text-center sm:px-12 md:py-28">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground/[0.04] blur-3xl" />
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl"
        >
          Únete a la comunidad
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-6 max-w-xl text-base text-muted-foreground text-balance sm:text-lg"
        >
          Forma parte de Vintage PvP y disfruta de un servidor centrado en el
          PvP competitivo, blindados, bandas, eventos y una comunidad activa.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a
            href="fivem://connect/play.vintagepvp.gg"
            className="group btn-primary inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-semibold text-background"
          >
            Entrar al servidor
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#"
            className="group btn-secondary inline-flex items-center gap-2 rounded-full border border-border/60 px-7 py-3.5 text-sm font-semibold hover:bg-foreground/5"
          >
            <MessageCircle className="h-4 w-4" />
            Unirse al Discord
          </a>
        </motion.div>
      </div>
    </Section>
  );
}
