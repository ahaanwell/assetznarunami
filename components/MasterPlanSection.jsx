import Image from "./SiteImage";
/* eslint-disable react/no-unescaped-entities */
import { IntLink } from "./SeoLinks";

import MasterPlanClient from "./MasterPlanClient";
import MasterPlanLegend from "./MasterPlanLegend";

export default function MasterPlanSection() {
  return (
    <section
      id="master-plan"
      aria-labelledby="master-plan-heading"
      className="w-full bg-white pt-14 px-4 md:px-0"
    >
      <div className="max-w-5xl mx-auto">
        <h2
          id="master-plan-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          Master Plan
        </h2>

        <div className="w-full h-px bg-gray-200 mb-5" />
        <div className="space-y-6 text-gray-800 mb-6">
  <p>The <IntLink href="/master-plan"><strong>Assetz Naru and Nami Master Plan</strong></IntLink> shows the residential development across its <strong>11-acre site</strong> off <strong>Madras Road in Hoskote, Bangalore</strong>, with three residential towers.</p>

  <p>Unlike an <IntLink href="/floor-plan">apartment floor plan</IntLink>, the master plan identifies entry and retail access points, pets' park, amphitheatre, The Spine, pool, sculpture, kids' and toddlers' play areas, sports courts, outdoor gym, seating alcove, and CA space lawn. The project includes a <strong>32,071+ sq. ft. clubhouse</strong> and <strong>22,513+ sq. ft. of retail</strong>.</p>
</div>
        <div className="max-w-2xl mx-auto">
          <div
          
            className="relative w-full aspect-[5/3] bg-gray-100 overflow-hidden"
          >
            <Image
              src="./images/master-plan.webp"
              alt="Master Plan"
              className="w-full h-full object-cover"
              loading="lazy"
            />

            <MasterPlanClient/>
          </div>

          <div className="bg-primary text-white text-center font-semibold text-lg md:text-xl py-4 px-4">
            Master Plan
          </div>
        </div>
        <MasterPlanLegend />
        <div className="space-y-6 text-gray-800 mt-6">
  <h3 className="text-xl font-bold">Understanding the Project Layout</h3>

  <p>Assetz Naru and Nami comprises <strong>three residential towers</strong> with a <strong>2B+G+32/36</strong> floor structure. The project lists <strong>81% open spaces</strong> across the site.</p>

  <p>By examining the master plan, buyers can understand how the residential buildings are positioned within the available land area and how the different sections of the development are organised.</p>

  <h3 className="text-xl font-bold">Open Space and Site Planning</h3>

  <p>The project has a stated open space allocation of <strong>81%</strong>. The master plan also identifies recreational, sports, play, and community spaces across the site.</p>

  <p>The master plan should be checked to understand the distribution of these spaces and the arrangement of internal access routes.</p>

  <h3 className="text-xl font-bold">What Should Buyers Check?</h3>

  <p>Before purchasing an apartment, customers should review the following details in the official master plan:</p>

  <ul className="list-disc space-y-2 pl-6">
    <li>Position and arrangement of the three residential towers.</li>
    <li>Overall project boundaries and land area.</li>
    <li>Distribution of the stated 81% open spaces.</li>
    <li>Internal circulation and access arrangements.</li>
    <li>Location of facilities shown in the approved layout.</li>
  </ul>

  <p>Understanding these elements helps buyers assess the project's overall planning rather than focusing only on the apartment they intend to purchase.</p>
</div>
      </div>
    </section>
  );
}