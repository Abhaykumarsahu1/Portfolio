import { useState } from "react";
import { motion } from "framer-motion";
import { LINKS } from "../data.js";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(LINKS.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { location.href = "mailto:" + LINKS.email; }
  };
  const item = (label, href) => href
    ? <a className="btn out" href={href} target="_blank" rel="noreferrer">{label} ↗</a>
    : <span className="btn out slot">{label} link goes here</span>;
  return (
    <section id="contact" className="contact">
      <div className="c-beam" />
      <motion.h2 className="c-title" initial={{ opacity: 0, y: 50, filter: "blur(10px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true }} transition={{ duration: 1 }}>
        Let’s build something <span className="grad">together.</span>
      </motion.h2>
      <div className="c-row">
        {LINKS.email ? <button className="btn solid" onClick={copy}>{copied ? "Copied ✓" : "Copy email"}</button> : <span className="btn out slot">Email goes here</span>}
        {item("GitHub", LINKS.github)}{item("LinkedIn", LINKS.linkedin)}{item("Resume", LINKS.resume)}
      </div>
      <footer>© 2026 Abhay Kumar Sahu · <a href="#top">Back to top ↑</a></footer>
    </section>
  );
}