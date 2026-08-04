'use client';

import { motion } from 'framer-motion';
import { Shield, Target, Radiation, Users, Trophy, Zap } from 'lucide-react';
import { Section } from '@/components/section';
import { SectionHeading } from '@/components/section-heading';

const reasons = [
  {
    icon: Shield,
    title: 'Blindados',
    description:
      'Enfréntate a otros jugadores utilizando una gran variedad de blindados preparados para el PvP.',
  },
  {
    icon: Target,
    title: 'AimLab',
    description:
      'Mejora tu puntería y practica antes de entrar en combate.',
  },
  {
    icon: Radiation,
    title: 'RedZone',
    description:
      'Zona de combate permanente donde podrás luchar sin límites.',
  },
  {
    icon: Users,
    title: 'Bandas',
    description:
      'Crea tu banda, consigue una sede y domina el mapa junto a tu equipo.',
  },
  {
    icon: Trophy,
    title: 'Eventos',
    description:
      'Participa en eventos diarios con recompensas exclusivas.',
  },
  {
    icon: Zap,
    title: 'Optimización',
    description:
      'Servidor optimizado para ofrecer una experiencia fluida y estable.',
  },
];

export function WhyPlay() {
  return (
    <Section id="por-que-jugar">
      <SectionHeading
        eyebrow="¿Por qué jugar en Vintage PvP?"
        title="Diseñado para el PvP"
      />

      <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map((reason, i) => (
          <motion.div
            key={reason.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{
              duration: 0.5,
              delay: (i % 3) * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="card-hover group relative flex flex-col gap-4 rounded-2xl border border-border/60 bg-card p-7 hover:border-foreground/20"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border/60 bg-foreground/[0.03] transition-colors group-hover:border-foreground/20">
              <reason.icon className="h-5 w-5" strokeWidth={1.75} />
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold tracking-tight">
                {reason.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {reason.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
