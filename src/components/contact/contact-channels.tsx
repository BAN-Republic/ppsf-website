type Channel = {
  number: string;
  label: string;
  heading: string;
  description: string;
  value: string;
  meta: string;
};

const channels: Channel[] = [
  {
    number: "01",
    label: "Students",
    heading: "Applications & eligibility",
    description:
      "Questions about your application, required documents, or whether your programme qualifies.",
    value: "students@ppsf.lk",
    meta: "reply within 2 working days",
  },
  {
    number: "02",
    label: "Scholars",
    heading: "Current scholars & alumni",
    description:
      "For disbursement, mentor matching, academic check-ins, or community events.",
    value: "scholars@ppsf.lk",
    meta: "Kumari Jayawardena, Scholar Liaison",
  },
  {
    number: "03",
    label: "Donors",
    heading: "Donors & partnerships",
    description:
      "Setting up a named scholarship, legacy giving, or our annual letter to friends of the Fund.",
    value: "donors@ppsf.lk",
    meta: "Dr. Ashan Liyanage, Treasurer",
  },
  {
    number: "04",
    label: "Phone",
    heading: "Speak with the office",
    description:
      "Monday to Friday, 9:30am – 4:30pm Colombo time. Sinhala, Tamil and English spoken.",
    value: "+94 11 258 4470",
    meta: "WhatsApp also available",
  },
];

function isEmail(value: string) {
  return value.includes("@");
}

export function ContactChannels() {
  return (
    <div>
      <p className="eyebrow mb-4">Reach us directly</p>
      <div className="border-t border-hair">
        {channels.map((channel) => (
          <div
            key={channel.number}
            className="grid grid-cols-1 gap-3 border-b border-hair py-7 sm:grid-cols-[auto_1fr] sm:gap-6"
          >
            <div className="flex items-start gap-4 sm:flex-col sm:items-start sm:gap-2">
              <span className="mono text-gold-deep">{channel.number}</span>
              <span className="mono text-ink-3">{channel.label}</span>
            </div>
            <div>
              <h3 className="text-xl text-ink">{channel.heading}</h3>
              <p className="mt-2 max-w-md text-sm leading-6 text-ink-2">
                {channel.description}
              </p>
              <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                {isEmail(channel.value) ? (
                  <a
                    href={`mailto:${channel.value}`}
                    className="font-serif text-lg text-green hover:text-gold-deep"
                  >
                    {channel.value}
                  </a>
                ) : (
                  <a
                    href={`tel:${channel.value.replace(/\s+/g, "")}`}
                    className="font-serif text-lg text-green hover:text-gold-deep"
                  >
                    {channel.value}
                  </a>
                )}
                <span className="mono text-ink-3">{channel.meta}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
