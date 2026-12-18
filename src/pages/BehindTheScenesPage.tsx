import React from 'react';
import { BTS_REELS, PageId } from '../data/catalog';
import { MakerVideoPlayer } from '../components/MakerVideoPlayer';

interface BehindTheScenesPageProps {
  onNavigate: (page: PageId) => void;
  onOpenCustomOrder: () => void;
}

const STEPS = [
  {
    num: '01. Sketch & 3D CAD',
    desc: 'Reyansh starts on graph paper, then builds snap-fit joints, gear teeth, and plane wings inside 3D CAD software.',
    bg: 'bg-gradient-to-br from-indigo-50/85 via-white to-sky-50/70 border-indigo-200/90',
    strip: 'bg-gradient-to-r from-indigo-600 to-sky-400',
    accent: 'text-indigo-700',
  },
  {
    num: '02. Color & Slicer Prep',
    desc: 'Models are split by color—toy red tracks, yellow gears, cobalt wings—and sliced into hundreds of 0.2mm layers.',
    bg: 'bg-gradient-to-br from-rose-50/85 via-white to-pink-50/70 border-rose-200/90',
    strip: 'bg-gradient-to-r from-rose-500 to-pink-400',
    accent: 'text-rose-700',
  },
  {
    num: '03. Layer-by-Layer Printing',
    desc: 'Plant-based PLA filament melts at 210°C and builds each creation from the heated bed upward.',
    bg: 'bg-gradient-to-br from-amber-50/85 via-white to-orange-50/70 border-amber-200/90',
    strip: 'bg-gradient-to-r from-amber-500 to-orange-400',
    accent: 'text-amber-700',
  },
  {
    num: '04. Kid Playtest & Tune',
    desc: 'Every marble track gets 20+ test drops and every glider plane is test-thrown before packing.',
    bg: 'bg-gradient-to-br from-emerald-50/85 via-white to-teal-50/70 border-emerald-200/90',
    strip: 'bg-gradient-to-r from-emerald-500 to-teal-400',
    accent: 'text-emerald-700',
  },
];

export const BehindTheScenesPage: React.FC<BehindTheScenesPageProps> = ({
  onNavigate,
  onOpenCustomOrder,
}) => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 sm:pt-10 pb-16 sm:pb-20 space-y-10 sm:space-y-14">
      {/* Vibrant Studio Header Banner */}
      <div className="rounded-3xl border border-emerald-200/70 bg-gradient-to-r from-emerald-50/90 via-sky-50/70 to-indigo-50/85 p-5 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-end justify-between gap-5">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            Workshop Timelapses · CAD &amp; Slicing Reels
          </p>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight [text-wrap:balance]">
            Behind the Scenes in{' '}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 bg-clip-text text-transparent">
              Reyansh&apos;s Print Lab
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Hit play, scrub the timeline, or switch to 2x speed to see how flat filament spools turn
            into working marble runs, glider planes, and Voronoi sculptures.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('products')}
          className="w-full md:w-auto px-5 py-3 min-h-[46px] rounded-xl bg-gradient-to-r from-indigo-600 via-blue-600 to-violet-600 text-white shadow-md shadow-indigo-600/20 text-sm font-semibold hover:brightness-105 transition-all cursor-pointer whitespace-nowrap"
        >
          See Finished Products
        </button>
      </div>

      {/* 3 Playable Animated Making-Of Video Reels */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {BTS_REELS.map((reel, idx) => (
          <MakerVideoPlayer key={reel.id} reel={reel} accentIndex={idx} />
        ))}
      </section>

      {/* 4-Step Studio Maker Process */}
      <section className="rounded-3xl border border-indigo-200/70 bg-gradient-to-br from-white via-indigo-50/30 to-rose-50/30 shadow-sm p-5 sm:p-8 space-y-6">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200/80 text-xs font-bold text-indigo-600 mb-2">
            From Idea to Toy Shelf
          </span>
          <h2 className="text-2xl font-extrabold text-slate-900">How Every Custom Print Is Made</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 pt-1">
          {STEPS.map((step) => (
            <div
              key={step.num}
              className={`rounded-2xl border ${step.bg} overflow-hidden shadow-xs`}
            >
              <div className={`h-1.5 w-full ${step.strip}`} />
              <div className="p-4 sm:p-5 space-y-2">
                <h3 className={`text-base font-extrabold ${step.accent}`}>{step.num}</h3>
                <p className="text-sm text-slate-700 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Classy Dark & Gold CTA Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 shadow-xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-xl">
          <h3 className="text-2xl font-extrabold text-white">
            Have a Cool Plane or Game Idea?
          </h3>
          <p className="text-sm font-medium text-slate-300">
            Send your sketch or favorite colors and Reyansh will slice a custom 3D model just for you.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenCustomOrder}
          className="w-full sm:w-auto px-6 py-3.5 min-h-[48px] rounded-xl bg-amber-400 text-slate-950 shadow-md text-sm font-bold hover:bg-amber-300 transition-colors cursor-pointer whitespace-nowrap"
        >
          Request a Custom Build
        </button>
      </div>
    </div>
  );
};
