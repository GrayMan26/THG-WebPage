const services = [
  {
    title: "Corporate Transportation",
    description:
      "Individual and business account transportation with online reservation history and centralized billing.",
  },
  {
    title: "Point-to-Point & Airport Meet-and-Greet",
    description:
      "Direct transfers between office, hotel, home, airport, and meetings with professional terminal pickup.",
  },
  {
    title: "Chartered Tours & Special Occasions",
    description:
      "Transportation for weddings, conventions, historical tours, church events, and private group outings.",
  },
  {
    title: "Fleet Management & Commuter Services",
    description:
      "Custom shuttle and managed fleet programs using your vehicles or ours for dependable daily operations.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#f7f9fe] py-14 sm:py-16" aria-labelledby="services-heading">
      <div className="mx-auto max-w-6xl rounded-sm border border-[#cad5ea] bg-white px-4 py-8 shadow-sm sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#173969]">
          Services
        </p>
        <h2 id="services-heading" className="mt-2 border-b border-[#d5dff0] pb-4 text-2xl font-bold text-[#0e2142] sm:text-3xl">
          Professional Services Tailored to Your Transportation Needs
        </h2>

        <div className="mt-7 grid gap-4 md:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-sm border border-[#d7e0ef] bg-[#fdfefe] p-5 transition hover:border-[#9fb4dc] hover:shadow-sm"
            >
              <h3 className="text-lg font-bold text-[#10284f]">{service.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#243b63]">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
