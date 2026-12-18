import { useEffect, useState } from "react";
import axios from "axios";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { MaskedLine } from "@/components/Reveal";
import { API } from "@/lib/site";
import Seo from "@/components/Seo";

const STATIC_FAQS = [
  {
    question: "What does the free introduction appointment cover?",
    answer: "The introduction appointment is a no-obligation conversation with Patrick Vachon at Vici SaskStartupSolutions (539 Avenue I N, Saskatoon) where we review your current Saskatchewan business situation, evaluate your needs across bookkeeping, T2 corporate tax filing administration, and ISC Registry administration, and recommend a clear roadmap before you commit to anything.",
  },
  {
    question: "How much does it cost to incorporate a business in Saskatchewan (named vs. numbered)?",
    answer: "Under The Business Corporations Act, 2021 (SBCA 2021), official statutory fees paid to Information Services Corporation (ISC) are $255 CAD for a numbered Saskatchewan corporation (Form 1 Articles of Incorporation only) or $305 CAD for a named corporation ($50 Corporate Name Reservation + $255 Articles of Incorporation). No federal NUANS report is required for provincial Saskatchewan incorporations.",
  },
  {
    question: "Do I need a NUANS report or Canadian-resident directors to incorporate in Saskatchewan?",
    answer: "No. Saskatchewan does not require a federal NUANS report; name screening and 90-day name reservations ($50 ISC fee) are handled directly through ISC. In addition, SBCA 2021 requires zero Canadian-resident directors, allowing permanent residents, work permit holders, and non-resident founders to incorporate provincially provided the corporation maintains a physical Saskatchewan Registered Office address (Form 2).",
  },
  {
    question: "What incorporation documents are needed in Saskatchewan and how long does ISC take?",
    answer: "To incorporate through ISC in Saskatchewan, you need Form 1 (Articles of Incorporation), Form 2 (physical Saskatchewan Registered Office address), Form 3 (Notice of Directors), and an ongoing Beneficial Ownership / ISC Register of individuals with significant control (25%+). Electronic filings are governed by ISC examiner queues, so we never promise guaranteed ISC turnaround timelines and instead focus on accurate Form 1-3 preparation to avoid rejections.",
  },
  {
    question: "What is the difference between the $0 legal-name rule and registering a business name in Saskatchewan?",
    answer: "Under Saskatchewan's $0 legal-name sole proprietorship rule, you pay $0 to ISC if you operate strictly under your own exact legal first and last name with zero added words. To register a sole proprietorship or partnership trade name (such as a brand name), statutory ISC fees are approximately $115 CAD (around $50-$60 for name search/reservation plus $57-$70 for registration), renewed every 3 years. A City of Saskatoon Business Licence ($135 new / $95 annual renewal) is separate from provincial ISC registration.",
  },
  {
    question: "What comes after registering or incorporating a business in Saskatchewan?",
    answer: "After ISC registration or incorporation, activate your Canada Revenue Agency (CRA) 9-digit Business Number (BN9) and program accounts (RC0001 corporate tax, RT0001 GST, RP0001 payroll), open a dedicated commercial business bank account, register for Saskatchewan 6% PST on SETS if making taxable sales, establish WCB employer coverage if hiring, and set up monthly cloud bookkeeping.",
  },
  {
    question: "Which bookkeeping software do you support and how long must Saskatchewan businesses keep receipts?",
    answer: "We support cloud bookkeeping workflows in QuickBooks Online (QBO), Xero, and Dext for automated receipt capture, bank reconciliations, and audit-ready financial records. Under CRA rules and Information Circular IC78-10R5, Saskatchewan businesses must retain general ledgers, invoices, vendor receipts, bank statements, payroll records, and tax filings for at least 6 years; clear, complete, tamper-proof digital scans are accepted.",
  },
  {
    question: "When does a Saskatchewan business need a GST number vs. a Saskatchewan PST (SETS) account?",
    answer: "Federal GST (5%) has a $30,000 CAD small supplier threshold: registration is mandatory once worldwide taxable gross revenue exceeds $30,000 over a single calendar quarter or four consecutive quarters (though voluntary early registration is allowed to claim Input Tax Credits). By contrast, Saskatchewan PST (6%) administered via the SETS portal has a $0 threshold for taxable retail sales and services in Saskatchewan, meaning PST registration is required from your first taxable sale.",
  },
  {
    question: "What are the ISC corporate annual return fees and deadlines in Saskatchewan?",
    answer: "Every Saskatchewan corporation must file an annual return with Information Services Corporation (ISC) following its incorporation anniversary month. The statutory ISC fee is $60 CAD when filed on time, or $110 CAD if filed late. Missing consecutive annual returns can result in administrative strike-off and loss of corporate good standing.",
  },
  {
    question: "What are the deadlines for T2 corporate tax filing in Saskatchewan?",
    answer: "A Saskatchewan corporation must file its T2 corporate income tax return with the CRA within 6 months after its fiscal year-end. Any corporate tax balance owing must be paid within 3 months after year-end (for eligible CCPCs claiming the small business deduction) or 2 months otherwise to avoid non-deductible CRA interest.",
  },
  {
    question: "What is the difference between a sole proprietorship and a corporation in Saskatchewan?",
    answer: "A sole proprietorship is simpler to start ($0 under your exact legal name, or ~$115 for a trade name), but the owner carries unlimited personal liability and profits are taxed on a personal T1 return (T2125). Incorporating ($255 numbered / $305 named ISC statutory fees) creates a separate legal entity with limited liability protection and access to the combined 10% small business corporate tax rate in Saskatchewan.",
  },
  {
    question: "Do you offer multilingual bookkeeping and business support in Saskatoon?",
    answer: "Yes. Vici SaskStartupSolutions provides full bookkeeping, business registration, and startup administration support in English, French, Russian, and Armenian, helping local founders and newcomer entrepreneurs in Saskatoon navigate ISC, CRA, and Saskatchewan SETS requirements in their preferred language.",
  },
  {
    question: "Is Vici SaskStartupSolutions a CPA firm or a law firm?",
    answer: "No. Vici SaskStartupSolutions, led by Patrick Vachon at 539 Avenue I N in Saskatoon, SK, is an independent bookkeeping, tax filing administration, and ISC corporate registry administration practice. We are NOT a CPA firm and NOT a law firm. When specialized legal advice (such as custom unanimous shareholder agreements or Section 85 rollovers) or statutory CPA assurance is required, we coordinate directly alongside your chosen lawyer or CPA.",
  },
  {
    question: "What is catch-up and cleanup bookkeeping, and do you prepare bank loan compilations?",
    answer: "Catch-up and cleanup bookkeeping reconstructs overdue or disorganized books by reconciling historical bank and credit card statements, organizing receipts in QBO/Xero/Dext, and bringing overdue GST, PST, and T2 filings current. We also prepare Compilation Engagement financial statements (CSRS 4200) suitable for Saskatoon commercial bank and credit union financing applications.",
  },
  {
    question: "Does Ownr support provincial Saskatchewan incorporation?",
    answer: "No. National DIY platforms such as Ownr primarily serve federal CBCA corporations and select provincial registries (Ontario, BC, Alberta) and do not handle provincial Saskatchewan incorporations under SBCA 2021. We handle complete provincial Saskatchewan incorporations ($255 numbered / $305 named ISC statutory fees), City of Saskatoon Business Licences, and SETS 6% PST registration.",
  },
  {
    question: "What are the 2026 CRA payroll ceilings and automobile mileage rates for Saskatchewan employers?",
    answer: "For 2026, base CPP applies at 5.95% up to the $74,600 YMPE (max $4,230.45 employee and employer each), second-tier CPP2 applies at 4.0% from $74,600 to $85,000 YAMPE (max $416), EI applies at 1.63% up to $68,900 MIE (max $1,123.07 employee / $1,572.30 employer), and the CRA tax-exempt automobile allowance is $0.73/km for the first 5,000 km ($0.67/km thereafter).",
  },
];

function normalizeFaqItem(item) {
  const question = (item?.question || item?.q || "").trim();
  const answer = (item?.answer || item?.a || "").trim();
  if (!question || !answer) return null;
  if (/placeholder/i.test(question) || /placeholder/i.test(answer)) return null;
  return { ...item, question, answer };
}

function mergeFaqs(apiFaqs, staticFaqs) {
  const merged = [];
  const seen = new Set();
  for (const raw of [...(staticFaqs || []), ...(Array.isArray(apiFaqs) ? apiFaqs : [])]) {
    const item = normalizeFaqItem(raw);
    if (!item) continue;
    const key = item.question.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      merged.push(item);
    }
  }
  return merged;
}

export default function Faq() {
  const [open, setOpen] = useState(0);
  const [faqs, setFaqs] = useState(STATIC_FAQS);

  useEffect(() => {
    axios
      .get(`${API}/faqs`)
      .then((r) => {
        if (!Array.isArray(r.data) || r.data.length === 0) {
          setFaqs(STATIC_FAQS);
          return;
        }
        const hasPlaceholder = r.data.some((item) => {
          const q = item?.question || item?.q || "";
          const a = item?.answer || item?.a || "";
          return /placeholder/i.test(q) || /placeholder/i.test(a);
        });
        if (hasPlaceholder) {
          setFaqs(STATIC_FAQS);
          return;
        }
        const validMerged = mergeFaqs(r.data, STATIC_FAQS);
        setFaqs(validMerged.length > 0 ? validMerged : STATIC_FAQS);
      })
      .catch(() => {
        setFaqs(STATIC_FAQS);
      });
  }, []);

  const faqSchema = {
    "@type": "FAQPage",
    "@id": "https://saskstartupsolutions.ca/faq#faq",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <div data-testid="faq-page">
      <Seo
        title="Saskatchewan Small Business Accounting & Tax FAQ | Vici Saskatoon"
        description="Frequently asked questions about Saskatchewan incorporation ($255/$305 ISC), business name registration, QBO/Xero/Dext bookkeeping, GST ($30,000) vs. SK PST ($0), ISC annual returns ($60/$110), and multilingual support in Saskatoon."
        path="/faq"
        schema={faqSchema}
      />
      <section className="bg-bookgreen" aria-labelledby="faq-heading">
        <div className="mx-auto max-w-[900px] px-4 py-20 sm:px-6 sm:py-28">
          <h1
            id="faq-heading"
            data-testid="faq-heading"
            className="text-center font-serif text-4xl font-bold uppercase leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            <MaskedLine delay={0.1}>Frequently Asked</MaskedLine>
            <MaskedLine delay={0.28}>Questions</MaskedLine>
          </h1>
        </div>
      </section>

      <section className="bg-praxeti" aria-label="Questions and answers">
        <div className="mx-auto max-w-[800px] px-4 py-16 sm:px-6 sm:py-24">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.id || item.question}
                data-testid={`faq-item-${i + 1}`}
                className="border-t-2 border-black/15 last:border-b-2"
              >
                <button
                  type="button"
                  data-testid={`faq-question-${i + 1}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i + 1}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 py-6 text-left"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-sans text-xs font-semibold uppercase tracking-widest text-black/60" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="m-0 inline p-0 font-serif text-lg font-bold text-black sm:text-xl">{item.question}</h3>
                  </span>
                  <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.25 }} className="shrink-0">
                    <Plus className="h-6 w-6 text-black" aria-hidden="true" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${i + 1}`}
                      data-testid={`faq-answer-${i + 1}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 pl-9 font-serif text-base leading-relaxed text-black/85">{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          <div data-testid="faq-help-callout" className="mt-14 rounded-3xl bg-black p-8 text-center sm:p-10">
            <h2 className="font-serif text-2xl font-bold uppercase tracking-tight text-white">Still have questions?</h2>
            <p className="mx-auto mt-3 max-w-md font-serif text-base text-white/85">
              Book a free introduction appointment with no obligation. We will review your situation and show you exactly how we can help.
            </p>
            <Link
              to="/booking"
              data-testid="faq-book-btn"
              className="mt-6 inline-block rounded-full bg-mantis px-7 py-3 font-sans text-sm font-semibold uppercase tracking-wide text-black transition-transform duration-300 hover:scale-105"
            >
              Book Now
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-praxeti" aria-labelledby="faq-about-heading">
        <div className="mx-auto max-w-[800px] px-4 py-16 sm:px-6 sm:py-20">
          <h2 id="faq-about-heading" className="text-center font-serif text-3xl font-bold uppercase tracking-tight text-black sm:text-4xl">
            About Our Services
          </h2>
          <p className="mt-6 text-center font-serif text-base leading-relaxed text-black/85 sm:text-lg">
            Vici SaskStartupSolutions (Patrick Vachon, 539 Avenue I N, Saskatoon) provides three core administrative services for Saskatchewan businesses: monthly bookkeeping (QBO, Xero, Dext), T2 corporate tax filing administration, and ISC Registry administration. Each service is designed to take the administrative burden off your shoulders so you can focus on running and growing your business.
          </p>
          <p className="mt-4 text-center font-serif text-base leading-relaxed text-black/85 sm:text-lg">
            Our bookkeeping service covers transaction recording, bank reconciliation, expense categorization, and financial statement compilation. For corporations, we handle the preparation and filing administration of your T2 corporate tax return, ensuring compliance with CRA requirements and deadlines. For Saskatchewan-registered businesses, we manage your ISC Registry obligations including annual returns, corporate updates, and maintaining your good standing with Information Services Corporation.
          </p>
          <p className="mt-4 text-center font-serif text-base leading-relaxed text-black/85 sm:text-lg">
            Every client relationship starts with a free, no-obligation introduction appointment. Vici SaskStartupSolutions is an independent administrative and bookkeeping practice, not a CPA firm and not a law firm, and we coordinate smoothly alongside your chosen lawyer or CPA whenever specialized legal or assurance work is required.
          </p>
        </div>
      </section>
    </div>
  );
}
