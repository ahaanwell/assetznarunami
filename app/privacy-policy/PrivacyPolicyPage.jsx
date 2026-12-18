import DownloadActions from "@/components/DownloadActions";
import PageHero from "@/components/PageHero";
import Link from "next/link";

export default function PrivacyPolicyPage() {
  return (
    <main className="w-full bg-white">
      <PageHero title="Privacy Policy" />
      <div className="max-w-5xl mx-auto py-10 px-4 md:px-0">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center">
          Privacy Policy
        </h1>
        <div className="mt-6 space-y-8 text-gray-800">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">1. Introduction</h2>
            <p>
              This Privacy Policy explains how this informational website relating to Assetz Naru and Nami collects, uses, shares, and protects personal information. By using the website or submitting an enquiry, you acknowledge that you have read this policy.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">2. Information We Collect</h2>
            <p>We may collect information that you provide directly, including:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Name, telephone number, email address, and enquiry details.</li>
              <li>Preferred unit type, budget, or property requirements.</li>
              <li>Information submitted through brochure, callback, or contact forms.</li>
              <li>Communications sent to us by email or other channels.</li>
            </ul>
            <p>
              We may also collect limited technical and usage information, including IP address, browser type, device information, pages visited, referral source, and website interaction data.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">3. How We Use Information</h2>
            <ul className="list-disc space-y-2 pl-6">
              <li>Respond to enquiries and provide requested project information.</li>
              <li>Arrange callbacks, site visits, brochures, or sales follow-up.</li>
              <li>Share relevant project updates, offers, and marketing communications.</li>
              <li>Improve website content, usability, security, and performance.</li>
              <li>Meet legal, regulatory, fraud-prevention, and record-keeping obligations.</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">4. Sharing and Disclosure</h2>
            <p>
              We may share information with RERA-registered developers, authorised real estate agents, marketing or technology service providers, and professional advisers involved in responding to your enquiry or operating the website.
            </p>
            <p>
              Information may also be disclosed where reasonably necessary to comply with law or legal process, enforce our terms, protect users or public safety, or investigate suspected fraud or misuse.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">5. Cookies and Similar Technologies</h2>
            <p>
              We may use cookies, local storage, analytics tools, and similar technologies to operate the website, understand usage, improve services, remember preferences, and support marketing. Browser settings may be used to block or delete cookies, although some features may not work correctly.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">6. Consent and Communications</h2>
            <p>
              By submitting your contact information or completing an enquiry form, you consent to being contacted by phone, SMS, email, WhatsApp, or other relevant channels for project information, follow-up, and marketing. You may request that marketing communications stop, subject to messages required for legal or administrative purposes.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">7. Data Retention and Security</h2>
            <p>
              Personal information is retained only for as long as reasonably necessary for the purposes described in this policy, applicable legal obligations, dispute resolution, and enforcement. We use reasonable technical and organisational safeguards, but no online system or transmission can be guaranteed as completely secure.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">8. Your Choices and Rights</h2>
            <p>
              Subject to applicable law, you may request access to, correction of, or deletion of personal information held by us, or ask about its processing and sharing. Reasonable identity verification may be required before fulfilling a request.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">9. Third-Party Links</h2>
            <p>
              The website may contain links to third-party websites or services. Their privacy practices are governed by their own policies, and we do not control or accept responsibility for their content or handling of personal information.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">10. Changes to This Policy</h2>
            <p>
              This policy may be updated periodically to reflect operational, legal, or regulatory changes. The “Last updated” date at the top indicates when the current version was revised.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">11. Contact</h2>
            <p>
              For privacy questions or requests, use the contact options provided on the website or submit an enquiry through the relevant form.
            </p>
          </div>

          <Link href="/" className="inline-block text-blue-800 font-bold underline">
            Return to homepage
          </Link>
        </div>
      </div>
    </main>
  );
}
