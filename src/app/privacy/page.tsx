import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import MarketingHeader from "@/components/MarketingHeader";
import Footer from "@/components/Footer";
import { CONTACT_EMAIL } from "@/lib/contact-topics";
import { getSiteUrl } from "@/lib/site-url";
import { breadcrumbListJsonLd, socialMeta, INDEXABLE_ROBOTS } from "@/lib/seo";

/** Bump when the policy text actually changes (not on every render). */
const LEGAL_LAST_UPDATED = "27 December 2026";

export async function generateMetadata(): Promise<Metadata> {
  const baseUrl = await getSiteUrl();
  return {
    title: "Privacy Policy",
    description:
      "Torq Studio privacy policy. How we collect, use, and protect your data. GDPR-friendly, transparent practices.",
    alternates: { canonical: `${baseUrl}/privacy` },
    ...socialMeta({ title: "Privacy Policy | Torq Studio", description: "How we collect, use, and protect your data. Transparent privacy practices for our website and services.", url: `${baseUrl}/privacy` }),
    robots: INDEXABLE_ROBOTS,
  };
}

export default async function PrivacyPage() {
  const siteUrl = await getSiteUrl();
  const breadcrumbLd = breadcrumbListJsonLd(siteUrl, [
    { name: "Home", path: "/" },
    { name: "Privacy", path: "/privacy" },
  ]);
  return (
    <div className="min-h-screen bg-background">
      <JsonLd data={breadcrumbLd} />
      <MarketingHeader />
      <main id="main-content" className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <h1 className="font-display text-3xl font-bold text-foreground">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Last updated: {LEGAL_LAST_UPDATED}
        </p>
        <div className="prose prose-invert mt-8 max-w-none">
          <p className="text-muted-foreground leading-relaxed">
            Torq Studio (“we”, “us”) is committed to protecting your privacy. This policy explains how we collect, use, and safeguard your information when you use our website or services.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            The site combines marketing pages, a contact form, optional analytics with consent, and client-side developer utilities. We minimise data collection to what is needed to respond to enquiries, run the site securely, and understand aggregate usage when you opt in.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            If you use only the browser-based tools under Dev tools, your inputs typically stay on your device; marketing sections may still set essential cookies or read aggregate server logs as described below. For any privacy request—access, correction, deletion, or objection—email {CONTACT_EMAIL} and we will respond within a reasonable timeframe.
          </p>
          <h2 className="mt-8 font-display text-lg font-semibold text-foreground">
            Information we collect
          </h2>
          <p className="mt-2 text-muted-foreground leading-relaxed">
            We may collect contact details (e.g. name, email, company) when you get in touch, and usage data (e.g. pages visited) via cookies or similar technologies where applicable.
          </p>
          <h2 className="mt-8 font-display text-lg font-semibold text-foreground">
            Cookies and analytics
          </h2>
          <p className="mt-2 text-muted-foreground leading-relaxed">
            If you accept optional cookies, we use Google Analytics 4 to understand how the site is used (pages viewed,
            buttons clicked, and whether a form was submitted) and may use the Meta Pixel and Google advertising signals to
            measure our ads. These services set cookies such as <code>_ga</code> and <code>_fbp</code> and receive your IP
            address and browser details. We do not send them your name, email, phone number, or message text. Nothing from
            them loads unless you accept, and declining does not limit the site.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            You can change your choice at any time with “Cookie settings” in the footer. Withdrawing consent stops the tags
            and removes their cookies from this site.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Separately, we use your browser&apos;s storage to remember your cookie choice, keep the site working (for
            example, an open chat or a dismissed popup), and note for your current visit which page, link, or campaign
            brought you here. If you send us an enquiry, that visit source is saved with it.
          </p>
          <h2 className="mt-8 font-display text-lg font-semibold text-foreground">
            How we use it
          </h2>
          <p className="mt-2 text-muted-foreground leading-relaxed">
            We use your information to respond to enquiries, deliver services, improve our website, and comply with legal obligations. We do not sell your data to third parties.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Contact form submissions are used to follow up on your request and, if you become a client, to administer the
            relationship. We retain enquiry data only as long as needed for those purposes or as required by law. You may
            ask us to delete or export correspondence subject to legitimate business or legal retention needs.
          </p>
          <h2 className="mt-8 font-display text-lg font-semibold text-foreground">
            Sharing, processors, and transfers
          </h2>
          <p className="mt-2 text-muted-foreground leading-relaxed">
            We use reputable infrastructure and service providers (for example hosting and email) who process data on our
            instructions. Where analytics or session tools run, they operate under your consent choice and their own
            privacy terms. We do not allow those vendors to use your personal data for their own advertising unrelated
            to providing the service.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            If data is processed in countries other than your own, we rely on appropriate safeguards where required by law
            (such as standard contractual clauses or equivalent mechanisms). Ask {CONTACT_EMAIL} for detail if your
            organisation needs a data processing record for vendor review.
          </p>
          <h2 className="mt-8 font-display text-lg font-semibold text-foreground">
            Developer utilities on this website
          </h2>
          <p className="mt-2 text-muted-foreground leading-relaxed">
            The utilities on Torq DevTools (SVG to CSS, JSON to CSV, CSS shadow preview) run in your browser. Your
            inputs are not sent to our servers for those pages.
          </p>
          <h2 className="mt-8 font-display text-lg font-semibold text-foreground">
            Security & your rights
          </h2>
          <p className="mt-2 text-muted-foreground leading-relaxed">
            We take reasonable steps to keep your data secure. Depending on your location, you may have rights to access, correct, or delete your data. Contact us at{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary hover:underline">{CONTACT_EMAIL}</a>{" "}
            for any privacy requests.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Rights vary by jurisdiction (for example GDPR in the EEA, UK GDPR, or similar laws elsewhere). We will verify
            requests where needed to protect your account from impersonation. If you are not satisfied with our response,
            you may lodge a complaint with your local supervisory authority where applicable.
          </p>
          <h2 className="mt-8 font-display text-lg font-semibold text-foreground">
            Children
          </h2>
          <p className="mt-2 text-muted-foreground leading-relaxed">
            Our website and services are directed at businesses and professionals. We do not knowingly collect personal
            information from children. If you believe a child has provided data to us, contact {CONTACT_EMAIL} and we
            will take appropriate steps to delete it.
          </p>
          <p className="mt-8 text-muted-foreground leading-relaxed">
            We may update this policy from time to time. Continued use of our site after changes constitutes acceptance.
          </p>
        </div>
        <Link
          href="/"
          className="mt-10 inline-block text-primary hover:underline"
        >
          ← Back to home
        </Link>
      </main>
      <Footer />
    </div>
  );
}
