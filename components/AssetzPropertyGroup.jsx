import Image from "./SiteImage";
import { IntLink, ExtLink } from "./SeoLinks";
export default function AssetzPropertyGroup() {
  return (
    <section
      id="AssetzPropertyGroup"
      aria-labelledby="AssetzPropertyGroup-heading"
      className="w-full bg-white pt-14 px-4 md:px-0"
    >
      <div className="max-w-5xl mx-auto">
        <h2
          id="AssetzPropertyGroup-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          Assetz Property Group – the Developer behind Assetz Naru and Nami
        </h2>

        <div className="w-full h-px bg-gray-200 mb-5" />
        <Image
              className="w-full"
              src="/images/assetzpropertygroup.webp"
              alt="Assetz Property Group"
              loading="lazy"
            />
        <div className="mt-6">
            <div className="space-y-6 text-gray-800">
  <h2 className="text-2xl font-bold">Assetz Property Group: the Developer Record</h2>

  <p><ExtLink href="https://www.assetzproperty.com/"><strong>Assetz Property Group</strong></ExtLink> is a <strong>Bengaluru-based real estate developer</strong> with a proven track record in the city. The company has built its name <strong>since 2006</strong> and has worked on residential and commercial projects across Bengaluru.</p>

  <p>Its major portfolio includes completed, ongoing and <a href="https://www.assetznarunami.co/assetz-upcoming-project-in-hoskote" className="text-blue-800 font-bold">upcoming projects</a> across the city. Assetz has undertaken projects in Whitefield, Yelahanka, Jakkur, Hennur, Sarjapur Road, Hosa Road and other growth corridors in Bengaluru.</p>

  <p><strong>Assetz Naru and Nami Codename Sublime</strong> is a launched project located off Madras Road in Hoskote. Its Karnataka RERA registration is <strong>PRM/KA/RERA/1250/304/PR/081026/009004</strong>, approved on <strong>8 October 2026</strong>.</p>

  <p>The project details supplied for Naru &amp; Nami list <strong>11 acres</strong>, <strong>three towers</strong>, and 3 BHK + 3T apartments from <strong>1,735 to 1,945 sq. ft.</strong></p>

  <p>Buyers should confirm unit availability, the applicable cost sheet, and project specifications in the official documents before booking.</p>

  <p>For buyers researching Assetz Naru and Nami, review the Karnataka RERA registration, sanctioned plan, and <IntLink href="/price">current cost sheet</IntLink>.</p>
</div>
        </div>
      </div>
    </section>
  );
}