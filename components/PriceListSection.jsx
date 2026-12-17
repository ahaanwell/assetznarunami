import Image from "./SiteImage";
import { IntLink, ExtLink } from "./SeoLinks";
import EMICalculator from "./Emicalculator";
import DownloadCostSheetActions from "./DownloadCostSheetActions";

const priceData = [
  { type: "3 BHK + 3T", size: "1,735 sq. ft.", price: "₹1.84–2.02 Cr* onwards" },
  { type: "3 BHK + 3T", size: "1,926 sq. ft.", price: "₹2.02–2.20 Cr* onwards" },
  { type: "3 BHK + 3T", size: "1,945 sq. ft.", price: "₹2.04–2.22 Cr* onwards" },
];

export default function PriceListSection() {

  return (
    <section
      id="price-table"
      aria-labelledby="price-list-heading"
      className="w-full bg-white pt-14"
    >
      <div className="max-w-5xl mx-auto">

        <h2
          id="price-list-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          Configuration and Price
        </h2>

        <div className="w-full h-px bg-gray-200 mb-5" />

        <div className="flex flex-col lg:flex-row gap-0 ">

<div className="flex-1 overflow-x-auto">
  <table
    className="w-full text-sm md:text-base"
    role="table"
    aria-label="Apartment types and pricing"
  >
    <thead>
      <tr className="border bg-primary text-white border-gray-200">
        <th className="py-1 px-2 font-bold text-center w-1/4">Unit Type</th>
        <th className="py-1 px-2 font-bold text-center w-1/3">Size</th>
        <th className="py-1 px-2 font-bold text-center w-1/3">Price</th>
      </tr>
    </thead>
    <tbody>
      {priceData.map((row, i) => (
        <tr
          key={i}
          className="border-b border-gray-300 hover:bg-gray-50 transition"
        >
          <td className="py-2 px-2 text-center text-black">{row.type}</td>
          <td className="py-2 px-2 text-center text-black">{row.size}</td>
          <td className="py-2 px-2 text-center font-medium text-primary">
            {row.price}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
          <div className="px-4 md:px-0">
            <Image
            className="w-full"
            loading="lazy"
            src="/images/costing-details.webp" alt="Costing Details" />
            <DownloadCostSheetActions/>
          </div>

        </div>
        <div className="mt-6 space-y-6">
          <div className="space-y-6 text-gray-800">
  <h2 className="text-2xl font-bold">Assetz Naru and Nami Price – Launched Unit Price Ranges</h2>

  <h3 className="text-xl font-bold">Understanding the Launched Price Range</h3>

  <p>Assetz Naru and Nami is launched, and the listed prices below are the supplied ranges for its three 3 BHK + 3T apartment sizes. Confirm the current unit-wise quote and full cost sheet with the sales team before booking.</p>

  <p>The listed options are <strong>1,735 sq. ft. at ₹1.84–2.02 Cr*</strong>, <strong>1,926 sq. ft. at ₹2.02–2.20 Cr*</strong>, and <strong>1,945 sq. ft. at ₹2.04–2.22 Cr*</strong>, all onwards.</p>

  <p>Prices may vary by apartment, floor, and applicable charges. Request the current official cost sheet to confirm the final base price, taxes, registration, parking, maintenance, and any other charges.</p>

  <h3 className="text-xl font-bold">How to Compare the Listed Prices</h3>

  <p>Compare the three listed sizes with their corresponding floor plans and price bands. The stated sizes are 1,735, 1,926, and 1,945 sq. ft.; each is listed as a 3 BHK + 3T apartment.</p>

  <p>The 1,735 sq. ft. option is listed from ₹1.84 Cr*, the 1,926 sq. ft. option from ₹2.02 Cr*, and the 1,945 sq. ft. option from ₹2.04 Cr*.</p>

  <p>Use these supplied launch ranges as a comparison guide, then confirm availability, unit-specific pricing, and inclusions in the official cost sheet.</p>

  <h3 className="text-xl font-bold">What Do the Apartment Price Ranges Include?</h3>

  <p>The listed ranges describe the supplied apartment prices and sizes; they do not specify which extras, taxes, or charges are included.</p>

  <p>Ask for a unit-wise cost breakdown, including the applicable base price, floor or location charges, taxes, registration, parking, and maintenance amounts.</p>
</div>
<div className="space-y-6 text-gray-800">
  <h2 className="text-2xl font-bold">Comparing Assetz Naru and Nami Apartment Prices</h2>

  <p>Compare the listed price range alongside the apartment size, floor plan, and current unit availability.</p>

  <p>The three options are <strong>3 BHK + 3T, 1,735 sq. ft., ₹1.84–2.02 Cr*</strong>; <strong>3 BHK + 3T, 1,926 sq. ft., ₹2.02–2.20 Cr*</strong>; and <strong>3 BHK + 3T, 1,945 sq. ft., ₹2.04–2.22 Cr*</strong>, all onwards. Review the <IntLink href="/floor-plan">floor plans</IntLink> before comparing unit-specific quotes.</p>

  <p>The exact amount may vary by selected apartment and applicable project charges. Confirm the total cost, payment schedule, and inclusions directly with the developer.</p>

  <h3 className="text-xl font-bold">What Buyers Should Confirm</h3>

  <p>The <strong>official cost sheet</strong> should confirm the selected apartment&apos;s listed area, base price, and all additional charges.</p>

  <p>Compare the cost sheet with the advertised range and the details shown in the <IntLink href="/floor-plan">floor plan</IntLink>.</p>

  <p>Prices and availability can change. Confirm the latest terms with Assetz Property Group before making a booking decision.</p>

  <h2 className="text-2xl font-bold">Karnataka RERA Approval</h2>

  <p>Assetz Naru and Nami is launched and has Karnataka RERA registration <strong>PRM/KA/RERA/1250/304/PR/081026/009004</strong>, approved on <strong>8 October 2026</strong>. Buyers can verify the registration on the <ExtLink href="https://rera.karnataka.gov.in/">Karnataka RERA</ExtLink> portal.</p>

  <p>The registration is an important reference for checking project details, approved plans, and the declared completion schedule. Review the registered information directly before booking.</p>

  <p>Use the registration alongside the current price list, apartment configuration, and <IntLink href="/master-plan">master plan</IntLink> when assessing the project.</p>

  <h2 className="text-2xl font-bold">Possession Details</h2>

  <p>The supplied possession timing is <strong>December</strong>. The year was not included in the information provided.</p>

  <p>Confirm the registered completion schedule and possession date in the project documents before booking.</p>

  <p>Do not assume a possession year that has not been specified in the supplied details.</p>
</div>
<div className="space-y-6 text-gray-800">
  <h2 className="text-2xl font-bold">Checking the Registered Possession Timeline</h2>

  <p>The registered project documents provide the appropriate reference for the completion and possession schedule.</p>

  <p>Review the project&apos;s registration, approved plan, and declared completion details using official sources.</p>

  <p>Compare the registered timeline with the December possession information provided for the project.</p>

  <h2 className="text-2xl font-bold">What Buyers Should Verify in the RERA Documents</h2>

  <p>Buyers can verify the following project information in the Karnataka RERA record:</p>

  <ul className="list-disc space-y-2 pl-6">
    <li>Karnataka RERA registration number</li>
    <li>Registered land extent</li>
    <li>Survey numbers and project address</li>
    <li>Registered unit configurations and sizes</li>
    <li>Approved project layout</li>
    <li>Configuration and unit details</li>
    <li>Declared completion and possession date</li>
    <li>Project phase, if developed in multiple phases</li>
    <li>Promoter details</li>
    <li>Registered specifications and amenities</li>
  </ul>

  <p>Compare the registered details with the latest information supplied by the developer or sales team.</p>
</div>
<div className="space-y-6 text-gray-800">
  <h2 className="text-2xl font-bold">Use Official Documents to Confirm the Details</h2>

  <p>For Assetz Naru and Nami, compare the supplied launch details with the registered project information and current cost sheet.</p>

  <p>The supplied possession timing is December, with no year specified in the details provided here.</p>

  <p>Verify the registered completion schedule, pricing, unit specifications, <IntLink href="/master-plan">master plan</IntLink>, and <IntLink href="/amenities">amenities</IntLink> before making a purchase decision.</p>

  <p>Assetz Naru and Nami is launched and has a supplied Karnataka RERA registration number. Confirm the registration and all project commitments against the official records before making a financial commitment.</p>
</div>
        </div>
      </div>
    </section>
  );
}