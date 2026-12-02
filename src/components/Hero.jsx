import { motion } from "framer-motion";

const word = { hidden: { y: "105%", rotate: 4 }, show: (i) => ({ y: 0, rotate: 0, transition: { delay: 0.1 + i * 0.09, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] } }) };
const fade = (d) => ({ hidden: { opacity: 0, y: 18, filter: "blur(8px)" }, show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { delay: d, duration: 0.9 } } });

// each item: [text, gradient?]
const HEADLINE = [["Ex"], ["Android"], ["developer."], ["Now"], ["into"], ["Solidity", true], ["&"], ["Rust.", true]];

export default function Hero({ ready }) {
  const state = ready ? "show" : "hidden";
  return (
    <section className="hero" id="top">
      <div className="beam" />
      <motion.nav className="nav" variants={fade(0.2)} initial="hidden" animate={state}>
        <strong>Abhay Kumar Sahu</strong>
        <ul>
          <li><a href="#work">Work</a></li>
          <li><a href="#hackathons">Hackathons</a></li>
          <li><a href="#stack">Stack</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </motion.nav>
      <div className="hero-body">
        <motion.p className="eyebrow" variants={fade(0.1)} initial="hidden" animate={state}>Hi, I’m Abhay Kumar Sahu.</motion.p>
        <h1>
          {HEADLINE.map(([t, g], i) => (
            <span key={i}>
              <span className="w"><motion.span className={g ? "grad" : ""} variants={word} custom={i} initial="hidden" animate={state}>{t}</motion.span></span>{" "}
            </span>
          ))}
        </h1>
        <motion.p className="sub" variants={fade(0.9)} initial="hidden" animate={state}>I build for web, mobile and chain, from React frontends to Solidity contracts.</motion.p>
        <motion.a className="cta" href="#work" variants={fade(1.1)} initial="hidden" animate={state}>See selected work →</motion.a>
      </div>
      <div className="cue" />
    </section>
  );
}