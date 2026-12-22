import type { Metadata } from "next";
import { GuardianRegistrationForm } from "@/components/GuardianRegistrationForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Guardian registration | Chances Community Football Academy",
  description: "Private registration form for parents and guardians.",
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: "/guardian-registration" },
};

export default function GuardianRegistrationPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <section className="section forms-section guardian-page">
          <div className="wrap">
            <h1>Guardian registration</h1>
            <p className="section-intro">
              For parents and guardians of players aged 12–16 who are joining
              Chances Community Football Academy.
            </p>
            <p className="privacy-note muted">
              We only use these details to register the player and run sessions
              safely. Read our <a href="/privacy">privacy notice</a>.
            </p>
            <GuardianRegistrationForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
