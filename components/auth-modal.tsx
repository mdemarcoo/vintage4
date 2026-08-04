'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Mail, Lock, User, ArrowRight } from 'lucide-react';
import { useAuth } from '@/components/auth-provider';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  mode: 'login' | 'register';
  onModeChange: (mode: 'login' | 'register') => void;
}

export function AuthModal({ open, onClose, mode, onModeChange }: AuthModalProps) {
  const { signIn, signUp } = useAuth();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const reset = () => {
    setUsername('');
    setEmail('');
    setPassword('');
    setError(null);
    setLoading(false);
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (mode === 'register') {
      if (username.trim().length < 3) {
        setError('El nombre de usuario debe tener al menos 3 caracteres');
        setLoading(false);
        return;
      }
      const { error } = await signUp(username.trim(), email.trim(), password);
      if (error) {
        setError(error);
        setLoading(false);
        return;
      }
    } else {
      const { error } = await signIn(email.trim(), password);
      if (error) {
        setError(error);
        setLoading(false);
        return;
      }
    }

    reset();
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center px-6"
        >
          <div
            className="absolute inset-0 bg-foreground/20 backdrop-blur-sm"
            onClick={handleClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-md overflow-hidden rounded-2xl border border-border/60 bg-card p-8 shadow-xl"
          >
            <button
              onClick={handleClose}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-border/60 transition-colors hover:bg-foreground/5"
              aria-label="Cerrar"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 className="font-display text-2xl font-bold tracking-tight">
              {mode === 'register' ? 'Crear cuenta' : 'Iniciar sesión'}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              {mode === 'register'
                ? 'Regístrate para acceder a tu cuenta.'
                : 'Accede con tu usuario o email.'}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {mode === 'register' && (
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Nombre de usuario
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Tu nombre"
                      required
                      className="w-full rounded-xl border border-border/60 bg-foreground/[0.02] py-3 pl-11 pr-4 text-sm outline-none transition-colors focus:border-foreground/30 focus:bg-foreground/[0.04]"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {mode === 'login' ? 'Usuario o email' : 'Email'}
                </label>
                <div className="relative">
                  {mode === 'login' ? (
                    <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  ) : (
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  )}
                  <input
                    type={mode === 'login' ? 'text' : 'email'}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={mode === 'login' ? 'usuario o email@email.com' : 'email@email.com'}
                    required
                    className="w-full rounded-xl border border-border/60 bg-foreground/[0.02] py-3 pl-11 pr-4 text-sm outline-none transition-colors focus:border-foreground/30 focus:bg-foreground/[0.04]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Contraseña
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    minLength={6}
                    className="w-full rounded-xl border border-border/60 bg-foreground/[0.02] py-3 pl-11 pr-4 text-sm outline-none transition-colors focus:border-foreground/30 focus:bg-foreground/[0.04]"
                  />
                </div>
              </div>

              {error && (
                <p className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn-primary group flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-semibold text-background disabled:opacity-50"
              >
                {loading
                  ? 'Cargando...'
                  : mode === 'register'
                    ? 'Registrarse'
                    : 'Iniciar sesión'}
                {!loading && (
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                )}
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-muted-foreground">
              {mode === 'register' ? (
                <>
                  ¿Ya tienes cuenta?{' '}
                  <button
                    onClick={() => {
                      reset();
                      onModeChange('login');
                    }}
                    className="font-medium text-foreground underline-offset-4 hover:underline"
                  >
                    Inicia sesión
                  </button>
                </>
              ) : (
                <>
                  ¿No tienes cuenta?{' '}
                  <button
                    onClick={() => {
                      reset();
                      onModeChange('register');
                    }}
                    className="font-medium text-foreground underline-offset-4 hover:underline"
                  >
                    Regístrate
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
