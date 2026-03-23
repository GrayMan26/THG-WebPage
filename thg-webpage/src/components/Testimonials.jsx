const testimonials = [
  {
    quote:
      "The reservation process was straightforward and our team arrived on time for every airport and meeting transfer.",
    name: "Corporate Travel Coordinator",
    role: "Business Account",
  },
  {
    quote:
      "Our convention shuttle plan ran exactly as scheduled, and driver communication throughout the day was excellent.",
    name: "Event Operations Manager",
    role: "Conference Transportation",
  },
  {
    quote:
      "Comfortable vehicles, courteous chauffeurs, and dependable service every time we book group transportation.",
    name: "Private Charter Client",
    role: "Group Travel",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#f7f9fe] py-14 sm:py-16" aria-labelledby="testimonials-heading">
      <div className="mx-auto max-w-6xl rounded-sm border border-[#cad5ea] bg-white px-4 py-8 shadow-sm sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#173969]">
          Testimonials
        </p>
        <h2 id="testimonials-heading" className="mt-2 border-b border-[#d5dff0] pb-4 text-2xl font-bold text-[#0e2142] sm:text-3xl">
          What Our Clients Say
        </h2>

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {testimonials.map((item) => (
            <figure
              key={item.name}
              className="rounded-sm border border-[#d7e0ef] bg-[#fbfdff] p-5"
            >
              <blockquote className="text-sm leading-6 text-[#243b63]">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4 border-t border-[#d7e0ef] pt-3">
                <p className="text-sm font-bold text-[#10284f]">{item.name}</p>
                <p className="text-xs uppercase tracking-wider text-[#1f4a86]">
                  {item.role}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
