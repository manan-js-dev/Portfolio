import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Expertise from "@/components/Expertise";
import Projects from "@/components/Projects";
import Resume from "@/components/Resume";
import Competencies from "@/components/Competencies";
import TechStack from "@/components/TechStack";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import LiveProjects from "@/components/LiveProjects";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Expertise />
      <Projects />
      <LiveProjects />
      <Resume />
      <Competencies />
      <TechStack />
      <CTA />
      <Footer />
    </main>
  );
}
