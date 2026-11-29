import React, { useState } from 'react';
import { Star, CheckCircle2 } from 'lucide-react';
import { INITIAL_REVIEWS, PRODUCTS, ReviewItem } from '../data/catalog';

interface ReviewsPageProps {
  onOpenCustomOrder: () => void;
}

const REVIEW_THEMES = [
  { bg: 'bg-sky-50', shadow: 'shadow-[4px_4px_0px_#2563EB]' },
  { bg: 'bg-amber-50', shadow: 'shadow-[4px_4px_0px_#F59E0B]' },
  { bg: 'bg-emerald-50', shadow: 'shadow-[4px_4px_0px_#10B981]' },
  { bg: 'bg-rose-50', shadow: 'shadow-[4px_4px_0px_#EF4444]' },
];

export const ReviewsPage: React.FC<ReviewsPageProps> = ({ onOpenCustomOrder }) => {
  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS);
  const [authorName, setAuthorName] = useState('');
  const [role, setRole] = useState('');
  const [productBought, setProductBought] = useState(PRODUCTS[0].title);
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState('');
  const [justPosted, setJustPosted] = useState(false);

  const handlePostReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !quote.trim()) return;

    const newRev: ReviewItem = {
      id: `rev-${Date.now()}`,
      authorName: authorName.trim(),
      role: role.trim() || 'Happy Maker Fan',
      rating,
      productBought,
      date: 'November 2026',
      quote: quote.trim(),
    };

    setReviews((prev) => [newRev, ...prev]);
    setAuthorName('');
    setRole('');
    setQuote('');
    setRating(5);
    setJustPosted(true);
    setTimeout(() => setJustPosted(false), 4000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-16 space-y-10 sm:space-y-12">
      {/* Colorful Header Banner */}
      <div className="rounded-2xl border-2 border-slate-900 bg-gradient-to-r from-amber-100 via-rose-100 to-sky-100 p-6 sm:p-8 shadow-[5px_5px_0px_#0F172A] flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-bold text-amber-800">
            5.0 / 5 Average · Verified Kids, Parents &amp; Teachers
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight [text-wrap:balance]">
            What Families &amp; Young Makers Say
          </h1>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            Real feedback from parents, birthday shoppers, classrooms, and kids who own one of
            Leo&apos;s custom 3D-printed creations.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenCustomOrder}
          className="w-full md:w-auto px-5 py-3 min-h-[48px] rounded-xl bg-blue-600 text-white border-2 border-slate-900 shadow-[3px_3px_0px_#0F172A] text-sm font-bold hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
        >
          Order Your Custom Print
        </button>
      </div>

      {/* Main Split: Reviews Grid + Leave a Review Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((rev, idx) => {
            const theme = REVIEW_THEMES[idx % REVIEW_THEMES.length];
            return (
              <article
                key={rev.id}
                className={`rounded-2xl border-2 border-slate-900 ${theme.bg} ${theme.shadow} p-5 sm:p-6 flex flex-col justify-between gap-4`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 text-amber-500">
                      {Array.from({ length: rev.rating }).map((_, starIdx) => (
                        <Star key={starIdx} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-xs font-bold text-slate-700 tabular-nums">
                      {rev.rating}.0 / 5
                    </span>
                  </div>

                  <p className="text-sm text-slate-800 font-medium leading-relaxed">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-900/15 space-y-0.5">
                  <p className="text-sm font-extrabold text-slate-900">{rev.authorName}</p>
                  <p className="text-xs font-medium text-slate-600">
                    {rev.role} · {rev.date}
                  </p>
                  <p className="text-xs font-bold text-blue-700 pt-0.5">{rev.productBought}</p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive Leave a Review Card */}
        <aside className="lg:col-span-4 rounded-2xl border-2 border-slate-900 bg-amber-100 shadow-[5px_5px_0px_#0F172A] p-5 sm:p-6 space-y-4">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">Leave a Note for Leo</h2>
            <p className="text-xs font-medium text-slate-700 mt-1">
              Got a 3D print or played the Marble Run game? Share what you thought!
            </p>
          </div>

          {justPosted && (
            <div className="p-3 rounded-xl bg-emerald-200 border-2 border-slate-900 text-slate-950 text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Thanks! Your review is live on the wall.</span>
            </div>
          )}

          <form onSubmit={handlePostReview} className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">Your Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Samira K."
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="w-full rounded-xl border-2 border-slate-900 bg-white px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                Who You Are (Age / Parent / Teacher)
              </label>
              <input
                type="text"
                placeholder="e.g. Age 10 · Plane Fan"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full rounded-xl border-2 border-slate-900 bg-white px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                Favorite Creation
              </label>
              <select
                value={productBought}
                onChange={(e) => setProductBought(e.target.value)}
                className="w-full rounded-xl border-2 border-slate-900 bg-white px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                {PRODUCTS.map((p) => (
                  <option key={p.id} value={p.title}>
                    {p.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-xs font-bold text-slate-800 mb-1.5">Rating</span>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    aria-label={`Rate ${star} stars`}
                    className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg bg-white border-2 border-slate-900 cursor-pointer"
                  >
                    <Star
                      className={`w-5 h-5 ${
                        star <= rating ? 'text-amber-500 fill-current' : 'text-slate-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">Your Review</label>
              <textarea
                rows={3}
                required
                placeholder="What did you love most?"
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                className="w-full rounded-xl border-2 border-slate-900 bg-white px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 min-h-[46px] rounded-xl bg-red-500 text-white border-2 border-slate-900 shadow-[3px_3px_0px_#0F172A] text-sm font-extrabold hover:bg-red-600 transition-colors cursor-pointer"
            >
              Post Review
            </button>
          </form>
        </aside>
      </div>
    </div>
  );
};
