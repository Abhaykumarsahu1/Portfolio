import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const line = { hidden: { y: "110%" }, show: (i) => ({ y: 0, transition: { delay: 0.2 + i * 0.35, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] } }) };

export default function Intro({ onDone }) {
  const [show, setShow] = useState(true);
  const close = () => setShow(false);
  useEffect(() => { const t = setTimeout(close, 2600); return () => clearTimeout(t); }, []);
  return (
    <AnimatePresence onExitComplete={onDone}>
      {show && (
        <motion.div className="intro" onClick={close} exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }} initial={{ clipPath: "inset(0 0 0% 0)" }}>
          <h2>
            <span style={{ display: "block", overflow: "hidden" }}><motion.span style={{ display: "block" }} variants={line} custom={0} initial="hidden" animate="show">Hello.</motion.span></span>
            <span className="dim" style={{ display: "block", overflow: "hidden" }}><motion.span style={{ display: "block" }} variants={line} custom={1} initial="hidden" animate="show">I’m Abhay.</motion.span></span>
          </h2>
        </motion.div>
      )}
    </AnimatePresence>
  );
}