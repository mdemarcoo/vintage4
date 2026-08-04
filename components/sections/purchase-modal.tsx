'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { useAuth } from '@/components/auth-provider';
import { supabase } from '@/lib/supabase';

interface PurchaseModalProps {
  open: boolean;
  onClose: () => void;
  itemName?: string;
  itemPrice?: string;
  itemCategory?: string;
}

export function PurchaseModal({
  open,
  onClose,
  itemName,
  itemPrice,
  itemCategory,
}: PurchaseModalProps) {
  const { user } = useAuth();

  const handleClose = () => {
    if (user && itemName) {
      supabase
        .from('purchases')
        .insert({
          item_name: itemName,
          price: itemPrice ?? '',
          category: itemCategory ?? '',
          status: 'pending',
        })
        .then();
    }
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
            className="relative w-full max-w-md overflow-hidden rounded-2xl border border-border/60 bg-card p-8 text-center shadow-xl"
          >
            <button
              onClick={handleClose}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-border/60 transition-colors hover:bg-foreground/5"
              aria-label="Cerrar"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-border/60 bg-foreground/[0.03]">
              <Check className="h-6 w-6" strokeWidth={1.75} />
            </div>

            <h3 className="mt-6 font-display text-2xl font-bold tracking-tight">
              Próximamente
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Próximamente podrás comprar directamente desde la web y recibirás
              un código que podrás canjear dentro del servidor mediante
              /canjear.
            </p>

            {itemName && (
              <p className="mt-4 text-xs text-muted-foreground">
                Producto seleccionado:{' '}
                <span className="font-medium text-foreground">{itemName}</span>
              </p>
            )}

            <button
              onClick={handleClose}
              className="btn-primary mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background"
            >
              Entendido
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
