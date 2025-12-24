import BrandMark from "@/components/BrandMark";

export default function SiteHeader({ showNav = true }: { showNav?: boolean }) {
  return (
    <header className="border-b border-surface/60 bg-background/80 backdrop-blur">
      <div className="container flex items-center justify-between py-4">
        <a href="/" className="hover:opacity-95">
          <BrandMark />
        </a>

        {showNav ? (
          <nav className="hidden md:flex gap-6 text-sm text-gray-300">
            <a href="/#services" className="hover:text-white">
              Services
            </a>
            <a href="/#packages" className="hover:text-white">
              Packages
            </a>
            <a href="/#about" className="hover:text-white">
              About
            </a>
            <a href="/#contact" className="hover:text-white">
              Contact
            </a>
          </nav>
        ) : (
          <div />
        )}

        <div className="flex items-center gap-2">
          <a
            href="/portal"
            className="text-xs md:text-sm px-3 py-2 rounded-md border border-surface text-gray-200 hover:border-precisionBlue/70 hover:text-white transition"
          >
            Portal
          </a>
          <a
            href="/#contact"
            className="text-xs md:text-sm px-3 py-2 rounded-md border border-precisionBlue text-precisionBlue hover:bg-precisionBlue hover:text-white transition"
          >
            Request Help
          </a>
        </div>
      </div>
    </header>
  );
}
