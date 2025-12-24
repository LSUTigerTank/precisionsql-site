import PortalAuthGate from "@/components/auth/PortalAuthGate";

export default function PortalHome() {
  return (
    <PortalAuthGate>
      <h1 className="text-2xl md:text-3xl font-semibold mb-2">Client Portal</h1>
      <p className="text-sm text-gray-300 mb-8 max-w-2xl">
        This portal is a placeholder for upcoming features (ticket intake, file
        exchange, status updates, and engagement notes). For now it provides a
        private landing page with a simple auth gate.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-surface rounded-lg border border-surface/80 p-5">
          <h2 className="text-base font-semibold mb-2">Quick Actions</h2>
          <div className="flex flex-col gap-3">
            <a
              href="/portal/request"
              className="rounded-md bg-precisionBlue px-4 py-2 text-sm font-medium hover:bg-precisionBlue/90"
            >
              Submit a new request
            </a>
            <a
              href="/#contact"
              className="rounded-md border border-surface px-4 py-2 text-sm text-gray-200 hover:border-precisionBlue/70 hover:text-white"
            >
              Email / Contact options
            </a>
          </div>
        </div>

        <div className="bg-surface rounded-lg border border-surface/80 p-5">
          <h2 className="text-base font-semibold mb-2">Coming soon</h2>
          <ul className="text-sm text-gray-300 space-y-2">
            <li>- Secure login (Microsoft / Google / magic link)</li>
            <li>- Upload diagnostics and screenshots</li>
            <li>- Engagement timeline + notes</li>
            <li>- Invoice / statement access</li>
          </ul>
          <p className="mt-4 text-xs text-steelGray">
            Next step: swap the placeholder gate with Auth.js / NextAuth and
            store requests in a database (or forward to a ticketing system).
          </p>
        </div>
      </div>
    </PortalAuthGate>
  );
}
