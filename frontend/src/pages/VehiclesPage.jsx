import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Briefcase, Check, ArrowRight, Clock } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import ChauffeurStandardsSection from '../components/common/ChauffeurStandardsSection';
import NavigatorRateSheet from '../components/common/NavigatorRateSheet';
import FaqSection from '../components/common/FaqSection';
import GoogleReviewsSection from '../components/home/GoogleReviewsSection';
import { VEHICLES } from '../data/fleet';
import { FAQS } from '../data/faqs';

const VehiclesPage = () => (
  <div className="bg-[#0B0B0C] text-white min-h-screen">
    <PageHero
      eyebrow="Our Fleet · Luxury SUV & Stretch Limousine"
      title="Luxury Vehicles for Every Trip"
      subtitle="Ride in a black 2025 Lincoln Navigator L for airport transfers, business travel and long-distance trips, or book our Cadillac Escalade stretch limousine for weddings and special events in Hershey, Harrisburg, Lancaster and Lebanon."
      breadcrumb={[{ name: 'Fleet' }]}
      backgroundImage="/images/custom/escalade-stretch-exterior.webp"
    />

    {/* Vehicles */}
    <section className="py-8 md:py-12" aria-label="Our vehicles">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {VEHICLES.map((v) => (
          <article key={v.id} className="bg-[#141418] border border-[#26262E] hover:border-[#C5A46D]/40 transition-colors rounded-2xl overflow-hidden flex flex-col">
            <Link to={`/fleet/${v.id}`} className="relative aspect-[16/9] bg-black block group overflow-hidden">
              <img src={v.image} alt={v.imageAlt} className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]" loading="lazy" />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/75 border border-[#C5A46D]/40 text-[10px] uppercase tracking-[0.18em] text-[#C5A46D]">
                {v.category}
              </span>
            </Link>
            <div className="p-5 sm:p-6 flex-1 flex flex-col gap-4">
              <div>
                <Link to={`/fleet/${v.id}`} className="hover:text-[#C5A46D] transition-colors">
                  <h2 className="font-serif text-2xl sm:text-3xl text-white leading-tight hover:text-[#C5A46D] transition-colors">{v.name}</h2>
                </Link>
                <p className="text-sm text-[#C5A46D] mt-1">{v.tagline}</p>
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed">{v.description}</p>

              <div className="grid grid-cols-3 gap-3 py-3 border-y border-white/10 text-xs">
                <div>
                  <span className="flex items-center gap-1 text-zinc-500 mb-0.5"><Users className="w-3.5 h-3.5 text-[#C5A46D]" />Passengers</span>
                  <span className="text-white font-medium">Up to {v.passengers}</span>
                </div>
                <div>
                  <span className="flex items-center gap-1 text-zinc-500 mb-0.5"><Briefcase className="w-3.5 h-3.5 text-[#C5A46D]" />Luggage</span>
                  <span className="text-white font-medium">{v.luggage} bags</span>
                </div>
                <div>
                  <span className="flex items-center gap-1 text-zinc-500 mb-0.5"><Clock className="w-3.5 h-3.5 text-[#C5A46D]" />Rate</span>
                  <span className="text-white font-medium">{v.rateLabel}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <h3 className="text-[11px] uppercase tracking-[0.18em] text-zinc-500 mb-2">Best for</h3>
                  <ul className="space-y-1.5">
                    {v.bestFor.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-zinc-300"><Check className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />{b}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-[11px] uppercase tracking-[0.18em] text-zinc-500 mb-2">Features</h3>
                  <ul className="space-y-1.5">
                    {v.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-zinc-300"><Check className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />{f}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-auto flex flex-wrap gap-3 pt-2">
                <Link
                  to={`/fleet/${v.id}`}
                  className="inline-flex items-center justify-center gap-2 flex-1 sm:flex-none whitespace-nowrap px-6 py-3 rounded-xl bg-[#C5A46D] hover:bg-[#D5B982] text-[#0B0B0C] font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  View details &amp; book <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to={v.instantPrice ? '/quote' : `/booking?vehicle=${v.id}`}
                  className="inline-flex items-center justify-center flex-1 sm:flex-none whitespace-nowrap px-6 py-3 rounded-xl border border-white/15 text-white text-xs uppercase tracking-wider hover:border-[#C5A46D] transition-colors"
                >
                  {v.instantPrice ? 'See my price' : 'Quick booking'}
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>

    {/* Choosing a vehicle: plain-language guidance */}
    <section className="py-8 md:py-12 border-t border-[#202026] bg-[#0E0E12]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-10">
        <div>
          <span className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#C5A46D]">Which vehicle should I book?</span>
          <h2 className="font-serif text-2xl sm:text-3xl text-white mt-2 mb-3">Pick the right ride for your trip</h2>
          <p className="text-sm text-zinc-300 leading-relaxed">
            For airport rides, business meetings, hotel transfers and trips to New York, New Jersey, Maryland or Washington, D.C., the
            Lincoln Navigator L is the best choice. It is quiet, roomy and fits up to six people with their luggage.
          </p>
        </div>
        <div className="md:pt-8">
          <p className="text-sm text-zinc-300 leading-relaxed">
            For weddings, proms, anniversaries, galas and group nights out, choose the Cadillac Escalade stretch limousine. It seats up
            to eight guests and makes a memorable arrival. Not sure? Call or WhatsApp us at{' '}
            <a href="tel:+19294037867" className="text-[#C5A46D] hover:underline">(929) 403-7867</a> and we will help you choose.
          </p>
        </div>
      </div>
    </section>

    <NavigatorRateSheet className="border-t border-[#202026]" />

    {/* Client copy: Luxury ground transportation for professionals */}
    <section className="py-8 md:py-12 bg-[#0E0E12] border-t border-[#202026]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <span className="text-[11px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-[#C5A46D] block">
          Luxury ground transportation for professionals
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-white leading-tight">
          Executive transportation designed for efficiency, privacy, and professionalism.
        </h2>
        <p className="text-sm text-zinc-300 leading-relaxed">
          Your business schedule demands more than just a ride — it requires dependable, discreet, and detail-oriented service. Everest
          Executive Limo LLC provides refined transportation for corporate meetings, conferences, business travel, and airport transfers.
        </p>
        <p className="text-sm text-zinc-300 leading-relaxed">
          Whether you’re welcoming a business client, traveling to an important meeting, or preparing for a high-stakes presentation, our
          professional chauffeur service and luxury 2025 Lincoln Navigator L help you arrive comfortably and on time.
        </p>
        <p className="text-sm text-zinc-300 leading-relaxed">
          With personalized service, attention to detail, and a commitment to punctuality, Everest Executive Limo LLC delivers a seamless,
          professional travel experience.
        </p>
      </div>
    </section>

    <ChauffeurStandardsSection />
    <FaqSection id="fleet-faq" eyebrow="Vehicle questions" title="Fleet FAQ" faqs={FAQS.fleet} />
    <GoogleReviewsSection />
  </div>
);

export default VehiclesPage;
