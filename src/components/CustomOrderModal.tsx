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
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-[2px] flex items-end sm:items-center justify-center sm:p-4"
      onClick={resetAndClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="custom-order-title"
        className="bg-white rounded-t-2xl sm:rounded-2xl border-2 border-slate-900 shadow-[6px_6px_0px_#2563EB] max-w-xl w-full max-h-[92dvh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Pinned Header — Always Visible on Mobile */}
        <div className="shrink-0 flex items-center justify-between gap-4 px-5 py-4 border-b-2 border-slate-900 bg-sky-50">
          <div>
            <p className="text-xs font-bold text-blue-600">Custom 3D Print Request</p>
            <h3 id="custom-order-title" className="text-lg sm:text-2xl font-extrabold text-slate-900">
              Design Your Own 3D Print or Game
            </h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close order form"
            className="min-w-[44px] min-h-[44px] shrink-0 flex items-center justify-center rounded-xl border-2 border-slate-900 bg-rose-100 text-slate-900 hover:bg-rose-200 active:translate-y-0.5 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {submittedTicket ? (
            <div className="py-4 text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl border-2 border-slate-900 bg-emerald-200 text-emerald-900 flex items-center justify-center mx-auto shadow-[3px_3px_0px_#0F172A]">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <p className="font-mono text-xs font-bold text-blue-600">
                  Request Ticket · {submittedTicket}
                </p>
                <h4 className="text-xl font-extrabold text-slate-900 mt-1">
                  Awesome! Leo Got Your Custom Build Idea
                </h4>
                <p className="text-sm text-slate-700 mt-2 max-w-md mx-auto leading-relaxed">
                  We saved your build specs for{' '}
                  <span className="font-bold text-slate-900">{projectType}</span> in{' '}
                  <span className="font-bold text-slate-900">{primaryColor.name}</span> &amp;{' '}
                  <span className="font-bold text-slate-900">{accentColor.name}</span>
                  {customNameplate ? ` with custom text "${customNameplate}"` : ''}.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-amber-100 border-2 border-slate-900 text-left text-xs text-slate-800 space-y-1">
                <p>
                  <span className="font-extrabold text-slate-900">Builder Note:</span> Leo reviews
                  new custom color &amp; CAD requests after school and replies with a 3D slicer
                  preview within 24 hours.
                </p>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                className="w-full sm:w-auto px-6 py-3 min-h-[46px] rounded-xl bg-blue-600 text-white border-2 border-slate-900 shadow-[3px_3px_0px_#0F172A] text-sm font-bold hover:bg-blue-700 cursor-pointer"
              >
                Back to Studio
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  What should Leo design &amp; print for you?
                </label>
                <select
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full rounded-xl border-2 border-slate-900 bg-sky-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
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
                  <p className="text-xs font-bold text-slate-800 mb-2">
                    Main Color: <span className="text-blue-700">{primaryColor.name}</span>
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {FILAMENT_COLORS.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setPrimaryColorId(c.id)}
                        aria-label={`Main color ${c.name}`}
                        className={`w-10 h-10 rounded-full flex items-center justify-center border-2 cursor-pointer ${
                          primaryColorId === c.id ? 'border-slate-900 scale-105' : 'border-slate-300'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      >
                        {primaryColorId === c.id && <Check className="w-4 h-4 text-white" />}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold text-slate-800 mb-2">
                    Gear / Wing Accent: <span className="text-red-600">{accentColor.name}</span>
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {FILAMENT_COLORS.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setAccentColorId(c.id)}
                        aria-label={`Accent color ${c.name}`}
                        className={`w-10 h-10 rounded-full flex items-center justify-center border-2 cursor-pointer ${
                          accentColorId === c.id ? 'border-slate-900 scale-105' : 'border-slate-300'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      >
                        {accentColorId === c.id && <Check className="w-4 h-4 text-white" />}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5">
                    Kid&apos;s Name or Initials on Toy (Optional)
                  </label>
                  <input
                    type="text"
                    maxLength={16}
                    placeholder="e.g. MAX 2026"
                    value={customNameplate}
                    onChange={(e) => setCustomNameplate(e.target.value)}
                    className="w-full rounded-xl border-2 border-slate-900 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Parent or Maker Name"
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    className="w-full rounded-xl border-2 border-slate-900 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  Parent Email for 3D Preview
                </label>
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full rounded-xl border-2 border-slate-900 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  Custom Track, Plane Wing, or Gift Ideas
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell Leo what colors, obstacles, or plane style you'd love!"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-xl border-2 border-slate-900 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-4 py-3 min-h-[46px] rounded-xl border-2 border-slate-900 bg-white text-sm font-bold text-slate-800 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-3 min-h-[46px] rounded-xl bg-red-500 text-white border-2 border-slate-900 shadow-[3px_3px_0px_#0F172A] text-sm font-extrabold hover:bg-red-600 cursor-pointer"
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
