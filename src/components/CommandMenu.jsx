import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LINKS } from "../data.js";
import "./menu.css";

const NAV = [["Selected work", "#work"], ["Hackathons", "#hackathons"], ["Block by block", "#chain"], ["Tech stack", "#stack"], ["Contact", "#contact"]];

export default function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);

  const items = useMemo(() => {
    const a = NAV.map(([label, href]) => ({ label, href, hint: "Go to" }));
    a.push({ label: "Back to top", href: "#top", hint: "Go to" });
    if (LINKS.email) a.push({ label: "Copy email", hint: "Action", action: () => navigator.clipboard.writeText(LINKS.email) });
    [["GitHub", LINKS.github], ["LinkedIn", LINKS.linkedin], ["Resume", LINKS.resume]].forEach(([label, href]) => href && a.push({ label, href, ext: true, hint: "Open" }));
    return a.filter((x) => x.label.toLowerCase().includes(q.toLowerCase()));
  }, [q]);

  const toggle = () => { setQ(""); setIdx(0); setOpen((o) => !o); };
  useEffect(() => {
    const key = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); toggle(); }
      if (e.key === "Escape") setOpen(false);
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, []);

  const run = (it) => {
    if (!it) return;
    setOpen(false);
    if (it.action) it.action();
    else if (it.ext) window.open(it.href, "_blank", "noopener");
    else {
      const el = document.querySelector(it.href);
      if (el) window.__lenis ? window.__lenis.scrollTo(el) : el.scrollIntoView({ behavior: "smooth" });
    }
  };
  const onKey = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setIdx((i) => (i + 1) % Math.max(items.length, 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setIdx((i) => (i - 1 + items.length) % Math.max(items.length, 1)); }
    if (e.key === "Enter") run(items[idx]);
  };

  return (
    <>
      <button className="fab" onClick={toggle} aria-label="Open quick menu"><span className="k-d">⌘K</span><span className="k-m">Menu</span></button>
      <AnimatePresence>
        {open && (
          <motion.div className="cm-back" onClick={() => setOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="cm" role="dialog" aria-modal="true" aria-label="Quick menu" onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: -14, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.98 }} transition={{ duration: 0.22 }}>
              <input autoFocus placeholder="Jump to…" value={q} onChange={(e) => { setQ(e.target.value); setIdx(0); }} onKeyDown={onKey} />
              {items.length ? (
                <ul>{items.map((it, i) => (
                  <li key={it.label} className={i === idx ? "on" : ""}>
                    <button onMouseEnter={() => setIdx(i)} onClick={() => run(it)}>{it.label}<span>{it.hint}</span></button>
                  </li>))}
                </ul>
              ) : <p className="empty">Nothing matches.</p>}
              <div className="foot">↑ ↓ to move · Enter to select · Esc to close</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}