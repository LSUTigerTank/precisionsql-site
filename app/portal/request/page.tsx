"use client";

import { useState } from "react";
import PortalAuthGate from "@/components/auth/PortalAuthGate";

type Status = "idle" | "submitting" | "success" | "error";

export default function PortalRequest() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError("");

    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      company: String(fd.get("company") ?? ""),
      urgency: String(fd.get("urgency") ?? "Normal"),
      summary: String(fd.get("summary") ?? ""),
      details: String(fd.get("details") ?? "")
    };

    try {
      const res = await fetch("/api/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Request failed");
      }

      setStatus("success");
      (e.target as HTMLFormElement).reset();
    } catch (err: any) {
      setStatus("error");
      setError(err?.message ?? "Request failed");
    }
  }

  return (
    <PortalAuthGate>
      <h1 className="text-2xl md:text-3xl font-semibold mb-2">New Request</h1>
      <p className="text-sm text-gray-300 mb-6 max-w-2xl">
        Submit an intake request for assistance. This is wired to a placeholder
        API endpoint (no email delivery yet) so you can validate the flow. When
        ready, we’ll connect it to email, Freshdesk/Zoho, or a database.
      </p>

      <div className="grid lg:grid-cols-[2fr,1fr] gap-6 items-start">
        <div className="bg-surface rounded-lg border border-surface/80 p-5">
          <form className="space-y-4" onSubmit={onSubmit}>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs mb-1">Name</label>
                <input
                  name="name"
                  required
                  className="w-full rounded-md bg-background border border-surface/80 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-precisionBlue"
                />
              </div>
              <div>
                <label className="block text-xs mb-1">Email</label>
                <input
                  name="email"
                  type="email"
                  required
                  className="w-full rounded-md bg-background border border-surface/80 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-precisionBlue"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs mb-1">Company (optional)</label>
                <input
                  name="company"
                  className="w-full rounded-md bg-background border border-surface/80 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-precisionBlue"
                />
              </div>
              <div>
                <label className="block text-xs mb-1">Urgency</label>
                <select
                  name="urgency"
                  defaultValue="Normal"
                  className="w-full rounded-md bg-background border border-surface/80 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-precisionBlue"
                >
                  <option>Low</option>
                  <option>Normal</option>
                  <option>High</option>
                  <option>Emergency</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs mb-1">Summary</label>
              <input
                name="summary"
                required
                placeholder="e.g., Query timeouts after recent deployment"
                className="w-full rounded-md bg-background border border-surface/80 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-precisionBlue"
              />
            </div>

            <div>
              <label className="block text-xs mb-1">Details</label>
              <textarea
                name="details"
                rows={6}
                required
                placeholder="Include environment details (SQL version, workload, error messages, recent changes, etc.)"
                className="w-full rounded-md bg-background border border-surface/80 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-precisionBlue"
              />
              <p className="mt-2 text-[11px] text-steelGray">
                Tip: include SQL Server version, database names, peak usage
                times, and whether the issue is new or recurring.
              </p>
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full rounded-md bg-precisionBlue text-sm font-medium py-2 hover:bg-precisionBlue/90 disabled:opacity-60"
            >
              {status === "submitting" ? "Submitting..." : "Submit Request"}
            </button>

            {status === "success" ? (
              <div className="text-sm text-green-300">
                Request submitted (placeholder). Next: wire to email/ticketing.
              </div>
            ) : null}

            {status === "error" ? (
              <div className="text-sm text-red-300">
                Error: {error || "Unable to submit"}
              </div>
            ) : null}
          </form>
        </div>

        <div className="bg-surface rounded-lg border border-surface/80 p-5">
          <h2 className="text-base font-semibold mb-2">What happens next?</h2>
          <ul className="text-sm text-gray-300 space-y-2">
            <li>- You’ll receive a response with proposed next steps.</li>
            <li>- If urgent, pick Emergency and email directly.</li>
            <li>- We can convert this into a real ticketing workflow.</li>
          </ul>
          <div className="mt-5 border-t border-surface/80 pt-4 text-sm">
            <p className="text-gray-300">
              Direct email:
              <a
                className="ml-2 text-precisionBlue hover:underline"
                href="mailto:james@PrecisionSQL.com"
              >
                james@PrecisionSQL.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </PortalAuthGate>
  );
}
