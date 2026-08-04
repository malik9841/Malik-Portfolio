import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { TechnicalWriting } from '@/components/TechnicalWriting';
import { Skills } from '@/components/Skills';
import { AISolutions } from '@/components/AISolutions';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-ink-50">
      <Navbar />
      <main>
        <Hero />
        <TechnicalWriting />
        <Skills />
        <AISolutions />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
