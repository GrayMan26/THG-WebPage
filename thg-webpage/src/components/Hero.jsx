import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[76vh] items-center justify-center overflow-hidden pt-32"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="https://images.unsplash.com/photo-1621285853634-713b8dd6f3c5?auto=format&fit=crop&w=1920&q=80"
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#061127]/85 via-[#0f2750]/65 to-[#173969]/65" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl rounded-md border border-white/30 bg-black/35 p-6 text-center shadow-2xl backdrop-blur-[1px] sm:p-10">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-amber-300 sm:text-sm">
          Welcome to THG Transport, Inc.
          </p>
          <h1
            id="hero-heading"
            className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
          >
            Complete Ground Transportation for Corporate and Personal Travel
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm text-white/95 sm:text-lg">
            Sedan, limousine, shuttle bus, executive and deluxe motorcoach
            service across the Delaware Valley, USA, and Canada.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="#contact"
              className="rounded-sm bg-amber-400 px-7 py-3 text-sm font-bold uppercase tracking-wide text-black transition hover:bg-amber-300"
            >
              Request Free Quote
            </Link>
            <Link
              href="#fleet"
              className="rounded-sm border border-white/50 px-7 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:border-amber-300 hover:text-amber-200"
            >
              View Fleet
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
