import { InterestForms } from "@/components/InterestForms";
import { SiteHeader } from "@/components/SiteHeader";

const FAQS = [
  {
    q: "Does it cost anything?",
    a: "No. Training is 100% free. There are no fees, kit charges or hidden costs. The academy exists so local young people can get structured coaching without being priced out.",
  },
  {
    q: "Where do sessions take place?",
    a: "Sessions are for young people in the SE26 and SE20 area, covering Sydenham, Penge and nearby streets in South East London. The exact venue is confirmed ahead of the first block.",
  },
  {
    q: "How do the 3-month blocks work?",
    a: "Players enrol for a 3-month block with one 90-minute training session each week. Registering interest does not commit you to a place — we will contact you when a block is ready.",
  },
  {
    q: "What kit or boots should players bring?",
    a: "Comfortable clothing, football boots or sturdy trainers, shin pads if they have them, and a water bottle. If kit is a barrier, say so on the form and we will do our best to help.",
  },
  {
    q: "How do you keep players safe?",
    a: "Sessions are led by Liam Burke, who holds an Enhanced DBS certificate, FA Safeguarding training and England Football Learning Basic First Aid. Parents, schools and youth workers are welcome to ask about safeguarding at any time.",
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
            <p className="eyebrow">Sydenham &amp; Penge · SE26 / SE20</p>
            <h1>
              Free football training for <span className="nowrap">12–16s</span> in
              SE26 &amp; SE20
            </h1>
            <p className="hero-lead">
              Structured coaching, confidence and community for underprivileged
              young people in South East London. No fees, no barriers — just a
              weekly session where every player is welcome.
            </p>
            <div className="hero-actions">
              <a className="btn btn-gold" href="#register">
                Register Interest
              </a>
              <a className="btn btn-ghost" href="#refer">
                Refer a Young Person / Support Us
              </a>
            </div>
            <ul className="hero-points">
              <li>
                <span className="dot" />
                100% free weekly sessions
              </li>
              <li>
                <span className="dot" />
                Ages 12–16, all abilities
              </li>
              <li>
                <span className="dot" />
                3-month blocks, 90 minutes a week
              </li>
            </ul>
          </div>
        </section>

        <section className="section" id="how">
          <div className="wrap">
            <h2>How it works</h2>
            <p className="section-intro">
              Three simple steps from first message to the first whistle.
            </p>
            <div className="steps">
              <article className="step">
                <div className="step-num">1</div>
                <h3>Register interest</h3>
                <p className="muted">
                  A parent or carer fills in the short form. Schools, youth
                  workers and neighbours can refer a young person too.
                </p>
              </article>
              <article className="step">
                <div className="step-num">2</div>
                <h3>Join a 3-month block</h3>
                <p className="muted">
                  We confirm a place, the venue and the session time before the
                  block starts. Enrolment is for three months at a time.
                </p>
              </article>
              <article className="step">
                <div className="step-num">3</div>
                <h3>Train weekly for free</h3>
                <p className="muted">
                  One 90-minute session each week, with structured coaching and
                  no fees to pay.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section section-alt" id="who">
          <div className="wrap">
            <h2>Who it&apos;s for &amp; what to expect</h2>
            <p className="section-intro">
              Aimed at local 12–16s who might otherwise miss out on academy-style
              coaching because of cost, travel or confidence.
            </p>
            <div className="cards two">
              <article className="card">
                <h3>Who can join</h3>
                <p className="muted">
                  Young people aged 12 to 16 in Sydenham, Penge and nearby SE26 /
                  SE20 streets. All abilities are welcome, from first-time
                  players to those who already play for a team.
                </p>
                <div className="pill-row">
                  <span className="pill">Ages 12–16</span>
                  <span className="pill">All abilities</span>
                  <span className="pill">South East London</span>
                </div>
              </article>
              <article className="card">
                <h3>What to expect</h3>
                <p className="muted">
                  A friendly, organised session: warm-up, skills, small-sided
                  games and a clear finish. The focus is confidence, teamwork
                  and a love of the game — not trials or pressure.
                </p>
                <div className="pill-row">
                  <span className="pill">90-minute sessions</span>
                  <span className="pill">One session a week</span>
                  <span className="pill">No fees</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section safeguard" id="safeguarding">
          <div className="wrap">
            <h2>Safeguarding &amp; coaching credentials</h2>
            <p className="section-intro">
              For parents, schools and youth workers: sessions are led by Liam
              Burke, an FA Level 1 qualified coach currently working towards the
              UEFA C licence.
            </p>
            <div className="cred-grid">
              <article className="cred">
                <h3>Enhanced DBS</h3>
                <p className="muted">
                  Liam holds an <strong>Enhanced DBS certificate</strong> for
                  working with children and young people.
                </p>
              </article>
              <article className="cred">
                <h3>FA coaching</h3>
                <p className="muted">
                  <strong>FA Level 1</strong> qualified, and currently working
                  towards the <strong>UEFA C licence</strong>.
                </p>
              </article>
              <article className="cred">
                <h3>Care on the pitch</h3>
                <p className="muted">
                  <strong>FA Safeguarding</strong> and{" "}
                  <strong>England Football Learning Basic First Aid</strong>.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="faq">
          <div className="wrap">
            <h2>FAQ</h2>
            <p className="section-intro">
              Straight answers on cost, location, kit and keeping players safe.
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
            <h2>Register interest</h2>
            <p className="section-intro">
              Tell us about a player, or get in touch if you want to refer a
              young person, offer support, or volunteer.
            </p>
            <div id="refer">
              <InterestForms />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div>
            <strong>Chances Community Football Academy</strong>
            <p style={{ marginTop: 8 }}>
              Free weekly football for 12–16s in Sydenham and Penge. Programme
              led by Liam Burke.
            </p>
          </div>
          <div>
            <p>SE26 / SE20 · South East London</p>
            <p>No fees. No barriers.</p>
          </div>
        </div>
      </footer>

      <div className="mobile-cta">
        <a className="btn btn-gold" href="#register">
          Register
        </a>
        <a className="btn btn-ghost" href="#refer">
          Refer / support
        </a>
      </div>
    </>
  );
}
