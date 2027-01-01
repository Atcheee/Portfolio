import React, { useEffect, useState } from "react";
import { cvs, email, github, linkedin } from "../content";

const labels = {
  idle: "Copy email address",
  copied: "Copied",
  failed: "Couldn't copy, select it above",
};

const Contact = () => {
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    if (status === "idle") return undefined;
    const timer = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <section id="contact" className="wrap">
      <div className="contact">
        <h2>Let's talk</h2>
        <a className="mail" href={`mailto:${email}`}>
          {email}
        </a>
        <div className="actions">
          <button className="btn" type="button" onClick={copy} aria-live="polite">
            {labels[status]}
          </button>
          <a href={linkedin}>LinkedIn</a>
          <a href={github}>GitHub</a>
          {cvs.map(({ label, lang, href, name }) => (
            <a key={lang} lang={lang} href={href} download={name}>
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
