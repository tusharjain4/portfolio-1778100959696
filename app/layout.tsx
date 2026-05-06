import './globals.css';
import type { Metadata } from 'next';
import { Manrope, Source_Serif_4, DotGothic16, Archivo, Archivo_Narrow } from 'next/font/google';

const manrope = Manrope({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-manrope',
});

const sourceSerif4 = Source_Serif_4({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-source-serif-4',
});

const dotGothic16 = DotGothic16({
  subsets: ['latin'],
  weight: '400', // DotGothic16 only has a 400 weight
  display: 'swap',
  variable: '--font-dot-gothic-16',
});

const archivo = Archivo({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-archivo',
});

const archivoNarrow = Archivo_Narrow({
  subsets: ['latin'],
  weight: ['500'], // Archivo Narrow template uses 500 explicitly
  display: 'swap',
  variable: '--font-archivo-narrow',
});

export const metadata: Metadata = {
  title: 'Pooja R. Sonar - Software Developer Portfolio',
  description: 'Pooja R. Sonar is a skilled Software Developer specializing in real-time systems, MERN stack, and AI-powered solutions.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${manrope.variable} ${sourceSerif4.variable} ${dotGothic16.variable} ${archivo.variable} ${archivoNarrow.variable}`}
      >
        {children}
      </body>
    </html>
  );
}