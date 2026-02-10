import { Navbar } from "./components/Navbar.jsx";
import { Hero } from "./sections/Hero.jsx";
import { About } from "./sections/About.jsx";
import { Experience } from "./sections/Experience.jsx";
import { Responsibilities } from "./sections/Responsibilities.jsx";
import { Skills } from "./sections/Skills.jsx";
import { Certifications } from "./sections/Certifications.jsx";
import { Contact } from "./sections/Contact.jsx";
import { Footer } from "./components/Footer.jsx";

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Responsibilities />
        <Skills />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;

