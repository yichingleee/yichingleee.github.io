import React from 'react';

const Hero: React.FC = () => {
  const profileImageUrl = new URL('../assets/profile_pic.jpeg', import.meta.url).href;

  return (
    <section id="top" className="hero" aria-labelledby="page-title">
      <div className="hero-copy">
        <p className="eyebrow">Computer Science · Medicine</p>
        <h1 id="page-title">Yi-Ching Lee</h1>
        <p className="hero-lede">
          I am a Computer Science Ph.D. student at Georgia Tech. I study AI systems for
          healthcare, clinical decision support, and tools built with language models.
        </p>
        <p className="hero-note">
          Previously, I studied medicine and computer science at National Taiwan University and
          worked on mixed-reality tools for thoracic surgery.
        </p>
        <div className="hero-actions" aria-label="Profile links">
          <a className="text-link" href="#publications">
            Read my work <span aria-hidden="true">↓</span>
          </a>
          <span className="text-link is-disabled" aria-disabled="true" title="CV coming soon">
            Download CV <span className="coming-soon">Coming soon</span>
          </span>
        </div>
      </div>

      <figure className="portrait">
        <img src={profileImageUrl} alt="Yi-Ching Lee" width={723} height={1086} />
      </figure>
    </section>
  );
};

export default Hero;
