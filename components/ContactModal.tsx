"use client";

import { useEffect, useState, useCallback } from "react";

const OPEN_EVENT = "open-contact-modal";

/** Fire this from anywhere to open the contact modal. */
export function openContactModal() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

type Status = "idle" | "sending" | "done" | "error";

export function ContactModal() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onOpen = () => {
      setStatus("idle");
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  // Lock body scroll + close on Escape while open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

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

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Jetzt anfragen"
      className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center"
    >
      {/* overlay */}
      <button
        aria-label="Schließen"
        onClick={close}
        className="absolute inset-0 cursor-default bg-black/70 backdrop-blur-sm"
      />

      <div className="animate-[slideUp_0.4s_ease] relative z-10 max-h-[92vh] w-full max-w-[34rem] overflow-y-auto rounded-t-2xl bg-[var(--gradient-box-1)] p-8 ring-1 ring-[var(--outline-box)] sm:rounded-2xl sm:p-10">
        <button
          onClick={close}
          aria-label="Schließen"
          className="absolute right-5 top-5 text-white/70 transition hover:text-white"
        >
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden>
            <path
              d="M24.056 23.5L23.5 24.056a.787.787 0 0 1-1.111 0L16 17.667l-6.389 6.389a.787.787 0 0 1-1.111 0L7.944 23.5a.787.787 0 0 1 0-1.111L14.333 16 7.944 9.611a.787.787 0 0 1 0-1.111l.556-.556a.787.787 0 0 1 1.111 0L16 14.333l6.389-6.389a.787.787 0 0 1 1.111 0l.556.556a.787.787 0 0 1 0 1.111L17.667 16l6.389 6.389a.787.787 0 0 1 0 1.111Z"
              fill="currentColor"
            />
          </svg>
        </button>

        {status === "done" ? (
          <div className="py-10 text-center">
            <p className="text-2xl font-semibold">Danke!</p>
            <p className="mt-3 text-[var(--secondary-grey)]">
              Wir haben deine Kontaktdaten erhalten und melden uns innerhalb der
              nächsten 24 Stunden persönlich bei dir.
            </p>
          </div>
        ) : (
          <>
            <div className="mb-8 text-center">
              <p className="text-3xl font-semibold">Jetzt anfragen</p>
              <p className="mt-3 font-medium text-[var(--secondary-grey)]">
                Trage dich jetzt in das Formular ein und erhalte innerhalb der
                nächsten 24 Stunden eine persönliche Rückmeldung von uns.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <Input name="Name" placeholder="Dein vollständiger Name *" />
              <Input name="Unternehmen" placeholder="Unternehmensname *" />
              <Input
                name="E-Mail"
                type="email"
                placeholder="E-Mail Adresse *"
              />
              <Input name="Telefon" type="tel" placeholder="+49 123 456 78" />

              <label className="mb-1 mt-1 flex items-start gap-3 text-sm text-[var(--secondary-grey)]">
                <input
                  type="checkbox"
                  required
                  name="Datenschutz akzeptiert"
                  className="mt-0.5 h-4 w-4 shrink-0 accent-white"
                />
                <span>
                  Ich stimme der{" "}
                  <a href="/datenschutz" className="text-white underline">
                    Datenschutzerklärung
                  </a>{" "}
                  zu.
                </span>
              </label>

              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-2 rounded-[.4rem] border-[1.8px] border-white bg-white px-6 py-3 font-semibold text-[var(--brand-black)] transition hover:bg-[#eee] disabled:opacity-60"
              >
                {status === "sending" ? "Bitte warten…" : "Jetzt anfragen"}
              </button>

              {status === "error" && (
                <p className="text-center text-sm text-red-400">
                  Es gab einen Fehler. Bitte versuche es erneut.
                </p>
              )}
            </form>
          </>
        )}
      </div>

      <style>{`@keyframes slideUp{from{transform:translateY(100%);opacity:0}to{transform:translateY(0);opacity:1}}`}</style>
    </div>
  );
}

function Input({
  name,
  type = "text",
  placeholder,
}: {
  name: string;
  type?: string;
  placeholder: string;
}) {
  return (
    <input
      name={name}
      type={type}
      placeholder={placeholder}
      required
      className="w-full rounded-[.4rem] border border-[var(--outline-box)] bg-[var(--brand-black)] px-4 py-3 text-white placeholder:text-[var(--secondary-grey)] focus:border-white focus:outline-none"
    />
  );
}
