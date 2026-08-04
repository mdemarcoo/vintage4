'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Ticket, Copy, Check } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/sections/footer';
import { Section } from '@/components/section';
import { SectionHeading } from '@/components/section-heading';
import { PageTransition } from '@/components/page-transition';
import { useAuth } from '@/components/auth-provider';
import { supabase } from '@/lib/supabase';

interface Code {
  id: string;
  code: string;
  product_name: string;
  status: string;
  created_at: string;
}

export default function CodigosPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [codes, setCodes] = useState<Code[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/');
    }
  }, [loading, user, router]);

  useEffect(() => {
    if (user) {
      supabase
        .from('codes')
        .select('id, code, product_name, status, created_at')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .then(({ data }) => {
          if (data) setCodes(data as Code[]);
        });
    }
  }, [user]);

  if (loading || !user) {
    return (
      <main className="relative min-h-screen w-full">
        <Navbar />
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-foreground" />
        </div>
      </main>
    );
  }

  const copyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <main className="relative min-h-screen w-full">
      <Navbar />
      <PageTransition>
        <section className="relative w-full px-6 pb-12 pt-32 sm:pt-40">
          <div className="mx-auto w-full max-w-7xl">
            <SectionHeading
              eyebrow="Mi cuenta"
              title="Mis códigos"
              description="Códigos canjeables dentro del servidor con el comando /canjear."
            />
          </div>
        </section>

        <Section className="py-16 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="card-hover rounded-2xl border border-border/60 bg-card p-8"
          >
            {codes.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <Ticket className="h-12 w-12 text-muted-foreground/40" strokeWidth={1.5} />
                <p className="mt-5 text-sm text-muted-foreground">
                  Todavía no tienes ningún código
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border/60 text-left text-xs uppercase tracking-wider text-muted-foreground">
                      <th className="pb-3 pr-4 font-medium">Código</th>
                      <th className="pb-3 pr-4 font-medium">Producto</th>
                      <th className="pb-3 pr-4 font-medium">Estado</th>
                      <th className="pb-3 font-medium">Fecha</th>
                    </tr>
                  </thead>
                  <tbody>
                    {codes.map((c) => (
                      <tr key={c.id} className="border-b border-border/40 last:border-0">
                        <td className="py-4 pr-4">
                          <div className="flex items-center gap-2">
                            <code className="rounded-lg border border-border/60 bg-foreground/[0.03] px-3 py-1.5 font-mono text-xs">
                              {c.code}
                            </code>
                            <button
                              onClick={() => copyCode(c.code, c.id)}
                              className="flex h-7 w-7 items-center justify-center rounded-lg border border-border/60 transition-colors hover:bg-foreground/5"
                              aria-label="Copiar código"
                            >
                              {copiedId === c.id ? (
                                <Check className="h-3.5 w-3.5" />
                              ) : (
                                <Copy className="h-3.5 w-3.5" />
                              )}
                            </button>
                          </div>
                        </td>
                        <td className="py-4 pr-4 font-medium">{c.product_name}</td>
                        <td className="py-4 pr-4">
                          <span
                            className={
                              'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ' +
                              (c.status === 'available'
                                ? 'bg-foreground/[0.06]'
                                : 'bg-foreground/[0.03] text-muted-foreground')
                            }
                          >
                            {c.status === 'available' ? 'Disponible' : 'Canjeado'}
                          </span>
                        </td>
                        <td className="py-4 text-muted-foreground">
                          {new Date(c.created_at).toLocaleDateString('es-ES', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </motion.div>
        </Section>
      </PageTransition>
      <Footer />
    </main>
  );
}
