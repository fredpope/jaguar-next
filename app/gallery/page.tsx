'use client';

import { useState } from 'react';
import { Metadata } from 'next';
import Lightbox from '@/components/Lightbox';

// Note: These are placeholder images. Replace with actual images from the WordPress site
const galleryImages = [
  {
    src: 'https://placehold.co/800x600/4169E1/FFFFFF?text=Jaguar+van+Paemel+1',
    alt: 'Jaguar van Paemel',
    caption: 'Winning the 1m40 Grand Prix at Azelhof.',
  },
  {
    src: 'https://placehold.co/800x600/4169E1/FFFFFF?text=Jaguar+van+Paemel+2',
    alt: 'Jaguar van Paemel in competition',
    caption: 'Jaguar van Paemel under Dirk Demeersman in the 1m45 CSI4* Geesteren, 2017.',
  },
  {
    src: 'https://placehold.co/800x600/4169E1/FFFFFF?text=Jaguar+van+Paemel+3',
    alt: 'Jaguar van Paemel jumping',
  },
  {
    src: 'https://placehold.co/800x600/4169E1/FFFFFF?text=Jaguar+van+Paemel+4',
    alt: 'Jaguar van Paemel portrait',
  },
  {
    src: 'https://placehold.co/800x600/4169E1/FFFFFF?text=Jaguar+van+Paemel+5',
    alt: 'Jaguar van Paemel at show',
  },
  {
    src: 'https://placehold.co/800x600/4169E1/FFFFFF?text=Jaguar+van+Paemel+6',
    alt: 'Jaguar van Paemel competing',
  },
  {
    src: 'https://placehold.co/800x600/4169E1/FFFFFF?text=Jaguar+van+Paemel+7',
    alt: 'Jaguar van Paemel in action',
  },
  {
    src: 'https://placehold.co/800x600/4169E1/FFFFFF?text=Jaguar+van+Paemel+8',
    alt: 'Jaguar van Paemel',
  },
  {
    src: 'https://placehold.co/800x600/4169E1/FFFFFF?text=Jaguar+van+Paemel+9',
    alt: 'Jaguar van Paemel showjumping',
  },
  {
    src: 'https://placehold.co/800x600/4169E1/FFFFFF?text=Jaguar+van+Paemel+10',
    alt: 'Jaguar van Paemel',
  },
  {
    src: 'https://placehold.co/800x600/4169E1/FFFFFF?text=Jaguar+van+Paemel+11',
    alt: 'Jaguar van Paemel at competition',
  },
  {
    src: 'https://placehold.co/800x600/4169E1/FFFFFF?text=Jaguar+van+Paemel+12',
    alt: 'Jaguar van Paemel',
  },
  {
    src: 'https://placehold.co/800x600/4169E1/FFFFFF?text=Jaguar+van+Paemel+13',
    alt: 'Jaguar van Paemel jumping',
  },
  {
    src: 'https://placehold.co/800x600/4169E1/FFFFFF?text=Jaguar+van+Paemel+14',
    alt: 'Jaguar van Paemel',
  },
  {
    src: 'https://placehold.co/800x600/4169E1/FFFFFF?text=Jaguar+van+Paemel+15',
    alt: 'Jaguar van Paemel at show',
  },
  {
    src: 'https://placehold.co/800x600/4169E1/FFFFFF?text=Jaguar+van+Paemel+16',
    alt: 'Jaguar van Paemel',
  },
];

export default function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Jaguar Gallery</h1>
          <p className="text-xl text-gray-200 max-w-3xl">
            View photos of Jaguar van Paemel competing at shows across Europe and America.
            Click on any image to view it in full size.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <button
                key={index}
                onClick={() => openLightbox(index)}
                className="relative aspect-square overflow-hidden rounded-lg bg-gray-200 hover:opacity-90 transition group"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition flex items-center justify-center">
                  <svg
                    className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                  </svg>
                </div>
                {image.caption && (
                  <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-70 text-white p-2 text-sm opacity-0 group-hover:opacity-100 transition">
                    {image.caption}
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Note about images */}
          <div className="mt-12 bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
            <h2 className="text-xl font-bold text-gray-900 mb-2">Note</h2>
            <p className="text-gray-700">
              These are placeholder images. To complete the migration, you&apos;ll need to download
              the actual images from the WordPress site and add them to the <code className="bg-gray-200 px-2 py-1 rounded">public/images</code> directory.
              The WordPress images are located in the <code className="bg-gray-200 px-2 py-1 rounded">/wp-content/uploads/</code> directory.
            </p>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <Lightbox
          images={galleryImages}
          currentIndex={currentImageIndex}
          onClose={closeLightbox}
          onNext={nextImage}
          onPrev={prevImage}
        />
      )}
    </div>
  );
}
