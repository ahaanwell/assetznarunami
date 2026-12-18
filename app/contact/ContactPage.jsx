import DownloadActions from "@/components/DownloadActions";
import LeadForm from "@/components/LeadForm";
import PageHero from "@/components/PageHero";

export default function ContactPage() {
  return (
    <main className="w-full bg-white">
      <PageHero title="Contact" />
      <div className="max-w-5xl mx-auto py-10 px-4 md:px-0">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center">
          Contact Assetz Naru and Nami
        </h1>
        <DownloadActions />

        <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_400px] lg:items-start">
          <div className="space-y-8 text-gray-800">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold">Project Enquiries</h2>
              <p>
                Contact us for current pricing, apartment availability,
                floor-plan details, site visits, brochures, payment schedules,
                and project information for Assetz Naru and Nami.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold">Contact Details</h2>
              <dl className="space-y-3">
                <div>
                  <dt className="font-bold">Phone</dt>
                  <dd>
                    <a
                      href="tel:+918317452005"
                      className="text-blue-800 font-bold"
                    >
                      +91 83174 52005
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-bold">Email</dt>
                  <dd>
                    <a
                      href="mailto:info@assetznarunami.co"
                      className="text-blue-800 font-bold"
                    >
                      info@assetznarunami.co
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-bold">Project Address</dt>
                  <dd>Off Madras Road, Hoskote, Bangalore, Karnataka</dd>
                </div>
              </dl>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold">Before Your Enquiry</h2>
              <p>
                Please have your preferred apartment size, budget range, and
                expected purchase period available. Unit availability, pricing,
                charges, possession details, and specifications should be
                confirmed using the latest official project documents.
              </p>
            </div>
          </div>

          <LeadForm />
        </div>
      </div>
    </main>
  );
}
