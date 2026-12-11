import React, { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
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
    q: 'How did Leo learn to design these at age 14?',
    a: 'He started at age 11 printing simple backpack name tags, then taught himself CAD gear ratios, aerodynamics for indoor gliders, and Voronoi lattice sculpting.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenCustomOrder }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-20 space-y-10 sm:space-y-14">
      {/* Split Intro: Meet the 14-Year-Old Maker */}
      <section className="rounded-3xl border border-slate-200/80 bg-gradient-to-br from-white via-indigo-50/40 to-amber-50/40 p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-4 sm:space-y-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-rose-600">
            Meet the Maker · Age 14 · 8th Grade CAD Builder
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.08] [text-wrap:balance]">
            Hi, I&apos;m Leo — I Turn Wild Ideas Into Real 3D Toys.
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
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-600/20 text-sm font-semibold hover:from-indigo-700 hover:to-blue-700 transition-all cursor-pointer"
            >
              Play My Marble Game
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenCustomOrder}
              className="px-5 py-3 min-h-[46px] rounded-xl border border-slate-300 bg-white text-slate-800 shadow-sm text-sm font-semibold hover:bg-slate-50 hover:border-slate-400 transition-all cursor-pointer"
            >
              Challenge Leo With an Idea
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          <div className="rounded-2xl overflow-hidden border border-slate-200/80 shadow-lg bg-slate-100">
            <img
              src="/assets/aistudio/106357_cbaa4b04.jpg"
              alt="Voronoi lattice eagle printed by Leo"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover min-h-[210px] sm:min-h-[240px]"
            />
          </div>
          <div className="rounded-2xl overflow-hidden border border-slate-200/80 shadow-lg bg-slate-100">
            <img
              src="/assets/aistudio/unnamed__16__00e7a54b.png"
              alt="Motorized 3D printed marble run built by Leo"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover min-h-[210px] sm:min-h-[240px]"
            />
          </div>
        </div>
      </section>

      {/* Studio Maker Setup & Workbench Specs */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/75 via-white to-sky-50/50 shadow-sm p-6 space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">01. CAD &amp; Design</p>
          <h3 className="text-lg font-extrabold text-slate-900">Parametric &amp; Mesh Tools</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Precision gear tolerances (0.25mm clearance) for moving marble lifts, combined with
            organic Voronoi mesh sculpting for airy wildlife figures.
          </p>
        </div>

        <div className="rounded-2xl border border-rose-200/80 bg-gradient-to-br from-rose-50/75 via-white to-amber-50/50 shadow-sm p-6 space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-rose-600">02. Print Lab Hardware</p>
          <h3 className="text-lg font-extrabold text-slate-900">Direct-Drive FDM Printers</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            0.4mm hardened brass nozzles printing 0.16mm–0.20mm smooth layers on textured PEI
            magnetic spring-steel plates.
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50/75 via-white to-teal-50/50 shadow-sm p-6 space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">03. Materials</p>
          <h3 className="text-lg font-extrabold text-slate-900">100% Plant-Based PLA</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Bright, high-impact toy colors and silk metallics that stay sturdy during play without
            brittle splinters or harsh chemical smells.
          </p>
        </div>
      </section>

      {/* Interactive Kid & Parent FAQ */}
      <section className="max-w-3xl space-y-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-1">Questions &amp; Answers</p>
          <h2 className="text-2xl font-extrabold text-slate-900">
            Things Kids &amp; Parents Always Ask
          </h2>
        </div>

        <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200/90 bg-white shadow-sm overflow-hidden">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className={`w-full px-5 sm:px-6 py-4 min-h-[52px] text-left flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                    isOpen ? 'bg-indigo-50/50' : 'hover:bg-slate-50/80'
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
                  <div className="px-5 sm:px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed bg-indigo-50/50">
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
