'use client';

import { motion } from 'framer-motion';
import { Section } from '@/components/section';
import { SectionHeading } from '@/components/section-heading';

const images = [
  {
    src: 'https://images.pexels.com/photos/16551636/pexels-photo-16551636.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Blindado en movimiento',
    span: 'lg:col-span-2 lg:row-span-2',
  },
  {
    src: 'https://images.pexels.com/photos/6091293/pexels-photo-6091293.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Campo de tiro',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/30687134/pexels-photo-30687134.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Operación táctica',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/533787/pexels-photo-533787.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Calle nocturna',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/30129085/pexels-photo-30129085.png?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Blindado en terreno',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/18462155/pexels-photo-18462155.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Ciudad de noche',
    span: 'lg:col-span-2',
  },
];

export function Gallery() {
  return (
    <Section id="galeria">
      <SectionHeading eyebrow="Galería" title="La acción en imágenes" />

      <div className="mt-16 grid auto-rows-[200px] grid-cols-2 gap-3 sm:auto-rows-[240px] sm:gap-4 lg:grid-cols-4">
        {images.map((image, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{
              duration: 0.5,
              delay: (i % 4) * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`card-hover group relative overflow-hidden rounded-xl border border-border/60 ${image.span}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image.src}
              alt={image.alt}
              className="h-full w-full object-cover grayscale transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
