import React, { useEffect, useState } from 'react';
import { ShieldCheck, Lock, X, ArrowRight } from 'lucide-react';

interface AdminAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthenticated: () => void;
}

const ADMIN_PIN = '7781';

export const AdminAuthModal: React.FC<AdminAuthModalProps> = ({
  isOpen,
  onClose,
  onAuthenticated,
}) => {
  const [step, setStep] = useState<'confirm' | 'pin'>('confirm');
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setStep('confirm');
      setPin('');
      setError('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.trim() === ADMIN_PIN) {
      onAuthenticated();
    } else {
      setError('Incorrect PIN. Please try again.');
      setPin('');
    }
  };

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 h-dvh overflow-y-auto overscroll-contain">
        <div className="min-h-full flex flex-col p-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-auth-title"
        className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-sm w-full overflow-hidden m-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-indigo-600 via-rose-500 to-amber-500" />
        <div className="p-6 space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div className="w-11 h-11 rounded-2xl bg-indigo-50 border border-indigo-200/80 text-indigo-600 flex items-center justify-center">
              {step === 'confirm' ? (
                <ShieldCheck className="w-5 h-5" />
              ) : (
                <Lock className="w-5 h-5" />
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close admin prompt"
              className="w-9 h-9 rounded-full border border-slate-200 bg-slate-50 text-slate-500 hover:text-slate-900 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {step === 'confirm' ? (
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-1">
                  Studio Access
                </p>
                <h3 id="admin-auth-title" className="text-xl font-extrabold text-slate-900">
                  Open Admin Dashboard?
                </h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  Manage products, update descriptions, and add or remove product photos.
                </p>
              </div>
              <div className="flex items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-2.5 px-4 min-h-[44px] rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => setStep('pin')}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 min-h-[44px] rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-sm font-semibold shadow-sm hover:brightness-105 cursor-pointer"
                >
                  Yes, Open
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handlePinSubmit} className="space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-1">
                  Verification Required
                </p>
                <h3 id="admin-auth-title" className="text-xl font-extrabold text-slate-900">
                  Enter Admin PIN
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Please enter the 4-digit PIN to unlock the Admin Dashboard.
                </p>
              </div>

              <div>
                <input
                  type="password"
                  inputMode="numeric"
                  autoFocus
                  maxLength={8}
                  placeholder="Enter PIN"
                  value={pin}
                  onChange={(e) => {
                    setPin(e.target.value);
                    if (error) setError('');
                  }}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-center font-mono text-lg tracking-[0.35em] text-slate-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500"
                />
                {error && (
                  <p className="text-xs font-semibold text-rose-600 mt-1.5 text-center">{error}</p>
                )}
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-2.5 px-4 min-h-[44px] rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 px-4 min-h-[44px] rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-sm font-semibold shadow-sm hover:brightness-105 cursor-pointer"
                >
                  Unlock
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
        </div>
      </div>
    </div>
  );
};
