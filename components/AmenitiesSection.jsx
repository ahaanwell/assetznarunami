import Image from "./SiteImage";
import { IntLink } from "./SeoLinks";

const amenitiesData = [
  { id: 1,  name: "32,071+ sq. ft. Clubhouse", image: "./images/gym.svg", alt: "Clubhouse" },
  { id: 2,  name: "Half-Olympic Swimming Pool", image: "./images/swm.svg", alt: "Swimming pool" },
  { id: 3,  name: "Half-Basketball Court", image: "./images/yoga.svg", alt: "Half-basketball court" },
  { id: 4,  name: "Box Cricket", image: "./images/videos.svg", alt: "Box cricket" },
  { id: 5,  name: "Tennis Court", image: "./images/kids.svg", alt: "Tennis court" },
  { id: 6,  name: "Padel Tennis Court", image: "./images/mine.svg", alt: "Padel tennis court" },
  { id: 7,  name: "Pickleball Court", image: "./images/tennis.svg", alt: "Pickleball court" },
  { id: 8,  name: "Futsal Court", image: "./images/chess.svg", alt: "Futsal court" },
  { id: 9,  name: "Outdoor Gym", image: "./images/disco-ball.svg", alt: "Outdoor gym" },
  { id: 10, name: "Pets' Park", image: "./images/dance.svg", alt: "Pets' park" },
  { id: 11, name: "Jogging and Bicycle Tracks", image: "./images/cctv.svg", alt: "Jogging and bicycle tracks" },
  { id: 12, name: "22,513+ sq. ft. High-Street Retail", image: "./images/jog.svg", alt: "High-street retail" },
];

export default function AmenitiesSection() {
  return (
    <section
      id="amenities"
      aria-labelledby="amenities-heading"
      className="w-full bg-white pt-14 px-4 md:px-0"
    >
      <div className="max-w-5xl mx-auto">
        <h2
          id="amenities-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          Amenities at Assetz Naru and Nami
        </h2>

        <div className="w-full h-px bg-gray-200 mb-5" />
        <div className="space-y-6 text-gray-800 mb-6">
  <p>The <strong>Assetz Naru and Nami Amenities</strong> include more than <strong>30 lifestyle amenities</strong> across recreation, sports, outdoor fitness, and community spaces.</p>

  <p>Located off <strong>Madras Road in Hoskote, Bangalore</strong>, the project features a <strong>32,071+ sq. ft. clubhouse</strong>, a half-Olympic pool, sports courts, an outdoor fitness area, a meditation deck, and <strong>81% open spaces</strong>.</p>
</div>

        <ul
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 lg:gap-4"
          aria-label="Assetz Naru and Nami amenities"
        >
          {amenitiesData.map((item) => (
            <li
              key={item.id}
              className="flex flex-col items-center justify-between w-full h-[150px] lg:h-[180px] shadow-[0_4px_10px_rgba(0,0,0,0.15)] p-3 rounded-xl hover:border hover:border-gray-300 hover:shadow-md transition-all duration-300 bg-white"
            >
              <div className="w-full flex-1 flex items-center justify-center p-3 h-[60%]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-[90%] object-contain"
                  loading="lazy"
                 
                />
              </div>

              <p className="text-center text-sm text-gray-700 font-light leading-tight pb-1">
                {item.name}
              </p>
            </li>
          ))}
        </ul>

        <div className="space-y-6 text-gray-800 mt-6">
  <h3 className="text-xl font-bold">Recreational and Lifestyle Amenities</h3>

  <p>The <strong>32,071+ sq. ft. clubhouse</strong> anchors the community amenities. The half-Olympic pool, amphitheatre, The Spine, sculpture, and play areas provide spaces for recreation and gathering.</p>

  <p>Sports facilities include futsal, half-basketball, pickleball, padel tennis, box cricket, and tennis courts. The master plan also shows a pets&apos; park and separate kids&apos; and toddlers&apos; play areas.</p>

  <h3 className="text-xl font-bold">Green Spaces and Sustainable Features</h3>

  <p>The project has <strong>81% open spaces</strong>, with an outdoor gym, jogging track, bicycle track, and meditation deck listed among its outdoor amenities.</p>

  <p>The master plan includes a pets&apos; park, seating alcove, CA space lawn, and landscaped community areas. Refer to the approved plan for the exact layout of these spaces.</p>

  <h3 className="text-xl font-bold">Retail and Internal Movement</h3>

  <p>The development includes <strong>22,513+ sq. ft. of high-street retail</strong> and <strong>five lifts per floor</strong>. Check the <a href="https://www.assetznarunami.co/project-plan" className="text-blue-800 font-bold">project plan</a> for the location of retail access and residential circulation.</p>
</div>
      </div>
    </section>
  );
}