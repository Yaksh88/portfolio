import Nav from "@/components/sections/Nav";
import Hero from "@/components/sections/Hero";
import Impact from "@/components/sections/Impact";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Education from "@/components/sections/Education";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="bg-ink text-paper">
      <Nav />
      <main>
        <Hero />
        <Impact />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
