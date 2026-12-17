import { IntLink, ExtLink } from "./SeoLinks";
export default function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="w-full bg-white py-14 px-4 border-t border-gray-100"
    >
      <div className="max-w-4xl mx-auto">
        <h2
          id="faq-heading"
          className="text-2xl font-semibold text-gray-900 text-center mb-3"
        >
          Frequently Asked Questions
        </h2>
        <p className="text-center text-gray-500 text-sm md:text-base mb-10">
          Everything you need to know about Assetz Naru and Nami.
        </p>
        <div className="space-y-6 text-gray-800 mt-6">
  <h3 className="text-xl font-bold">Where in Bangalore is Assetz Naru and Nami located?</h3>

  <p><strong>Assetz Naru and Nami Codename Sublime</strong> is located off Madras Road in Hoskote, <ExtLink href="https://en.wikipedia.org/wiki/Bangalore">Bangalore</ExtLink>. See the <IntLink href="/location">location page</IntLink> for details.</p>

  <h3 className="text-xl font-bold">Is Assetz Naru and Nami RERA approved?</h3>

  <p>Assetz Naru and Nami is launched and has Karnataka RERA registration <strong>PRM/KA/RERA/1250/304/PR/081026/009004</strong>, approved on <strong>8 October 2026</strong>. Verify the registration through <ExtLink href="https://rera.karnataka.gov.in/">Karnataka RERA</ExtLink>.</p>

  <h3 className="text-xl font-bold">What will be the configurations of Assetz Naru and Nami?</h3>

  <p><strong>Assetz Naru and Nami</strong> lists three <IntLink href="/floor-plan">3 BHK + 3T sizes</IntLink>: 1,735, 1,926, and 1,945 sq. ft.</p>

  <h3 className="text-xl font-bold">Assetz Naru and Nami comprises of how many towers?</h3>

  <p>The project has <strong>3 residential towers</strong> with a <strong>2B+G+32/36</strong> floor structure.</p>

  <h3 className="text-xl font-bold">Is Assetz Naru and Nami family-friendly?</h3>

  <p>The project lists <strong>3 BHK + 3T apartments</strong> and more than 30 lifestyle amenities, including sports courts, play areas, a half-Olympic pool, and a 32,071+ sq. ft. clubhouse.</p>

  <h3 className="text-xl font-bold">Is Assetz Naru and Nami a good investment?</h3>

  <p>Buyers should evaluate the <IntLink href="/price">listed price ranges</IntLink>, RERA documents, payment schedule, holding period, and market conditions before making an <a href="https://www.assetznarunami.co/investment" className="text-blue-800 font-bold">investment decision</a>.</p>
</div>
      </div>
    </section>
  );
}