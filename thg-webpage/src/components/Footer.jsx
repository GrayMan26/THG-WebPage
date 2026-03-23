import Link from "next/link";

const links = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Fleet", href: "#fleet" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#1a355f] bg-[#0c1c3a] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <p className="text-xl font-bold tracking-wide text-white">
            THG <span className="text-amber-400">Transport</span>
          </p>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-4">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-white/85 transition hover:text-amber-300"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-white/20 pt-6 text-sm text-white/80 md:flex-row">
          <p>THGTransport01@aol.com | 1-877-PICK-THG</p>
          <p>Service Area: Delaware Valley, USA, and Canada</p>
        </div>

        <p className="text-xs text-white/70">Certified MSDC Minority Supplier Development Council DE/PA/NJ</p>
        <p className="text-xs text-white/60">{new Date().getFullYear()} THG Transport. All rights reserved.</p>
      </div>
    </footer>
  );
}
