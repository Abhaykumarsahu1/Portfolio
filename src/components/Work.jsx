import { motion } from "framer-motion";
import { PROJECTS } from "../data.js";

function Card({ p, i }) {
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", e.clientX - r.left + "px");
    e.currentTarget.style.setProperty("--my", e.clientY - r.top + "px");
  };
  return (
    <motion.article className={"card" + (i === 0 ? " wide" : "")} onMouseMove={move} style={{ "--a": p.a, "--b": p.b }}
      initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay: (i % 2) * 0.1, ease: [0.2, 0.8, 0.2, 1] }}>
      <div className="card-top">
        <span className="num">0{i + 1}</span>
        <span className={"pill " + p.state}><i />{p.label}</span>
      </div>
      <h3>{p.name}</h3>
      <p>{p.text}</p>
      <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
      <div className="links">
        {p.live ? <a className="lk on" href={p.live} target="_blank" rel="noreferrer">Live demo ↗</a> : <span className="lk slot">Live link goes here</span>}
        {p.code ? <a className="lk" href={p.code} target="_blank" rel="noreferrer">Code ↗</a> : <span className="lk slot">Code link goes here</span>}
      </div>
    </motion.article>
  );
}

export default function Work() {
  return (
    <section id="work" className="sec">
      <motion.h2 className="title" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>Selected work</motion.h2>
      <div className="cards">{PROJECTS.map((p, i) => <Card key={p.name} p={p} i={i} />)}</div>
    </section>
  );
}