import { InterestForms, SupportForms } from "@/components/InterestForms";
import { PrivacyNote } from "@/components/PrivacyNote";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

const COACH_REQUIREMENTS = [
  "Are FA Level 1 or UEFA C qualified as a minimum",
  "Hold an Enhanced DBS check",
  "Have completed FA Safeguarding",
] as const;

const FAQS = [
  {
    q: "Does it cost anything?",
    a: "No. Scholarship places and sessions are free for players aged 12–16.",
  },
  {
    q: "Where do sessions take place?",
    a: "In Sydenham, Penge and surrounding areas. The venue is confirmed before each 3-month block.",
  },
  {
    q: "How do the 3-month blocks work?",
    a: "Players take up a free scholarship place for one 3-month block at a time. Each block is structured training for tactical and individual development, with one 90-minute session each week.",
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
            <p className="eyebrow">Sydenham, Penge and surrounding areas</p>
            <h1>
              Free scholarship places for <span className="nowrap">12–16s</span> in
              Sydenham, Penge and surrounding areas
            </h1>
            <p className="hero-lead">
              Places and weekly 90-minute sessions are free. Players train in
              structured 3-month blocks, for tactical and individual development.
            </p>
            <div className="hero-actions">
              <a className="btn btn-gold" href="#register">
                Player / Parent Interest Form
              </a>
              <a className="btn btn-ghost" href="#support">
                Support, sponsor or volunteer
              </a>
            </div>
            <ul className="hero-points">
              <li>
                <span className="dot" />
                Free scholarship places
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

        <section className="section" id="why">
          <div className="wrap">
            <h2>Why we do this</h2>
            <p className="section-intro">
              This academy is for the local community, and for the love of the
              game.
            </p>
            <div className="cards three-plain">
              <article className="card">
                <h3>For the community</h3>
                <p className="muted">
                  We want young people in Sydenham, Penge and surrounding areas —
                  including kids from underprivileged backgrounds — to get
                  top-quality football coaching.
                </p>
              </article>
              <article className="card">
                <h3>On the pitch and beyond</h3>
                <p className="muted">
                  Being coached well in football carries into life. Players
                  build confidence, discipline, teamwork, resilience and
                  respect.
                </p>
              </article>
              <article className="card">
                <h3>For the love of the game</h3>
                <p className="muted">
                  At heart, this is about football: turning up, learning, and
                  enjoying the game together.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section section-alt" id="how">
          <div className="wrap">
            <h2>How it works</h2>
            <p className="section-intro">
              Register interest, take up a free scholarship place for a 3-month
              block, then train once a week.
            </p>
            <div className="steps">
              <article className="step">
                <div className="step-num">1</div>
                <h3>Register interest</h3>
                <p className="muted">
                  Use the Player / Parent Interest Form, or get in touch to
                  refer, support or volunteer.
                </p>
              </article>
              <article className="step">
                <div className="step-num">2</div>
                <h3>Take up a scholarship place</h3>
                <p className="muted">
                  Free scholarship places are confirmed before each structured
                  3-month block starts.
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

        <section className="section" id="sessions">
          <div className="wrap">
            <h2>Sessions &amp; 3-month blocks</h2>
            <p className="section-intro">
              Structured training in 3-month blocks for players&apos; tactical
              and individual development. Scholarship places and weekly
              90-minute sessions are free for ages 12–16 in Sydenham, Penge and
              surrounding areas.
            </p>
            <div className="cards three-plain">
              <article className="card">
                <h3>Free scholarship places</h3>
                <p className="muted">
                  Each place in a structured 3-month block is free. Players take
                  up one block at a time.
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
            <div className="credentials">
              <h3>Coaching and safeguarding</h3>
              <p className="credentials-lead">All of our coaches:</p>
              <ul className="credential-list">
                {COACH_REQUIREMENTS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section section-alt" id="who">
          <div className="wrap">
            <h2>Who it&apos;s for</h2>
            <p className="section-intro">
              Free scholarship places for players aged 12–16 in Sydenham, Penge
              and surrounding areas.
            </p>
            <div className="cards two">
              <article className="card">
                <h3>Ages 12–16</h3>
                <p className="muted">
                  For young people aged 12 to 16 in Sydenham, Penge and
                  surrounding areas.
                </p>
              </article>
              <article className="card">
                <h3>What players get</h3>
                <p className="muted">
                  A free scholarship place in a structured 3-month block, with
                  one free 90-minute session each week, focused on tactical and
                  individual development.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="faq">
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
              Register a player, or refer someone to the academy.
            </p>
            <PrivacyNote />
            <InterestForms />
          </div>
        </section>

        <section className="section section-alt" id="support">
          <div className="wrap">
            <h2>Support, sponsor or volunteer</h2>
            <p className="section-intro">
              Help keep sessions free with kit, a player&apos;s scholarship or
              pitch hire, or give your time as a coach or support staff.
            </p>
            <PrivacyNote />
            <SupportForms />
          </div>
        </section>
      </main>

      <SiteFooter />

      <div className="mobile-cta">
        <a className="btn btn-gold" href="#register">
          Player form
        </a>
        <a className="btn btn-ghost" href="#support">
          Support
        </a>
      </div>
    </>
  );
}
