import { motion } from "framer-motion";
import { STACK } from "../data.js";

function Row({ items, reverse }) {
  const loop = [...items, ...items, ...items, ...items];
  return (
    <div className="marquee">
      <div className={"track" + (reverse ? " rev" : "")}>
        {loop.map((t, i) => <span className="chip" key={i}>{t}</span>)}
      </div>
    </div>
  );
}

export default function Stack() {
  return (
    <section id="stack" className="sec">
      <motion.h2 className="title" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>Tech stack</motion.h2>
      <Row items={STACK[0]} />
      <Row items={STACK[1]} reverse />
      <p className="note">Hover a row to pause it. Currently learning Docker and AWS.</p>
    </section>
  );
}