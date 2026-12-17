/* eslint-disable react/no-unescaped-entities */
import { IntLink, ExtLink } from "./SeoLinks";
import Link from "next/link";

const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=Assetz%20Naru%20%26%20Nami%20off%20Madras%20Road%20Hoskote%20Bangalore&output=embed";

export default function LocationSection() {
  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="w-full bg-white pt-14 px-3 md:px-0"
    >
      <div className="max-w-5xl mx-auto">
        <h2
          id="location-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          Location of Assetz Naru and Nami
        </h2>

        <div className="w-full h-px bg-gray-200 mb-5" />
        <div className="space-y-6 text-gray-800 mb-6">
  <p>
    <strong>Assetz Naru and Nami Codename Sublime</strong> is located <strong>off Madras Road in <a href="https://www.assetznarunami.co/hoskote" className="text-blue-800 font-bold">Hoskote</a>, Bangalore</strong>. Check the exact site entrance and approach route before travelling.
  </p>
</div>
        <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm mb-8">
          <div className="w-full h-[380px] md:h-[460px]">
            <iframe
              src={MAP_EMBED_URL}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Assetz Naru and Nami location map — Hoskote, Bangalore"
              aria-label="Google Maps search for Assetz Naru and Nami off Madras Road in Hoskote, Bangalore"
            />
          </div>

          <Link
            href="https://www.google.com/maps/search/?api=1&query=Assetz+Naru+%26+Nami+off+Madras+Road+Hoskote+Bangalore"
            target="_blank"
            rel="nofollow noopener noreferrer"
            aria-label="Know more about Assetz Naru and Nami location in Hoskote"
            className="block w-full bg-primary hover:bg-primary-dark text-white text-center font-semibold text-lg py-4 transition-colors duration-200"
          >
            Know More About Location
          </Link>
        </div>
        <div className="mt-6 space-y-6">
          <div className="space-y-6 text-gray-800">
  <h2 className="text-2xl font-bold">
    Connectivity
  </h2>

  <h3 className="text-xl font-bold">
    Location Advantages
  </h3>

  <h3 className="text-xl font-bold">
    Thoroughfares
  </h3>

  <ul className="list-disc space-y-2 pl-6">
    <li>
      <strong>Madras Road</strong> — the project's supplied road reference
    </li>
    <li>
      <strong>Hoskote</strong> — the project's stated locality
    </li>
    <li>
      <ExtLink href="https://en.wikipedia.org/wiki/Kempegowda_International_Airport"><strong>Kempegowda International Airport</strong></ExtLink> — check route and travel time
    </li>
  </ul>

  <h3 className="text-xl font-bold">
    Corporate
  </h3>

  <ul className="list-disc space-y-2 pl-6">
    <li>
      <ExtLink href="https://en.wikipedia.org/wiki/International_Tech_Park,_Bengaluru"><strong>Whitefield ITPL</strong></ExtLink> — regional employment hub
    </li>
    <li>
      <strong>Manyata Tech Park</strong> — Bangalore employment hub
    </li>
    <li>
      <strong>Electronic City</strong> — Bangalore employment hub
    </li>
  </ul>

  <h3 className="text-xl font-bold">
    Hospitality
  </h3>

  <ul className="list-disc space-y-2 pl-6">
    <li>
      <strong>The Leela Palace Bengaluru</strong> — verify route from Hoskote
    </li>
    <li>
      <strong>ITC Gardenia</strong> — verify route from Hoskote
    </li>
  </ul>

  <h3 className="text-xl font-bold">
    Education
  </h3>

  <ul className="list-disc space-y-2 pl-6">
    <li>
      <strong>National Public School</strong> — confirm the nearest campus
    </li>
    <li>
      <strong>Deens Academy</strong> — confirm the nearest campus
    </li>
  </ul>

  <h3 className="text-xl font-bold">
    Healthcare
  </h3>

  <ul className="list-disc space-y-2 pl-6">
    <li>
      <ExtLink href="https://en.wikipedia.org/wiki/Manipal_Hospitals"><strong>Manipal Hospital</strong></ExtLink> — confirm the nearest facility
    </li>
    <li>
      <strong>Columbia Asia Hospital</strong> — confirm the nearest facility
    </li>
  </ul>

  <p>
    Assetz Naru and Nami is located off Madras Road in Hoskote, within Bangalore's eastern region.
  </p>

  <p>
    Buyers can assess Hoskote's wider <a href="https://www.assetznarunami.co/connectivity" className="text-blue-800 font-bold">connectivity</a> by checking current road routes and travel times to their regular destinations.
  </p>

  <p>
    Verify local services, commute routes, and access conditions from the project's actual entrance.
  </p>
</div>
<div className="space-y-6 text-gray-800">
  <h2 className="text-2xl font-bold">
    Madras Road and Hoskote – The Larger Connectivity Advantage
  </h2>

  <p>
    Madras Road and Hoskote are the location references supplied for Assetz Naru and Nami.
  </p>

  <p>
    Check the project's access route from Madras Road and confirm nearby localities against the approved site address.
  </p>

  <p>
    Travel times to <a href="https://www.assetznarunami.co/whitefield-bangalore" className="text-blue-800 font-bold">Whitefield</a>, ITPL, Kadugodi, KR Puram, and other destinations depend on the route and traffic conditions.
  </p>

  <p>
    Buyers should test their regular commute from the project's actual entrance.
  </p>

  <h2 className="text-2xl font-bold">
    Connectivity to Whitefield
  </h2>

  <p>
    Whitefield is one of Bangalore's employment and residential hubs.
  </p>

  <p>
    Buyers who travel there should check the current route and travel time from Hoskote.
  </p>

  <p>
    Compare the route with the project's stated address off Madras Road in Hoskote.
  </p>

  <p>
    No confirmed distance to Whitefield was included in the supplied project details; verify it using the actual site entrance.
  </p>
</div>
<div className="space-y-6 text-gray-800">
  <h2 className="text-2xl font-bold">Access to ITPL and East Bangalore Employment Hubs</h2>

  <p>East Bangalore includes employment hubs such as ITPL and the wider Whitefield technology belt.</p>

  <p>Residents can check their preferred routes to these employment hubs from the project's Hoskote location.</p>

  <p>The supplied details do not state a distance to ITPL; check the current route and commute time from the actual project entrance.</p>

  <p>This is a major consideration for buyers. Commute time in Bangalore isn't just a function of road distance. Peak-hour congestion can significantly affect travel time.</p>

  <h3 className="text-xl font-bold">Hope Farm, Junction</h3>

  <p>Hope Farm Junction is a Whitefield-area landmark; check the route from the project's Hoskote address.</p>

  <p>No verified distance or journey time to Hope Farm Junction was supplied for this project.</p>

  <p>Confirm current road conditions and travel time before relying on this route for a regular commute.</p>

  <h3 className="text-xl font-bold">Kadugodi Metro Connectivity</h3>

  <p>Kadugodi is significant as it is linked with the eastern terminus of the operational <ExtLink href="https://en.wikipedia.org/wiki/Purple_Line_(Namma_Metro)">Purple Line</ExtLink> of <ExtLink href="https://en.wikipedia.org/wiki/Namma_Metro">Namma Metro</ExtLink>.</p>

  <p>Check current <a href="https://www.assetznarunami.co/metro" className="text-blue-800 font-bold">metro routes</a> and service information to establish which station is practical from the project's Hoskote address.</p>

  <p>The supplied project details do not confirm a distance to Kadugodi Metro Station; verify the route and travel time.</p>

  <p>The exact route and travel time will depend on the final project entrance and traffic conditions.</p>

  <h3 className="text-xl font-bold">Whitefield Railway Station</h3>

  <p>Whitefield Railway Station is one possible regional transport reference for journeys from Hoskote.</p>

  <p>No distance to the station was provided in the supplied project details. Check the current route from the site.</p>

  <p>Rail links can support regional travel and offer residents another transport option.</p>

  <h3 className="text-xl font-bold">Connectivity to Hoskote</h3>

  <p>Hoskote is the stated locality for Assetz Naru and Nami.</p>

  <p>The exact distance to Hoskote town depends on the project entrance and destination; verify the route before travelling.</p>

  <p>Check local services and current traffic conditions when planning regular trips around Hoskote.</p>

  <h3 className="text-xl font-bold">KR Puram Connectivity</h3>

  <p><ExtLink href="https://en.wikipedia.org/wiki/Krishnarajapuram">KR Puram</ExtLink> is another key connectivity point from East Bangalore.</p>

  <p>The supplied project information does not specify a distance to KR Puram; check the current route and travel time.</p>

  <p>KR Puram offers access to central Bangalore and other major parts of the city, but actual journey times can be very different in rush-hour traffic.</p>

  <h3 className="text-xl font-bold">Kempegowda International Airport.</h3>

  <p>The airport provides one of the big advantages of long distance connectivity to Bangalore’s eastern and northern growth corridors.</p>

  <p>The supplied project information does not specify the distance or travel time to <ExtLink href="https://en.wikipedia.org/wiki/Kempegowda_International_Airport">Kempegowda International Airport</ExtLink>; check a current route from the site.</p>

  <p>When travelling by <a href="https://www.assetznarunami.co/whitefield-hoskote-road-sh-35-to-kia-airport-best-routes-travel-time" className="text-blue-800 font-bold">road to the airport</a>, always consider the time of day, as Bangalore traffic can make road travel challenging.</p>

  <p>Madras Road is the supplied local road reference for the project.</p>

  <h3 className="text-xl font-bold">NH-75 and Wider Eastern Road Network</h3>

  <p>Check current connections from Madras Road to the wider eastern road network, including <ExtLink href="https://en.wikipedia.org/wiki/National_Highway_75_(India)">NH-75</ExtLink>.</p>

  <p>Actual connectivity and journey time depend on the selected route, traffic, and current road conditions.</p>

  <h3 className="text-xl font-bold">Satellite Town Ring Road and Bengaluru-Chennai Expressway</h3>

  <p>The larger Hoskote region has also become important with major regional infrastructure.</p>

  <p>Regional projects such as the <ExtLink href="https://en.wikipedia.org/wiki/Satellite_Town_Ring_Road">Satellite Town Ring Road</ExtLink> and <ExtLink href="https://en.wikipedia.org/wiki/Bengaluru%E2%80%93Chennai_Expressway">Bengaluru-Chennai Expressway</ExtLink> may be relevant for longer journeys; check current access and operational status.</p>

  <p>These are regional transport references rather than confirmed direct access routes from the development.</p>

  <h3 className="text-xl font-bold">Schools and Educational Infrastructure</h3>

  <p>Access to schools is a key factor families looking to buy a home in East Bangalore usually consider.</p>

  <p>Check schools and educational institutions in Hoskote and surrounding areas, along with their current routes from the project.</p>

  <p>Use the <IntLink href="/#TopSchools">schools list</IntLink> as a starting point, and verify each campus address and travel time.</p>

  <p>Compare the available curricula and age groups with your family's needs.</p>

  <p>Parents should consider the real school commute during weekday mornings, not just the straight-line distance.</p>

  <h3 className="text-xl font-bold">Healthcare Facilities Near the Project</h3>

  <p>Healthcare access should be checked from the project's Hoskote address.</p>

  <p>The <IntLink href="/#TopHospitals">hospitals list</IntLink> provides healthcare options to review in the wider area.</p>

  <p>Confirm the nearest facilities, route, and travel time using the actual project entrance and current maps.</p>

  <p>For families, senior citizens and households with children, access to established hospitals can be especially important.</p>

  <h3 className="text-xl font-bold">Shopping &amp; Retail Options</h3>

  <p><strong>Assetz Naru and Nami</strong> includes more than <strong>22,513 sq. ft. of high-street retail</strong> within the project.</p>

  <p>Buyers can compare the project's high-street retail with other shopping destinations around Hoskote and eastern Bangalore.</p>

  <ul className="list-disc space-y-2 pl-6">
    <li><ExtLink href="https://en.wikipedia.org/wiki/Phoenix_Marketcity_(Bengaluru)">Phoenix Marketcity</ExtLink> is a regional retail destination; check its current driving route from the site.</li>
  </ul>

  <p>Check local stores and daily-needs services around Hoskote for current availability and routes.</p>

  <h3 className="text-xl font-bold">Everyday Convenience Around Hoskote</h3>

  <p>One of the benefits of selecting a corridor close to an existing urban center is the opportunity to access new residential areas in conjunction with existing social infrastructure.</p>

  <p>Residents can assess access to shopping, healthcare, education, and work destinations from the project's Hoskote location.</p>

  <p>Hoskote's local residential and commercial services can be reviewed during a site visit.</p>
</div>
<div className="space-y-6 text-gray-800">
  <h2 className="text-2xl font-bold">A Location for IT Professionals</h2>

  <p>Professionals should compare the site address with their workplaces and test their regular commute.</p>

  <p>Travel time to employment hubs will depend on the destination, selected route, and traffic.</p>

  <p>The project includes an outdoor fitness area, a meditation deck, and more than 30 lifestyle amenities.</p>

  <h2 className="text-2xl font-bold">A Family-Oriented Residential Environment</h2>

  <p>The <IntLink href="/floor-plan"><strong>3 BHK + 3T homes</strong></IntLink> are listed in 1,735, 1,926, and 1,945 sq. ft. sizes.</p>

  <p>The master plan includes children’s play areas, sports courts, shared outdoor spaces, and a 32,071+ sq. ft. clubhouse.</p>

  <p>Families can check nearby schools, hospitals, and shopping facilities in Hoskote and the wider region.</p>
</div>
        </div>
      </div>
    </section>
  );
}
