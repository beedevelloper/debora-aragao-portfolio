import { CustomCursor } from './components/ui/CustomCursor';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { SectionDivider } from './components/ui/SectionDivider';
import { dividerWords, navItems } from './data/site';
import { useActiveSection } from './hooks/useActiveSection';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Education } from './sections/Education';
import { Experience } from './sections/Experience';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';

/**
 * Composição da página. Para adicionar uma seção:
 *  1. crie o componente em src/sections/;
 *  2. coloque-o aqui, dentro de um elemento com `id`;
 *  3. registre o item em `navItems` (src/data/site.ts) para aparecer no menu.
 */
export default function App() {
  const activeId = useActiveSection(navItems.map((item) => item.id));

  return (
    <>
      <a className="skip-link" href="#experiencia">
        Pular para o conteúdo
      </a>
      <CustomCursor />
      <Header items={navItems} activeId={activeId} />

      <main>
        {/* "Home" agrupa a abertura e "Quem sou eu" (como na referência) */}
        <div id="home">
          <Hero />
          <About />
        </div>

        <SectionDivider word={dividerWords.beforeExperience} />
        <Experience />

        <SectionDivider word={dividerWords.beforeEducation} align="end" />
        <Education />

        <SectionDivider word={dividerWords.beforeProjects} />
        <Projects />

        <Contact />
      </main>

      <Footer />
    </>
  );
}
