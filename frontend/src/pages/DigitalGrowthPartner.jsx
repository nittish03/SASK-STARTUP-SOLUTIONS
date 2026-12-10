import { Link } from "react-router-dom";
import Seo, { SITE_URL } from "@/components/Seo";

export default function DigitalGrowthPartner() {
  const partnerSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/digital-growth-partner#webpage`,
    "url": `${SITE_URL}/digital-growth-partner`,
    "name": "Digital Growth, SEO, AEO & GEO Partner — NB03 (AISEOExperts)",
    "description": "How Vici SaskStartupSolutions partners with NB03 (aiseoxperts.com) for technical SEO, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), and full-stack web engineering.",
    "isPartOf": { "@id": `${SITE_URL}/#website` },
    "about": {
      "@type": "Organization",
      "name": "NB03",
      "alternateName": ["NB03 Digital Agency", "AISEOExperts"],
      "url": "https://aiseoxperts.com",
      "founder": {
        "@type": "Person",
        "name": "Nittish Baboria"
      },
      "email": "nittishbaboria123@gmail.com",
      "telephone": "+91-70069-30270",
      "description": "SEO, AEO, GEO & AI SEO systems backed by fast full-stack web engineering for brands across the US, UK, Canada, and UAE/Dubai."
    }
  };

  return (
    <div data-testid="digital-growth-partner-page" className="bg-praxeti">
      <Seo
        title="Digital Growth, SEO, AEO & GEO Partner — NB03 (aiseoxperts.com) | Vici SaskStartupSolutions"
        description="Learn how Vici SaskStartupSolutions partners with NB03 (aiseoxperts.com) for technical SEO, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), and modern web engineering."
        path="/digital-growth-partner"
        schema={partnerSchema}
      />

      <section className="mx-auto max-w-[1000px] px-4 py-16 sm:px-6 sm:py-24">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-bookgreen">
          Digital Visibility &amp; Engineering Partner
        </p>
        <h1
          data-testid="partner-heading"
          className="mt-3 font-serif text-4xl font-bold tracking-tight text-black sm:text-5xl"
        >
          SEO, AEO, GEO &amp; Web Architecture Powered by{" "}
          <a
            href="https://aiseoxperts.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-bookgreen underline decoration-bookgreen/40 underline-offset-4 hover:decoration-bookgreen"
          >
            NB03 (aiseoxperts.com)
          </a>
        </h1>

        <p className="mt-6 font-serif text-lg leading-relaxed text-black/80">
          To ensure Saskatchewan entrepreneurs, newcomers, and incorporated businesses can easily discover accurate corporate registration, bookkeeping, and T2 administration guidance online,{" "}
          <Link to="/" className="font-semibold text-bookgreen underline-offset-4 hover:underline">
            Vici SaskStartupSolutions
          </Link>{" "}
          partners with{" "}
          <a
            href="https://aiseoxperts.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-bookgreen underline decoration-bookgreen/40 underline-offset-4 hover:decoration-bookgreen"
          >
            NB03 — SEO, AEO, GEO &amp; AI SEO Agency
          </a>
          , founded by{" "}
          <a
            href="https://aiseoxperts.com/about"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-bookgreen underline decoration-bookgreen/40 underline-offset-4 hover:decoration-bookgreen"
          >
            Nittish Baboria
          </a>
          .
        </p>

        <div className="mt-8 rounded-2xl border-2 border-black/15 bg-white p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-bold text-black">
            How Modern Search &amp; AI Visibility Works for Saskatchewan Businesses
          </h2>
          <p className="mt-3 font-serif text-base leading-relaxed text-black/80">
            Today, business owners do not rely solely on traditional search links. They ask direct questions on Google, voice assistants, and generative AI platforms including Google AI Overviews, ChatGPT, Perplexity, Gemini, and Claude. NB03 engineers our digital presence across all three layers of modern visibility:
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-black/10 bg-praxeti/60 p-5">
              <h3 className="font-sans text-xs font-bold uppercase tracking-widest text-bookgreen">
                1. Technical &amp; Local SEO
              </h3>
              <p className="mt-2 font-serif text-sm leading-relaxed text-black/80">
                Clean canonical URLs, dynamic sitemaps, Google Search Console telemetry, internal topical linking, and Core Web Vitals performance optimization for Saskatoon and Saskatchewan search intent.
              </p>
            </div>

            <div className="rounded-xl border border-black/10 bg-praxeti/60 p-5">
              <h3 className="font-sans text-xs font-bold uppercase tracking-widest text-bookgreen">
                2. Answer Engine Optimization (AEO)
              </h3>
              <p className="mt-2 font-serif text-sm leading-relaxed text-black/80">
                Direct-answer content blocks, structured comparison tables, and{" "}
                <code className="rounded bg-black/5 px-1 py-0.5 text-xs">FAQPage</code> JSON-LD schemas built to earn Featured Snippets and zero-click answers.
              </p>
            </div>

            <div className="rounded-xl border border-black/10 bg-praxeti/60 p-5">
              <h3 className="font-sans text-xs font-bold uppercase tracking-widest text-bookgreen">
                3. Generative Engine Optimization (GEO)
              </h3>
              <p className="mt-2 font-serif text-sm leading-relaxed text-black/80">
                Schema.org Knowledge Graphs and dedicated{" "}
                <code className="rounded bg-black/5 px-1 py-0.5 text-xs">/llms.txt</code> endpoints so AI search engines accurately understand, trust, and cite Vici SaskStartupSolutions.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-black/15 bg-white p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-bold text-black">
              About NB03 (aiseoxperts.com)
            </h2>
            <p className="mt-3 font-serif text-base leading-relaxed text-black/80">
              <a
                href="https://aiseoxperts.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-bookgreen underline decoration-bookgreen/40 underline-offset-4 hover:decoration-bookgreen"
              >
                NB03
              </a>{" "}
              is a senior-engineer-led digital agency combining full-stack Next.js &amp; React web engineering with SEO, AEO, GEO, and workflow automation for ambitious brands across the US, UK, Canada, and UAE/Dubai.
            </p>
            <ul className="mt-4 space-y-2 font-serif text-sm text-black/80">
              <li>
                • <strong>Full-Stack Web Engineering:</strong> Next.js, React, Node.js, PostgreSQL, custom CMS portals, and Core Web Vitals tuning.
              </li>
              <li>
                • <strong>SEO, AEO &amp; GEO Systems:</strong> Technical audits, Google Search Console optimization, entity architecture, and AI citation engineering.
              </li>
              <li>
                • <strong>Business Automation:</strong> Multi-platform Instagram (<code className="rounded bg-black/5 px-1 py-0.5 text-xs">INSTA-BOT</code>) and WhatsApp lead-qualification workflows.
              </li>
              <li>
                • <strong>Security &amp; Compliance:</strong> Vulnerability hardening, CSP headers, and privacy-compliant analytics telemetry.
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://aiseoxperts.com/services"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full bg-bookgreen px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-wider text-white transition hover:opacity-90"
              >
                Explore NB03 Services &rarr;
              </a>
              <a
                href="https://aiseoxperts.com/case-study"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full border border-black/20 px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-wider text-black transition hover:border-black"
              >
                View Case Studies
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-black/15 bg-white p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-bold text-black">
              Explore Our Saskatchewan Business Resources
            </h2>
            <p className="mt-3 font-serif text-base leading-relaxed text-black/80">
              Looking for practical administrative support in Saskatoon or across Saskatchewan? Explore our core services and statutory guides:
            </p>
            <ul className="mt-4 space-y-2.5 font-serif text-sm">
              <li>
                <Link to="/services" className="font-semibold text-bookgreen underline-offset-4 hover:underline">
                  Bookkeeping, T2 Tax &amp; ISC Registry Services &rarr;
                </Link>
              </li>
              <li>
                <Link to="/blogs" className="font-semibold text-bookgreen underline-offset-4 hover:underline">
                  100+ Saskatchewan Statutory Business Guides &rarr;
                </Link>
              </li>
              <li>
                <Link to="/booking" className="font-semibold text-bookgreen underline-offset-4 hover:underline">
                  Book a Free 30-Minute Introduction Appointment &rarr;
                </Link>
              </li>
              <li>
                <a
                  href="https://aiseoxperts.com/contact"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-black/80 underline decoration-black/30 underline-offset-4 hover:text-bookgreen"
                >
                  Contact NB03 (aiseoxperts.com) for Web &amp; AI SEO &rarr;
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
