import { useEffect, useRef } from "react";

/* Animated orbs, cursor glow and scroll progress bar */
export default function Background() {
  const bar = useRef(null);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      bar.current.style.width = (scrollY / Math.max(1, h.scrollHeight - innerHeight)) * 100 + "%";
    };
    const onMove = (e) => {
      const s = document.documentElement.style;
      s.setProperty("--mx", e.clientX + "px");
      s.setProperty("--my", e.clientY + "px");
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("pointermove", onMove);
    onScroll();
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("pointermove", onMove);
    };
  }, []);
  return (
    <>
      <div className="orb o1" />
      <div className="orb o2" />
      <div className="orb o3" />
      <div className="glow" />
      <div id="bar" ref={bar} />
    </>
  );
}
