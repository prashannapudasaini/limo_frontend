import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import { INTRO, SECTIONS, PROMISE } from '../data/passengerRules';

const Blocks = ({ blocks }) =>
  blocks.map((b, i) => {
    if (b.t === 'ul')
      return (
        <ul key={i} className="space-y-2 my-3">
          {b.x.map((li, j) => (
            <li key={j} className="flex items-start gap-2.5 text-sm text-zinc-300 leading-relaxed">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#C5A46D] shrink-0" />
              <span>{li}</span>
            </li>
          ))}
        </ul>
      );
    if (b.t === 'h')
      return (
        <h4 key={i} className="text-sm font-semibold text-[#C5A46D] mt-5 mb-1">
          {b.x}
        </h4>
      );
    return (
      <p key={i} className="text-sm text-zinc-300 leading-relaxed my-3">
        {b.x}
      </p>
    );
  });

const PassengerRulesPage = () => (
  <div className="bg-[#0B0B0C] text-white">
    <PageHero
      eyebrow="SAFETY & POLICIES"
      title="Passenger Rules, Safety Policies & Regulations"
      subtitle="Your Safety. Our Professionalism. Our Commitment."
      breadcrumb={[{ name: 'Passenger Rules' }]}
      backgroundImage="/images/custom/fleet-suv.webp"
    />

    <section className="py-10 md:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#151517] border border-[#C5A46D]/30 rounded-2xl p-6 sm:p-8 mb-8">
          <Blocks blocks={INTRO} />
        </div>

        <nav aria-label="Rules index" className="mb-10 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs">
          {SECTIONS.map((s) => (
            <a key={s.n} href={`#rule-${s.n}`} className="text-zinc-400 hover:text-[#C5A46D] transition-colors">
              {s.n}. {s.title}
            </a>
          ))}
        </nav>

        <div className="space-y-6">
          {SECTIONS.map((s) => (
            <article key={s.n} id={`rule-${s.n}`} className="scroll-mt-28 bg-[#121216] border border-[#242428] rounded-2xl p-6 sm:p-8">
              <h2 className="font-serif text-xl sm:text-2xl font-normal text-white">
                <span className="text-[#C5A46D]">{s.n}.</span> {s.title}
              </h2>
              <Blocks blocks={s.blocks} />
            </article>
          ))}
        </div>

        <div className="mt-10 bg-[#151517] border border-[#C5A46D]/30 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-2 mb-3 text-[#C5A46D]">
            <ShieldCheck className="w-5 h-5" />
            <span className="text-xs uppercase tracking-[0.25em] font-semibold">Our Promise</span>
          </div>
          <Blocks blocks={PROMISE} />
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/booking"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#C5A46D] hover:bg-[#D5B982] text-[#0B0B0C] text-xs font-bold uppercase tracking-[0.15em] transition-colors"
          >
            <span>Book My Ride</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  </div>
);

export default PassengerRulesPage;
