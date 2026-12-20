import { InterestForms } from "@/components/InterestForms";
import { SiteHeader } from "@/components/SiteHeader";

const FAQS = [
  {
    q: "Does it cost anything?",
    a: "No. Sessions are free for players aged 12–16.",
  },
  {
    q: "Where do sessions take place?",
    a: "In the SE26 and SE20 area, covering Sydenham and Penge. The venue is confirmed before each 3-month block.",
  },
  {
    q: "How do the 3-month blocks work?",
    a: "Players enrol for one 3-month block at a time. Each block is structured training for tactical and individual development, with one 90-minute session each week.",
  },
  {
    q: "What happens in a weekly session?",
    a: "Each session lasts 90 minutes and is part of the current 3-month block. The focus is tactical and individual development.",
  },
  {
    q: "What kit or boots should players bring?",
    a: "Comfortable clothing, football boots or trainers, shin pads if they have them, and a water bottle.",
  },
];

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <section className="hero" id="top">
          <div className="wrap">
            <p className="eyebrow">SE26 / SE20 · Sydenham &amp; Penge</p>
            <h1>
              Free football training for <span className="nowrap">12–16s</span> in
              SE26 &amp; SE20
            </h1>
            <p className="hero-lead">
              Free weekly 90-minute sessions in structured 3-month blocks, for
              players&apos; tactical and individual development.
            </p>
            <div className="hero-actions">
              <a className="btn btn-gold" href="#register">
                Player / Parent Interest Form
              </a>
              <a className="btn btn-ghost" href="#refer">
                Referrer / Supporter Form
              </a>
            </div>
            <ul className="hero-points">
              <li>
                <span className="dot" />
                Free weekly 90-minute sessions
              </li>
              <li>
                <span className="dot" />
                Ages 12–16
              </li>
              <li>
                <span className="dot" />
                Structured 3-month blocks
              </li>
            </ul>
          </div>
        </section>

        <section className="section" id="how">
          <div className="wrap">
            <h2>How it works</h2>
            <p className="section-intro">
              Register, join a 3-month block, then train once a week.
            </p>
            <div className="steps">
              <article className="step">
                <div className="step-num">1</div>
                <h3>Register interest</h3>
                <p className="muted">
                  Use the Player / Parent Interest Form, or the Referrer /
                  Supporter Form.
                </p>
              </article>
              <article className="step">
                <div className="step-num">2</div>
                <h3>Join a 3-month block</h3>
                <p className="muted">
                  Places are confirmed before each structured 3-month block
                  starts.
                </p>
              </article>
              <article className="step">
                <div className="step-num">3</div>
                <h3>Train weekly for free</h3>
                <p className="muted">
                  One free 90-minute session each week for tactical and
                  individual development.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section section-alt" id="sessions">
          <div className="wrap">
            <h2>Sessions &amp; 3-month blocks</h2>
            <p className="section-intro">
              Structured training in 3-month blocks for players&apos; tactical
              and individual development. Weekly 90-minute sessions, free for
              ages 12–16 in SE26 and SE20.
            </p>
            <div className="cards three-plain">
              <article className="card">
                <h3>3-month blocks</h3>
                <p className="muted">
                  Players enrol for one structured 3-month block at a time.
                </p>
              </article>
              <article className="card">
                <h3>Weekly sessions</h3>
                <p className="muted">
                  One free 90-minute session each week during the block.
                </p>
              </article>
              <article className="card">
                <h3>Development focus</h3>
                <p className="muted">
                  Each block is for players&apos; tactical and individual
                  development.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="who">
          <div className="wrap">
            <h2>Who it&apos;s for</h2>
            <p className="section-intro">
              Free weekly training for players aged 12–16 in SE26 and SE20.
            </p>
            <div className="cards two">
              <article className="card">
                <h3>Ages 12–16</h3>
                <p className="muted">
                  For young people aged 12 to 16 in Sydenham, Penge and nearby
                  SE26 / SE20 streets.
                </p>
              </article>
              <article className="card">
                <h3>What players get</h3>
                <p className="muted">
                  Structured 3-month blocks with one free 90-minute session each
                  week, focused on tactical and individual development.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section section-alt" id="faq">
          <div className="wrap">
            <h2>FAQ</h2>
            <p className="section-intro">
              Cost, location, 3-month blocks, weekly sessions and kit.
            </p>
            <div className="faq-list">
              {FAQS.map((item) => (
                <details className="faq-item" key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section forms-section" id="register">
          <div className="wrap">
            <h2>Interest forms</h2>
            <p className="section-intro">
              Choose the Player / Parent Interest Form or the Referrer /
              Supporter Form.
            </p>
            <InterestForms />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div>
            <strong>Chances Community Football Academy</strong>
            <p style={{ marginTop: 8 }}>
              Free weekly 90-minute sessions in structured 3-month blocks for
              players aged 12–16 in SE26 and SE20.
            </p>
          </div>
          <div>
            <p>SE26 / SE20 · South East London</p>
            <p>Free weekly sessions.</p>
          </div>
        </div>
      </footer>

      <div className="mobile-cta">
        <a className="btn btn-gold" href="#register">
          Player form
        </a>
        <a className="btn btn-ghost" href="#refer">
          Referrer form
        </a>
      </div>
    </>
  );
}
