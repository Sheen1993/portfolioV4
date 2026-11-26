import SiteHeader from './components/SiteHeader.tsx';
import Hero from './components/Hero.tsx';
import Experience from './components/Experience.tsx';
import Stack from './components/Stack.tsx';
import Education from './components/Education.tsx';
import Contact from './components/Contact.tsx';
import SiteFooter from './components/SiteFooter.tsx';
import { useReveal } from './hooks/useReveal.ts';

export default function App() {
  useReveal();

  return (
    <>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">
          <Hero />
          <Experience />
          <Stack />
          <Education />
          <Contact />
        </main>
        <SiteFooter />
    </>
  );
}
