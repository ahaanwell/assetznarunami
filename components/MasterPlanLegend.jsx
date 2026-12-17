const features = [
  "Entry/Exit",
  "Retail Entry/Exit",
  "Pets' Park",
  "Amphitheatre",
  "The Spine",
  "Swimming Pool",
  "Sculpture",
  "Kids' Play Area",
  "Toddlers' Play Area",
  "Futsal Court",
  "Half-basketball Court",
  "Pickle Ball Court",
  "Padel Tennis Court",
  "Box Cricket",
  "Tennis Court",
  "Outdoor Gym",
  "Seating Alcove",
  "CA Space - Lawn",
];

export default function MasterPlanLegend() {
  return (
    <section aria-labelledby="master-plan-features-heading" className="mt-6">
      <h3
        id="master-plan-features-heading"
        className="mb-4 text-xl font-bold text-gray-900"
      >
        Master Plan Features
      </h3>
      <ol className="grid list-none grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => (
          <li key={feature} className="flex items-center gap-3 text-gray-800">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary font-semibold text-white">
              {index + 1}
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
