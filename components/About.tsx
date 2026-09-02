import React from 'react';

const About: React.FC = () => (
  <section id="about" className="content-section" aria-labelledby="about-title">
    <div className="section-label">About</div>
    <div className="section-body about-layout">
      <div>
        <h2 id="about-title">Clinical questions, computational methods.</h2>
        <p className="large-copy">
          My background spans medicine, computer science, and human-centered research. I am
          interested in building AI systems that fit real clinical work and help people make
          better decisions.
        </p>
      </div>

      <dl className="facts-list">
        <div>
          <dt>Now</dt>
          <dd>Computer Science Ph.D., Georgia Tech</dd>
        </div>
        <div>
          <dt>Education</dt>
          <dd>M.D. and B.S. in Computer Science, National Taiwan University</dd>
        </div>
        <div>
          <dt>Research interests</dt>
          <dd>AI systems, healthcare AI, clinical decision support, and language-model agents</dd>
        </div>
      </dl>
    </div>
  </section>
);

export default About;
