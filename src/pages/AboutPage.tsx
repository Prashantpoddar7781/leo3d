import React, { useState } from 'react';
import { ChevronDown, ArrowRight, Cpu, Printer, Leaf, Sparkles } from 'lucide-react';
import { PageId } from '../data/catalog';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onOpenCustomOrder: () => void;
}

const FAQS = [
  {
    q: 'Is the 3D-printed plastic safe for kids?',
    a: 'Yes! Every model is printed in plant-based PLA filament made from cornstarch—non-toxic, odor-free, and sanded smooth at snap joints so there are no sharp edges.',
  },
  {
    q: 'Can I pick my own colors or put my name on a toy?',
    a: 'Totally. You can mix and match red, cobalt blue, sunny yellow, lime mint, or silk silver—and add up to 16 characters of embossed text on planes or marble run bases.',
  },
  {
    q: 'How long does it take to print a custom marble run or plane?',
    a: 'Smaller gliders and gear cubes take 3.5 to 5 hours to print after school. Full motorized marble runs take around 24 hours across 18 modular pieces.',
  },
  {
    q: 'How did Reyansh learn to design these at age 14?',
    a: 'He started at age 11 printing simple backpack name tags, then taught himself CAD gear ratios, aerodynamics for indoor gliders, and Voronoi lattice sculpting.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenCustomOrder }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 sm:pt-10 pb-16 sm:pb-20 space-y-10 sm:space-y-14">
      {/* Vibrant Split Intro: Meet the 14-Year-Old Maker */}
      <section className="relative overflow-hidden rounded-3xl border border-rose-200/70 bg-gradient-to-br from-rose-50/90 via-indigo-50/60 to-amber-50/85 p-5 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-amber-400/15 blur-3xl"
        />
        <div className="relative lg:col-span-7 flex flex-col justify-center space-y-4 sm:space-y-5">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-sm border border-rose-200/80 text-xs font-bold text-rose-600 shadow-xs w-fit">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Meet the Maker · Age 14 · 8th Grade CAD Builder
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.08] [text-wrap:balance]">
            Hi, I&apos;m Reyansh — I Turn Wild Ideas Into{' '}
            <span className="bg-gradient-to-r from-rose-600 via-indigo-600 to-amber-500 bg-clip-text text-transparent">
              Real 3D Toys.
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            When I was 11, I got curious about how plastic gears fit together inside board games.
            Three years and over 1,100 print hours later, my bedroom desk runs dual-color 3D
            printers to build flying gliders, intricate Voronoi sculptures, and working chain-lift
            marble coasters.
          </p>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            My favorite part isn&apos;t just hitting &ldquo;print&rdquo;—it&apos;s watching
            younger kids launch a glider plane across the room or crank the yellow marble gear for
            the very first time.
          </p>
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-gradient-to-r from-indigo-600 via-blue-600 to-violet-600 text-white shadow-md shadow-indigo-600/25 text-sm font-semibold hover:brightness-105 transition-all cursor-pointer"
            >
              Play My Marble Game
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenCustomOrder}
              className="px-5 py-3 min-h-[46px] rounded-xl border border-amber-300 bg-gradient-to-r from-amber-50 to-orange-50 text-amber-900 shadow-sm text-sm font-semibold hover:brightness-98 transition-all cursor-pointer"
            >
              Challenge Reyansh With an Idea
            </button>
          </div>
        </div>

        <div className="relative lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-4">
          <div className="rounded-2xl overflow-hidden border-2 border-rose-200/90 shadow-lg shadow-rose-950/10 bg-slate-100">
            <img
              src="/assets/products/12_Twisty_Star.jpg"
              alt="Twisty Star Fidget printed by Reyansh"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover min-h-[170px] sm:min-h-[240px]"
            />
          </div>
          <div className="rounded-2xl overflow-hidden border-2 border-indigo-200/90 shadow-lg shadow-indigo-950/10 bg-slate-100">
            <img
              src="/assets/aistudio/unnamed__16__00e7a54b.png"
              alt="Motorized 3D printed marble run built by Reyansh"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover min-h-[170px] sm:min-h-[240px]"
            />
          </div>
        </div>
      </section>

      {/* Studio Maker Setup & Workbench Specs */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
        <div className="rounded-2xl border border-indigo-200/90 bg-gradient-to-br from-indigo-50/80 via-white to-sky-50/60 shadow-sm overflow-hidden">
          <div className="h-1.5 w-full bg-gradient-to-r from-indigo-600 to-sky-400" />
          <div className="p-5 sm:p-6 space-y-2.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm shadow-indigo-600/25">
                <Cpu className="w-4 h-4" />
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">01. CAD &amp; Design</p>
            </div>
            <h3 className="text-lg font-extrabold text-slate-900">Parametric &amp; Mesh Tools</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Precision gear tolerances (0.25mm clearance) for moving marble lifts, combined with
              organic Voronoi mesh sculpting for airy wildlife figures.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-rose-200/90 bg-gradient-to-br from-rose-50/80 via-white to-amber-50/60 shadow-sm overflow-hidden">
          <div className="h-1.5 w-full bg-gradient-to-r from-rose-500 to-amber-500" />
          <div className="p-5 sm:p-6 space-y-2.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-rose-500 text-white flex items-center justify-center shadow-sm shadow-rose-500/25">
                <Printer className="w-4 h-4" />
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-rose-600">02. Print Lab Hardware</p>
            </div>
            <h3 className="text-lg font-extrabold text-slate-900">Direct-Drive FDM Printers</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              0.4mm hardened brass nozzles printing 0.16mm–0.20mm smooth layers on textured PEI
              magnetic spring-steel plates.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-200/90 bg-gradient-to-br from-emerald-50/80 via-white to-teal-50/60 shadow-sm overflow-hidden">
          <div className="h-1.5 w-full bg-gradient-to-r from-emerald-500 to-teal-400" />
          <div className="p-5 sm:p-6 space-y-2.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm shadow-emerald-600/25">
                <Leaf className="w-4 h-4" />
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">03. Materials</p>
            </div>
            <h3 className="text-lg font-extrabold text-slate-900">100% Plant-Based PLA</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Bright, high-impact toy colors and silk metallics that stay sturdy during play without
              brittle splinters or harsh chemical smells.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Kid & Parent FAQ */}
      <section className="max-w-3xl space-y-5">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200/80 text-xs font-bold text-indigo-600 mb-2">
            Questions &amp; Answers
          </span>
          <h2 className="text-2xl font-extrabold text-slate-900">
            Things Kids &amp; Parents Always Ask
          </h2>
        </div>

        <div className="divide-y divide-slate-200/80 rounded-3xl border border-indigo-200/80 bg-white shadow-sm overflow-hidden">
          <div className="h-1.5 w-full bg-gradient-to-r from-indigo-500 via-rose-500 to-amber-500" />
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className={`w-full px-5 sm:px-6 py-4 min-h-[52px] text-left flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                    isOpen ? 'bg-gradient-to-r from-indigo-50/70 via-rose-50/30 to-amber-50/40' : 'hover:bg-slate-50/80'
                  }`}
                >
                  <span className="text-sm sm:text-base font-bold text-slate-900">{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 text-indigo-600' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed bg-gradient-to-r from-indigo-50/70 via-rose-50/30 to-amber-50/40">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
