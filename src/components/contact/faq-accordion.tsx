"use client";

import { useState } from "react";

type FaqItem = {
  question: string;
  answer: string;
};

const faqs: FaqItem[] = [
  {
    question: "I missed the deadline by a few days — can I still apply?",
    answer:
      "We keep deadlines firm out of fairness to everyone else who met them, but please write to us anyway. If there's a genuine reason — illness, a delayed transcript, a family emergency — the committee reviews late cases on a discretionary basis.",
  },
  {
    question: "I uploaded the wrong document. Can I replace it?",
    answer:
      "Yes. Email students@ppsf.lk with your application reference and the corrected file attached. We'll swap it in the record before review, provided you write before the stated review window closes.",
  },
  {
    question: "My household income is borderline — is it worth applying?",
    answer:
      "Please apply. The published threshold is a guide, not a hard cut-off. The committee weighs circumstances as a whole — siblings in school, medical costs, a recent change in family income. Tell us the full picture in your statement.",
  },
  {
    question: "Do you support students studying abroad?",
    answer:
      "Historically we've focused on students at Sri Lankan universities. We occasionally co-fund students admitted to partner institutions overseas, provided there's a plan to return. Write to us before applying so we can tell you which programmes qualify.",
  },
  {
    question: "How do you handle my personal information?",
    answer:
      "Your documents are reviewed only by the selection committee and the office. We do not share anything with donors or the public, and files are retained for five years after your application closes, then securely destroyed.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="px-[6%] py-20">
      <div className="mb-10 max-w-2xl">
        <h2 className="text-3xl text-ink sm:text-4xl">
          Commonly <em className="serif-italic text-gold-deep">asked</em>
        </h2>
        <p className="mt-4 leading-7 text-ink-2">
          The same few questions come up every cycle. If yours isn&rsquo;t here,
          please write — we&rsquo;d rather answer it once and add it than leave you
          guessing.
        </p>
      </div>

      <div className="mx-auto max-w-3xl border-t border-hair">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={faq.question} className="border-b border-hair">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className="text-lg text-ink sm:text-xl">{faq.question}</span>
                <span
                  className={`mono flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-hair text-base text-gold-deep transition-transform duration-300 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                  aria-hidden
                >
                  +
                </span>
              </button>
              <div
                className="grid overflow-hidden transition-[grid-template-rows] duration-300 ease-out"
                style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
              >
                <div className="min-h-0 overflow-hidden">
                  <p className="max-w-2xl pb-6 text-sm leading-7 text-ink-2">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
