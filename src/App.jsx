import { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";
import Lenis from "lenis";
import ParticleField from "./components/ParticleField.jsx";
import Intro from "./components/Intro.jsx";
import Hero from "./components/Hero.jsx";
import Work from "./components/Work.jsx";
import Hackathons from "./components/Hackathons.jsx";
import Chain from "./components/Chain.jsx";
import Stack from "./components/Stack.jsx";
import Contact from "./components/Contact.jsx";
import CursorGlow from "./components/CursorGlow.jsx";
import CommandMenu from "./components/CommandMenu.jsx";
import "./sections.css";
import "./mobile.css";

export default function App() {
  const [ready, setReady] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.085 });
    window.__lenis = lenis; // the quick menu uses this to scroll smoothly
    let id;
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    const click = (e) => {
      const a = e.target.closest('a[href^="#"]');
      const el = a && document.querySelector(a.getAttribute("href"));
      if (el) { e.preventDefault(); lenis.scrollTo(el); }
    };
    document.addEventListener("click", click);
    return () => { cancelAnimationFrame(id); document.removeEventListener("click", click); delete window.__lenis; lenis.destroy(); };
  }, []);

  return (
    <>
      <motion.div className="bar" style={{ scaleX: scrollYProgress }} />
      <ParticleField />
      <CursorGlow />
      <Intro onDone={() => setReady(true)} />
      <CommandMenu />
      <main>
        <Hero ready={ready} />
        <Work />
        <Hackathons />
        <Chain />
        <Stack />
        <Contact />
      </main>
    </>
  );
}