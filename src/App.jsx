import React, { useEffect, useRef } from 'react';

// Minimal single-page layout with accessible landmarks and strong contrast
export default function App() {
  const sections = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'research', label: 'Research' },
    { id: 'publications', label: 'Publications' },
    { id: 'contact', label: 'Contact' },
  ];

  const liveRef = useRef(null);

  useEffect(() => {
    // Update aria-current on nav and announce section changes for orientation
    const navLinks = Array.from(document.querySelectorAll('nav a[data-section]'));
    const sectionEls = sections.map(s => document.getElementById(s.id)).filter(Boolean);

    const io = new IntersectionObserver(
      (entries) => {
        // Pick the most visible section
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;

        const id = visible.target.getAttribute('id');
        navLinks.forEach(link => {
          const match = link.getAttribute('data-section') === id;
          if (match) {
            link.setAttribute('aria-current', 'page');
          } else {
            link.removeAttribute('aria-current');
          }
        });

        const current = sections.find(s => s.id === id)?.label;
        if (liveRef.current && current) {
          liveRef.current.textContent = `You are viewing the ${current} section`;
        }
      },
      { rootMargin: '0px 0px -60% 0px', threshold: [0.2, 0.5, 0.75] }
    );

    sectionEls.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="site">
      <a className="sr-only" href="#main">Skip to main content</a>

      <header id="top" className="site-header" role="banner">
        <div className="container header-inner">
          <h1 className="site-title">Dr. Alex Doe</h1>
          <p className="site-subtitle">Computational Linguist &amp; Machine Learning Researcher</p>
          <details className="display-settings">
            <summary className="hit-target">Display settings</summary>
            <form aria-label="Display settings" onChange={(e) => {
              const form = e.currentTarget.form || e.currentTarget;
              const theme = form.querySelector('input[name="theme"]:checked')?.value;
              const spacing = form.querySelector('input[name="spacing"]:checked')?.value;
              const textsize = form.querySelector('input[name="textsize"]:checked')?.value;
              const body = document.body;
              body.classList.toggle('theme-dark', theme === 'dark');
              body.classList.toggle('theme-high-contrast', theme === 'high');
              body.classList.toggle('spacing-relaxed', spacing === 'relaxed');
              body.classList.toggle('text-large', textsize === 'large');
            }}>
              <fieldset>
                <legend>Theme</legend>
                <label><input type="radio" name="theme" value="light" defaultChecked /> Light</label>
                <label><input type="radio" name="theme" value="dark" /> Dark</label>
                <label><input type="radio" name="theme" value="high" /> High contrast</label>
              </fieldset>
              <fieldset>
                <legend>Text spacing</legend>
                <label><input type="radio" name="spacing" value="normal" defaultChecked /> Normal</label>
                <label><input type="radio" name="spacing" value="relaxed" /> Relaxed</label>
              </fieldset>
              <fieldset>
                <legend>Text size</legend>
                <label><input type="radio" name="textsize" value="base" defaultChecked /> Base</label>
                <label><input type="radio" name="textsize" value="large" /> Large</label>
              </fieldset>
            </form>
          </details>
          <nav className="primary-nav" aria-label="Primary">
            <ul>
              {sections.map(s => (
                <li key={s.id}>
                  <a className="hit-target" href={`#${s.id}`} data-section={s.id}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      {/* Live region to indicate location (WCAG 2.4.8) */}
      <div aria-live="polite" aria-atomic="true" className="sr-only" ref={liveRef} />

      <main id="main" className="site-main" tabIndex="-1">
        <section id="home" aria-labelledby="home-heading" className="section hero" tabIndex="-1">
          <div className="container grid-2">
            <div>
              <h2 id="home-heading">Welcome</h2>
              <p>
                I am a researcher focusing on natural language processing, robust machine learning, and
                responsible AI. My work explores model reliability, multilingual understanding, and
                human-centered evaluation methodologies.
              </p>
              <p>
                On this page you will find an overview of my background, research interests and projects,
                selected publications, and ways to get in touch.
              </p>
              <p>
                Abbreviations used: <abbr title="Natural Language Processing">NLP</abbr>,{' '}
                <abbr title="Machine Learning">ML</abbr>.
              </p>
              <p>
                Common Latin phrases such as <span lang="la">et al.</span> appear in citations.
              </p>
              <p>
                <a className="button hit-target" href="#research">Explore Research</a>
              </p>
            </div>
            <figure className="profile-figure">
              <img
                className="profile-img"
                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=640&q=60"
                width="640"
                height="640"
                alt="Portrait of Dr. Alex Doe, smiling and facing the camera"
                loading="lazy"
              />
              <figcaption className="sr-only">Portrait image</figcaption>
            </figure>
          </div>
          <p className="to-top"><a className="hit-target" href="#top">Back to top</a></p>
        </section>

        <aside className="toc" aria-label="Table of contents">
          <div className="container">
            <h2>Quick Links</h2>
            <ul>
              {sections.map(s => (
                <li key={s.id}><a className="hit-target" href={`#${s.id}`}>{s.label}</a></li>
              ))}
            </ul>
          </div>
        </aside>

        <section id="about" aria-labelledby="about-heading" className="section" tabIndex="-1">
          <div className="container">
            <h2 id="about-heading">About</h2>
            <p>
              I received my Ph.D. in Computer Science from Example University, where I studied robust
              representation learning for cross-lingual NLP. I collaborate with interdisciplinary teams
              to build systems that are accurate, transparent, and equitable.
            </p>
            <ul>
              <li>Ph.D., Computer Science, Example University</li>
              <li>M.S., Linguistics, Sample Institute</li>
              <li>B.S., Mathematics, Demo College</li>
            </ul>
          </div>
          <p className="to-top"><a className="hit-target" href="#top">Back to top</a></p>
        </section>

        <section id="research" aria-labelledby="research-heading" className="section" tabIndex="-1">
          <div className="container">
            <h2 id="research-heading">Research</h2>
            <h3>Key Interests</h3>
            <ul>
              <li>Reliable NLP: uncertainty estimation, calibration, and evaluation</li>
              <li>Multilingual models and transfer learning</li>
              <li>Human-centered and participatory ML evaluation</li>
              <li>Efficient and low-resource learning</li>
            </ul>
            <h3>Current Projects</h3>
            <ul>
              <li>
                Robust sequence models under distribution shift: creating benchmarks and methods that
                quantify performance degradation across domains.
              </li>
              <li>
                Interpretable error analysis tools to support model auditing and dataset curation.
              </li>
              <li>
                Multilingual evaluation suites for morphologically rich languages.
              </li>
            </ul>
          </div>
          <p className="to-top"><a className="hit-target" href="#top">Back to top</a></p>
        </section>

        <section id="publications" aria-labelledby="pubs-heading" className="section" tabIndex="-1">
          <div className="container">
            <h2 id="pubs-heading">Publications</h2>
            <ol className="pub-list">
              <li>
                <cite>
                  Doe, A., Smith, B., <span lang="la">et al.</span> (2024). Calibrating Large Language Models
                  for Real-World Decision Support. Proceedings of the Example Conference on NLP.
                </cite>
                {' '}
                <a className="hit-target" href="https://doi.org/10.5555/example-doi-12345" target="_blank" rel="noopener noreferrer">
                  DOI:10.5555/example-doi-12345
                </a>
              </li>
              <li>
                <cite>
                  Doe, A. &amp; Lee, C. (2023). Cross-Lingual Robustness in Low-Resource Settings. Journal of
                  Machine Learning Research, 24(123).
                </cite>
                {' '}
                <a className="hit-target" href="https://arxiv.org/abs/2301.01234" target="_blank" rel="noopener noreferrer">
                  arXiv:2301.01234
                </a>
              </li>
              <li>
                <cite>
                  Lee, C., Doe, A., and Nguyen, T. (2022). Measuring Uncertainty in NLP Pipelines. Transactions
                  of the ACL.
                </cite>
                {' '}
                <a className="hit-target" href="https://doi.org/10.5555/example-doi-67890" target="_blank" rel="noopener noreferrer">
                  DOI:10.5555/example-doi-67890
                </a>
              </li>
            </ol>
            <p>
              For a complete list, see my{' '}
              <a className="hit-target" href="https://scholar.google.com" target="_blank" rel="noopener noreferrer">Google Scholar profile</a>.
            </p>
          </div>
          <p className="to-top"><a className="hit-target" href="#top">Back to top</a></p>
        </section>

        <section id="contact" aria-labelledby="contact-heading" className="section" tabIndex="-1">
          <div className="container">
            <h2 id="contact-heading">Contact</h2>
            <p>
              Email:{' '}
              <a className="hit-target" href="mailto:alex.doe@example.edu">alex.doe@example.edu</a>
            </p>
            <ul className="social-list" aria-label="Profiles and links">
              <li>
                <a className="hit-target" href="https://scholar.google.com" target="_blank" rel="noopener noreferrer">
                  Google Scholar
                </a>
              </li>
              <li>
                <a className="hit-target" href="https://orcid.org/0000-0000-0000-0000" target="_blank" rel="me noopener noreferrer">
                  ORCID: 0000-0000-0000-0000
                </a>
              </li>
              <li>
                <a className="hit-target" href="https://github.com" target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </li>
              <li>
                <a className="hit-target" href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
          <p className="to-top"><a className="hit-target" href="#top">Back to top</a></p>
        </section>
      </main>

      <footer className="site-footer" role="contentinfo">
        <div className="container">
          <nav aria-label="Footer sitemap">
            <ul>
              {sections.map(s => (
                <li key={s.id}><a className="hit-target" href={`#${s.id}`}>{s.label}</a></li>
              ))}
            </ul>
          </nav>
          <p>
            © <span aria-label="year">2026</span> Alex Doe. Built with React + Vite. No cookies, no trackers.
          </p>
        </div>
      </footer>
    </div>
  );
}
