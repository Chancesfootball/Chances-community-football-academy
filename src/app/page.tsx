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
    a: "Players enrol for a structured 12-week block tied to a Spring, Summer, Autumn or Winter period. Each block has a clear curriculum and player development targets, with one 90-minute session each week. Registering interest does not commit you to a place — we will contact you when a block is ready.",
  },
  {
    q: "What happens in a weekly session?",
    a: "Each 90-minute session follows the same shape: a sharp warm-up and ball mastery, a focused technical or tactical theme for the block, small-sided conditioned games, then individual and group feedback against the block targets.",
  },
  {
    q: "What kit or boots should players bring?",
    a: "Comfortable clothing, football boots or sturdy trainers, shin pads if they have them, and a water bottle. If kit is a barrier, say so on the form and we will do our best to help.",
  },
  {
    q: "How do you keep players safe?",
    a: "Sessions are led by an FA Level 1 qualified coach working towards the UEFA C licence, with an Enhanced DBS certificate, FA Safeguarding, and England Football Learning Basic First Aid. Parents, schools and youth workers are welcome to ask about safeguarding at any time.",
  },
];

const BLOCKS = [
  {
    name: "Block 1 · Spring",
    focus: "Foundations and first touch",
    detail:
      "Players settle into academy habits: scanning, receiving on the half-turn, and using both feet. The block target is confident first touch under light pressure.",
  },
  {
    name: "Block 2 · Summer",
    focus: "Passing, movement and game understanding",
    detail:
      "The curriculum shifts to combination play, creating angles, and knowing when to pass, dribble or shoot. Players learn to read simple game pictures.",
  },
  {
    name: "Block 3 · Autumn",
    focus: "Fitness, decision-making and defending",
    detail:
      "Sessions raise the tempo. Players work on recovery runs, pressing cues, and quicker decisions in tight areas, with fitness built through the games.",
  },
  {
    name: "Block 4 · Winter",
    focus: "Confidence, teamwork and match application",
    detail:
      "The final period of the year pulls the curriculum together: communication, roles in a team, and applying skills in conditioned matches against clear targets.",
  },
];

const SESSION_PLAN = [
  {
    time: "15 min",
    title: "Sharp warm-up and ball mastery",
    detail:
      "Arrival, dynamic warm-up, then close control, turns and both-foot touches so every player starts switched on.",
  },
  {
    time: "25 min",
    title: "Block theme: technical or tactical",
    detail:
      "A focused practice tied to the current 12-week curriculum, such as receiving, passing patterns, defending or finishing.",
  },
  {
    time: "35 min",
    title: "Small-sided conditioned games",
    detail:
      "Game-like practices with simple conditions that force the week's theme, so skills show up under realistic pressure.",
  },
  {
    time: "15 min",
    title: "Feedback against block targets",
    detail:
      "Individual and group feedback on what improved, what to practise, and how the session linked to the block targets.",
  },
];

const TARGETS = [
  {
    title: "Technical skills",
    detail: "First touch, passing, dribbling and finishing, practised with both feet.",
  },
  {
    title: "Game understanding",
    detail: "Scanning, positioning, and knowing when to pass, dribble or shoot.",
  },
  {
    title: "Fitness and decision-making",
    detail: "Moving well for 90 minutes and choosing the right action more quickly.",
  },
  {
    title: "Confidence",
    detail: "Trying skills in games, recovering from mistakes, and speaking up.",
  },
  {
    title: "Teamwork",
    detail: "Communication, roles, and helping teammates succeed across the block.",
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
                12-week blocks, 90 minutes a week
              </li>
            </ul>
          </div>
        </section>

        <section className="section" id="how">
          <div className="wrap">
            <h2>How it works</h2>
            <p className="section-intro">
              Three simple steps from first message to a structured 12-week block.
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
                  12-week block starts. Enrolment is for one period at a time.
                </p>
              </article>
              <article className="step">
                <div className="step-num">3</div>
                <h3>Train weekly for free</h3>
                <p className="muted">
                  One 90-minute session each week, following the block curriculum
                  — not a casual kickabout — with no fees to pay.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section section-alt" id="sessions">
          <div className="wrap">
            <h2>Sessions &amp; 3-month blocks</h2>
            <p className="section-intro">
              Players enrol for a structured 3-month (12-week) training block
              tied to a Spring, Summer, Autumn or Winter period. Each block has
              a curriculum and clear player development targets, so parents,
              players and referrers can see this is genuine academy coaching.
            </p>

            <div className="block-grid">
              {BLOCKS.map((block) => (
                <article className="card" key={block.name}>
                  <p className="block-kicker">{block.name}</p>
                  <h3>{block.focus}</h3>
                  <p className="muted">{block.detail}</p>
                </article>
              ))}
            </div>

            <div className="session-panel">
              <h3>What a typical 90-minute session looks like</h3>
              <p className="muted">
                One session a week, planned in four parts so every player gets
                repetition, game practice and feedback against the block targets.
              </p>
              <ol className="session-plan">
                {SESSION_PLAN.map((item, index) => (
                  <li key={item.title}>
                    <span className="session-index">{index + 1}</span>
                    <div>
                      <p className="session-time">{item.time}</p>
                      <h4>{item.title}</h4>
                      <p className="muted">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="targets-panel">
              <h3>Progression across each 3-month period</h3>
              <p className="muted">
                Every block reviews the same five targets, so progress is visible
                from week 1 to week 12.
              </p>
              <div className="target-grid">
                {TARGETS.map((target) => (
                  <article className="target-card" key={target.title}>
                    <h4>{target.title}</h4>
                    <p className="muted">{target.detail}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="who">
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
                  A friendly, organised academy session with a warm-up, a block
                  theme, small-sided games and feedback. The focus is skill,
                  confidence and teamwork — not trials or pressure.
                </p>
                <div className="pill-row">
                  <span className="pill">90-minute sessions</span>
                  <span className="pill">12-week curriculum</span>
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
              For parents, schools and youth workers: sessions are led by an FA
              Level 1 qualified coach working towards the UEFA C licence, with
              Enhanced DBS, FA Safeguarding, and England Football Basic First
              Aid.
            </p>
            <div className="cred-grid">
              <article className="cred">
                <h3>Enhanced DBS</h3>
                <p className="muted">
                  The coaching team holds an <strong>Enhanced DBS certificate</strong>{" "}
                  for working with children and young people.
                </p>
              </article>
              <article className="cred">
                <h3>FA coaching</h3>
                <p className="muted">
                  Led by an <strong>FA Level 1</strong> qualified coach, currently
                  working towards the <strong>UEFA C licence</strong>.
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
              Straight answers on cost, location, the 12-week blocks, kit and
              keeping players safe.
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
              Free weekly football for 12–16s in Sydenham and Penge. A structured
              community programme led by qualified, safeguarded coaches.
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
