import React from 'react';
import { projects } from '../data/projects';

const Projects: React.FC = () => (
  <section id="research" className="content-section" aria-labelledby="research-title">
    <div className="section-label">Selected research</div>
    <div className="section-body">
      <h2 id="research-title">Work grounded in clinical practice.</h2>
      {projects.map((project) => (
        <article key={project.id} className="feature">
          <div className="feature-heading">
            <p className="feature-kind">{project.kind}</p>
            <h3>{project.title}</h3>
          </div>
          <div className="feature-copy">
            <p>{project.description}</p>
            <p className="contribution">
              <strong>My work:</strong> {project.contribution}
            </p>
            <a className="text-link" href={project.link}>
              View related publication <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Projects;
