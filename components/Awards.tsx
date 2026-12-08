const Awards = () => (
  <section id="awards" aria-labelledby="awards-title">
    <h2 id="awards-title">Selected Awards</h2>
    <ul className="credential-list">
      <li>
        <div className="credential-heading">
          <h3>Dr. Tsung-Ming Tu Memorial Award</h3>
          <p className="credential-date">Jun 2025</p>
        </div>
        <p>Ranked first of 143 graduates in the Department of Medicine.</p>
      </li>
      <li>
        <div className="credential-heading">
          <h3>Datathon and International Conference of Critical Care Data Science</h3>
          <p className="credential-date">Oct 2024</p>
        </div>
        <p>Winner for an analysis of sepsis using MIMIC-IV and an LLM-assisted pipeline.</p>
      </li>
      <li>
        <div className="credential-heading">
          <h3>The Outstanding Youth Award</h3>
          <p className="credential-date">May 2024</p>
        </div>
        <p>National Taiwan University</p>
      </li>
    </ul>
  </section>
);

export default Awards;
