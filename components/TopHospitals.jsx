import Image from "./SiteImage";
import { IntLink, ExtLink } from "./SeoLinks";
export default function TopHospitals() {
  return (
    <section
      id="TopHospitals"
      aria-labelledby="TopHospitals-heading"
      className="w-full bg-white pt-14 px-4 md:px-0"
    >
      <div className="max-w-5xl mx-auto">
        <h2
          id="TopHospitals-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          Top 10 Hospitals Near Assetz Naru and Nami
        </h2>

        <div className="w-full h-px bg-gray-200 mb-5" />
        <Image
              className="w-full"
              src="/images/hospital.webp"
              alt="Hospital"
              loading="lazy"
            />
        <div className="space-y-6 text-gray-800 mt-6">

  <p>Assetz Naru and Nami is located off <strong>Madras Road in Hoskote, Bangalore</strong>. The surrounding area includes local clinics and healthcare centres, with additional facilities in Hoskote and the wider eastern Bangalore region.</p>

  <p>Healthcare access includes options for routine consultations, maternity care, emergency treatment, and specialised medical services. Check current routes and travel times from the project entrance.</p>

  <p>The following are some of the notable hospitals and healthcare facilities that can be considered from <IntLink href="/"><strong>Assetz Naru and Nami</strong></IntLink>.</p>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300 text-left">
      <thead>
        <tr>
          <th className="border border-gray-300 px-4 py-3 font-bold">Hospital</th>
          <th className="border border-gray-300 px-4 py-3 font-bold">Route / Distance Check</th>
          <th className="border border-gray-300 px-4 py-3 font-bold">Location</th>
          <th className="border border-gray-300 px-4 py-3 font-bold">Type</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="border border-gray-300 px-4 py-3"><strong>MIMS Hospital, Ardendale</strong></td>
          <td className="border border-gray-300 px-4 py-3">Verify from site</td>
          <td className="border border-gray-300 px-4 py-3">Kannamangala / Ardendale</td>
          <td className="border border-gray-300 px-4 py-3">Multispeciality</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3"><strong>Motherhood Clinic, Kannamangala</strong></td>
          <td className="border border-gray-300 px-4 py-3">Verify from site</td>
          <td className="border border-gray-300 px-4 py-3">Seegehalli / Kannamangala</td>
          <td className="border border-gray-300 px-4 py-3">Women &amp; Child Care</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3"><strong>Aaxis Hospitals</strong></td>
          <td className="border border-gray-300 px-4 py-3">Verify from site</td>
          <td className="border border-gray-300 px-4 py-3">Belathur / Kadugodi</td>
          <td className="border border-gray-300 px-4 py-3">Multispeciality</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3"><strong>Arvi Hospital</strong></td>
          <td className="border border-gray-300 px-4 py-3">Verify from site</td>
          <td className="border border-gray-300 px-4 py-3">Hoskote</td>
          <td className="border border-gray-300 px-4 py-3">Multispeciality</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3"><strong>Siliconcity Hospitals</strong></td>
          <td className="border border-gray-300 px-4 py-3">Verify from site</td>
          <td className="border border-gray-300 px-4 py-3">Hoskote</td>
          <td className="border border-gray-300 px-4 py-3">Multispeciality</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3"><strong>Aster Whitefield Hospital</strong></td>
          <td className="border border-gray-300 px-4 py-3">Verify from site</td>
          <td className="border border-gray-300 px-4 py-3">Whitefield</td>
          <td className="border border-gray-300 px-4 py-3">Multispeciality</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3"><ExtLink href="https://en.wikipedia.org/wiki/Manipal_Hospitals"><strong>Manipal Hospital Whitefield</strong></ExtLink></td>
          <td className="border border-gray-300 px-4 py-3">Verify from site</td>
          <td className="border border-gray-300 px-4 py-3">Whitefield</td>
          <td className="border border-gray-300 px-4 py-3">Multispeciality</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3"><strong>Sri Sathya Sai Institute of Higher Medical Sciences</strong></td>
          <td className="border border-gray-300 px-4 py-3">Verify from site</td>
          <td className="border border-gray-300 px-4 py-3">Whitefield</td>
          <td className="border border-gray-300 px-4 py-3">Super Speciality</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3"><ExtLink href="https://en.wikipedia.org/wiki/Vydehi_Institute_of_Medical_Sciences_and_Research_Centre"><strong>Vydehi Institute of Medical Sciences &amp; Research Centre</strong></ExtLink></td>
          <td className="border border-gray-300 px-4 py-3">Verify from site</td>
          <td className="border border-gray-300 px-4 py-3">Whitefield</td>
          <td className="border border-gray-300 px-4 py-3">Multispeciality / Teaching Hospital</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3"><strong>Cloudnine Hospital Whitefield</strong></td>
          <td className="border border-gray-300 px-4 py-3">Verify from site</td>
          <td className="border border-gray-300 px-4 py-3">Whitefield</td>
          <td className="border border-gray-300 px-4 py-3">Women &amp; Child Care</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>
      </div>
    </section>
  );
}