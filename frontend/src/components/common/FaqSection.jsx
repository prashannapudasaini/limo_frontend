import React, { useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

// Accessible FAQ list. Answers stay in the page (native <details>), so search engines can read them,
// and the same questions are published as FAQPage structured data.
const FaqSection = ({ id = 'faq', eyebrow = 'Helpful information', title = 'Frequently asked questions', faqs = [], tone = 'dark' }) => {
  useEffect(() => {
    if (!faqs.length) return undefined;
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.dataset.faq = id;
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
    document.head.appendChild(script);
    return () => script.remove();
  }, [id, faqs]);

  if (!faqs.length) return null;
  const light = tone === 'light';

  return (
    <section
      id={id}
      className={`py-8 md:py-12 border-t ${light ? 'bg-[#F7F4EE] border-[#E5DFD3]' : 'bg-[#151517] border-[#242428]'}`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6 md:mb-8">
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-[#C5A46D] block mb-2">
            {eyebrow}
          </span>
          <h2 className={`font-serif text-2xl sm:text-3xl md:text-4xl font-normal tracking-tight ${light ? 'text-[#121214]' : 'text-white'}`}>
            {title}
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className={`group rounded-2xl border overflow-hidden ${light ? 'bg-white border-[#E5DFD3]' : 'bg-[#1D1D20] border-[#2A2A2E]'}`}
            >
              <summary className="list-none cursor-pointer p-4 sm:p-5 flex items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                <span className={`font-serif text-base sm:text-lg font-medium ${light ? 'text-[#121214]' : 'text-white'}`}>
                  {faq.q}
                </span>
                <ChevronDown className="w-5 h-5 text-[#C5A46D] shrink-0 transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <p className={`px-4 sm:px-5 pb-4 sm:pb-5 text-sm leading-relaxed ${light ? 'text-zinc-700' : 'text-zinc-300'}`}>
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
