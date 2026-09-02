import React from 'react';
import { publications } from '../data/publications';

const Publications: React.FC = () => (
  <section id="publications" className="content-section" aria-labelledby="publications-title">
    <div className="section-label">Publications</div>
    <div className="section-body">
      <h2 id="publications-title">Published work.</h2>
      <ol className="publication-list">
        {publications.map((publication) => (
          <li key={publication.id}>
            <article className="publication">
              <p className="publication-year">{publication.year}</p>
              <div>
                <h3>{publication.title}</h3>
                <p className="publication-meta">{publication.venue}</p>
                <p className="publication-note">{publication.note}</p>
              </div>
              <a className="doi-link" href={publication.url} aria-label={`Open ${publication.title}`}>
                DOI <span aria-hidden="true">↗</span>
              </a>
            </article>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Publications;
