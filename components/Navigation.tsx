import React from 'react';

const Navigation: React.FC = () => (
  <header className="site-header">
    <a className="wordmark" href="#top" aria-label="Yi-Ching Lee, home">
      YCL
    </a>
    <nav aria-label="Primary navigation">
      <a href="#about">About</a>
      <a href="#research">Research</a>
      <a href="#publications">Publications</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>
);

export default Navigation;
