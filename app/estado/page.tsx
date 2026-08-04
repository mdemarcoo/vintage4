'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Wifi, Users, RefreshCw, Server } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/sections/footer';
import { Section } from '@/components/section';
import { SectionHeading } from '@/components/section-heading';
import { PageTransition } from '@/components/page-transition';

const serverData = {
  status: 'Online',
  players: 187,
  maxPlayers: 256,
  ping: 14,
  restart: '04:00 UTC',
  ip: 'connect play.vintagepvp.gg',
};

export default function EstadoPage() {
  const [copied, setCopied] = useState(false);

  const copyIp = () => {
    navigator.clipboard.writeText(serverData.ip);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const cards = [
    { icon: Server, label: 'Estado', value: serverData.status, accent: true },
    { icon: Users, label: 'Jugadores', value: `${serverData.players} / ${serverData.maxPlayers}` },
    { icon: Wifi, label: 'Ping', value: `${serverData.ping} ms` },
    { icon: RefreshCw, label: 'Reinicio previsto', value: serverData.restart },
  ];

  return (
    <main className="relative min-h-screen w-full">
      <Navbar />
      <PageTransition>
        <section className="relative w-full px-6 pb-12 pt-32 sm:pt-40">
          <div className="mx-auto w-full max-w-7xl">
            <SectionHeading
              eyebrow="Estado del servidor"
              title="Servidor en tiempo real"
              description="Datos en vivo del servidor de Vintage PvP."
            />
          </div>
        </section>

        <Section className="py-16 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden rounded-2xl border border-border/60 bg-card"
          >
            <div className="grid grid-cols-2 gap-px bg-border/60 lg:grid-cols-4">
              {cards.map((card) => (
                <div
                  key={card.label}
                  className="card-hover flex flex-col items-center gap-3 bg-card p-8 text-center"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border/60 bg-foreground/[0.03]">
                    <card.icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">
                      {card.label}
                    </div>
                    <div className="mt-1 font-display text-xl font-bold tracking-tight">
                      {card.accent ? (
                        <span className="inline-flex items-center gap-2">
                          <span className="relative flex h-2.5 w-2.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-foreground/40 opacity-75" />
                            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-foreground" />
                          </span>
                          {card.value}
                        </span>
                      ) : (
                        card.value
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-center gap-4 border-t border-border/60 bg-card p-6 sm:flex-row sm:justify-between sm:p-8">
              <div className="flex w-full items-center gap-3 sm:w-auto">
                <span className="text-xs uppercase tracking-wider text-muted-foreground">
                  IP
                </span>
                <code className="flex-1 rounded-lg border border-border/60 bg-foreground/[0.03] px-4 py-2.5 font-mono text-sm sm:flex-none">
                  {serverData.ip}
                </code>
                <button
                  onClick={copyIp}
                  className="btn-secondary flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border/60 hover:bg-foreground/5"
                  aria-label="Copiar IP"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
              <a
                href={`fivem://connect/${serverData.ip.replace('connect ', '')}`}
                className="btn-primary inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-7 py-3 text-sm font-semibold text-background sm:w-auto"
              >
                Conectar
              </a>
            </div>
          </motion.div>
        </Section>
      </PageTransition>
      <Footer />
    </main>
  );
}
