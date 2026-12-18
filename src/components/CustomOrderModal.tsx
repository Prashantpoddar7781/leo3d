import React, { useEffect, useState } from 'react';
import { X, Check, CheckCircle2 } from 'lucide-react';
import { FILAMENT_COLORS } from '../data/catalog';

interface CustomOrderModalProps {
  isOpen: boolean;
  initialProject?: string;
  initialColorId?: string;
  onClose: () => void;
}

const PROJECT_OPTIONS = [
  'Custom Motorized Marble Run Game',
  'Custom Fidget / Articulated Toy',
  'Custom Name Clicker Keychain',
  'SkyDart or Custom 3D Plane',
  'Voronoi Sculpture / Desk Art',
  'Pocket Gear-Maze Fidget Cube',
  'Brand New Kid Idea (Describe Below)',
];

export const CustomOrderModal: React.FC<CustomOrderModalProps> = ({
  isOpen,
  initialProject,
  initialColorId,
  onClose,
}) => {
  const [projectType, setProjectType] = useState(initialProject || PROJECT_OPTIONS[0]);
  const [primaryColorId, setPrimaryColorId] = useState(initialColorId || 'toy-red');
  const [accentColorId, setAccentColorId] = useState('cobalt-blue');
  const [customNameplate, setCustomNameplate] = useState('');
  const [buyerName, setBuyerName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);

  useEffect(() => {
    if (initialProject) setProjectType(initialProject);
    if (initialColorId) setPrimaryColorId(initialColorId);
  }, [initialProject, initialColorId]);

  const resetAndClose = () => {
    setSubmittedTicket(null);
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSubmittedTicket(null);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const primaryColor = FILAMENT_COLORS.find((c) => c.id === primaryColorId) || FILAMENT_COLORS[0];
  const accentColor = FILAMENT_COLORS.find((c) => c.id === accentColorId) || FILAMENT_COLORS[1];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ticketId = `LAB-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedTicket(ticketId);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4"
      onClick={resetAndClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="custom-order-title"
        className="bg-white rounded-t-3xl sm:rounded-3xl border border-slate-200 shadow-2xl max-w-xl w-full max-h-[92dvh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Pinned Header — Always Visible on Mobile */}
        <div className="shrink-0 flex items-center justify-between gap-4 px-5 py-4 border-b border-slate-100 bg-slate-50/70">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">Custom 3D Print Request</p>
            <h3 id="custom-order-title" className="text-lg sm:text-2xl font-extrabold text-slate-900">
              Design Your Own 3D Print or Game
            </h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close order form"
            className="min-w-[40px] min-h-[40px] shrink-0 flex items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {submittedTicket ? (
            <div className="py-4 text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl border border-emerald-200 bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <p className="font-mono text-xs font-bold text-indigo-600">
                  Request Ticket · {submittedTicket}
                </p>
                <h4 className="text-xl font-extrabold text-slate-900 mt-1">
                  Awesome! Reyansh Got Your Custom Build Idea
                </h4>
                <p className="text-sm text-slate-600 mt-2 max-w-md mx-auto leading-relaxed">
                  We saved your build specs for{' '}
                  <span className="font-bold text-slate-900">{projectType}</span> in{' '}
                  <span className="font-bold text-slate-900">{primaryColor.name}</span> &amp;{' '}
                  <span className="font-bold text-slate-900">{accentColor.name}</span>
                  {customNameplate ? ` with custom text "${customNameplate}"` : ''}.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-left text-xs text-amber-950/80 space-y-1">
                <p>
                  <span className="font-bold text-amber-900">Builder Note:</span> Reyansh reviews
                  new custom color &amp; CAD requests after school and replies with a 3D slicer
                  preview within 24 hours.
                </p>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                className="w-full sm:w-auto px-6 py-3 min-h-[46px] rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-600/20 text-sm font-semibold hover:from-indigo-700 hover:to-blue-700 cursor-pointer"
              >
                Back to Studio
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  What should Reyansh design &amp; print for you?
                </label>
                <select
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                >
                  {PROJECT_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-semibold text-slate-700 mb-2">
                    Main Color: <span className="text-indigo-600 font-bold">{primaryColor.name}</span>
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {FILAMENT_COLORS.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setPrimaryColorId(c.id)}
                        aria-label={`Main color ${c.name}`}
                        className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-all cursor-pointer ${
                          primaryColorId === c.id ? 'border-slate-900 ring-2 ring-slate-900/20 scale-105' : 'border-white ring-1 ring-slate-200'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      >
                        {primaryColorId === c.id && <Check className="w-4 h-4 text-white drop-shadow" />}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-slate-700 mb-2">
                    Gear / Wing Accent: <span className="text-rose-600 font-bold">{accentColor.name}</span>
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {FILAMENT_COLORS.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setAccentColorId(c.id)}
                        aria-label={`Accent color ${c.name}`}
                        className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-all cursor-pointer ${
                          accentColorId === c.id ? 'border-slate-900 ring-2 ring-slate-900/20 scale-105' : 'border-white ring-1 ring-slate-200'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      >
                        {accentColorId === c.id && <Check className="w-4 h-4 text-white drop-shadow" />}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Kid&apos;s Name or Initials on Toy (Optional)
                  </label>
                  <input
                    type="text"
                    maxLength={16}
                    placeholder="e.g. MAX 2026"
                    value={customNameplate}
                    onChange={(e) => setCustomNameplate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Parent or Maker Name"
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Parent Email for 3D Preview
                </label>
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Custom Track, Plane Wing, or Gift Ideas
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell Reyansh what colors, obstacles, or plane style you'd love!"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>

              <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-4 py-3 min-h-[46px] rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-3 min-h-[46px] rounded-xl bg-gradient-to-r from-rose-600 to-amber-500 text-white shadow-md shadow-rose-600/20 text-sm font-semibold hover:brightness-105 transition-all cursor-pointer"
                >
                  Send Custom Request
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
