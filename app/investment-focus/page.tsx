import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Our Investment Focus: Sectors and Track Record",
  description: "We back founders and businesses across natural resources, luxury and marine, gaming and esports, commodities, financial services, technology and consumer brands, with 15 years of experience from start-up to listing and exit.",
};

const whatWeDo = [
  { title: "Founding and building", desc: "We set up and co-found companies, taking them from concept to operation." },
  { title: "Early-stage and growth investment", desc: "We invest in promising businesses, including family and friends rounds, and stay involved as long-term partners." },
  { title: "Strategic transactions", desc: "We take part in acquisitions, public listings and exits, drawing on direct experience of each stage." },
];

const sectors = [
  {
    title: "Natural Resources and Mining",
    tag: "Since 2010",
    lead: "We back exploration and resource development, working with early-stage projects at the point where proving a deposit and securing capital make the biggest difference.",
    body: "Our experience in this sector began in 2010, when we set up CMC Cameroon, an iron ore exploration company. It went on to complete a reverse takeover and list on London's AIM market as West African Minerals (WAFM), reaching a market capitalisation of about $300 million. That journey, from first concept to public listing, shapes how we support mining businesses today: with hands-on involvement, patient capital and a clear view of what each stage requires.",
  },
  {
    title: "Luxury and Marine",
    tag: "Since 2012",
    lead: "We invest in premium brands and yacht services, where heritage, craftsmanship and service quality create lasting value.",
    body: "Our experience in this sector includes the 2012 acquisition of Camper & Nicholsons, one of the most historic names in yachting. The brand was later sold to Fincantieri and Lai Sun Development, who invested in its next stage of growth. Having been part of that transaction, we understand what it takes to protect a legacy brand while building it for a new generation of owners and clients.",
  },
  {
    title: "Gaming and Esports",
    tag: "Since 2014",
    lead: "We support interactive entertainment and wagering technology, from esports platforms to studios building for a global audience.",
    body: "Our experience began in 2014 with an investment in Unikrn, the esports wagering platform, which was sold to Entain in 2022 as Entain moved into esports wagering. We have since backed Irreverent Labs in 2021 and co-founded Behaviol (Meta11), an Australia-based gaming company, in the same year. Having been involved from early investment through to a successful exit, we know how to help gaming businesses grow in a fast-moving, global market.",
  },
  {
    title: "Commodities",
    tag: "Since 2025",
    lead: "We take part in physical gold trading through a Luxembourg-based AMC structure, giving us exposure to a tangible, trusted asset with lasting global demand.",
    body: "In 2025, we invested in a gold trading business in the UAE, one of the world's leading hubs for the gold trade. The structure combines the strength of Dubai's trading market with the regulatory standing of a European platform. We focus on well-structured, transparent businesses where disciplined operations and clear governance matter as much as the asset itself.",
  },
  {
    title: "Financial and Advisory Services",
    tag: "Since 2023",
    lead: "We build and support middle-office and partnership businesses that give firms an operational backbone across borders.",
    body: "In 2023, we co-founded BBK Dubai in DMCC, which serves as the middle office of the UK-based BBK Partnership. Setting up in Dubai gave the partnership a regional base with strong connections across the Middle East, Africa and South Asia. We believe the best advisory businesses are supported by sound operations, clear processes and people who understand how to work across markets.",
  },
  {
    title: "Technology",
    tag: "Since 2025",
    lead: "We back early-stage and regional technology companies, particularly in emerging markets where local insight creates an edge.",
    body: "In 2025, we invested in a Sri Lankan technology company, and our earlier work in gaming and esports technology, including Unikrn, Irreverent Labs and Behaviol (Meta11), gives us a strong understanding of how software-led businesses scale. We look for capable founders with a clear product vision and disciplined execution, and we stay involved as long-term partners as the business grows.",
  },
  {
    title: "Consumer and Lifestyle",
    tag: "Since 2022",
    lead: "We invest in emerging brands and platforms that connect directly with customers and are built for growth.",
    body: "Our experience in this sector includes CPG Infinite in the Maldives, which we backed in 2022, Luthen in Australia, which we co-founded in 2025, and Exstill in Canada, where we joined the family and friends round in 2026. Working across three regions has shown us how strong brands are built: with a clear identity, a loyal customer base and the discipline to grow at the right pace. We look for founders with a distinctive product and a clear sense of who they are building for, and we stay involved as long-term partners.",
  },
];

const trackRecord = [
  { year: "2010", activity: "Set up CMC Cameroon, an iron ore exploration company. It completed a reverse takeover and listed on London's AIM market as West African Minerals (WAFM), reaching a market capitalisation of about $300 million." },
  { year: "2012", activity: "Part of the acquisition of Camper & Nicholsons, the historic yacht brand. It was later sold to Fincantieri and Lai Sun Development." },
  { year: "2014", activity: "Invested in Unikrn, the esports wagering platform, which was sold to Entain in 2022." },
  { year: "2021", activity: "Invested in Irreverent Labs." },
  { year: "2021", activity: "Co-founded Behaviol, an Australia-based gaming company (Meta11)." },
  { year: "2022", activity: "Invested in CPG Infinite, Maldives." },
  { year: "2023", activity: "Co-founded BBK Dubai in DMCC, serving as the middle office of the UK-based BBK Partnership." },
  { year: "2025", activity: "Invested in a gold trading business in the UAE, through a Luxembourg-based AMC." },
  { year: "2025", activity: "Co-founded Luthen, Australia." },
  { year: "2025", activity: "Invested in a Sri Lankan technology company." },
  { year: "2026", activity: "Invested in the family and friends round of Exstill, Canada." },
];

const regions = ["Africa", "Europe", "Middle East", "South Asia", "Australia", "North America"];

const faqs = [
  {
    q: "What kinds of businesses does SADE INVESTMENT consider?",
    a: "We focus on natural resources and mining, luxury and marine, gaming and esports, commodities, financial and advisory services, technology, and consumer and lifestyle businesses. We found and co-found companies, invest at early and growth stages, and take part in acquisitions, listings and exits.",
  },
  {
    q: "Is this website an offer to invest?",
    a: "No. This website is for information only. It is not an offer, invitation or solicitation, and it does not provide investment advice. Please read our Terms and Conditions.",
  },
  {
    q: "Can I send a proposal?",
    a: "You are welcome to start a conversation through our contact page. Please tell us briefly about your business and what you are looking for.",
  },
  {
    q: "Where is SADE INVESTMENT based?",
    a: "SADE INVESTMENTS HOLDING LIMITED is registered in the Abu Dhabi Global Market (ADGM), with its registered office on Al Reem Island, Abu Dhabi. See our offices page for details.",
  },
];

export default function InvestmentFocusPage() {
  return (
    <main className="bg-[#faf8f3] text-[#191c1d] font-sans antialiased">
      {/* Page Hero */}
      <section className="relative min-h-[65vh] flex items-center overflow-hidden">
        <Image src="/Dubai Skyline and Coastal Panorama.png" alt="" fill className="object-cover object-center" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-[#faf8f3] from-30% via-[#faf8f3]/85 via-50% to-transparent to-70%" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#faf8f3]/60 via-transparent to-[#faf8f3]/30" />
        <div className="relative z-10 w-full site-container pt-36 pb-16">
          <nav className="flex items-center gap-2 text-xs text-[#6b7280] mb-10">
            <Link href="/" className="hover:text-[#0d1740] transition-colors">Home</Link>
            <svg className="w-3 h-3 fill-current opacity-40" viewBox="0 0 20 20"><path fillRule="evenodd" clipRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" /></svg>
            <span className="text-[#0d1740] font-medium">Investment Focus</span>
          </nav>
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-[#c9a84c]" />
              <span className="text-[10px] font-bold tracking-widest text-[#c9a84c] uppercase">Investment Focus</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-[60px] font-bold text-[#0f1719] tracking-tight leading-[1.08] mb-6">
              Our Investment<br /><span className="text-[#c9a84c]">Focus</span>
            </h1>
            <p className="text-base text-[#4a5558] leading-relaxed">
              We back founders and businesses at the point where capital, operating experience and a global network can make the biggest difference. Over 15 years, our work has spanned natural resources, luxury marine, digital entertainment, financial services, commodities and technology, across Africa, Europe, the Middle East, South Asia, Australia and North America.
            </p>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-20 bg-[#faf8f3]">
        <div className="site-container">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f2ede0] border border-[#c9a84c]/30 text-xs font-semibold tracking-widest text-[#0d1740] uppercase mb-4">
              What we do
            </div>
            <h2 className="text-3xl sm:text-4xl font-medium text-[#0f1719] tracking-tight">From first concept to exit</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {whatWeDo.map((w, i) => (
              <div key={w.title} className={`rounded-3xl p-8 flex flex-col gap-6 min-h-[220px] transition-all duration-300 hover:-translate-y-0.5 ${i === 0 ? "bg-[#0d1740] hover:bg-[#1e2d6e]" : "bg-white shadow-sm hover:shadow-md"}`}>
                <span className={`text-[10px] font-mono tracking-widest uppercase ${i === 0 ? "text-[#c9a84c]/70" : "text-[#0d1740]/50"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="mt-auto">
                  <h3 className={`text-xl font-semibold mb-3 ${i === 0 ? "text-white" : "text-[#0f1719]"}`}>{w.title}</h3>
                  <p className={`text-sm leading-relaxed ${i === 0 ? "text-[#e8d4a0]/80" : "text-[#475569]"}`}>{w.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors of Interest */}
      <section className="py-20 bg-[#faf8f3] border-t border-neutral-200/80">
        <div className="site-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f2ede0] border border-[#c9a84c]/30 text-xs font-semibold tracking-widest text-[#0d1740] uppercase mb-4">
                Sectors of interest
              </div>
              <h2 className="text-3xl sm:text-4xl font-medium text-[#0f1719] tracking-tight">Where we invest</h2>
            </div>
            <p className="text-sm text-[#475569] leading-relaxed max-w-sm">
              Each sector is grounded in direct experience: businesses we have founded, backed, built and exited.
            </p>
          </div>
          <div className="space-y-4">
            {sectors.map((s, i) => (
              <article key={s.title} className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 transition-all duration-300 hover:shadow-md">
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-[10px] font-mono tracking-widest text-[#0d1740]/50 uppercase">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-[10px] px-2.5 py-1 rounded-full bg-[#f2ede0] text-[#8b6a14] font-semibold tracking-wide">{s.tag}</span>
                  </div>
                  <h3 className="text-2xl font-semibold text-[#0f1719] tracking-tight mb-3">{s.title}</h3>
                  <p className="text-sm text-[#0d1740] font-medium leading-relaxed">{s.lead}</p>
                </div>
                <p className="lg:col-span-8 text-sm text-[#475569] leading-relaxed lg:border-l lg:border-neutral-200/80 lg:pl-10 self-center">{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Track Record */}
      <section className="bg-[#0d1740] border-t border-white/10">
        <div className="site-container pt-20 pb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold tracking-widest text-[#c9a84c] uppercase mb-4">
                Track record
              </div>
              <h2 className="text-3xl sm:text-4xl font-medium text-white tracking-tight">15 years of building and backing</h2>
            </div>
            <p className="text-sm text-[#e8d4a0]/60 leading-relaxed max-w-sm">
              From start-up and listing to acquisition and exit, across six regions.
            </p>
          </div>
        </div>
        <div className="site-container pb-20">
          <ol className="border border-white/10 rounded-3xl overflow-hidden divide-y divide-white/10">
            {trackRecord.map((t, i) => (
              <li key={i} className="grid grid-cols-[72px_1fr] sm:grid-cols-[120px_1fr] gap-4 px-6 sm:px-8 py-5 transition-colors hover:bg-[#121f52]">
                <span className="text-lg sm:text-xl font-bold text-[#c9a84c] tabular-nums">{t.year}</span>
                <p className="text-sm text-[#e8d4a0]/80 leading-relaxed self-center">{t.activity}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-[#faf8f3] border-t border-neutral-200/80">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f2ede0] border border-[#c9a84c]/30 text-xs font-semibold tracking-widest text-[#0d1740] uppercase mb-6">
                Our approach
              </div>
              <h2 className="text-3xl sm:text-4xl font-medium text-[#0f1719] tracking-tight mb-5">Hands-on and patient</h2>
              <p className="text-base text-[#475569] leading-relaxed">
                We are hands-on and patient. We take board-level involvement where it adds value and look for founders with clear vision and disciplined execution. We have experience across the full cycle, from start-up and listing to acquisition and exit, and we use that experience to help each business grow and handle each transition well.
              </p>
            </div>
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-neutral-200/80 shadow-sm">
              <h3 className="text-sm font-semibold text-[#0f1719] mb-2">Where we have worked</h3>
              <p className="text-xs text-[#475569] leading-relaxed mb-6">Our investments and companies span six regions.</p>
              <div className="flex flex-wrap gap-2">
                {regions.map(r => (
                  <span key={r} className="px-3 py-1.5 rounded-full text-xs font-medium bg-[#faf8f3] border border-neutral-200/80 text-[#0f1719]">{r}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-[#faf8f3] border-t border-neutral-200/80">
        <div className="site-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-neutral-200 text-xs font-semibold tracking-widest text-[#0d1740] uppercase mb-4 shadow-sm">
                Frequently asked questions
              </div>
              <h2 className="text-3xl sm:text-4xl font-medium text-[#0f1719] tracking-tight">Common questions</h2>
            </div>
            <p className="text-sm text-[#475569] max-w-xs md:text-right">More questions? Reach us through the contact page.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {faqs.map((f, i) => (
              <div key={i} className="bg-white rounded-3xl p-8 shadow-sm flex flex-col gap-4 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5">
                <div className="flex items-start justify-between gap-4">
                  <span className="text-[10px] font-mono tracking-widest text-[#0d1740]/40 uppercase mt-0.5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-5xl font-bold text-[#0d1740]/[0.05] leading-none select-none -mt-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#0f1719] mb-2 leading-snug">{f.q}</h3>
                  <p className="text-sm text-[#475569] leading-relaxed">{f.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#faf8f3] border-t border-neutral-200/80">
        <div className="site-container text-center">
          <h2 className="text-3xl sm:text-4xl font-medium text-[#0f1719] tracking-tight mb-4">Have a proposal or partnership idea?</h2>
          <p className="text-sm text-[#475569] mb-8 max-w-lg mx-auto">We welcome a conversation. Tell us about your business and what you are looking for.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold bg-[linear-gradient(135deg,#8b6a14,#c9a84c,#e8d4a0)] text-[#0d1740] hover:opacity-90 transition-all shadow-md">
            Discuss an opportunity
            <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path fillRule="evenodd" clipRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" /></svg>
          </Link>
        </div>
      </section>
    </main>
  );
}

