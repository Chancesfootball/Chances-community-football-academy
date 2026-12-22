import type { Metadata } from "next";
import { PlayerProgressForm } from "@/components/PlayerProgressForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Player start form | Chances Community Football Academy",
  description: "Private start form for academy players.",
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: "/player-start" },
};

export default function PlayerStartPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <section className="section forms-section conduct-page">
          <div className="wrap">
            <h1>Player start form</h1>
            <p className="section-intro">
              For players aged 12–16 at the start of a 3-month block. This helps
              coaches get to know you, and later compare how the sessions have
              helped.
            </p>
            <p className="privacy-note muted">
              We only use these details to support your football and track your
              progress. Read our <a href="/privacy">privacy notice</a>.
            </p>
            <PlayerProgressForm mode="start" />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
