import React, { useEffect, useRef, useState } from 'react';
import { FILAMENT_COLORS, PRODUCTS, ProductItem } from '../data/catalog';
import { productDemoVideo } from '../data/productDemos';
import { Box } from 'lucide-react';

interface ProductVisualProps {
  product: ProductItem;
  selectedColorId?: string;
  className?: string;
}

const canHoverPlay = () =>
  window.matchMedia('(any-hover: hover)').matches ||
  window.matchMedia('(any-pointer: fine)').matches ||
  window.matchMedia('(hover: hover)').matches;

const catalogPhotoFor = (productId: string) =>
  PRODUCTS.find((item) => item.id === productId)?.imageUrl;

const withRetry = (src: string) => {
  if (!src.startsWith('/')) return src;
  return `${src.split('?')[0]}?retry=1`;
};

export const ProductVisual: React.FC<ProductVisualProps> = ({
  product,
  selectedColorId,
  className = '',
}) => {
  const fallbackPhoto = catalogPhotoFor(product.id);
  const preferredPhoto = product.imageUrl || fallbackPhoto || '';
  const [photoSrc, setPhotoSrc] = useState(preferredPhoto);
  const [imgError, setImgError] = useState(false);
  const [demoPlaying, setDemoPlaying] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const demoSrc = productDemoVideo(product.id);

  const activeColor =
    FILAMENT_COLORS.find((c) => c.id === (selectedColorId || product.defaultColorId)) ||
    FILAMENT_COLORS[0];

  useEffect(() => {
    setPhotoSrc(preferredPhoto);
    setImgError(false);
    setDemoPlaying(false);
  }, [product.id, preferredPhoto]);

  useEffect(() => {
    if (!demoSrc) return;
    const root = rootRef.current;
    const video = videoRef.current;
    if (!root || !video) return;

    const card = root.closest('article') ?? root;
    let hovering = false;
    let inView = false;
    let visitActive = false;
    let finishedVisit = false;
    let playsCompleted = 0;

    const showStill = () => {
      video.pause();
      video.currentTime = 0;
      setDemoPlaying(false);
    };

    const endVisit = () => {
      visitActive = false;
      finishedVisit = false;
      playsCompleted = 0;
      showStill();
    };

    const playDemo = () => {
      video.muted = true;
      video.defaultMuted = true;
      video.loop = false;
      video.playsInline = true;
      setDemoPlaying(true);
      const playAttempt = video.play();
      if (playAttempt) {
        playAttempt.catch(() => {
          window.setTimeout(() => {
            if (!visitActive) return;
            void video.play().catch(() => setDemoPlaying(false));
          }, 120);
        });
      }
    };

    const startVisit = () => {
      if (finishedVisit) {
        showStill();
        return;
      }
      if (visitActive) return;
      visitActive = true;
      playsCompleted = 0;
      video.currentTime = 0;
      playDemo();
    };

    const syncPlayback = () => {
      if (document.hidden) {
        endVisit();
        return;
      }
      const shouldPlay = hovering || card.matches(':hover') || (!canHoverPlay() && inView);
      if (!shouldPlay) {
        endVisit();
        return;
      }
      startVisit();
    };

    const onEnter = () => {
      hovering = true;
      syncPlayback();
    };
    const onLeave = () => {
      hovering = false;
      syncPlayback();
    };
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
      const over = event.target instanceof Node && card.contains(event.target);
      if (over === hovering) {
        if (over && (!visitActive || video.paused) && !finishedVisit) syncPlayback();
        return;
      }
      hovering = over;
      syncPlayback();
    };
    const onVisibility = () => syncPlayback();
    const onEnded = () => {
      if (!visitActive) return;
      playsCompleted += 1;
      if (playsCompleted < 2) {
        video.currentTime = 0;
        playDemo();
        return;
      }
      visitActive = false;
      finishedVisit = true;
      showStill();
    };

    card.addEventListener('pointerenter', onEnter);
    card.addEventListener('pointerleave', onLeave);
    card.addEventListener('mouseenter', onEnter);
    card.addEventListener('mouseleave', onLeave);
    document.addEventListener('pointermove', onPointerMove);
    document.addEventListener('visibilitychange', onVisibility);
    video.addEventListener('ended', onEnded);

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = Boolean(entry?.isIntersecting && entry.intersectionRatio >= 0.45);
        syncPlayback();
      },
      { threshold: [0, 0.45, 0.7] },
    );
    observer.observe(root);

    return () => {
      card.removeEventListener('pointerenter', onEnter);
      card.removeEventListener('pointerleave', onLeave);
      card.removeEventListener('mouseenter', onEnter);
      card.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibility);
      video.removeEventListener('ended', onEnded);
      observer.disconnect();
      video.pause();
    };
  }, [demoSrc, product.id, photoSrc, imgError]);

  const handlePhotoError = () => {
    if (fallbackPhoto && photoSrc.split('?')[0] !== fallbackPhoto) {
      setPhotoSrc(fallbackPhoto);
      return;
    }
    if (photoSrc.startsWith('/') && !photoSrc.includes('retry=1')) {
      setPhotoSrc(withRetry(photoSrc));
      return;
    }
    setImgError(true);
  };

  if (photoSrc && !imgError) {
    return (
      <div
        ref={rootRef}
        className={`relative w-full h-full overflow-hidden bg-slate-100 ${className}`}
      >
        <img
          src={photoSrc}
          alt={product.title}
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={handlePhotoError}
          className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
            demoPlaying ? 'opacity-0' : 'opacity-100'
          }`}
        />
        {demoSrc && (
          <video
            ref={videoRef}
            src={demoSrc}
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            poster={photoSrc}
            aria-hidden="true"
            className={`absolute inset-0 w-full h-full object-contain bg-slate-950 pointer-events-none transition-opacity duration-200 ${
              demoPlaying ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
      </div>
    );
  }

  if ((photoSrc || product.imageUrl) && imgError) {
    return (
      <div
        className={`relative w-full h-full flex flex-col items-center justify-center p-6 bg-slate-100 text-slate-600 ${className}`}
      >
        <Box className="w-10 h-10 mb-2 text-slate-400" />
        <p className="text-sm font-medium text-center text-slate-700">{product.title}</p>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-50/80 via-slate-50 to-amber-50/70 overflow-hidden ${className}`}
    >
      {/* Subtle 3D print bed grid */}
      <svg
        className="absolute inset-0 w-full h-full opacity-45"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`grid-${product.id}`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#CBD5E1" strokeWidth="0.75" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${product.id})`} />
      </svg>

      {product.svgVariant === 'skydart-plane' && (
        <svg viewBox="0 0 320 240" className="relative z-10 w-4/5 h-4/5 drop-shadow-md">
          {/* Shadow */}
          <ellipse cx="160" cy="202" rx="88" ry="12" fill="#0F172A" opacity="0.1" />
          {/* Rear Wing */}
          <polygon
            points="72,118 44,92 84,96 108,118"
            fill={activeColor.accentHex}
            stroke="#0F172A"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Tail Fin */}
          <polygon
            points="68,122 52,66 86,88 94,122"
            fill={activeColor.hex}
            stroke="#0F172A"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Far Wing */}
          <polygon
            points="152,114 210,72 232,78 186,118"
            fill={activeColor.accentHex}
            stroke="#0F172A"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Fuselage */}
          <path
            d="M 60 122 L 245 104 Q 278 106 276 120 Q 274 134 236 138 L 66 136 Z"
            fill={activeColor.hex}
            stroke="#0F172A"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Cockpit Canopy */}
          <path
            d="M 176 109 Q 204 92 230 106 Z"
            fill="#FFFFFF"
            stroke="#0F172A"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Near Swept Wing */}
          <polygon
            points="126,128 96,174 136,176 184,128"
            fill={activeColor.accentHex}
            stroke="#0F172A"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Racing Stripe */}
          <line
            x1="84"
            y1="128"
            x2="246"
            y2="118"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Snap Joint Markers */}
          <circle cx="150" cy="128" r="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <circle cx="88" cy="126" r="3.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
        </svg>
      )}

      {product.svgVariant === 'turboprop-plane' && (
        <svg viewBox="0 0 320 240" className="relative z-10 w-4/5 h-4/5 drop-shadow-md">
          <ellipse cx="160" cy="204" rx="92" ry="12" fill="#0F172A" opacity="0.1" />
          {/* Top Wing */}
          <path
            d="M 62 96 L 260 80 L 254 106 L 70 118 Z"
            fill={activeColor.hex}
            stroke="#0F172A"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Left Engine Pod + Prop */}
          <rect
            x="96"
            y="104"
            width="28"
            height="24"
            rx="6"
            fill={activeColor.accentHex}
            stroke="#0F172A"
            strokeWidth="2.5"
          />
          <ellipse cx="110" cy="128" rx="22" ry="5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <circle cx="110" cy="128" r="5" fill="#0F172A" />

          {/* Right Engine Pod + Prop */}
          <rect
            x="198"
            y="98"
            width="28"
            height="24"
            rx="6"
            fill={activeColor.accentHex}
            stroke="#0F172A"
            strokeWidth="2.5"
          />
          <ellipse cx="212" cy="122" rx="22" ry="5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <circle cx="212" cy="122" r="5" fill="#0F172A" />

          {/* Fuselage */}
          <rect
            x="130"
            y="78"
            width="62"
            height="92"
            rx="28"
            fill={activeColor.hex}
            stroke="#0F172A"
            strokeWidth="2.8"
          />
          {/* Tail */}
          <polygon
            points="152,78 160,42 170,78"
            fill={activeColor.accentHex}
            stroke="#0F172A"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Windshield */}
          <path
            d="M 140 112 Q 161 98 182 112 L 178 128 Q 161 122 144 128 Z"
            fill="#E0F2FE"
            stroke="#0F172A"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Landing Wheels */}
          <line x1="142" y1="168" x2="134" y2="188" stroke="#0F172A" strokeWidth="3.5" />
          <line x1="180" y1="168" x2="188" y2="188" stroke="#0F172A" strokeWidth="3.5" />
          <circle cx="134" cy="190" r="10" fill="#0F172A" />
          <circle cx="134" cy="190" r="4" fill="#FFFFFF" />
          <circle cx="188" cy="190" r="10" fill="#0F172A" />
          <circle cx="188" cy="190" r="4" fill="#FFFFFF" />
        </svg>
      )}

      {product.svgVariant === 'gear-cube' && (
        <svg viewBox="0 0 320 240" className="relative z-10 w-4/5 h-4/5 drop-shadow-md">
          <ellipse cx="160" cy="206" rx="70" ry="10" fill="#0F172A" opacity="0.1" />
          {/* Cube Isometric Body */}
          <polygon
            points="160,44 236,84 160,124 84,84"
            fill="#FFFFFF"
            stroke="#0F172A"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <polygon
            points="84,84 160,124 160,198 84,158"
            fill={activeColor.hex}
            stroke="#0F172A"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <polygon
            points="236,84 160,124 160,198 236,158"
            fill={activeColor.accentHex}
            stroke="#0F172A"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Top Gear Ring */}
          <circle cx="160" cy="84" r="22" fill={activeColor.hex} stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="160" cy="84" r="9" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
          {/* Left Gear & Captive Marble */}
          <circle cx="122" cy="141" r="20" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="122" cy="141" r="7" fill={activeColor.accentHex} stroke="#0F172A" strokeWidth="2" />
          {/* Right Maze Path */}
          <path
            d="M 180 132 L 214 114 L 214 148 L 184 164"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="214" cy="134" r="7" fill="#F59E0B" stroke="#0F172A" strokeWidth="2" />
        </svg>
      )}

      {product.svgVariant === 'flexi-rocket' && (
        <svg viewBox="0 0 320 240" className="relative z-10 w-4/5 h-4/5 drop-shadow-md">
          <ellipse cx="160" cy="204" rx="68" ry="10" fill="#0F172A" opacity="0.1" />
          {/* Left & Right Fins */}
          <polygon
            points="126,144 92,184 128,176"
            fill={activeColor.accentHex}
            stroke="#0F172A"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <polygon
            points="194,144 228,184 192,176"
            fill={activeColor.accentHex}
            stroke="#0F172A"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          {/* Articulated Flexi Rings */}
          <rect
            x="126"
            y="156"
            width="68"
            height="22"
            rx="10"
            fill={activeColor.hex}
            stroke="#0F172A"
            strokeWidth="2.6"
          />
          <rect
            x="122"
            y="130"
            width="76"
            height="24"
            rx="10"
            fill="#FFFFFF"
            stroke="#0F172A"
            strokeWidth="2.6"
          />
          <rect
            x="124"
            y="104"
            width="72"
            height="24"
            rx="10"
            fill={activeColor.hex}
            stroke="#0F172A"
            strokeWidth="2.6"
          />
          {/* Nose Cone */}
          <path
            d="M 126 104 Q 160 34 194 104 Z"
            fill={activeColor.accentHex}
            stroke="#0F172A"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          {/* Porthole Window */}
          <circle cx="160" cy="116" r="11" fill="#E0F2FE" stroke="#0F172A" strokeWidth="2.5" />
          {/* Flame Exhaust */}
          <path
            d="M 144 178 Q 160 208 176 178 Z"
            fill="#F59E0B"
            stroke="#0F172A"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
};
