import React from "react";
import CV from "../assets/CV.pdf";
import { prints } from "../content";

const Header = () => (
  <header className="hero">
    <div className="wrap">
      <h1>Erik Hammarqvist</h1>
      <p className="lead">
        Web developer and technical project lead in Stockholm. I'm the main
        developer of Spotify's careers site, and I built the CMS platform that
        Addcode's new client sites run on.
      </p>
      <div className="cta">
        <a className="btn" href={CV} download="Erik_Hammarqvist_CV.pdf">
          Download CV
        </a>
        <a className="btn fill" href="#contact">
          Let's talk
        </a>
      </div>
    </div>
    <div className="pile">
      {prints.map(({ href, label, img, me, x, y, w, r, z, d }) => (
        <a
          key={href}
          className={me ? "print me" : "print"}
          href={href}
          aria-label={label}
          style={{ "--x": x, "--y": y, "--w": w, "--r": r, "--z": z, "--d": d }}
        >
          <img src={img} alt="" />
        </a>
      ))}
    </div>
  </header>
);

export default Header;
