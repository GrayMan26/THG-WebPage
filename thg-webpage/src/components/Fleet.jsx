import Image from "next/image";

const fleet = [
  {
    name: "Sedans",
    image:
      "https://images.unsplash.com/photo-1549399542-7e8f2e938f48?auto=format&fit=crop&w=1200&q=80",
    description: "Up to 2 passengers, leather interior, tinted windows, and luggage capacity.",
  },
  {
    name: "Limousines",
    image:
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80",
    description: "4-8 passenger options with premium interiors, entertainment, and event-ready comfort.",
  },
  {
    name: "SUVs (Escalades)",
    image:
      "https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=1200&q=80",
    description: "Up to 5 passengers with spacious luggage capacity and executive-level comfort.",
  },
  {
    name: "Shuttle Buses",
    image:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=80",
    description: "14-23 passenger shuttle options with PA system and group transfer flexibility.",
  },
  {
    name: "Motor Coaches",
    image:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80",
    description: "26-56 passenger coaches with lavatory, luggage storage, and long-haul comfort.",
  },
];

export default function Fleet() {
  return (
    <section id="fleet" className="bg-[#edf2fb] py-14 sm:py-16" aria-labelledby="fleet-heading">
      <div className="mx-auto max-w-6xl rounded-sm border border-[#cad5ea] bg-white px-4 py-8 shadow-sm sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#173969]">
          Fleet
        </p>
        <h2 id="fleet-heading" className="mt-2 border-b border-[#d5dff0] pb-4 text-2xl font-bold text-[#0e2142] sm:text-3xl">
          Curated Vehicles for Every Trip Type
        </h2>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {fleet.map((vehicle) => (
            <article
              key={vehicle.name}
              className="overflow-hidden rounded-sm border border-[#d7e0ef] bg-[#fbfdff]"
            >
              <div className="relative h-44 w-full border-b border-[#d7e0ef]">
                <Image
                  src={vehicle.image}
                  alt={vehicle.name}
                  fill
                  className="object-cover transition duration-300 hover:scale-103"
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-[#10284f]">{vehicle.name}</h3>
                <p className="mt-2 text-sm leading-6 text-[#243b63]">{vehicle.description}</p>
                <div className="mt-4 flex gap-3">
                  <a
                    href="#contact"
                    className="rounded-sm border border-[#98acd2] px-3 py-2 text-xs font-bold uppercase tracking-wide text-[#14335f] transition hover:border-[#173969] hover:bg-[#edf2fb]"
                  >
                    Reserve
                  </a>
                  <a
                    href="#contact"
                    className="rounded-sm bg-[#1f4a86] px-3 py-2 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-[#173969]"
                  >
                    Get Quote
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
