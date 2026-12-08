import React from 'react';
import Contact from './Contact';
const profileImage = new URL('../assets/profile_pic.jpeg', import.meta.url).href;

const Hero: React.FC = () => (
  <header id="top" className="intro">
    <div id="about" className="intro-copy">
      <h1>Yi-Ching Lee</h1>
      <p>
        I’m a Computer Science Ph.D. student at Georgia Tech. I study AI systems for healthcare,
        including clinical decision support and tools built with language models.
      </p>
      <p>
        I earned an M.D. and a B.S. in Computer Science at National Taiwan University, where I
        worked on mixed-reality tools for thoracic surgery.
      </p>
      <Contact />
    </div>
    <img className="portrait" src={profileImage} alt="Yi-Ching Lee" width={723} height={1086} />
  </header>
);

export default Hero;
