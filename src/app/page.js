// 1. Import the component
import Hero from '@/components/Hero';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Education from '@/components/Education';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
export default function Home() {
  return (
    // We use a fragment (<> ... </>) because we will add more sections below the hero later.
    <>
      <Hero />
      {/* We will add <Skills /> here next */}
     <Skills />
     <Experience />
     <Education />
      {/* We will add <Projects /> here later */}
      <Projects />
      <Contact />
    </>
  );
}