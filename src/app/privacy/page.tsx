import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ACADEMY_NAME } from "@/lib/constants";
import { contactEmail } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Privacy notice | Chances Community Football Academy",
  description:
    "How Chances Community Football Academy collects and uses personal details from interest forms, guardian registration, and the player code of conduct in Sydenham (SE26) and Penge/Anerley (SE20).",
};

export default function PrivacyPage() {
  const email = contactEmail();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <section className="section privacy-page">
          <div className="wrap privacy-copy">
            <p className="eyebrow">UK GDPR</p>
            <h1>Privacy notice</h1>
            <p className="section-intro">
              This notice explains, in plain English, how {ACADEMY_NAME} uses
              personal details sent through the website.
            </p>

            <h2>Who we are</h2>
            <p>
              {ACADEMY_NAME} runs free weekly football sessions for players aged
              12–16 in Sydenham and Penge/Anerley (SE26 and SE20), South East
              London.
            </p>

            <h2>What we collect</h2>
            <p>The four interest forms collect:</p>
            <ul>
              <li>
                <strong>Player / parent:</strong> parent or guardian name, email,
                phone, player first name, age, postcode area, preferred session
                times, optional experience level, and optional notes.
              </li>
              <li>
                <strong>Referrer:</strong> name, optional organisation or role,
                email, optional phone, enquiry type, and message.
              </li>
              <li>
                <strong>Supporter / sponsor:</strong> name, optional
                organisation, email, optional phone, chosen support package,
                optional number of blocks, and optional message.
              </li>
              <li>
                <strong>Volunteer coach / support staff:</strong> name, email,
                optional phone, role or interest, optional background notes, and
                availability.
              </li>
            </ul>
            <p>
              When a player is joining, a parent or guardian may also complete a
              private registration form. That form collects:
            </p>
            <ul>
              <li>
                <strong>Player:</strong> full name, date of birth, home address
                and postcode, and optional school.
              </li>
              <li>
                <strong>Parent or guardian:</strong> full name, relationship to
                the player, phone, email, optional address if it is different
                from the player&apos;s, confirmation of parental responsibility,
                and optional second parent or guardian details.
              </li>
              <li>
                <strong>Emergency contacts:</strong> names, relationships, and
                phone numbers.
              </li>
              <li>
                <strong>Health and safety:</strong> medical conditions,
                allergies, medication, asthma or an inhaler, recent injuries,
                and disabilities or additional needs. Health information is
                sensitive information. We use it only to keep players safe.
              </li>
              <li>
                <strong>Getting home and collection:</strong> whether the player
                may travel home alone, who may collect them, anyone who must
                not collect them, and what to do if nobody arrives.
              </li>
              <li>
                <strong>Permissions:</strong> permission to take part, optional
                photo and video consent, confirmation that the privacy notice
                has been read, a declaration that the details are accurate, a
                typed name as signature, and the date and time of submission.
              </li>
            </ul>
            <p>
              Players may also complete a private code of conduct form. That
              form collects:
            </p>
            <ul>
              <li>
                <strong>Player:</strong> full name, date of birth or age,
                confirmation that each section of the code has been read,
                agreement to follow the code, a typed name as signature, and
                the date and time of submission.
              </li>
              <li>
                <strong>Parent or guardian, if given:</strong> optional name
                and optional confirmation that they have also read the code.
              </li>
            </ul>

            <h2>Why we collect it</h2>
            <p>
              We use interest form details to organise free football sessions,
              handle referrals, arrange sponsorships, and coordinate
              volunteering. We use guardian registration details to register a
              player who is joining, contact their parent or guardian, keep the
              player safe during sessions, and follow the collection
              arrangements they give us. We use code of conduct details to
              record that a player has read the code and agreed to follow it.
              We only ask for what we need to reply and run the academy.
            </p>

            <h2>Who we share it with</h2>
            <p>
              We never sell personal details, and we never share them for
              marketing. We use them only to run Chances Community Football
              Academy.
            </p>

            <h2>How long we keep it</h2>
            <p>
              We keep enquiries only as long as needed for the relevant 3-month
              block, or for as long as someone stays involved with the academy.
              We keep guardian registration details for as long as the player
              is involved with the academy, and for a short time afterwards if
              we still need them to answer a question about that player. We
              keep code of conduct forms for as long as the player is involved
              with the academy. After that, we delete them.
            </p>

            <h2>Your rights</h2>
            <p>
              You can ask to see the details we hold, or ask us to delete them.
              Email{" "}
              <a href={`mailto:${email}`}>{email}</a> and we will respond.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
