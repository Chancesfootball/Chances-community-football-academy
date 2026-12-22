import type { Metadata } from "next";
import { PlayerProgressForm } from "@/components/PlayerProgressForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Player end form | Chances Community Football Academy",
  description: "Private end form for academy players.",
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: "/player-end" },
};

export default function PlayerEndPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <section className="section forms-section conduct-page">
          <div className="wrap">
            <h1>Player end form</h1>
            <p className="section-intro">
              For players aged 12–16 at the end of a 3-month block. Use the same
              name, date of birth or age, and block as your start form, and score
              yourself in the same way.
            </p>
            <p className="privacy-note muted">
              We only use these details to support your football and track your
              progress. Read our <a href="/privacy">privacy notice</a>.
            </p>
            <PlayerProgressForm mode="end" />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
