import './globals.css';
import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { CursorLight } from '@/components/cursor-light';
import { BackgroundBlobs } from '@/components/background-blobs';
import { AuthProvider } from '@/components/auth-provider';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://vintagepvp.gg'),
  title: 'Vintage PvP — FiveM Server',
  description:
    'Vintage PvP es un servidor de FiveM centrado en combate competitivo, modo de juego pulido y una comunidad activa.',
  openGraph: {
    title: 'Vintage PvP — FiveM Server',
    description:
      'Servidor de FiveM centrado en combate competitivo y comunidad activa.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          <AuthProvider>
            <BackgroundBlobs />
            <CursorLight />
            {children}
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
