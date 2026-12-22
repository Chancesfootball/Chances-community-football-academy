import type { Metadata } from "next";
import { CodeOfConductForm } from "@/components/CodeOfConductForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { CODE_OF_CONDUCT_SECTIONS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Code of conduct | Chances Community Football Academy",
  description: "Private code of conduct for academy players.",
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: "/code-of-conduct" },
};

export default function CodeOfConductPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <section className="section forms-section conduct-page">
          <div className="wrap">
            <h1>Code of conduct</h1>
            <p className="section-intro">
              For players aged 12–16 at Chances Community Football Academy.
              Please read each section, then complete the form at the bottom.
            </p>
            <p className="privacy-note muted">
              We only use these details to keep a record that the code has been
              read and agreed. Read our <a href="/privacy">privacy notice</a>.
            </p>
            <div className="conduct-copy">
              {CODE_OF_CONDUCT_SECTIONS.map((section) => (
                <article className="conduct-section" key={section.id}>
                  <h2>{section.title}</h2>
                  {section.body.split("\n\n").map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </article>
              ))}
            </div>
            <CodeOfConductForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
