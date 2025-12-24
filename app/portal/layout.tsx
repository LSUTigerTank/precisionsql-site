import SiteFooter from "@/components/SiteFooter";
import BrandMark from "@/components/BrandMark";

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-gray-100 flex flex-col">
      <header className="border-b border-surface/60 bg-background/80 backdrop-blur">
        <div className="container flex items-center justify-between py-4">
          <a href="/" className="hover:opacity-95">
            <BrandMark subtitle="Client Portal" />
          </a>

          <div className="flex items-center gap-2">
            <a
              href="/"
              className="text-xs md:text-sm px-3 py-2 rounded-md border border-surface text-gray-200 hover:border-precisionBlue/70 hover:text-white transition"
            >
              Back to Site
            </a>
            <a
              href="/portal/request"
              className="text-xs md:text-sm px-3 py-2 rounded-md border border-precisionBlue text-precisionBlue hover:bg-precisionBlue hover:text-white transition"
            >
              New Request
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <div className="container py-10 md:py-16">{children}</div>
      </main>

      <SiteFooter rightText="Portal (placeholder)" />
    </div>
  );
}
