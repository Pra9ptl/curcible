import { SkipLink } from './components/layout/SkipLink';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './sections/hero/Hero';
import { Automations } from './sections/automations/Automations';
import { Showroom } from './sections/showroom/Showroom';
import { CurcibleSites } from './sections/curcible-sites/CurcibleSites';
import { Contact } from './sections/contact/Contact';
import { usePastSection } from './hooks/usePastSection';

export function App() {
  usePastSection('behind');
  return (
    <>
      <SkipLink />
      <Header />
      <main>
        <Hero />
        <Automations />
        <Showroom />
        <CurcibleSites />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
