import React from 'react';

const Contact: React.FC = () => (
  <section id="contact" className="content-section contact-section" aria-labelledby="contact-title">
    <div className="section-label">Contact</div>
    <div className="section-body">
      <h2 id="contact-title">Let’s talk.</h2>
      <p className="large-copy contact-copy">
        I welcome conversations about AI systems, healthcare research, and clinical tools.
      </p>
      <a className="email-link" href="mailto:ylee3049@gatech.edu">
        ylee3049@gatech.edu
      </a>
      <div className="profile-links" aria-label="External profiles">
        <a href="https://scholar.google.com/citations?user=rCJF0sAAAAAJ&amp;hl=en">Google Scholar</a>
        <a href="https://github.com/yichingleee">GitHub</a>
        <a href="https://www.linkedin.com/in/yi-ching-lee-9b219a284/">LinkedIn</a>
      </div>
    </div>
  </section>
);

export default Contact;
