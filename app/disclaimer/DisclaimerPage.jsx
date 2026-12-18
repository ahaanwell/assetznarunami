import PageHero from "@/components/PageHero";
import Link from "next/link";

export default function DisclaimerPage() {
  return (
    <main className="w-full bg-white">
      <PageHero title="Disclaimer" />
      <div className="max-w-5xl mx-auto py-10 px-4 md:px-0">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center">
          Disclaimer
        </h1>
        <div className="mt-6 space-y-8 text-gray-800">

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">1. Informational Website</h2>
            <p>
              This website is not an official developer or project website. It
              serves as an informational portal managed by a RERA-authorized
              real estate agent and is intended to provide general project,
              location, pricing, and amenity information.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">2. No Offer or Guarantee</h2>
            <p>
              The content on this website does not constitute an offer,
              assurance, guarantee, invitation to buy, or professional advice.
              Any transaction or purchase decision should be based only on
              information verified directly with the developer, authorised
              representatives, and relevant official project documents.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">3. Prices and Availability</h2>
            <p>
              Prices, payment plans, discounts, offers, inventory, unit
              availability, possession schedules, and project specifications
              are subject to change without prior notice. Visitors should
              confirm current details, applicable charges, taxes, registration,
              and availability through an official cost sheet and the
              developer or sales team.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">4. Images and Representations</h2>
            <p>
              Images, illustrations, elevations, maps, floor plans, master
              plans, videos, visualisations, and amenity representations shown
              on this website are for illustrative purposes only unless
              expressly identified otherwise. They may differ from actual
              constructions, layouts, finishes, landscaping, surroundings,
              dimensions, or specifications.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">5. Project Details and RERA</h2>
            <p>
              Project claims should be checked against the current approved
              plans, official brochures, RERA records, agreements, and
              developer disclosures. RERA registration or approval information
              does not itself guarantee any specific outcome, date, service,
              feature, or investment return.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">6. Distances and Connectivity</h2>
            <p>
              Distances, routes, travel times, infrastructure status, and
              nearby facility descriptions are indicative and may change due
              to traffic, road conditions, development, or source information.
              Visitors should verify routes and facilities independently.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">7. Intellectual Property</h2>
            <p>
              Website content, design, text, graphics, and other material are
              protected where applicable by copyright and intellectual property
              laws. Unauthorised copying, reproduction, modification,
              distribution, or commercial use may violate applicable laws.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">8. Data and Communications</h2>
            <p>
              We may share submitted enquiry information with RERA-registered
              developers or authorised real estate representatives for
              processing and follow-up. We may send updates or information to
              the contact details provided, subject to applicable law and our
              Privacy Policy.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">9. Limitation of Liability</h2>
            <p>
              We do not warrant the completeness or accuracy of website
              content and shall not be liable for decisions, losses, delays,
              or damages arising from reliance on information presented on
              this website, to the extent permitted by applicable law.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">10. Contact and Verification</h2>
            <p>
              For accurate and current information, contact us through the
              website or independently verify details with the developer and
              official project sources before making a financial or purchase
              commitment.
            </p>
          </div>

          <Link
            href="/"
            className="inline-block text-blue-800 font-bold underline"
          >
            Return to homepage
          </Link>
        </div>
      </div>
    </main>
  );
}
