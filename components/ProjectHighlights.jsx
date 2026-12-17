/* eslint-disable react/no-unescaped-entities */
"use client";
import {
  FaBuilding,
  FaRupeeSign,
  FaVectorSquare,
  FaDoorOpen,
  FaLayerGroup,
  FaCity,
  FaHelmetSafety,
  FaCertificate,
  FaCalendarDay,
} from "react-icons/fa6";
import { MdApartment } from "react-icons/md";
import { ExtLink, IntLink } from "./SeoLinks";

const highlights = [
  {
    icon: <FaBuilding className="text-3xl text-primary" />,
    label: "Project Type",
    value: "Apartment",
  },
  {
    icon: <FaRupeeSign className="text-3xl text-primary" />,
    label: "Starting Price",
    value: "₹1.84 Cr* onwards",
  },
  {
    icon: <MdApartment className="text-3xl text-primary" />,
    label: "Unit Type",
    value: "3 BHK + 3T",
  },
  {
    icon: <FaVectorSquare className="text-3xl text-primary" />,
    label: "Unit Sizes",
    value: "1,735 to 1,945 sq. ft.",
  },
  {
    icon: <FaDoorOpen className="text-3xl text-primary" />,
    label: "Project Status",
    value: "Launched",
  },
  {
    icon: <FaLayerGroup className="text-3xl text-primary" />,
    label: "Land Area",
    value: "11 Acres",
  },
  {
    icon: <FaCity className="text-3xl text-primary" />,
    label: "Total Towers",
    value: "3 Towers",
  },
  {
    icon: <FaBuilding className="text-3xl text-primary" />,
    label: "Floor Structure",
    value: "2B+G+32/36 Floors",
  },
  {
    icon: <FaBuilding className="text-3xl text-primary" />,
    label: "No Of Towers",
    value: "3",
  },
  {
    icon: <FaHelmetSafety className="text-3xl text-primary" />,
    label: "Builder",
    value: "Assetz Property",
  },
  {
    icon: <FaCalendarDay className="text-3xl text-primary" />,
    label: "Possession",
    value: "December",
  },
  {
    icon: <FaCertificate className="text-3xl text-primary" />,
    label: "Rera No",
    value: "Approved",
  },
];

export default function ProjectHighlights() {
  return (
    <section
      id="project-highlights"
      aria-labelledby="highlights-heading"
      className="w-full bg-white pt-8 px-4 md:px-0"
    >
      <div className="max-w-5xl mx-auto">
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          aria-label="Assetz Naru and Nami project highlights"
        >
          {highlights.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl px-1 sm:px-5 py-3 sm:py-5 flex items-start gap-1 sm:gap-4 hover:shadow-sm transition-shadow duration-300"
            >
              <div aria-hidden="true" className="mt-1 flex-shrink-0">
                {item.icon}
              </div>

              <div>
                <p className="text-sm text-gray-500 leading-tight mb-1">
                  {item.label === "Project Status" ? (
                    <a
                      href="https://www.assetznarunami.co/project-status"
                      className="text-blue-800 font-bold"
                    >
                      <b>{item.label}</b>
                    </a>
                  ) : item.label === "Possession" ? (
                    <a
                      href="https://www.assetznarunami.co/possession-date"
                      className="text-blue-800 font-bold"
                    >
                      <b>{item.label}</b>
                    </a>
                  ) : (
                    item.label
                  )}
                </p>
                <p className="text-sm font-semibold text-gray-800 leading-snug">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 space-y-6">
          <div className="space-y-6 text-gray-800">
  <h2 className="text-2xl font-bold">
    Assetz Naru and Nami in Hoskote, Bangalore
  </h2>

  <h3 className="text-xl font-bold">
    3 BHK + 3T Homes
  </h3>

  <p>
    <strong><a href="https://www.assetznarunami.co/" className="text-blue-800">Assetz Naru and Nami</a></strong> is a launched residential development by <ExtLink href="https://www.assetzproperty.com/"><strong>Assetz Property</strong></ExtLink>, located off <strong>Madras Road in Hoskote, Bangalore</strong>. The gated community spans <strong>11 acres</strong> and comprises <strong>3 towers</strong>.
  </p>

  <p>
    The development offers <strong>3 BHK + 3T apartments</strong> in sizes from <strong>1,735 to 1,945 sq. ft.</strong>, with a <strong>2B+G+32/36</strong> floor structure. It lists <strong>70% carpet area efficiency</strong>, <strong>81% open spaces</strong>, five lifts per floor, and possession in <strong>December</strong> (year to be confirmed in the registered schedule).
  </p>

  <p>
    The master plan includes a <strong>32,071+ sq. ft. clubhouse</strong>, <strong>22,513+ sq. ft. of retail</strong>, and more than 30 lifestyle amenities. The project is registered with <a href="https://www.assetznarunami.co/rera" className="text-blue-800 font-bold">Karnataka RERA</a> under <strong>PRM/KA/RERA/1250/304/PR/081026/009004</strong>, approved on <strong>8 October 2026</strong>.
  </p>

  <p>
    The project combines premium homes with an expansive outdoor plan. Its master plan includes a half-Olympic pool, sports courts, an outdoor fitness area, bicycle and jogging tracks, a meditation deck, pets' park, and dedicated play spaces.
  </p>

  <h3 className="text-xl font-bold">
    An Address That's Worth Having
  </h3>

  <p>
    Assetz Naru and Nami is a launched residential project by Assetz Property in Hoskote. Learn more about the <IntLink href="/location">location</IntLink>, <IntLink href="/price">launched prices</IntLink>, and <IntLink href="/floor-plan">apartment plans</IntLink> across the site.
  </p>

  <p>
    At Naru &amp; Nami, the stated <strong>81% open spaces</strong> and shared recreation areas shape the community setting. The master plan brings together sports facilities, play areas, landscape spaces, and a clubhouse.
  </p>

  <p>
    The development includes a <strong>32,071+ sq. ft. clubhouse</strong> and <strong>22,513+ sq. ft. of high-street retail</strong>. Its detailed specifications and amenities are presented across the project pages and master plan.
  </p>

  <p>
    Buyers can compare each apartment's layout, listed area, and price range before making a decision. Check the current availability and registered project information with the developer.
  </p>

  <p>
    Assetz Naru and Nami is launched, with pricing, apartment sizes, location, and Karnataka RERA details available on this site.
  </p>
</div>
<div className="space-y-6 text-gray-800">
  <h2 className="text-2xl font-bold">
    Assetz Naru and Nami - 3 BHK + 3T Apartments in Hoskote
  </h2>

  <h3 className="text-xl font-bold">
    Assetz Naru and Nami Project Overview
  </h3>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300">
      <thead>
        <tr>
          <th className="border border-gray-300 px-4 py-3 text-left font-bold">
            Project Detail
          </th>
          <th className="border border-gray-300 px-4 py-3 text-left font-bold">
            Information
          </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Project Name</td>
          <td className="border border-gray-300 px-4 py-3"><strong>Assetz Naru and Nami Codename Sublime</strong></td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Developer</td>
          <td className="border border-gray-300 px-4 py-3"><strong>Assetz Property</strong></td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Location</td>
          <td className="border border-gray-300 px-4 py-3">
            Off Madras Road, Hoskote, Bangalore
          </td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Configuration</td>
          <td className="border border-gray-300 px-4 py-3">
            3 BHK + 3T Apartments
          </td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Land Area</td>
          <td className="border border-gray-300 px-4 py-3">11 Acres</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Clubhouse Area</td>
          <td className="border border-gray-300 px-4 py-3">32,071+ sq. ft.</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Total Towers</td>
          <td className="border border-gray-300 px-4 py-3">3</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Tower Structure</td>
          <td className="border border-gray-300 px-4 py-3">2B+G+32/36</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Unit Sizes</td>
          <td className="border border-gray-300 px-4 py-3">1,735–1,945 sq. ft.</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Carpet Area Efficiency</td>
          <td className="border border-gray-300 px-4 py-3">70%</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Open Space</td>
          <td className="border border-gray-300 px-4 py-3">81%</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Retail Space</td>
          <td className="border border-gray-300 px-4 py-3">22,513+ sq. ft.</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Lifts</td>
          <td className="border border-gray-300 px-4 py-3">5 per floor</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Karnataka RERA</td>
          <td className="border border-gray-300 px-4 py-3">PRM/KA/RERA/1250/304/PR/081026/009004</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">RERA Approval Date</td>
          <td className="border border-gray-300 px-4 py-3">8 October 2026</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Possession</td>
          <td className="border border-gray-300 px-4 py-3">December</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3">Project Type</td>
          <td className="border border-gray-300 px-4 py-3">
            Launched Residential Apartments
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  <p>
    The project is located off Madras Road in Hoskote, Bangalore. Buyers should check the actual travel routes and nearby services that matter to their household.
  </p>
</div>
<div className="space-y-6 text-gray-800">
  <h3 className="text-xl font-bold">
    A Home Address in Hoskote
  </h3>

  <p>
    Assetz Naru and Nami is located off <strong>Madras Road in Hoskote</strong>, in the eastern part of Bangalore.
  </p>

  <p>
    The project's location should be assessed against buyers' regular destinations, current road conditions, and travel times.
  </p>

  <h3 className="text-xl font-bold">
    A Launched Residential Community
  </h3>

  <p>
    The <strong>11-acre site</strong> accommodates <strong>three residential towers</strong> with a <strong>2B+G+32/36</strong> floor structure and a stated <strong>81% open space</strong> allocation.
  </p>

  <p>
    The project offers <strong>3 BHK + 3T homes</strong> with listed sizes from <strong>1,735 to 1,945 sq. ft.</strong>.
  </p>
</div>
<div className="space-y-6 text-gray-800">
  <h3 className="text-xl font-bold">
    3 BHK + 3T Apartments for Different Family Requirements
  </h3>

  <p>
    Buyers can compare the three listed <IntLink href="/floor-plan">3 BHK + 3T floor plans</IntLink> at <strong>Assetz Naru and Nami</strong> by size and layout.
  </p>

  <h4 className="text-lg font-bold">
    1,735 sq. ft. Homes
  </h4>

  <p>
    The <strong>1,735 sq. ft. 3 BHK + 3T</strong> home is listed at <strong>₹1.84–2.02 Cr* onwards</strong>.
  </p>

  <p>
    <IntLink href="/reviews">Review</IntLink> its approved floor plan for room dimensions, balconies, ventilation, and usable area before selecting a unit.
  </p>

  <p>
    The stated project-wide carpet area efficiency is <strong>70%</strong>; confirm the unit's carpet area in its official documents.
  </p>

  <h4 className="text-lg font-bold">
    1,926 sq. ft. Homes
  </h4>

  <p>
    The <strong>1,926 sq. ft. 3 BHK + 3T</strong> home is listed at <strong>₹2.02–2.20 Cr* onwards</strong>.
  </p>

  <p>
    Compare the bedroom arrangement, living and dining spaces, balcony placement, and ventilation using the approved floor plan.
  </p>

  <p>
    Check the current unit availability and confirm the final quoted price and carpet area with the developer.
  </p>

  <h4 className="text-lg font-bold">
    1,945 sq. ft. Homes
  </h4>

  <p>
    The <strong>1,945 sq. ft. 3 BHK + 3T</strong> home is listed at <strong>₹2.04–2.22 Cr* onwards</strong>.
  </p>

  <p>
    Review the layout, room sizes, and balcony configuration against your household's requirements.
  </p>

  <p>
    Confirm the dimensions and exact inclusions using the current official floor plan and cost sheet.
  </p>
</div>
<div className="space-y-6 text-gray-800">
  <h3 className="text-xl font-bold">
    A Community Designed with Open Space in Mind
  </h3>

  <p>
    <strong>Assetz Naru and Nami</strong> spans <strong>11 acres</strong> and lists <strong>81% open spaces</strong> across the development.
  </p>

  <p>
    The master plan includes shared outdoor, sports, recreation, and play areas alongside the residential towers.
  </p>

  <p>
    The <IntLink href="/master-plan">master plan</IntLink> shows three towers with a 2B+G+32/36 floor structure and the listed outdoor facilities.
  </p>

  <p>
    The plan identifies a pets' park, amphitheatre, The Spine, kids' and toddlers' play areas, and seating alcove.
  </p>

  <p>
    Refer to the approved plan for the precise location and arrangement of each open space and amenity.
  </p>

  <h3 className="text-xl font-bold">
    Open Spaces Form a Major Part of the Development
  </h3>

  <p>
    The project lists <strong>81% open spaces</strong> across its <strong>11-acre</strong> site.
  </p>

  <p>
    The master plan identifies recreation, sports, walking, play, and community spaces alongside the residential areas.
  </p>

  <p>
    The site's open-space allocation forms part of the overall layout of its three towers and community amenities.
  </p>

  <p>
    Listed outdoor features include a jogging track, bicycle track, kids' and toddlers' play areas, and a pets' park.
  </p>
</div>
<div className="space-y-6 text-gray-800">
  <h3 className="text-xl font-bold">
    A Clubhouse for Community &amp; Recreation Activities
  </h3>

  <p>
    The project includes a <strong>32,071+ sq. ft. clubhouse</strong> and more than <strong>30 lifestyle amenities</strong>.
  </p>

  <p>
    The clubhouse is part of a community plan that also lists an amphitheatre, The Spine, sculpture, and shared outdoor areas. See the <IntLink href="/amenities">amenities page</IntLink> for the supplied facilities.
  </p>

  <p>
    The supplied project details give the clubhouse area as more than 32,071 sq. ft.
  </p>

  <p>
    Confirm the clubhouse facilities and operating details in the final project specifications.
  </p>

  <p>
    The master plan and amenity details describe shared spaces for recreation and community activities.
  </p>

  <h3 className="text-xl font-bold">
    Half-Olympic Swimming Pool
  </h3>

  <p>
    The supplied amenity list includes a <strong>half-Olympic pool</strong>.
  </p>

  <p>
    Refer to the approved amenity specifications for the pool's final design and operating arrangements.
  </p>

  <p>
    The master plan separately identifies kids' and toddlers' play areas.
  </p>

  <p>
    The swimming pool is one of the more than 30 lifestyle amenities listed for the project.
  </p>

  <h3 className="text-xl font-bold">
    Outdoor Fitness and Meditation
  </h3>

  <p>
    The outdoor gym and meditation deck are included in the supplied amenity details.
  </p>

  <p>
    These outdoor facilities complement the sports courts and active recreation areas in the master plan.
  </p>

  <p>
    Check the approved plan for the exact placement of the outdoor fitness area and meditation deck.
  </p>

  <h3 className="text-xl font-bold">
    Community Spaces and The Spine
  </h3>

  <p>
    The master plan names <strong>The Spine</strong> and shows a sculpture, amphitheatre, and seating alcove.
  </p>

  <p>
    These spaces form part of the community and outdoor planning described for the development.
  </p>

  <p>
    Refer to the master plan for the position of each shared space.
  </p>

  <h3 className="text-xl font-bold">
    Jogging and Bicycle Tracks
  </h3>

  <p>
    The supplied amenities include a <strong>jogging track</strong> and a <strong>bicycle track</strong>.
  </p>

  <p>
    These routes are listed as part of the project's outdoor amenities.
  </p>

  <p>
    Their exact layout and connection to other spaces can be reviewed in the approved master plan.
  </p>

  <p>
    Refer to the approved plan for the final track layout.
  </p>
</div>
<div className="space-y-6 text-gray-800">
  <h3 className="text-xl font-bold">
    Sports Courts and Active Recreation
  </h3>

  <p>
    The listed sports facilities include futsal, half-basketball, pickleball, padel tennis, box cricket, and tennis courts.
  </p>

  <p>
    These facilities offer several options for active recreation within the community.
  </p>

  <p>
    Check the approved master plan for the placement and specification of each court.
  </p>

  <p>
    The courts are part of the more than 30 lifestyle amenities listed for the development.
  </p>

  <h3 className="text-xl font-bold">
    Kids' Play Area
  </h3>

  <p>
    The master plan identifies a dedicated kids' play area.
  </p>

  <p>
    It is shown alongside the toddlers' play area and other community amenities.
  </p>

  <p>
    Refer to the approved landscape and amenity plan for the final layout.
  </p>

  <h3 className="text-xl font-bold">
    Toddlers' Play Area
  </h3>

  <p>
    The supplied master plan lists a <strong>toddlers' play area</strong>.
  </p>

  <p>
    It is shown separately from the kids' play area.
  </p>

  <p>
    Check the approved landscape plan for the final equipment and arrangements.
  </p>

  <h3 className="text-xl font-bold">
    Pets' Park
  </h3>

  <p>
    The master plan includes a dedicated <strong>pets' park</strong>.
  </p>

  <p>
    The pets' park is one of the outdoor community amenities listed for residents.
  </p>

  <p>
    Its exact location and design should be confirmed against the approved master plan.
  </p>
</div>
<div className="space-y-6 text-gray-800">
  <h3 className="text-xl font-bold">
    The Spine and Amphitheatre
  </h3>

  <p>
    The master plan includes an amphitheatre and <strong>The Spine</strong> as community spaces.
  </p>

  <p>
    These features are part of the site's shared outdoor and gathering areas.
  </p>

  <p>
    Refer to the approved master plan for their final design and location.
  </p>

  <h3 className="text-xl font-bold">
    Sculpture and Seating Alcove
  </h3>

  <p>
    The master plan also identifies a sculpture and seating alcove.
  </p>

  <p>
    These are listed as distinct features within the residential community.
  </p>

  <p>
    Their exact placement is shown in the project master plan.
  </p>

  <h3 className="text-xl font-bold">
    CA Space - Lawn
  </h3>

  <p>
    The master plan lists a <strong>CA space lawn</strong> as part of the outdoor layout.
  </p>

  <p>
    It is one of the shared spaces identified for the development.
  </p>

  <p>
    Check the approved plan for the precise layout and intended use.
  </p>

  <h3 className="text-xl font-bold">
    Kids' and Toddlers' Play Areas
  </h3>

  <p>
    The master plan shows separate <strong>kids' and toddlers' play areas</strong>.
  </p>

  <p>
    These play areas are included alongside the project's sports, recreation, and open-space facilities.
  </p>

  <p>
    Review their placement and specifications in the approved master plan.
  </p>

  <h3 className="text-xl font-bold">
    Pets' Park and Outdoor Areas
  </h3>

  <p>
    The listed outdoor amenities include a <strong>pets' park</strong> and a <strong>seating alcove</strong>.
  </p>

  <p>
    Both features are identified in the master plan.
  </p>

  <p>
    Check the plan for their location in relation to the other community spaces.
  </p>

  <h3 className="text-xl font-bold">
    81% Open Spaces
  </h3>

  <p>
    The project lists <strong>81% open spaces</strong> across its 11-acre site.
  </p>

  <p>
    The master plan identifies a CA space lawn, seating alcove, and other shared outdoor features.
  </p>

  <p>
    Review the approved master plan for the location and distribution of the open spaces.
  </p>

  <h3 className="text-xl font-bold">
    Bicycle and Jogging Tracks
  </h3>

  <p>
    The listed outdoor amenities include a bicycle track and jogging track.
  </p>

  <p>
    Both routes are shown as part of the project's outdoor planning.
  </p>

  <p>
    Refer to the approved plan for the exact route and connection to other facilities.
  </p>

  <h3 className="text-xl font-bold">
    22,513+ sq. ft. of Retail
  </h3>

  <p>
    The development includes <strong>22,513+ sq. ft. of high-street retail</strong>.
  </p>

  <p>
    The master plan identifies a retail entry and exit.
  </p>

  <h3 className="text-xl font-bold">
    Five Lifts per Floor
  </h3>

  <p>
    The project details list <strong>five lifts per floor</strong>.
  </p>

  <p>
    This lift provision is part of the stated residential specifications.
  </p>

  <p>
    Confirm tower- and floor-wise lift details in the approved project documents.
  </p>

  <h3 className="text-xl font-bold">
    Tower Configuration
  </h3>

  <p>
    The development comprises <strong>three towers</strong> with a <strong>2B+G+32/36</strong> floor structure.
  </p>

  <p>
    This is the supplied floor structure for the launched project.
  </p>

  <p>
    Review the approved tower plans for building-specific details.
  </p>

  <h3 className="text-xl font-bold">
    Karnataka RERA Registration
  </h3>

  <p>
    Assetz Naru and Nami has Karnataka RERA registration <strong>PRM/KA/RERA/1250/304/PR/081026/009004</strong>.
  </p>

  <p>
    The approval date supplied for the registration is <strong>8 October 2026</strong>.
  </p>

  <p>
    Buyers can verify the registration on the <ExtLink href="https://rera.karnataka.gov.in/">Karnataka RERA portal</ExtLink>.
  </p>

  <h3 className="text-xl font-bold">
    Launch and Possession Details
  </h3>

  <p>
    Assetz Naru and Nami is a <strong>launched</strong> residential development. The supplied possession timing is <strong>December</strong>.
  </p>

  <p>
    No possession year was included in the information provided here.
  </p>

  <p>
    Check the RERA-registered completion schedule and project documents for the confirmed year.
  </p>

  <p>
    Use the registered project details to confirm the possession schedule before making a booking decision.
  </p>
</div>
        </div>
      </div>
    </section>
  );
}
