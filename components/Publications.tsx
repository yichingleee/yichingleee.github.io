import React from 'react';
import { publications } from '../data/publications';

const Publications: React.FC = () => (
  <section id="publications" aria-labelledby="publications-title">
    <h2 id="publications-title">Publications</h2>
    <ul className="publication-list">
      {publications.map((publication) => (
        <li key={publication.id} className="publication">
          <h3><a href={publication.url}>{publication.title}</a></h3>
          <p className="publication-authors">
            {publication.authors.map((author, index) => (
              <React.Fragment key={author}>
                {index > 0 && ', '}
                {author === 'Yi-Ching Lee' ? <strong>{author}</strong> : author}
              </React.Fragment>
            ))}
          </p>
          <p className="publication-venue"><cite>{publication.venue}</cite>, {publication.year}</p>
          <p>{publication.note}</p>
        </li>
      ))}
    </ul>
  </section>
);

export default Publications;
