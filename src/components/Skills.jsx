import React from "react";
import { skills } from "../content";

const Skills = () => (
  <section id="skills" className="wrap">
    <h2>Skills</h2>
    <div className="panels">
      {skills.map(({ name, items }) => (
        <div className="panel" key={name}>
          <h3>{name}</h3>
          <ul>
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
