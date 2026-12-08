import React from 'react';
import Awards from './components/Awards';
import Education from './components/Education';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Publications from './components/Publications';

const App: React.FC = () => (
  <>
    <a className="skip-link" href="#main">
      Skip to main content
    </a>
    <main id="main" className="homepage">
      <Hero />
      <Publications />
      <Projects />
      <Education />
      <Awards />
    </main>
  </>
);

export default App;
