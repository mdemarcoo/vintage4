'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const links = [
  { label: 'Discord', href: '#' },
  { label: 'TikTok', href: '#' },
  { label: 'Normativa', href: '/normativa' },
  { label: 'Tienda', href: '/tienda' },
];

export function Footer() {
  return (
    <footer className="relative w-full border-t border-border/40 px-6 py-16">
      <div className="mx-auto w-full max-w-7xl">
        <div className="flex flex-col items-center gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-4"
          >
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-foreground">
                <span className="font-display text-sm font-bold text-background">
                  V
                </span>
              </div>
              <span className="font-display text-lg font-bold tracking-tight">
                Vintage<span className="text-muted-foreground"> PvP</span>
              </span>
            </Link>
          </motion.div>

          <motion.nav
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
          >
            {links.map((link) =>
              link.href.startsWith('/') ? (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              )
            )}
          </motion.nav>
        </div>

        <div className="mt-12 border-t border-border/40 pt-8 text-center">
          <p className="text-xs text-muted-foreground">
            Copyright © {new Date().getFullYear()} Vintage PvP
          </p>
        </div>
      </div>
    </footer>
  );
}
