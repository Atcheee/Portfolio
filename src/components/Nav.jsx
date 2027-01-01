import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { scrollTarget } from "../scrollToSection";

const sections = [
  ["work", "Work"],
  ["about", "About"],
  ["skills", "Skills"],
  ["contact", "Contact"],
];

const Nav = () => {
  const nav = useRef(null);
  const [active, setActive] = useState(null);
  const [marker, setMarker] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const track = () => {
      // During a link scroll the marker goes straight to where the link leads.
      const target = scrollTarget();
      if (target) {
        setActive(target.closest("section").id);
        return;
      }
      const line = window.innerHeight * 0.45;
      const passed = sections.filter(
        ([id]) => document.querySelector(`#${id} h2`).getBoundingClientRect().top < line
      );
      // Contact is short, so its heading may never pass the line on a tall screen.
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atEnd) setActive("contact");
      else setActive(passed.length ? passed[passed.length - 1][0] : null);
    };
    track();
    window.addEventListener("scroll", track, { passive: true });
    return () => window.removeEventListener("scroll", track);
  }, []);

  useLayoutEffect(() => {
    const measure = () => {
      const link = nav.current.querySelector(`[href="#${active ?? "work"}"]`);
      setMarker({ left: link.offsetLeft, width: link.offsetWidth });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(nav.current);
    return () => observer.disconnect();
  }, [active]);

  return (
    <nav className="pill" aria-label="Sections" ref={nav}>
      <span
        className={active ? "marker on" : "marker"}
        style={{ width: marker.width, translate: `${marker.left}px 0` }}
      />
      {sections.map(([id, label]) => (
        <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}>
          {label}
        </a>
      ))}
    </nav>
  );
};

export default Nav;
