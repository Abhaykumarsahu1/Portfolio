import { useEffect, useRef } from "react";
import "./menu.css";

// glowing trail + a ring that follows the cursor and grows over links and buttons (desktop only)
export default function CursorGlow() {
  const ref = useRef(null);
  useEffect(() => {
    if (matchMedia("(hover: none)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cv = ref.current, cx = cv.getContext("2d"), dpr = Math.min(devicePixelRatio, 2);
    let W, H, id;
    const fit = () => { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    fit();
    const pts = [], m = { x: -100, y: -100 }, r = { x: -100, y: -100, s: 8, t: 8 };
    const move = (e) => { m.x = e.clientX; m.y = e.clientY; pts.push({ x: m.x, y: m.y, l: 1 }); r.t = e.target.closest && e.target.closest("a,button") ? 24 : 8; };
    const loop = () => {
      cx.clearRect(0, 0, W, H);
      cx.globalCompositeOperation = "lighter"; cx.lineCap = "round"; cx.lineJoin = "round";
      for (let i = pts.length - 1; i >= 0; i--) { pts[i].l -= 0.035; if (pts[i].l <= 0) pts.splice(i, 1); }
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1], b = pts[i], f = 1 - b.l;
        cx.strokeStyle = `rgba(${120 + Math.round(90 * f)},${140 - Math.round(40 * f)},255,${b.l * 0.7})`;
        cx.lineWidth = b.l * 9; cx.shadowColor = "#7a8bff"; cx.shadowBlur = 18;
        cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke();
      }
      r.x += (m.x - r.x) * 0.18; r.y += (m.y - r.y) * 0.18; r.s += (r.t - r.s) * 0.15;
      cx.shadowBlur = 0; cx.strokeStyle = "rgba(255,255,255,0.8)"; cx.lineWidth = 1.5;
      cx.beginPath(); cx.arc(r.x, r.y, r.s, 0, 6.283); cx.stroke();
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    addEventListener("pointermove", move); addEventListener("resize", fit);
    return () => { cancelAnimationFrame(id); removeEventListener("pointermove", move); removeEventListener("resize", fit); };
  }, []);
  return <canvas ref={ref} className="cursor-cv" aria-hidden="true" />;
}