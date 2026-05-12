import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { BountyHunter } from "./components/BountyHunter";
import { Projects } from "./components/Projects";
import { Contact } from "./components/Contact";

export default function App() {
  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <Hero />
      <About />
      <Skills />
      <BountyHunter />
      <Projects />
      <Contact />
    </div>
  );
}
