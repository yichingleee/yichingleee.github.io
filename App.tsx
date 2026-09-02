import React from 'react';
import About from './components/About';
import Contact from './components/Contact';
import Hero from './components/Hero';
import Navigation from './components/Navigation';
import Projects from './components/Projects';
import Publications from './components/Publications';

const App: React.FC = () => (
  <div className="site-shell">
    <a className="skip-link" href="#main">
      Skip to main content
    </a>
    <Navigation />

    <main id="main">
      <Hero />
      <About />
      <Projects />
      <Publications />
      <Contact />
    </main>

    <footer className="site-footer">
      <p>Yi-Ching Lee</p>
      <p>Last updated September 2026</p>
    </footer>
  </div>
);

export default App;
