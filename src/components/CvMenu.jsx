import React, { useEffect, useId, useRef, useState } from "react";
import { cvs } from "../content";

const CvMenu = () => {
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const button = useRef(null);
  const id = useId();
  const hovering = useRef(false);
  const closing = useRef(0);

  // A mouse opens the menu by hovering. Touch and keyboard open it by pressing the button.
  const enter = (event) => {
    if (event.pointerType !== "mouse") return;
    clearTimeout(closing.current);
    hovering.current = true;
    setOpen(true);
  };
  const leave = (event) => {
    if (event.pointerType !== "mouse") return;
    hovering.current = false;
    closing.current = setTimeout(() => setOpen(false), 180);
  };
  useEffect(() => () => clearTimeout(closing.current), []);

  useEffect(() => {
    if (!open) return undefined;
    const outside = (event) => {
      if (!root.current.contains(event.target)) setOpen(false);
    };
    const escape = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <span className="cv" ref={root} onPointerEnter={enter} onPointerLeave={leave}>
      <button
        type="button"
        className="btn"
        ref={button}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(hovering.current || !open)}
      >
        Download CV
      </button>
      <span className="cv-menu" id={id} hidden={!open}>
        {cvs.map(({ language, lang, href, name }) => (
          <a key={lang} lang={lang} href={href} download={name} onClick={() => setOpen(false)}>
            {language}
          </a>
        ))}
      </span>
    </span>
  );
};

export default CvMenu;
