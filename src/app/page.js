// 1. Import the component
import Hero from '@/components/Hero';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
export default function Home() {
  return (
    // We use a fragment (<> ... </>) because we will add more sections below the hero later.
    <>
      <Hero />
      {/* We will add <Skills /> here next */}
     <Skills />
      {/* We will add <Projects /> here later */}
      <Projects />
      <Contact />
    </>
  );
}