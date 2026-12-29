import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface ImageLightboxProps {
  imageSrc: string | null;
  imageAlt: string;
  caption?: string;
  onClose: () => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  imageSrc,
  imageAlt,
  caption,
  onClose,
}) => {
  useEffect(() => {
    if (!imageSrc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [imageSrc, onClose]);

  if (!imageSrc) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Expanded app screenshot"
      onClick={onClose}
    >
      <div
        className="relative max-w-lg w-full flex flex-col items-center gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="self-end inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0E1522] border border-white/15 text-xs font-medium text-white hover:bg-[#141E30] transition-colors min-h-[38px]"
        >
          <X className="w-4 h-4" />
          Close preview
        </button>
        <div className="w-full max-h-[78vh] overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl flex items-center justify-center">
          <img
            src={imageSrc}
            alt={imageAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full max-h-[78vh] object-contain"
          />
        </div>
        {caption && (
          <p className="text-center text-sm text-slate-300 max-w-md">{caption}</p>
        )}
      </div>
    </div>
  );
};
