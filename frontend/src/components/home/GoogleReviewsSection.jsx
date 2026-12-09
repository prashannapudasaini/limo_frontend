import React, { useEffect, useState } from 'react';
import { Star, ExternalLink } from 'lucide-react';
import api from '../../services/api';

/**
 * Real Google reviews only. Data comes from GET /api/reviews/google, which the
 * backend fills from the Google Places API. If that is not configured (or has no
 * reviews yet) the section shows a plain "Review us on Google" prompt instead of
 * placeholder testimonials.
 */
const GoogleLogo = () => (
  <svg viewBox="0 0 48 48" className="w-5 h-5" aria-hidden="true">
    <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z" />
    <path fill="#FBBC05" d="M10.5 28.7A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.8-4.7l-7.9-6.1A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.9-6.1z" />
    <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.9 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
  </svg>
);

const Stars = ({ n = 5 }) => (
  <div className="flex gap-0.5" aria-label={`${n} out of 5 stars`}>
    {Array.from({ length: 5 }).map((_, i) => (
      <Star key={i} className={`w-4 h-4 ${i < n ? 'fill-[#C5A46D] text-[#C5A46D]' : 'text-zinc-600'}`} />
    ))}
  </div>
);

const GoogleReviewsSection = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    let alive = true;
    api
      .get('/reviews/google')
      .then((res) => alive && setData(res.data))
      .catch(() => alive && setData({ reviews: [], review_url: '' }));
    return () => {
      alive = false;
    };
  }, []);

  const reviews = data?.reviews || [];
  const reviewUrl = data?.review_url || import.meta.env.VITE_GOOGLE_REVIEW_URL || '';
  const hasReviews = reviews.length > 0;

  return (
    <section className="py-12 md:py-16 bg-[#0B0B0C] text-white relative" aria-label="Google reviews">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-10">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#C5A46D]/10 border border-[#C5A46D]/20 text-[#C5A46D] text-xs uppercase tracking-[0.2em] font-semibold mb-5">
            <GoogleLogo />
            Google Reviews
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-white mb-3">
            What Our Passengers Say
          </h2>
          {data?.rating && (
            <div className="flex items-center justify-center gap-3 text-sm text-zinc-300">
              <span className="font-serif text-2xl text-[#C5A46D]">{Number(data.rating).toFixed(1)}</span>
              <Stars n={Math.round(data.rating)} />
              <span className="text-zinc-400">{data.total} Google reviews</span>
            </div>
          )}
        </div>

        {hasReviews ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {reviews.slice(0, 3).map((r, i) => (
              <article key={i} className="bg-[#131317] border border-[#242428] hover:border-[#C5A46D]/40 transition-colors rounded-2xl p-6 flex flex-col">
                <Stars n={r.rating} />
                <p className="text-zinc-300 text-sm leading-relaxed mt-4 flex-1">“{r.text}”</p>
                <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between text-xs">
                  <span className="font-semibold text-white">{r.author}</span>
                  <span className="text-zinc-500">{r.when}</span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="max-w-2xl mx-auto text-center bg-[#131317] border border-[#242428] rounded-2xl p-8">
            <p className="text-zinc-300 leading-relaxed">
              Rode with Everest Executive Limo? Your Google review helps other travelers across Pennsylvania find a safe, professional ride.
            </p>
          </div>
        )}

        {reviewUrl && (
          <div className="text-center mt-8">
            <a
              href={reviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-[#C5A46D]/50 hover:bg-[#C5A46D] hover:text-[#0B0B0C] text-[#C5A46D] text-xs font-bold uppercase tracking-[0.15em] transition-colors"
            >
              <span>{hasReviews ? 'Write a Google Review' : 'Review Us on Google'}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default GoogleReviewsSection;
