"use client";

export default function ContactForm() {
  return (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        alert(
          "Form submission is a placeholder. Hook this up to your email or backend when ready."
        );
      }}
    >
      <div>
        <label className="block text-xs mb-1">Name</label>
        <input
          type="text"
          className="w-full rounded-md bg-background border border-surface/80 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-precisionBlue"
          required
        />
      </div>

      <div>
        <label className="block text-xs mb-1">Email</label>
        <input
          type="email"
          className="w-full rounded-md bg-background border border-surface/80 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-precisionBlue"
          required
        />
      </div>

      <div>
        <label className="block text-xs mb-1">
          Brief description of your issue
        </label>
        <textarea
          rows={4}
          className="w-full rounded-md bg-background border border-surface/80 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-precisionBlue"
          required
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-md bg-precisionBlue text-sm font-medium py-2 hover:bg-precisionBlue/90"
      >
        Submit (placeholder)
      </button>

      <p className="text-[11px] text-steelGray mt-1">
        This form currently shows a demo alert. Replace with an API route,
        Formspree, or your preferred email integration.
      </p>
    </form>
  );
}
