import Link from "next/link";

export const metadata = {
  title: "Important Information",
  description:
    "Regulatory status, risk warnings and important information about SADE INVESTMENTS HOLDING LIMITED and this website.",
};

const sections = [
  {
    id: "regulatory-status",
    title: "Regulatory status",
    paragraphs: [
      "SADE INVESTMENTS HOLDING LIMITED is a private company limited by shares, registered with the ADGM Registration Authority under number 34392. Its commercial licence records it as a special purpose vehicle holding ownership of equity and non-equity assets.",
      "The company does not carry on any regulated financial services activity. It is not authorised or regulated by the Financial Services Regulatory Authority (FSRA) of the Abu Dhabi Global Market, or by any other financial services regulator, and does not provide investment, advisory, brokerage, custody or fund management services to the public.",
    ],
  },
  {
    id: "no-offer",
    title: "No offer or solicitation",
    paragraphs: [
      "The content of this website is provided for general information only. It is not an offer, invitation, inducement or solicitation to buy, sell or subscribe for any security or investment, or to enter into any investment activity.",
      "This website is not directed at, or intended for use by, any person in a jurisdiction where its publication or availability would be unlawful. Persons who access it do so on their own initiative and are responsible for complying with local laws.",
    ],
  },
  {
    id: "no-advice",
    title: "No advice",
    paragraphs: [
      "Nothing on this website constitutes investment, legal, tax, accounting or financial advice, or a recommendation that any investment or strategy is suitable for any person. You should obtain independent professional advice before making any decision.",
    ],
  },
  {
    id: "risk",
    title: "Risk warning",
    paragraphs: [
      "Investments involve risk, including the possible loss of all capital invested. The value of investments, and any income from them, can go down as well as up. Past performance is not a reliable indicator of future results.",
      "References to sectors, markets, regions or businesses describe areas of interest only. They are not a statement that SADE holds, will acquire or will achieve any particular outcome in any of them.",
    ],
  },
  {
    id: "forward-looking",
    title: "Forward-looking statements",
    paragraphs: [
      "Statements about our vision, mission, objectives and goals express our current intentions and aspirations. They are not forecasts, projections or guarantees, and they may change without notice. Actual outcomes may differ materially.",
    ],
  },
  {
    id: "fraud",
    title: "Fraud and impersonation",
    paragraphs: [
      "SADE will never ask members of the public to transfer money, pay fees or share banking or identity details through this website, social media or unsolicited messages. Treat any such request that claims to come from SADE as suspicious, do not respond, and verify it through our contact page.",
    ],
  },
];

export default function ImportantInformationPage() {
  return (
    <div className="sade-editorial">
      <section className="editorial-page-hero legal-hero">
        <div className="editorial-container">
          <nav aria-label="Breadcrumb" className="legal-breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Important information</span>
          </nav>
          <p className="editorial-eyebrow">Legal information</p>
          <h1>
            Important
            <br />
            <span>information.</span>
          </h1>
          <p>
            Our regulatory status and the risk warnings that apply to this
            website.
          </p>
          <p className="legal-date">Last updated: 7 December 2026</p>
        </div>
      </section>
      <div className="editorial-container legal-layout">
        <aside className="legal-index">
          <p className="editorial-eyebrow">On this page</p>
          <nav aria-label="Important information sections">
            {sections.map((section, i) => (
              <a key={section.id} href={`#${section.id}`}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {section.title}
              </a>
            ))}
          </nav>
          <Link href="/governance" className="editorial-text-link">
            Company information &#8599;
          </Link>
        </aside>
        <div className="legal-body">
          <div className="legal-summary">
            <p className="editorial-eyebrow">In brief</p>
            <h2>Information only. Not regulated. Not an offer.</h2>
            <p>
              SADE does not carry on regulated financial services activity and
              does not offer investments to the public. Investments carry risk,
              including the loss of capital.
            </p>
          </div>
          {sections.map((section, i) => (
            <section id={section.id} key={section.id} className="legal-section">
              <span className="editorial-number">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2>{section.title}</h2>
              {section.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>
          ))}
          <div className="legal-related">
            <Link href="/legal/terms">Website terms &#8599;</Link>
            <Link href="/legal/privacy">Privacy Policy &#8599;</Link>
            <Link href="/legal/cookies">Cookie Policy &#8599;</Link>
          </div>
          <a className="editorial-text-link" href="#main-content">
            Back to top &#8593;
          </a>
        </div>
      </div>
    </div>
  );
}
