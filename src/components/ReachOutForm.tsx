"use client";

import { FormEvent, useState } from "react";

type ContactFormState = {
  name: string;
  email: string;
  phone: string;
  query: string;
};

const initialFormState: ContactFormState = {
  name: "",
  email: "",
  phone: "",
  query: "",
};

export default function ReachOutForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [form, setForm] = useState<ContactFormState>(initialFormState);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatusMessage("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as { message?: string };

      if (!response.ok) {
        setStatusMessage(payload.message ?? "Something went wrong.");
        return;
      }

      setStatusMessage(payload.message ?? "Submitted successfully.");
      setForm(initialFormState);
    } catch {
      setStatusMessage("Network issue. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="rounded-3xl border border-amber-300/30 bg-amber-500/10 p-8 md:p-10">
      <h2 className="text-3xl font-extrabold">Let&apos;s build something</h2>
      <p className="mt-3 max-w-3xl text-amber-50">
        Have a project in mind? Hit the button below and share what you want to
        build. I&apos;ll get back with ideas and execution options.
      </p>

      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        className="mt-6 rounded-full border border-amber-200/60 bg-amber-400/20 px-6 py-3 text-sm font-semibold text-amber-50 transition hover:bg-amber-400/35"
      >
        {isOpen ? "Hide contact form" : "Reach out"}
      </button>

      {isOpen ? (
        <form onSubmit={handleSubmit} className="mt-8 grid gap-4">
          <label className="text-sm font-semibold text-amber-100">
            Name *
            <input
              required
              value={form.name}
              onChange={(event) =>
                setForm((previous) => ({ ...previous, name: event.target.value }))
              }
              className="mt-2 w-full rounded-lg border border-amber-200/40 bg-black/25 px-4 py-3 text-white outline-none ring-0 placeholder:text-amber-100/70 focus:border-amber-200"
              placeholder="Your name"
            />
          </label>

          <label className="text-sm font-semibold text-amber-100">
            Email *
            <input
              type="email"
              required
              value={form.email}
              onChange={(event) =>
                setForm((previous) => ({ ...previous, email: event.target.value }))
              }
              className="mt-2 w-full rounded-lg border border-amber-200/40 bg-black/25 px-4 py-3 text-white outline-none ring-0 placeholder:text-amber-100/70 focus:border-amber-200"
              placeholder="you@example.com"
            />
          </label>

          <label className="text-sm font-semibold text-amber-100">
            Phone (optional)
            <input
              value={form.phone}
              onChange={(event) =>
                setForm((previous) => ({ ...previous, phone: event.target.value }))
              }
              className="mt-2 w-full rounded-lg border border-amber-200/40 bg-black/25 px-4 py-3 text-white outline-none ring-0 placeholder:text-amber-100/70 focus:border-amber-200"
              placeholder="+1 555 123 4567"
            />
          </label>

          <label className="text-sm font-semibold text-amber-100">
            Query description *
            <textarea
              required
              value={form.query}
              onChange={(event) =>
                setForm((previous) => ({ ...previous, query: event.target.value }))
              }
              rows={5}
              className="mt-2 w-full rounded-lg border border-amber-200/40 bg-black/25 px-4 py-3 text-white outline-none ring-0 placeholder:text-amber-100/70 focus:border-amber-200"
              placeholder="Tell me what you want to build, improve, or automate."
            />
          </label>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 w-fit rounded-full border border-amber-200/60 bg-amber-500/30 px-6 py-3 text-sm font-bold text-amber-50 transition hover:bg-amber-500/45 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Submitting..." : "Submit"}
          </button>

          {statusMessage ? (
            <p className="text-sm font-medium text-amber-100">{statusMessage}</p>
          ) : null}
        </form>
      ) : null}
    </section>
  );
}
