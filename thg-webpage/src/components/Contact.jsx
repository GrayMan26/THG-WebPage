export default function Contact() {
  return (
    <section id="contact" className="bg-[#edf2fb] py-14 sm:py-16" aria-labelledby="contact-heading">
      <div className="mx-auto grid max-w-6xl gap-8 rounded-sm border border-[#cad5ea] bg-white px-4 py-8 shadow-sm sm:px-6 md:grid-cols-2 lg:px-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#173969]">
            Contact
          </p>
          <h2 id="contact-heading" className="mt-2 border-b border-[#d5dff0] pb-4 text-2xl font-bold text-[#0e2142] sm:text-3xl">
            Request a Quote or Reserve Your Ride
          </h2>
          <p className="mt-5 text-sm leading-7 text-[#243b63]">
            Contact our dispatch team for account setup, charter planning, or
            immediate transportation assistance.
          </p>

          <ul className="mt-7 space-y-3 text-sm text-[#20395f]">
            <li>
              <span className="font-bold text-[#173969]">Toll Free:</span>{" "}
              <a href="tel:+18777425844" className="transition hover:text-[#0f2a52]">
                1-877-PICK-THG (1-877-742-5844)
              </a>
            </li>
            <li>
              <span className="font-bold text-[#173969]">Fax:</span> 1-610-793-9379
            </li>
            <li>
              <span className="font-bold text-[#173969]">Email:</span>{" "}
              <a
                href="mailto:THGTransport01@aol.com"
                className="transition hover:text-[#0f2a52]"
              >
                THGTransport01@aol.com
              </a>
            </li>
            <li>
              <span className="font-bold text-[#173969]">Mailing Address:</span> PO Box 217,
              Pocopson, PA 19366
            </li>
            <li>
              <span className="font-bold text-[#173969]">Service Area:</span> Delaware Valley,
              regional USA, and Canada
            </li>
          </ul>
        </div>

        <form className="rounded-sm border border-[#d7e0ef] bg-[#fbfdff] p-5">
          <div className="space-y-5">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-semibold text-[#10284f]">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                className="w-full rounded-sm border border-[#bfccdf] bg-white px-4 py-3 text-sm text-[#10284f] placeholder:text-[#6c7fa0] focus:border-[#1f4a86] focus:outline-none"
                placeholder="Your full name"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold text-[#10284f]">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                className="w-full rounded-sm border border-[#bfccdf] bg-white px-4 py-3 text-sm text-[#10284f] placeholder:text-[#6c7fa0] focus:border-[#1f4a86] focus:outline-none"
                placeholder="you@example.com"
                required
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-semibold text-[#10284f]">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="5"
                className="w-full rounded-sm border border-[#bfccdf] bg-white px-4 py-3 text-sm text-[#10284f] placeholder:text-[#6c7fa0] focus:border-[#1f4a86] focus:outline-none"
                placeholder="Tell us about your trip details..."
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-6 w-full rounded-sm bg-[#1f4a86] px-5 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-[#173969]"
          >
            Send Request
          </button>
        </form>
      </div>
    </section>
  );
}
