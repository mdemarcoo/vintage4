'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { User, Mail, Calendar, Lock, ShoppingBag, Ticket, ArrowRight, Check } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/sections/footer';
import { Section } from '@/components/section';
import { SectionHeading } from '@/components/section-heading';
import { PageTransition } from '@/components/page-transition';
import { useAuth } from '@/components/auth-provider';
import { supabase } from '@/lib/supabase';

interface Purchase {
  id: string;
  item_name: string;
  price: string;
  category: string;
  status: string;
  created_at: string;
}

export default function PerfilPage() {
  const { user, profile, loading, updatePassword } = useAuth();
  const router = useRouter();
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [newPassword, setNewPassword] = useState('');
  const [passwordMessage, setPasswordMessage] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [updatingPassword, setUpdatingPassword] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/');
    }
  }, [loading, user, router]);

  useEffect(() => {
    if (user) {
      supabase
        .from('purchases')
        .select('id, item_name, price, category, status, created_at')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .then(({ data }) => {
          if (data) setPurchases(data as Purchase[]);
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

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordMessage(null);
    setPasswordError(null);

    if (newPassword.length < 6) {
      setPasswordError('La contraseña debe tener al menos 6 caracteres');
      return;
    }

    setUpdatingPassword(true);
    const { error } = await updatePassword(newPassword);
    setUpdatingPassword(false);

    if (error) {
      setPasswordError(error);
    } else {
      setPasswordMessage('Contraseña actualizada correctamente');
      setNewPassword('');
    }
  };

  const createdDate = profile?.created_at
    ? new Date(profile.created_at).toLocaleDateString('es-ES', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : '—';

  return (
    <main className="relative min-h-screen w-full">
      <Navbar />
      <PageTransition>
        <section className="relative w-full px-6 pb-12 pt-32 sm:pt-40">
          <div className="mx-auto w-full max-w-7xl">
            <SectionHeading
              eyebrow="Mi cuenta"
              title="Perfil"
              description="Gestiona tu cuenta, revisa tu historial de compras y actualiza tu contraseña."
            />
          </div>
        </section>

        <Section className="py-16 sm:py-20">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Account details */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="card-hover rounded-2xl border border-border/60 bg-card p-8"
            >
              <h3 className="font-display text-xl font-semibold tracking-tight">
                Detalles de la cuenta
              </h3>
              <div className="mt-6 space-y-5">
                <DetailRow
                  icon={User}
                  label="Usuario"
                  value={profile?.username ?? '—'}
                />
                <DetailRow
                  icon={Mail}
                  label="Email"
                  value={user.email ?? '—'}
                />
                <DetailRow
                  icon={Calendar}
                  label="Cuenta creada"
                  value={createdDate}
                />
              </div>
            </motion.div>

            {/* Change password */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="card-hover rounded-2xl border border-border/60 bg-card p-8"
            >
              <h3 className="font-display text-xl font-semibold tracking-tight">
                Cambiar contraseña
              </h3>
              <form onSubmit={handlePasswordChange} className="mt-6 space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Nueva contraseña
                  </label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="••••••••"
                      minLength={6}
                      required
                      className="w-full rounded-xl border border-border/60 bg-foreground/[0.02] py-3 pl-11 pr-4 text-sm outline-none transition-colors focus:border-foreground/30 focus:bg-foreground/[0.04]"
                    />
                  </div>
                </div>

                {passwordError && (
                  <p className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
                    {passwordError}
                  </p>
                )}
                {passwordMessage && (
                  <p className="flex items-center gap-2 rounded-lg bg-foreground/[0.06] px-4 py-3 text-sm">
                    <Check className="h-4 w-4" />
                    {passwordMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={updatingPassword}
                  className="btn-primary group flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background disabled:opacity-50"
                >
                  {updatingPassword ? 'Actualizando...' : 'Actualizar contraseña'}
                  {!updatingPassword && (
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  )}
                </button>
              </form>
            </motion.div>
          </div>

          {/* Purchase history */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="card-hover mt-6 rounded-2xl border border-border/60 bg-card p-8"
          >
            <div className="flex items-center gap-3">
              <ShoppingBag className="h-5 w-5" strokeWidth={1.75} />
              <h3 className="font-display text-xl font-semibold tracking-tight">
                Historial de compras
              </h3>
            </div>

            {purchases.length === 0 ? (
              <div className="mt-8 flex flex-col items-center justify-center py-12 text-center">
                <Ticket className="h-10 w-10 text-muted-foreground/40" strokeWidth={1.5} />
                <p className="mt-4 text-sm text-muted-foreground">
                  Aún no has realizado ninguna compra.
                </p>
              </div>
            ) : (
              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border/60 text-left text-xs uppercase tracking-wider text-muted-foreground">
                      <th className="pb-3 pr-4 font-medium">Producto</th>
                      <th className="pb-3 pr-4 font-medium">Categoría</th>
                      <th className="pb-3 pr-4 font-medium">Precio</th>
                      <th className="pb-3 pr-4 font-medium">Estado</th>
                      <th className="pb-3 font-medium">Fecha</th>
                    </tr>
                  </thead>
                  <tbody>
                    {purchases.map((p) => (
                      <tr key={p.id} className="border-b border-border/40 last:border-0">
                        <td className="py-4 pr-4 font-medium">{p.item_name}</td>
                        <td className="py-4 pr-4 capitalize text-muted-foreground">{p.category}</td>
                        <td className="py-4 pr-4">{p.price}</td>
                        <td className="py-4 pr-4">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-foreground/[0.06] px-2.5 py-1 text-xs font-medium capitalize">
                            {p.status === 'pending' ? 'Pendiente' : 'Completado'}
                          </span>
                        </td>
                        <td className="py-4 text-muted-foreground">
                          {new Date(p.created_at).toLocaleDateString('es-ES', {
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

function DetailRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof User;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border/60 bg-foreground/[0.03]">
        <Icon className="h-4 w-4" strokeWidth={1.75} />
      </div>
      <div className="min-w-0">
        <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="mt-0.5 truncate text-sm font-medium">{value}</div>
      </div>
    </div>
  );
}
