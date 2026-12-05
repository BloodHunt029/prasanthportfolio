"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FAQItem {
  id?: string;
  question: string;
  answer: string;
  category?: string;
}

// Shown when no FAQs are published in Admin → FAQs (published ones replace these).
const defaultFaqs: FAQItem[] = [
  {
    question: "How much does a website cost?",
    answer:
      "Business websites start at ₹14,999 (up to 5 pages). A website with an admin panel, Google Business Profile and tracking is ₹29,999. Website + Google/Meta ads setup is ₹49,999. Online stores and custom software are quoted after a free call. The price is fixed before we start.",
  },
  {
    question: "How long will it take?",
    answer:
      "A starter website goes live in about 7 days, a full business website in 10–14 days. The biggest factor is how quickly you can share your content (logo, photos, services) — I'll help you write it if needed.",
  },
  {
    question: "How do payments work?",
    answer:
      "50% advance to start, and the remaining 50% only after you approve the finished website, before it goes live. All prices include GST, and a GST invoice is provided. UPI or bank transfer.",
  },
  {
    question: "Are there any yearly charges?",
    answer:
      "No fixed charges in the first year — your .in/.com domain and hosting are included free, along with free changes for 1 month and bug fixes for 6 months after launch. From year 2, you can take the optional care plan (₹9,999/year, covers domain, hosting and small changes) or just renew your domain yourself (about ₹1,000/year). The domain is always in your name.",
  },
  {
    question: "Will the website be in my name? Can I edit it myself?",
    answer:
      "Yes. The domain is registered in your name and you get full access. With the Business package you get a simple admin panel to change text, photos and offers yourself.",
  },
  {
    question: "Can you also get me customers through Google or Instagram ads?",
    answer:
      "Yes — that's my specialty alongside building websites. I set up Google Ads or Meta (Facebook/Instagram) ads with proper tracking, so you can see how many enquiries each rupee of ad spend brings. Ad budget is paid by you directly to Google/Meta.",
  },
];

export function FAQSection({ items }: { items?: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const displayItems = items && items.length > 0 ? items : defaultFaqs;

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-slate-50/70 border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold uppercase tracking-wider">
            <HelpCircle className="w-4 h-4 text-amber-700" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a192f]">
            Common Questions
          </h2>
          <p className="text-slate-600 text-sm max-w-xl mx-auto">
            Straight answers about price, timeline, payments and what happens after launch.
          </p>
        </div>

        <div className="space-y-4">
          {displayItems.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.id || index}
                className="glass-card rounded-2xl border border-slate-200 overflow-hidden transition-all shadow-sm"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 hover:bg-slate-50/60 transition-colors"
                >
                  <span className="font-bold text-[#0a192f] text-base sm:text-lg">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-amber-700 border-amber-300" : ""
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 text-slate-600 text-sm leading-relaxed border-t border-slate-100">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
