import React from 'react'

const ExternalLink = ({ href, children, ariaLabel }) => (
  <a className="ext" href={href} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel || undefined}>
    {children}
  </a>
)

export default function App() {
  return (
    <div>
      <SiteHeader />
      <main id="home" className="section home">
        <div className="home-wrap container">
          <img
            className="avatar"
            src="https://upload.wikimedia.org/wikipedia/commons/7/7c/Profile_avatar_placeholder_large.png"
            alt="Profile portrait placeholder"
            width="160"
            height="160"
            loading="eager"
          />
          <div className="hero-copy">
            <h1>Dr. Jane Doe</h1>
            <p className="subtitle">Assistant Professor of Computer Science</p>
            <p className="lead">
              I research trustworthy machine learning and human-centered AI. My group builds
              methods and tools for robust, interpretable models that support high-stakes
              decision-making in healthcare and public policy.
            </p>
            <nav className="quicklinks" aria-label="Section Navigation">
              <a href="#about">About</a>
              <a href="#research">Research</a>
              <a href="#publications">Publications</a>
              <a href="#contact">Contact</a>
            </nav>
          </div>
        </div>
      </main>

      <section id="about" className="section alt">
        <div className="container">
          <h2>About</h2>
          <p>
            Jane Doe leads the Trustworthy AI Lab at Example University. She received her Ph.D. from
            Example Institute, advised by Prof. X. Her work spans interpretability, dataset shift, and
            human-AI collaboration, with applications in clinical decision support and public-interest
            technology. Prior to academia, she worked in applied research at Open Research Labs.
          </p>
          <p>
            Her research has been recognized with Best Paper awards at top venues and is supported by
            competitive grants. She values open, reproducible science and maintains several widely used
            open-source projects.
          </p>
        </div>
      </section>

      <section id="research" className="section">
        <div className="container">
          <h2>Research</h2>
          <div className="cards">
            <article className="card">
              <h3>Robustness and Shift</h3>
              <p>
                Techniques to detect, characterize, and mitigate dataset shift. We study uncertainty
                estimation, evaluation under distribution drift, and model selection beyond i.i.d.
              </p>
            </article>
            <article className="card">
              <h3>Interpretability</h3>
              <p>
                Scalable methods for understanding predictions and mechanisms in modern models,
                including counterfactuals and concept-based explanations suitable for expert workflows.
              </p>
            </article>
            <article className="card">
              <h3>Human-AI Collaboration</h3>
              <p>
                Designing interactive systems that combine statistical learning with clinician expertise,
                optimizing for utility, safety, and equity in practice.
              </p>
            </article>
          </div>

          <h3 className="mt">Current Projects</h3>
          <ul className="bullets">
            <li>Benchmarking uncertainty estimation under real-world dataset shift in oncology imaging.</li>
            <li>Interactive counterfactuals for structured clinical data with actionability constraints.</li>
            <li>Auditing foundation models for shortcut learning using causal interventions.</li>
          </ul>
        </div>
      </section>

      <section id="publications" className="section alt">
        <div className="container">
          <h2>Publications</h2>
          <ol className="pubs">
            <li>
              <span className="pub-title">Reliable Predictions Under Dataset Shift via Conformal Risk Control</span> — J. Doe, A. Smith. In: ICML 2024.
              <span className="pub-links">
                <ExternalLink href="https://doi.org/10.48550/arXiv.2301.00001">arXiv</ExternalLink>
                <ExternalLink href="https://proceedings.mlr.press/">Publisher</ExternalLink>
                <ExternalLink href="https://github.com/example/crc">Code</ExternalLink>
              </span>
            </li>
            <li>
              <span className="pub-title">Counterfactual Explanations that Work with Clinicians</span> — J. Doe, B. Lee, C. Kim. In: NeurIPS 2023.
              <span className="pub-links">
                <ExternalLink href="https://doi.org/10.48550/arXiv.2302.00002">arXiv</ExternalLink>
                <ExternalLink href="https://papers.nips.cc/">Publisher</ExternalLink>
                <ExternalLink href="https://github.com/example/clin-cf">Code</ExternalLink>
              </span>
            </li>
            <li>
              <span className="pub-title">Evaluating Foundation Models for Shortcut Learning</span> — J. Doe, R. Gupta. In: ICLR 2023.
              <span className="pub-links">
                <ExternalLink href="https://doi.org/10.48550/arXiv.2303.00003">arXiv</ExternalLink>
                <ExternalLink href="https://openreview.net/">OpenReview</ExternalLink>
                <ExternalLink href="https://github.com/example/fm-shortcuts">Code</ExternalLink>
              </span>
            </li>
          </ol>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container">
          <h2>Contact</h2>
          <p>
            Email: <a href="mailto:jane.doe@example.edu">jane.doe@example.edu</a>
          </p>
          <ul className="links">
            <li>
              <ExternalLink href="https://scholar.google.com" ariaLabel="Google Scholar">
                Google Scholar
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href="https://orcid.org/0000-0000-0000-0000" ariaLabel="ORCID">
                ORCID
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href="https://github.com/example" ariaLabel="GitHub">
                GitHub
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href="https://www.linkedin.com/" ariaLabel="LinkedIn">
                LinkedIn
              </ExternalLink>
            </li>
          </ul>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}

function SiteHeader() {
  return (
    <header className="site-header" role="banner">
      <div className="container nav">
        <a className="brand" href="#home">Jane Doe</a>
        <input id="nav-toggle" type="checkbox" aria-label="Toggle navigation" />
        <label className="burger" htmlFor="nav-toggle">
          <span></span><span></span><span></span>
        </label>
        <nav className="menu" aria-label="Primary">
          <a href="#about">About</a>
          <a href="#research">Research</a>
          <a href="#publications">Publications</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <small>
          (c) {new Date().getFullYear()} Jane Doe. Built with React + Vite. Profile image from Wikimedia Commons.
        </small>
      </div>
    </footer>
  )
}
