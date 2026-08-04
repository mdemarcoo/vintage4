'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, User, ShoppingBag, Ticket, LogOut, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useAuth } from '@/components/auth-provider';
import { AuthModal } from '@/components/auth-modal';
import { ThemeToggle } from '@/components/theme-toggle';

const navLinks = [
  { label: 'Inicio', href: '/' },
  { label: 'Tienda', href: '/tienda' },
  { label: 'Estado', href: '/estado' },
  { label: 'Normativa', href: '/normativa' },
  { label: 'Ayuda', href: '/ayuda' },
];

const DISCORD_INVITE_URL = '#';

export function Navbar() {
  const pathname = usePathname();
  const { user, profile, loading, signOut } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  const openLogin = () => {
    setAuthMode('login');
    setAuthOpen(true);
  };

  const openRegister = () => {
    setAuthMode('register');
    setAuthOpen(true);
  };

  const displayName = profile?.username || user?.email?.split('@')[0] || 'Usuario';
  const initials = displayName.slice(0, 2).toUpperCase();

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'mx-auto flex h-16 max-w-7xl items-center justify-between px-6 transition-all duration-500 sm:h-20',
          scrolled
            ? 'mt-2.5 rounded-2xl border border-border/50 bg-background/60 px-4 shadow-[0_8px_32px_-12px_hsl(0_0%_0%/0.08)] backdrop-blur-2xl sm:px-6'
            : 'border border-transparent'
        )}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <Logo />
          <span className="font-display text-lg font-bold tracking-tight">
            Vintage<span className="text-muted-foreground"> PvP</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'relative rounded-full px-4 py-2 text-sm font-medium transition-colors hover:text-foreground',
                isActive(link.href) ? 'text-foreground' : 'text-muted-foreground'
              )}
            >
              {link.label}
              {isActive(link.href) && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 -z-10 rounded-full bg-foreground/[0.06]"
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                />
              )}
            </Link>
          ))}
          <a
            href={DISCORD_INVITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Discord
          </a>
        </div>

        {/* Right side: theme toggle + login or user menu */}
        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          {loading ? (
            <div className="h-9 w-28 animate-pulse rounded-full bg-foreground/[0.06]" />
          ) : user ? (
            <UserMenu
              displayName={displayName}
              initials={initials}
              onSignOut={signOut}
            />
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={openLogin}
                className="btn-secondary rounded-full px-5 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Iniciar sesión
              </button>
              <button
                onClick={openRegister}
                className="btn-primary rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background"
              >
                Registrarse
              </button>
            </div>
          )}
        </div>

        {/* Mobile: theme toggle + menu toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border/60"
            aria-label="Menú"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-0 z-40 bg-background/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex h-full flex-col items-center justify-center gap-2 px-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'font-display text-3xl font-bold tracking-tight transition-colors hover:text-foreground',
                      isActive(link.href) ? 'text-foreground' : 'text-muted-foreground'
                    )}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.a
                href={DISCORD_INVITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="font-display text-3xl font-bold tracking-tight text-muted-foreground transition-colors hover:text-foreground"
              >
                Discord
              </motion.a>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28, duration: 0.4 }}
                className="mt-8 flex flex-col items-center gap-3"
              >
                {loading ? null : user ? (
                  <button
                    onClick={() => {
                      signOut();
                      setOpen(false);
                    }}
                    className="btn-secondary rounded-full border border-border/60 px-6 py-3 text-sm font-medium"
                  >
                    Cerrar sesión
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        setOpen(false);
                        openLogin();
                      }}
                      className="btn-secondary w-64 rounded-full border border-border/60 px-6 py-3 text-sm font-medium"
                    >
                      Iniciar sesión
                    </button>
                    <button
                      onClick={() => {
                        setOpen(false);
                        openRegister();
                      }}
                      className="btn-primary w-64 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background"
                    >
                      Registrarse
                    </button>
                  </>
                )}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        mode={authMode}
        onModeChange={setAuthMode}
      />
    </header>
  );
}

function Logo() {
  return (
    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-foreground">
      <span className="font-display text-sm font-bold text-background">V</span>
    </div>
  );
}

function UserMenu({
  displayName,
  initials,
  onSignOut,
}: {
  displayName: string;
  initials: string;
  onSignOut: () => void;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="group flex items-center gap-2.5 rounded-full border border-border/60 py-1.5 pl-1.5 pr-3 transition-colors hover:bg-foreground/5">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-foreground/[0.06] text-xs font-semibold">
              {initials}
            </AvatarFallback>
          </Avatar>
          <span className="text-sm font-medium">{displayName}</span>
          <ChevronDown className="h-3.5 w-3.5 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52 rounded-xl border-border/60">
        <DropdownMenuItem className="cursor-pointer gap-2.5 rounded-lg py-2" asChild>
          <Link href="/perfil">
            <User className="h-4 w-4 text-muted-foreground" />
            Mi perfil
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem className="cursor-pointer gap-2.5 rounded-lg py-2" asChild>
          <Link href="/perfil">
            <ShoppingBag className="h-4 w-4 text-muted-foreground" />
            Mis compras
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem className="cursor-pointer gap-2.5 rounded-lg py-2" asChild>
          <Link href="/codigos">
            <Ticket className="h-4 w-4 text-muted-foreground" />
            Mis códigos
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator className="bg-border/60" />
        <DropdownMenuItem
          className="cursor-pointer gap-2.5 rounded-lg py-2 text-muted-foreground"
          onClick={onSignOut}
        >
          <LogOut className="h-4 w-4" />
          Cerrar sesión
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
