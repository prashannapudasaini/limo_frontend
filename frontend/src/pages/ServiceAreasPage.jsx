import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Plane, Route, Phone } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import GoogleReviewsSection from '../components/home/GoogleReviewsSection';
import FaqSection from '../components/common/FaqSection';
import { FAQS } from '../data/faqs';
import { AREA_GROUPS } from '../data/serviceAreas';

const pricingPoints = [
  ['Hourly chauffeur rate', 'Charges apply to the applicable driving and service hours, including the time required to travel from our Pennsylvania operating area to your pickup location.'],
  ['Pickup and drop-off travel', 'Travel time from our operating area to your pickup location and the journey to your final destination are included in your customized quote.'],
  ['Fuel charges', 'Applicable fuel expenses are included in the quoted transportation price.'],
  ['Tolls and E-ZPass', 'Applicable highway tolls and E-ZPass charges are included.'],
  ['Additional travel expenses', 'Any other necessary transportation expenses are disclosed in advance.'],
];

const airports = ['MDT', 'PHL', 'JFK', 'LGA', 'EWR', 'BWI', 'DCA'];
const paAreas = ['Hershey', 'Harrisburg', 'Lancaster', 'Lebanon', 'Palmyra', 'Hummelstown', 'Annville', 'Elizabethtown', 'Lititz', 'Ephrata'];
const corridors = ['Pennsylvania', 'New York', 'New Jersey', 'Maryland', 'Washington, D.C.'];

const ServiceAreasPage = () => (
  <div className="bg-luxury-bg text-white">
    <PageHero
      eyebrow="SERVICE AREAS"
      title="Pennsylvania Roots. Long-Distance Reach."
      subtitle="Private luxury SUV transportation from Hershey, Harrisburg, Lancaster, Lebanon and surrounding Pennsylvania communities, with extended pickup service across the Mid-Atlantic and Northeast."
      breadcrumb={[{ name: 'Service Areas' }]}
      backgroundImage="/images/custom/service-chauffeur.webp"
    />

    {/* Primary PA focus */}
    <section className="py-10 md:py-14 bg-[#0B0B0C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-[#151517] border border-[#C5A46D]/30 rounded-2xl p-6">
          <div className="flex items-center gap-2 text-[#C5A46D] text-xs uppercase tracking-[0.2em] font-semibold mb-3">
            <MapPin className="w-4 h-4" /> Primary PA Service Areas
          </div>
          <p className="text-sm text-zinc-300 leading-relaxed mb-4">
            Our home base is Palmyra, PA. We serve Hershey, Harrisburg, Lancaster, Lebanon and the surrounding communities.
          </p>
          <div className="flex flex-wrap gap-2">
            {paAreas.map((a) => (
              <span key={a} className="px-3 py-1 rounded-lg bg-black/50 border border-white/10 text-xs text-zinc-200">{a}</span>
            ))}
          </div>
        </div>

        <div className="bg-[#151517] border border-[#242428] rounded-2xl p-6">
          <div className="flex items-center gap-2 text-[#C5A46D] text-xs uppercase tracking-[0.2em] font-semibold mb-3">
            <Plane className="w-4 h-4" /> Airport Transportation
          </div>
          <p className="text-sm text-zinc-300 leading-relaxed mb-4">
            Private transfers to the major airports serving our region and beyond. Fares are shown before you book.
          </p>
          <div className="flex flex-wrap gap-2">
            {airports.map((a) => (
              <Link key={a} to={`/quote?airport=${a}`} className="px-3 py-1 rounded-lg bg-[#C5A46D]/10 border border-[#C5A46D]/30 text-xs font-mono font-bold text-[#C5A46D] hover:bg-[#C5A46D] hover:text-[#0B0B0C] transition-colors">{a}</Link>
            ))}
          </div>
        </div>

        <div className="bg-[#151517] border border-[#242428] rounded-2xl p-6">
          <div className="flex items-center gap-2 text-[#C5A46D] text-xs uppercase tracking-[0.2em] font-semibold mb-3">
            <Route className="w-4 h-4" /> Long-Distance Travel
          </div>
          <p className="text-sm text-zinc-300 leading-relaxed mb-4">
            Comfortable private travel between Pennsylvania and our neighboring regions.
          </p>
          <div className="flex flex-wrap gap-2">
            {corridors.map((a) => (
              <span key={a} className="px-3 py-1 rounded-lg bg-black/50 border border-white/10 text-xs text-zinc-200">{a}</span>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Extended pickup service */}
    <section className="py-10 md:py-14 bg-[#151517] border-y border-luxury-border">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <span className="text-[11px] uppercase tracking-[0.3em] font-semibold text-luxury-gold">EXTENDED PICKUP SERVICE</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white mt-2 mb-3">We Come to You, Up to About 3 Hours Away</h2>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            We can travel approximately 3 hours from our Pennsylvania service area to pick up passengers at their requested location, subject to availability and advance reservations.
          </p>
        </div>

        <div className="bg-[#121216] border border-[#242428] rounded-2xl p-6 sm:p-8">
          <h3 className="font-serif text-xl text-white mb-4">How Our Long-Distance Pricing Works</h3>
          <p className="text-sm text-zinc-400 mb-4">Long-distance transportation is priced based on the total trip requirements, including:</p>
          <dl className="divide-y divide-white/10">
            {pricingPoints.map(([k, v]) => (
              <div key={k} className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-6">
                <dt className="text-sm font-semibold text-[#C5A46D]">{k}</dt>
                <dd className="sm:col-span-2 text-sm text-zinc-300 leading-relaxed">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-6 bg-[#121216] border border-[#C5A46D]/30 rounded-2xl p-6 sm:p-8 text-center">
          <h3 className="font-serif text-xl sm:text-2xl text-white mb-2">Your Price, Explained Upfront</h3>
          <p className="text-sm text-zinc-300 leading-relaxed max-w-2xl mx-auto">
            We believe in honest, transparent pricing. Before confirming your reservation, we provide a clear, all-inclusive price covering the agreed transportation service and applicable travel expenses. No unexpected charges or surprise fees.
          </p>
          <p className="text-sm text-zinc-400 leading-relaxed max-w-2xl mx-auto mt-3">
            Whether you need transportation between Pennsylvania, New York, New Jersey, Maryland, Delaware, Washington, D.C., Virginia or other destinations, our professional chauffeur service is ready to help.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/booking" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-luxury-gold text-luxury-bg font-bold text-xs uppercase tracking-wider hover:bg-luxury-goldHover transition-colors">
              <span>Request a Long-Distance Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="tel:+19294037867" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-white/20 hover:border-luxury-gold text-white hover:text-luxury-gold font-bold text-xs uppercase tracking-wider transition-colors">
              <Phone className="w-4 h-4" />
              <span>(929) 403-7867</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    {/* Area tables */}
    <section className="py-10 md:py-14 bg-[#0B0B0C]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <span className="text-[11px] uppercase tracking-[0.3em] font-semibold text-luxury-gold">WHERE WE TRAVEL</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white mt-2">Service Areas &amp; Airports by State</h2>
        </div>

        <div className="space-y-8">
          {AREA_GROUPS.map((g) => (
            <div key={g.state}>
              <h3 className="font-serif text-xl sm:text-2xl text-[#C5A46D] mb-3">{g.state}</h3>
              <div className="overflow-x-auto rounded-2xl border border-[#242428]">
                <table className="w-full min-w-[560px] table-fixed text-left text-sm">
                  <thead className="bg-[#1A1A1E] text-[11px] uppercase tracking-wider text-zinc-400">
                    <tr>
                      {g.headers.map((h) => (
                        <th key={h} className="w-1/3 px-4 py-3 font-semibold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 bg-[#121216]">
                    {g.rows.map((r) => (
                      <tr key={r[0]}>
                        <td className="px-4 py-3 font-medium text-white">{r[0]}</td>
                        <td className="px-4 py-3 text-zinc-300">{r[1]}</td>
                        <td className="px-4 py-3 text-zinc-300">{r[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <FaqSection id="areas-faq" eyebrow="Service area questions" title="Service areas FAQ" faqs={FAQS.serviceAreas} />
    <GoogleReviewsSection />
  </div>
);

export default ServiceAreasPage;
