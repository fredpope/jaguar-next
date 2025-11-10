'use client';

import { useEffect } from 'react';
import Image from 'next/image';

interface LightboxProps {
  images: { src: string; alt: string; caption?: string }[];
  currentIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function Lightbox({ images, currentIndex, onClose, onNext, onPrev }: LightboxProps) {
  const currentImage = images[currentIndex];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose, onNext, onPrev]);

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-95 flex items-center justify-center">
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white text-4xl hover:text-gray-300 transition z-10"
        aria-label="Close"
      >
        &times;
      </button>

      {/* Previous button */}
      {currentIndex > 0 && (
        <button
          onClick={onPrev}
          className="absolute left-4 text-white text-5xl hover:text-gray-300 transition z-10"
          aria-label="Previous"
        >
          ‹
        </button>
      )}

      {/* Next button */}
      {currentIndex < images.length - 1 && (
        <button
          onClick={onNext}
          className="absolute right-4 text-white text-5xl hover:text-gray-300 transition z-10"
          aria-label="Next"
        >
          ›
        </button>
      )}

      {/* Image */}
      <div className="max-w-6xl max-h-[90vh] w-full px-4 flex flex-col items-center">
        <div className="relative w-full h-[80vh] flex items-center justify-center">
          <img
            src={currentImage.src}
            alt={currentImage.alt}
            className="max-w-full max-h-full object-contain"
          />
        </div>

        {/* Caption */}
        {currentImage.caption && (
          <div className="text-white text-center mt-4 px-4 py-2 bg-black bg-opacity-70 rounded">
            <p>{currentImage.caption}</p>
          </div>
        )}

        {/* Counter */}
        <div className="text-white text-center mt-2">
          {currentIndex + 1} / {images.length}
        </div>
      </div>
    </div>
  );
}
