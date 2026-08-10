import { OfficeMap } from "@/components/contact/office-map";

const details = [
  {
    label: "Address",
    value: "14/3 Bagatalle Road",
    meta: "Colombo 03, Sri Lanka",
  },
  {
    label: "Office hours",
    value: "Mon – Fri · 9:30am to 4:30pm",
    meta: "Closed for poya and public holidays",
  },
  {
    label: "By appointment",
    value: "Saturdays, 10am to 1pm",
    meta: "Please email to arrange a time",
  },
  {
    label: "Nearest",
    value: "Kollupitiya railway station",
    meta: "≈ 10 minutes on foot",
  },
];

export function VisitOffice() {
  return (
    <section className="bg-cream-2 px-[6%] py-20">
      <div className="mb-10 max-w-2xl">
        <h2 className="text-3xl text-ink sm:text-4xl">
          Or <em className="serif-italic text-gold-deep">stop by</em> the office.
        </h2>
        <p className="mt-4 leading-7 text-ink-2">
          We keep small, quiet office hours at our Colombo premises. If
          you&rsquo;d prefer to bring documents in person, or would simply rather
          have a conversation across a desk than through a screen, you are
          welcome.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="border-t border-hair">
          {details.map((detail) => (
            <div key={detail.label} className="flex gap-6 border-b border-hair py-6">
              <span className="mono w-32 shrink-0 text-ink-3">{detail.label}</span>
              <div>
                <p className="text-ink">{detail.value}</p>
                <p className="mt-1 text-sm text-ink-2">{detail.meta}</p>
              </div>
            </div>
          ))}
        </div>

        <OfficeMap />
      </div>
    </section>
  );
}
