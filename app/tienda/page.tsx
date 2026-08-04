'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/sections/footer';
import { Section } from '@/components/section';
import { SectionHeading } from '@/components/section-heading';
import { PurchaseModal } from '@/components/sections/purchase-modal';
import { PageTransition } from '@/components/page-transition';

interface Product {
  name: string;
  description: string;
  price: string;
  image: string;
  alt: string;
  features?: string[];
}

const blindados: Product[] = [
  {
    name: 'Hunter',
    description: 'Blindado pesado con cañón rotativo. Dominio total del campo de batalla.',
    price: '15€',
    image: 'https://images.pexels.com/photos/28975867/pexels-photo-28975867.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Blindado Hunter',
  },
  {
    name: 'Insurgent',
    description: 'Transporte blindado resistente. Lleva a tu equipo al frente sin miedo.',
    price: '12€',
    image: 'https://images.pexels.com/photos/29787612/pexels-photo-29787612.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Blindado Insurgent',
  },
  {
    name: 'Barracks',
    description: 'Camión militar de gran capacidad. Ideal para operaciones de gran escala.',
    price: '10€',
    image: 'https://images.pexels.com/photos/6619213/pexels-photo-6619213.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Camión militar Barracks',
  },
];

const motos: Product[] = [
  {
    name: 'Sanchez',
    description: 'Moto todoterreno ágil y rápida. Perfecta para escapar y perseguir.',
    price: '8€',
    image: 'https://images.pexels.com/photos/33203552/pexels-photo-33203552.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Moto Sanchez',
  },
  {
    name: 'Akuma',
    description: 'Moto deportiva de alta velocidad. Aceleración brutal para llegar primero.',
    price: '10€',
    image: 'https://images.pexels.com/photos/33203538/pexels-photo-33203538.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Moto Akuma',
  },
  {
    name: 'Hexer',
    description: 'Moto chopper de estilo clásico. Presencia imponente en la carretera.',
    price: '7€',
    image: 'https://images.pexels.com/photos/33203575/pexels-photo-33203575.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Moto Hexer',
  },
];

const bandas: Product[] = [
  {
    name: 'Platino',
    description: 'Banda de nivel inicial con sede y vehículo Raptor incluidos.',
    price: '10€',
    image: 'https://images.pexels.com/photos/16827297/pexels-photo-16827297.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Banda Platino',
    features: [
      '8 Slots',
      'Sede no muy lejos de Pare',
      'Vehículo Raptor',
      'Kit inicial: 10 Micros, 10 Tecs',
      'Nombre personalizado',
      'Color aleatorio',
    ],
  },
  {
    name: 'Elite',
    description: 'Banda intermedia con sede cerca de Pare y vehículos mejorados.',
    price: '25€',
    image: 'https://images.pexels.com/photos/17007765/pexels-photo-17007765.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Banda Elite',
    features: [
      '12 Slots',
      'Sede mayoritariamente cerca de Pare',
      'Vehículos Raptor y TRR',
      'Kit inicial: 20 Micros, 20 Tecs',
      'Nombre personalizado',
      'Color aleatorio',
    ],
  },
  {
    name: 'Premium',
    description: 'Banda máxima con sede en Pare, blindado y moto a elegir.',
    price: '65€',
    image: 'https://images.pexels.com/photos/14529110/pexels-photo-14529110.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Banda Premium',
    features: [
      '20 Slots',
      'Sede en Pare',
      'Blindado a elegir',
      'Moto a elegir',
      'Kit inicial: 50 Micros, 50 Tecs',
      'Nombre personalizado',
      'Color personalizado',
    ],
  },
];

const categories = [
  { id: 'blindados', label: 'Blindados', products: blindados },
  { id: 'motos', label: 'Motos', products: motos },
  { id: 'bandas', label: 'Bandas', products: bandas },
];

export default function TiendaPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<string | undefined>();
  const [selectedPrice, setSelectedPrice] = useState<string | undefined>();
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>();

  const handleBuy = (name: string, price: string, category: string) => {
    setSelectedItem(name);
    setSelectedPrice(price);
    setSelectedCategory(category);
    setModalOpen(true);
  };

  return (
    <main className="relative min-h-screen w-full">
      <Navbar />
      <PageTransition>
      <section className="relative w-full px-6 pb-12 pt-32 sm:pt-40">
        <div className="mx-auto w-full max-w-7xl">
          <SectionHeading
            eyebrow="Tienda Vintage PvP"
            title="Tienda Vintage PvP"
            description="Consigue contenido exclusivo para mejorar tu experiencia dentro del servidor."
          />
        </div>
      </section>

      {categories.map((category) => (
        <Section key={category.id} id={category.id} className="py-16 sm:py-20">
          <SectionHeading eyebrow={category.label} title={category.label} />

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {category.products.map((product, i) => (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="card-hover group flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card hover:border-foreground/20"
              >
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.image}
                    alt={product.alt}
                    className="h-full w-full object-cover grayscale transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-semibold tracking-tight">
                      {product.name}
                    </h3>
                    <span className="font-display text-lg font-bold tracking-tight">
                      {product.price}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {product.description}
                  </p>

                  {product.features && (
                    <ul className="mt-4 space-y-2">
                      {product.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-foreground/40" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-6 pt-auto">
                    <button
                      onClick={() => handleBuy(product.name, product.price, category.id)}
                      className="btn-primary group flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      Comprar
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Section>
      ))}
      </PageTransition>

      <Footer />

      <PurchaseModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        itemName={selectedItem}
        itemPrice={selectedPrice}
        itemCategory={selectedCategory}
      />
    </main>
  );
}
