import React from 'react';
import { projects } from '../data/projects';

const Projects: React.FC = () => (
  <section id="research" aria-labelledby="research-title">
    <h2 id="research-title">Selected research</h2>
    {projects.map((project) => (
      <article key={project.id}>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <p>
          I contributed to {project.contribution}{' '}
          <a href={project.link}>Read the study</a>.
        </p>
      </article>
    ))}
  </section>
);

export default Projects;
