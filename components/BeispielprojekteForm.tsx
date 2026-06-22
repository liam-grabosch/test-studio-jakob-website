"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "done" | "error";

export function BeispielprojekteForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("https://submit-form.com/CQ54HXvEJ", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("done");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <p className="mt-8 font-medium text-white">
        Danke! Wir haben deine Kontaktdaten erhalten und senden dir in Kürze
        weitere Beispielprojekte zu.
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
    >
      <input
        name="Name"
        placeholder="Name"
        required
        className="min-w-[12rem] flex-1 rounded-[.4rem] border border-[var(--outline-box)] bg-[var(--brand-black)] px-4 py-3 text-white placeholder:text-[var(--secondary-grey)] focus:border-white focus:outline-none"
      />
      <input
        name="E-Mail"
        type="email"
        placeholder="E-Mail"
        required
        className="min-w-[12rem] flex-1 rounded-[.4rem] border border-[var(--outline-box)] bg-[var(--brand-black)] px-4 py-3 text-white placeholder:text-[var(--secondary-grey)] focus:border-white focus:outline-none"
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-[.4rem] border-[1.8px] border-white bg-white px-6 py-3 font-semibold text-[var(--brand-black)] transition hover:bg-[#eee] disabled:opacity-60"
      >
        {status === "sending"
          ? "Bitte warten…"
          : "Weitere Beispielprojekte erhalten"}
      </button>
      {status === "error" && (
        <p className="w-full text-sm text-red-400">
          Es gab einen Fehler. Bitte versuche es erneut.
        </p>
      )}
    </form>
  );
}
