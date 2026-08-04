'use client';

import { motion } from 'framer-motion';
import { FileText, ExternalLink } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/sections/footer';
import { Section } from '@/components/section';
import { SectionHeading } from '@/components/section-heading';
import { PageTransition } from '@/components/page-transition';

const NORMATIVA_URL =
  'https://docs.google.com/document/d/1-MtToAlouNC5aj_I67r4dllQW5zqRIs7_NiTgodgAh0/edit?tab=t.0';

export default function NormativaPage() {
  return (
    <main className="relative min-h-screen w-full">
      <Navbar />
      <PageTransition>
        <section className="relative w-full px-6 pb-12 pt-32 sm:pt-40">
          <div className="mx-auto w-full max-w-7xl">
            <SectionHeading
              eyebrow="Normativa"
              title="Normativa del servidor"
            />
          </div>
        </section>

        <Section className="py-16 sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto flex max-w-xl flex-col items-center text-center"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border/60 bg-foreground/[0.03]">
              <FileText className="h-7 w-7" strokeWidth={1.75} />
            </div>
            <p className="mt-8 text-base text-muted-foreground text-balance sm:text-lg">
              Toda la normativa oficial del servidor se encuentra en el
              siguiente documento.
            </p>
            <a
              href={NORMATIVA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary group mt-10 inline-flex items-center gap-2.5 rounded-full bg-foreground px-8 py-4 text-sm font-semibold text-background"
            >
              Ver normativa completa
              <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </motion.div>
        </Section>
      </PageTransition>
      <Footer />
    </main>
  );
}
