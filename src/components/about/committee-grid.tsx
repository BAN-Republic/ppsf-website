import Image from "next/image";

type CommitteeMember = {
  name: string;
  role: string;
  tenure: string;
  photo?: string;
  badge?: "President" | "From inception";
};

const roster: CommitteeMember[] = [
  { name: "Shalindra Fernando", role: "CEO, CT Land Development PLC", tenure: "Member ~10 years", photo: "committee-1.jpg" },
  { name: "Kokilani Rodrigo", role: "Accountant by profession", tenure: "Member since 1997", photo: "committee-2.jpg" },
  { name: "Shanik de Silva", role: "Managing Director, Water Mart Systems (Pvt) Ltd", tenure: "Member since 2006", photo: "committee-3.jpg", badge: "President" },
  { name: "Shanela Peries", role: "Retired Corporate Banker & Chartered Accountant", tenure: "Member since 2010", photo: "committee-4.jpg" },
  { name: "Geraldine de Silva Wijeyeratne", role: "Former Lecturer & French Teacher · Univ. of Kelaniya", tenure: "25+ years", photo: "committee-5.jpg" },
  { name: "Sriyan de Silva Wijeyeratne", role: "Conservationist, Corporate Director & Social Catalyst", tenure: "25+ years", photo: "committee-6.jpg" },
  { name: "Chrisantha Perera", role: "Managing Director, Ceyem Commodities (Pvt) Ltd", tenure: "Member ~10 years", photo: "committee-7.jpg" },
  { name: "Rohan Cooray", role: "Attorney-at-Law · 57+ years of practice, Kalutara", tenure: "From inception", photo: "committee-8.jpg", badge: "From inception" },
  { name: "Sharma Cooray", role: "Homemaker", tenure: "From inception", photo: "committee-9.jpg", badge: "From inception" },
  { name: "Soundrie Alles", role: "Pre-school & Music Teacher for 30 years", tenure: "30 years", photo: "committee-10.jpg" },
  { name: "Russell de Rosayro", role: "Retired Industrialist", tenure: "30+ years", photo: "committee-11.jpg" },
  { name: "Hyacinth de Rosayro", role: "Realtor & Homemaker", tenure: "30 years", photo: "committee-12.jpg" },
  { name: "Gemunu Rodrigo", role: "Managing Director, Feeder Agencies Lanka (Pvt) Ltd", tenure: "Member since 1995", photo: "committee-13.jpg" },
  { name: "Anthony R. Alles (Tony)", role: "Managing Director, Cold Storage (Lanka) Ltd", tenure: "Joined 1981", photo: "committee-14.jpg", badge: "From inception" },
  { name: "Shernal De Silva", role: "Managing Director, Quadrant (Pvt) Ltd", tenure: "Member since 2006", photo: "committee-15.jpg" },
  { name: "Devinda De Silva", role: "Director, Agro Properties & Investments Ltd · Rockland Group", tenure: "18+ years", photo: "committee-16.jpg" },
  { name: "Anushka de S. Wijeyeratne", role: "Management Accountant · Programme & Grants Manager, SIPL", tenure: "Member since 2006", photo: "committee-17.jpg" },
  { name: "Malkanthi Perera", role: "Director, Ceyem Commodities (Pvt) Ltd", tenure: "10 years", photo: "committee-18.jpg" },
  { name: "Priyanka Holsinger", role: "Freelance Creative Writer · former Creative Director", tenure: "3 years", photo: "committee-19.jpg" },
  { name: "Michael Holsinger", role: "Newly retired advertising professional (media)", tenure: "3 years", photo: "committee-20.jpg" },
  { name: "“A Pioneer Member”", role: "Chairman, Rockland Distilleries (Pvt) Ltd", tenure: "Pioneer member", photo: "committee-21.jpg" },
  { name: "Sanith", role: "Director & CEO, The Climate & Conservation Consortium · Attorney-at-Law", tenure: "Member", photo: "committee-22.jpg" },
  { name: "Ashuntha de S. Wijeyeratne", role: "Speech & Drama Teacher · ATCL, ALAM", tenure: "20+ years", photo: "committee-23.jpg" },
  { name: "Nishalie Fernandopulle", role: "Clinical Psychologist", tenure: "Member", photo: "committee-24.jpg" },
  { name: "Quintus", role: "Founding member", tenure: "Details to follow" },
  { name: "Nihal", role: "Founding member", tenure: "Details to follow" },
  { name: "Carl", role: "Founding member", tenure: "Details to follow" },
];

export function CommitteeGrid() {
  return (
    <section className="px-[6%] py-20 lg:py-28">
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow mb-4">The people who run it</p>
        <h2 className="text-3xl leading-tight text-ink sm:text-4xl">
          The committee <em className="serif-italic text-gold-deep">today.</em>
        </h2>
        <p className="mt-5 text-lg leading-8 text-ink-2">
          The Fund is run entirely by volunteers &mdash; professionals, retirees and friends who
          give their time at their own expense. Several are children of the original members;
          others have walked with the Fund since its very inception in 1979.
        </p>
      </div>

      <div className="mx-auto mt-14 grid max-w-6xl grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-4">
        {roster.map((member) => (
          <article key={member.name}>
            {member.photo ? (
              <div className="relative aspect-square w-full overflow-hidden bg-cream-3">
                <Image
                  src={`/assets/${member.photo}`}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
                {member.badge && (
                  <span
                    className={`mono absolute left-3 top-3 px-2.5 py-1 ${
                      member.badge === "President"
                        ? "bg-gold text-green"
                        : "bg-green text-cream"
                    }`}
                  >
                    {member.badge}
                  </span>
                )}
              </div>
            ) : (
              <div className="photo-pending relative aspect-square w-full">
                <span className="photo-pending-label">Photo to follow</span>
              </div>
            )}
            <h3 className="mt-4 text-base font-medium text-ink">{member.name}</h3>
            <p className="mt-1 text-sm leading-5 text-ink-2">{member.role}</p>
            <p className="mono mt-1.5 text-ink-3">{member.tenure}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
