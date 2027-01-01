import React from "react";
import { moreWork, projects } from "../content";

const Shot = ({ name, url, tilt, images }) => {
  const pictures = images.map((image) => (
    <img key={image.src} src={image.src} alt={image.alt} />
  ));
  if (!url) return <div className="shot trio">{pictures}</div>;
  return (
    <a className="shot" href={url} aria-label={`Visit ${name}`} style={{ "--t": tilt }}>
      {pictures}
    </a>
  );
};

const Work = () => (
  <section id="work" className="wrap">
    <h2>Work</h2>
    {projects.map((project) => (
      <article className="project" id={project.id} key={project.id}>
        <Shot {...project} />
        <div>
          <h3>{project.name}</h3>
          <p className="role">{project.role}</p>
          <p>{project.intro}</p>
          <ul>
            {project.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          {project.url && (
            <a className="visit" href={project.url}>
              Visit {new URL(project.url).hostname.replace("www.", "")}
            </a>
          )}
        </div>
      </article>
    ))}
    <div className="more" id="clients">
      <h3>More client work</h3>
      <dl>
        {moreWork.map(({ name, url, text }) => (
          <div key={name}>
            <dt>{url ? <a href={url}>{name}</a> : name}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Work;
