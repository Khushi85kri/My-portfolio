import Hero from "../components/Hero/Hero";
import About from "../components/About/About";
import Skills from "../components/Skills/Skills";
import Projects from "../components/Projects/Projects";
import Research from "../components/Research/Research";
import Experience from "../components/Experience/Experience";
import Certificates from "../components/Certificates/Certificates";
import CodingProfiles from "../components/CodingProfiles/CodingProfiles";
import Contact from "../components/Contact/Contact";

function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Research />
      <Experience />
      <Certificates />
      <CodingProfiles />
      <Contact />
    </>
  );
}

export default Home;