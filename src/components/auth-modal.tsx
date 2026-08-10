"use client";

import { useState } from "react";
import { useAuthModal } from "@/components/auth-modal-context";

export function AuthModal() {
  const { isOpen, tab, setTab, close } = useAuthModal();
  const [submitted, setSubmitted] = useState<"login" | "register" | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (which: "login" | "register") => (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(which);
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-ink/60 p-4"
      onClick={close}
    >
      <div
        className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-sm bg-cream shadow-[0_30px_80px_rgba(0,0,0,0.4)] md:grid-cols-[1fr_1.2fr]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={close}
          className="absolute right-4 top-4 z-10 text-2xl leading-none text-cream/80 hover:text-gold md:text-ink-3 md:hover:text-green"
          aria-label="Close"
        >
          ×
        </button>

        <div className="relative hidden overflow-hidden bg-green p-10 text-cream md:flex md:flex-col md:justify-center">
          <span className="watermark select-none text-[220px]" style={{ right: "-10%", bottom: "-15%" }} aria-hidden>
            ✱
          </span>
          <p className="eyebrow on-dark mb-4">
            {tab === "login" ? "Welcome back" : "For PPSF members"}
          </p>
          <h3 className="mb-4 text-3xl">
            {tab === "login" ? (
              <>Member <em className="serif-italic text-gold">area.</em></>
            ) : (
              <>Join the <em className="serif-italic text-gold">circle</em> of stewards.</>
            )}
          </h3>
          <p className="text-sm leading-7 text-cream/75">
            {tab === "login"
              ? "Sign in with your registered name and ID number to access scholar updates, the donor ledger, and committee notes from the Hon. Secretary."
              : "Register your name and ID number to set up a member account. Once approved by the Hon. Secretary, you'll be able to view scholar updates, donor letters, and meeting notes."}
          </p>
          <p className="mono mt-8 text-cream/50">PPMSF · EST. 1979</p>
        </div>

        <div className="p-8 sm:p-10">
          <div className="mb-8 flex gap-6 border-b border-hair">
            {(["login", "register"] as const).map((t) => (
              <button
                key={t}
                onClick={() => {
                  setTab(t);
                  setSubmitted(null);
                }}
                className={`-mb-px border-b-2 pb-3 text-sm font-medium ${
                  tab === t ? "border-gold text-green" : "border-transparent text-ink-3"
                }`}
              >
                {t === "login" ? "Log in" : "Register"}
              </button>
            ))}
          </div>

          {submitted === tab ? (
            <p className="rounded-sm border border-hair bg-cream-2 p-5 text-sm leading-7 text-ink-2">
              {tab === "login"
                ? "Welcome back. Verifying your details with the Hon. Secretary's records…"
                : "Thank you. Your registration has been submitted to the Hon. Secretary for approval. You will receive confirmation by email."}
            </p>
          ) : tab === "login" ? (
            <form className="space-y-5" onSubmit={handleSubmit("login")}>
              <Field label="Full name" placeholder="As registered with the Fund" autoComplete="name" />
              <Field label="ID number" placeholder="National ID / Passport No." />
              <button type="submit" className="btn btn-primary w-full justify-center">
                Log in <span className="arrow">→</span>
              </button>
              <p className="text-xs text-ink-3">
                New to the Fund?{" "}
                <button type="button" onClick={() => setTab("register")} className="underline">
                  Register here
                </button>
                <br />
                Trouble signing in? Email{" "}
                <a href="mailto:fppmsf@gmail.com" className="underline">
                  fppmsf@gmail.com
                </a>
              </p>
            </form>
          ) : (
            <form className="space-y-5" onSubmit={handleSubmit("register")}>
              <Field label="Full name" placeholder="As you'd like to appear in our records" autoComplete="name" />
              <Field label="ID number" placeholder="National ID / Passport No." />
              <button type="submit" className="btn btn-primary w-full justify-center">
                Create member account <span className="arrow">→</span>
              </button>
              <p className="text-xs text-ink-3">
                Already registered?{" "}
                <button type="button" onClick={() => setTab("login")} className="underline">
                  Log in here
                </button>
                . Member accounts are reviewed and approved by the committee.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  placeholder,
  autoComplete,
}: {
  label: string;
  placeholder: string;
  autoComplete?: string;
}) {
  return (
    <label className="block">
      <span className="mono mb-2 block text-ink-3">{label}</span>
      <input
        type="text"
        required
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="w-full border border-hair bg-cream px-4 py-3 text-sm outline-none focus:border-green"
      />
    </label>
  );
}
