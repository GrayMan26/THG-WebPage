export default function About() {
  return (
    <section id="about" className="bg-[#f7f9fe] py-14 sm:py-16" aria-labelledby="about-heading">
      <div className="mx-auto grid max-w-6xl gap-8 rounded-sm border border-[#cad5ea] bg-white px-4 py-8 shadow-sm sm:px-6 md:grid-cols-2 lg:px-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#173969]">
            About THG Transport
          </p>
          <h2 id="about-heading" className="mt-2 border-b border-[#d5dff0] pb-4 text-2xl font-bold text-[#0e2142] sm:text-3xl">
            Serving Clients Since 1999 with Safety, Comfort, and Dependability
          </h2>
          <p className="mt-5 text-sm leading-7 text-[#243b63]">
            Our mission is to provide superior value and service with a personal
            touch while maintaining the highest standards of comfort and safety.
            We aim to lead the industry in customer satisfaction.
          </p>
          <p className="mt-3 text-sm leading-7 text-[#243b63]">
            THG supports corporate clients, private groups, and individual
            travelers with professionally trained chauffeurs, 24/7 support,
            rigorous maintenance programs, and strong on-time performance.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <article className="rounded-sm border border-[#d7e0ef] bg-[#fdfefe] p-5">
            <p className="text-2xl font-bold text-[#1f4a86]">Since 1999</p>
            <p className="mt-2 text-sm text-[#243b63]">Long-standing service expertise</p>
          </article>
          <article className="rounded-sm border border-[#d7e0ef] bg-[#fdfefe] p-5">
            <p className="text-2xl font-bold text-[#1f4a86]">24/7</p>
            <p className="mt-2 text-sm text-[#243b63]">Customer support & dispatch</p>
          </article>
          <article className="rounded-sm border border-[#d7e0ef] bg-[#fdfefe] p-5">
            <p className="text-2xl font-bold text-[#1f4a86]">CDL</p>
            <p className="mt-2 text-sm text-[#243b63]">Professional, certified drivers</p>
          </article>
          <article className="rounded-sm border border-[#d7e0ef] bg-[#fdfefe] p-5">
            <p className="text-2xl font-bold text-[#1f4a86]">DOT/FMCSA</p>
            <p className="mt-2 text-sm text-[#243b63]">Safety standards exceeded</p>
          </article>
        </div>
      </div>
    </section>
  );
}
