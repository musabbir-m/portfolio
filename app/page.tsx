'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { Work } from '@/components/work';
import { Research } from '@/components/research';
import { Timeline } from '@/components/timeline';
import { Skills } from '@/components/skills';
import { About } from '@/components/about';
import { ContactCta, Footer } from '@/components/contact-cta';
import { ScrollProgress } from '@/components/scroll-progress';
import { CommandPalette } from '@/components/command-palette';

export default function Home() {
  const [paletteOpen, setPaletteOpen] = useState(false);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-md focus:bg-cobalt focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-ink"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Header onOpenPalette={() => setPaletteOpen(true)} />
      <main id="main">
        <Hero />
        <Work />
        <Research />
        <Timeline />
        <Skills />
        <About />
        <ContactCta />
      </main>
      <Footer />
      <CommandPalette open={paletteOpen} setOpen={setPaletteOpen} />
    </>
  );
}
