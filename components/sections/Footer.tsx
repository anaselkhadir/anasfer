export default function Footer() {
  return (
    <footer className="border-t hairline px-5 py-12 md:px-12">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <p className="display text-2xl text-bone">Anas Fer</p>
          <p className="mt-2 max-w-[38ch] text-[13px] leading-relaxed text-steel">
            Premium metallic structures, engineered and built in Casablanca.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3">
          {[
            ["Expertise", "#expertise"],
            ["Projects", "#projects"],
            ["About", "#about"],
            ["Contact", "#contact"],
          ].map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-[12px] uppercase tracking-[0.16em] text-steel transition-colors hover:text-bone"
            >
              {label}
            </a>
          ))}
        </nav>
        <p className="text-[12px] text-steel/70">
          © {new Date().getFullYear()} ANAS FER · Casablanca
        </p>
      </div>
    </footer>
  );
}
