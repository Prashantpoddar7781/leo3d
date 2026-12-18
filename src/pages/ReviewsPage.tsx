import React, { useState } from 'react';
import { Star, CheckCircle2 } from 'lucide-react';
import { INITIAL_REVIEWS, ProductItem, ReviewItem } from '../data/catalog';

interface ReviewsPageProps {
  products: ProductItem[];
  onOpenCustomOrder: () => void;
}

const REVIEW_THEMES = [
  { bg: 'bg-gradient-to-br from-indigo-50/70 via-white to-sky-50/50 border-indigo-200/80', accent: 'bg-gradient-to-r from-indigo-600 to-sky-500' },
  { bg: 'bg-gradient-to-br from-amber-50/70 via-white to-orange-50/50 border-amber-200/80', accent: 'bg-gradient-to-r from-amber-500 to-orange-500' },
  { bg: 'bg-gradient-to-br from-emerald-50/70 via-white to-teal-50/50 border-emerald-200/80', accent: 'bg-gradient-to-r from-emerald-500 to-teal-500' },
  { bg: 'bg-gradient-to-br from-rose-50/70 via-white to-pink-50/50 border-rose-200/80', accent: 'bg-gradient-to-r from-rose-500 to-pink-500' },
];

export const ReviewsPage: React.FC<ReviewsPageProps> = ({ products, onOpenCustomOrder }) => {
  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS);
  const [authorName, setAuthorName] = useState('');
  const [role, setRole] = useState('');
  const [productBought, setProductBought] = useState(products[0]?.title || '');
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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 sm:pt-10 pb-16 sm:pb-20 space-y-10 sm:space-y-12">
      {/* Vibrant Studio Header Banner */}
      <div className="rounded-3xl border border-amber-200/80 bg-gradient-to-r from-amber-50/90 via-rose-50/70 to-indigo-50/85 p-5 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-end justify-between gap-5">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
            5.0 / 5 Average · Verified Kids, Parents &amp; Teachers
          </p>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight [text-wrap:balance]">
            What Families &amp;{' '}
            <span className="bg-gradient-to-r from-amber-600 via-rose-600 to-indigo-600 bg-clip-text text-transparent">
              Young Makers Say
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Real feedback from parents, birthday shoppers, classrooms, and kids who own one of
            Reyansh&apos;s custom 3D-printed creations.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenCustomOrder}
          className="w-full md:w-auto px-5 py-3 min-h-[46px] rounded-xl bg-gradient-to-r from-indigo-600 via-blue-600 to-violet-600 text-white shadow-md shadow-indigo-600/20 text-sm font-semibold hover:brightness-105 transition-all cursor-pointer whitespace-nowrap"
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
                className={`rounded-2xl border ${theme.bg} shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col justify-between`}
              >
                <div className={`h-1 w-full ${theme.accent}`} />
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1 text-amber-500">
                        {Array.from({ length: rev.rating }).map((_, starIdx) => (
                          <Star key={starIdx} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                      <span className="text-xs font-semibold text-slate-500 tabular-nums">
                        {rev.rating}.0 / 5
                      </span>
                    </div>

                    <p className="text-sm text-slate-700 font-medium leading-relaxed">
                      &ldquo;{rev.quote}&rdquo;
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-0.5">
                    <p className="text-sm font-extrabold text-slate-900">{rev.authorName}</p>
                    <p className="text-xs font-medium text-slate-500">
                      {rev.role} · {rev.date}
                    </p>
                    <p className="text-xs font-semibold text-indigo-600 pt-0.5">{rev.productBought}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive Leave a Review Card */}
        <aside className="lg:col-span-4 rounded-3xl border border-indigo-200/80 bg-gradient-to-b from-indigo-50/50 via-white to-amber-50/40 shadow-sm overflow-hidden">
          <div className="h-1.5 w-full bg-gradient-to-r from-indigo-600 via-rose-500 to-amber-500" />
          <div className="p-5 sm:p-6 space-y-4">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">Leave a Note for Reyansh</h2>
            <p className="text-xs font-medium text-slate-500 mt-1">
              Got a 3D print or played the Marble Run game? Share what you thought!
            </p>
          </div>

          {justPosted && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
              <span>Thanks! Your review is live on the wall.</span>
            </div>
          )}

          <form onSubmit={handlePostReview} className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Samira K."
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Who You Are (Age / Parent / Teacher)
              </label>
              <input
                type="text"
                placeholder="e.g. Age 10 · Plane Fan"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Favorite Creation
              </label>
              <select
                value={productBought}
                onChange={(e) => setProductBought(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              >
                {products.map((p) => (
                  <option key={p.id} value={p.title}>
                    {p.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-1.5">Rating</span>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    aria-label={`Rate ${star} stars`}
                    className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl bg-slate-50 border border-slate-200 hover:border-amber-300 transition-colors cursor-pointer"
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
              <label className="block text-xs font-semibold text-slate-700 mb-1">Your Review</label>
              <textarea
                rows={3}
                required
                placeholder="What did you love most?"
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 min-h-[46px] rounded-xl bg-gradient-to-r from-rose-600 to-amber-500 text-white shadow-md shadow-rose-600/20 text-sm font-semibold hover:brightness-105 transition-all cursor-pointer"
            >
              Post Review
            </button>
          </form>
          </div>
        </aside>
      </div>
    </div>
  );
};
