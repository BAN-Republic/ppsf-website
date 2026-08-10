"use client";

import { useState } from "react";

const roleOptions = [
  "Prospective student",
  "Current scholar",
  "Alumnus / alumna",
  "Parent or guardian",
  "Donor or partner",
  "Other",
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset();
  }

  return (
    <div className="relative overflow-hidden bg-cream-4 p-8 sm:p-10">
      <span
        className="watermark-onlight watermark select-none text-[260px] sm:text-[320px]"
        style={{ right: "-6%", bottom: "-18%" }}
        aria-hidden
      >
        ?
      </span>

      <div className="relative">
        <h3 className="text-2xl text-ink">Or send a message</h3>
        <p className="mt-3 max-w-md text-sm leading-6 text-ink-2">
          Not sure which channel fits? Write to us here and we&rsquo;ll route it to
          the right person. Every message is read by a human, not a bot.
        </p>

        {submitted ? (
          <p className="mt-8 border border-hair bg-cream p-5 text-sm leading-7 text-ink-2">
            Thank you — we will be in touch shortly.
          </p>
        ) : (
          <form className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2" onSubmit={handleSubmit}>
            <label className="block">
              <span className="mono mb-2 block text-ink-3">Full name</span>
              <input
                type="text"
                name="name"
                required
                placeholder="Your name"
                className="w-full border border-hair bg-cream px-4 py-3 text-sm outline-none focus:border-green"
              />
            </label>

            <label className="block">
              <span className="mono mb-2 block text-ink-3">Email address</span>
              <input
                type="email"
                name="email"
                required
                placeholder="you@example.com"
                className="w-full border border-hair bg-cream px-4 py-3 text-sm outline-none focus:border-green"
              />
            </label>

            <label className="block sm:col-span-2">
              <span className="mono mb-2 block text-ink-3">I am a …</span>
              <select
                name="role"
                defaultValue=""
                className="w-full border border-hair bg-cream px-4 py-3 text-sm outline-none focus:border-green"
              >
                <option value="" disabled>
                  Select one
                </option>
                {roleOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="block sm:col-span-2">
              <span className="mono mb-2 block text-ink-3">Subject</span>
              <input
                type="text"
                name="subject"
                required
                placeholder="A short topic"
                className="w-full border border-hair bg-cream px-4 py-3 text-sm outline-none focus:border-green"
              />
            </label>

            <label className="block sm:col-span-2">
              <span className="mono mb-2 block text-ink-3">Your message</span>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Tell us what you need, in as much or as little detail as you like."
                className="w-full resize-none border border-hair bg-cream px-4 py-3 text-sm outline-none focus:border-green"
              />
            </label>

            <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
              <button type="submit" className="btn btn-primary">
                Send message <span className="arrow">→</span>
              </button>
              <p className="text-xs text-ink-3">
                We&rsquo;ll only use your details to reply. Nothing shared, nothing
                sold.
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
