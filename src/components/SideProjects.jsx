import React from "react";
import { github, sideProjects } from "../content";

const SideProjects = () => (
  <section className="wrap">
    <h2>Side projects</h2>
    <div className="side">
      {sideProjects.map(({ name, repo, url, text }) => (
        <a href={url ?? `${github}/${repo}`} key={name}>
          <strong>{name}</strong>
          {text}
        </a>
      ))}
    </div>
  </section>
);

export default SideProjects;
