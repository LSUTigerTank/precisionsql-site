"use client";

import { useEffect, useMemo, useState } from "react";

const COOKIE_NAME = "psql_portal_auth";

function getCookie(name: string) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()!.split(";").shift();
  return undefined;
}

function setCookie(name: string, val: string, days = 7) {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(val)}; expires=${expires}; path=/; SameSite=Lax`;
}

function clearCookie(name: string) {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax`;
}

export default function PortalAuthGate({
  children
}: {
  children: React.ReactNode;
}) {
  const [ready, setReady] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [code, setCode] = useState("");

  useEffect(() => {
    const c = getCookie(COOKIE_NAME);
    setAuthed(Boolean(c));
    setReady(true);
  }, []);

  const hint = useMemo(
    () =>
      "This is a lightweight placeholder gate (cookie-based). Replace with Auth.js/NextAuth when ready.",
    []
  );

  if (!ready) {
    return (
      <div className="bg-surface rounded-lg border border-surface/80 p-5 text-sm text-gray-300">
        Loading portal…
      </div>
    );
  }

  if (!authed) {
    return (
      <div className="bg-surface rounded-lg border border-surface/80 p-5 text-sm">
        <h2 className="text-base font-semibold mb-2">Sign in</h2>
        <p className="text-sm text-gray-300 mb-4">
          Enter your portal access code to continue.
        </p>

        <form
          className="space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (code.trim().length === 0) return;
            setCookie(COOKIE_NAME, "1", 7);
            setAuthed(true);
          }}
        >
          <div>
            <label className="block text-xs mb-1">Access code</label>
            <input
              type="password"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full rounded-md bg-background border border-surface/80 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-precisionBlue"
              placeholder="(placeholder)"
            />
            <p className="mt-2 text-[11px] text-steelGray">{hint}</p>
          </div>

          <button
            type="submit"
            className="w-full rounded-md bg-precisionBlue text-sm font-medium py-2 hover:bg-precisionBlue/90"
          >
            Enter Portal
          </button>

          <button
            type="button"
            onClick={() => {
              clearCookie(COOKIE_NAME);
              setAuthed(false);
              setCode("");
            }}
            className="w-full rounded-md border border-surface text-sm py-2 text-gray-200 hover:border-precisionBlue/70 hover:text-white"
          >
            Clear session
          </button>
        </form>
      </div>
    );
  }

  return <>{children}</>;
}
