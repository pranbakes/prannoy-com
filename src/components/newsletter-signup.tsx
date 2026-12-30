"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function NewsletterSignup() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const email = new FormData(form).get("email");

    setStatus("loading");
    setMessage(null);

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data: { ok: boolean; error?: string } = await res.json();

      if (data.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setMessage(data.error ?? "That didn't go through. Try again?");
      }
    } catch {
      setStatus("error");
      setMessage(
        "Couldn't reach the server just now. Check your connection and try again."
      );
    }
  }

  const pitch = (
    <>
      <h2 className="font-serif text-[26px] leading-[1.2] font-medium">
        The Full Loop, my newsletter
      </h2>
      <p className="mt-1 font-serif text-[19px] leading-[1.4] text-board-muted">
        One email a month on whether learning products work.
      </p>
    </>
  );

  if (status === "success") {
    return (
      <div>
        {pitch}
        <p role="status" className="mt-4 text-[16px] font-medium text-glow">
          You&apos;re in. Check your inbox to confirm.
        </p>
      </div>
    );
  }

  return (
    <div>
      {pitch}
      <form onSubmit={handleSubmit} className="mt-4 max-w-[440px]">
        <label htmlFor="bd-email" className="sr-only">
          Email address
        </label>
        <div className="flex flex-wrap gap-2">
          <input
            id="bd-email"
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            disabled={status === "loading"}
            className="h-[46px] min-w-0 flex-[1_1_200px] border border-mundu bg-mundu px-3.5 text-[16px] text-ink placeholder:text-muted disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="h-[46px] bg-glow px-5 text-[16px] font-medium text-ink hover:bg-mundu disabled:opacity-60"
          >
            {status === "loading" ? "sending" : "subscribe"}
          </button>
        </div>
        {status === "error" && (
          <p role="alert" className="mt-3 text-[16px] text-glow">
            {message}
          </p>
        )}
      </form>
    </div>
  );
}
