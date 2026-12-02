import { useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform, useMotionValueEvent } from "framer-motion";
import { HACKATHONS } from "../data.js";

function Item({ h, i, n, fill }) {
  const at = i / n;
  const [on, setOn] = useState(at === 0);
  useMotionValueEvent(fill, "change", (v) => setOn(v >= at - 0.03));
  return (
    <div className={"tl-item" + (h.win ? " win" : "") + (on ? " on" : "")}>
      <span className="tl-dot" />
      <span className="res">{h.win ? "🏆 " : ""}{h.result}</span>
      <h3>{h.title}</h3>
      <p>{h.note}</p>
    </div>
  );
}

export default function Hackathons() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.4 });
  const top = useTransform(fill, [0, 1], ["0%", "100%"]);
  return (
    <section id="hackathons" className="sec">
      <motion.h2 className="title" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>Hackathons</motion.h2>
      <div className="tl" ref={ref}>
        <span className="tl-track" />
        <motion.span className="tl-fill" style={{ scaleY: fill }} />
        <motion.span className="tl-ball" style={{ top }} />
        {HACKATHONS.map((h, i) => <Item key={h.title} h={h} i={i} n={HACKATHONS.length} fill={fill} />)}
      </div>
    </section>
  );
}