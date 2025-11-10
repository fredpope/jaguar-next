import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Offspring Media - Jaguar van Paemel',
  description: 'View photos, videos, and media of Jaguar van Paemel\'s successful offspring competing internationally.',
};

export default function OffspringMedia() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-800 to-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Offspring Media</h1>
          <p className="text-xl text-gray-200 max-w-3xl">
            Discover the achievements of Jaguar van Paemel&apos;s progeny competing at shows around the world.
          </p>
        </div>
      </section>

      {/* Social Media Updates */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Latest Updates</h2>
            <p className="text-gray-700 mb-4">
              For the newest updates and footage of Jaguar&apos;s progeny, follow us on social media:
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z"/>
                </svg>
                Instagram
              </a>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Facebook
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Offspring */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900">Featured Offspring</h2>

          {/* Jewel ASK Z */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Jewel ASK Z (2016)</h3>
            <p className="text-gray-600 mb-2"><strong>Dam:</strong> Diamant de Semilly</p>
            <p className="text-gray-700 leading-relaxed">
              Premium stallion approved for breeding in Denmark. &quot;Jumps with good bascule and good hind
              technique. Jumps with a good overview and powerful leaving the ground.&quot;
            </p>
          </div>

          {/* Otis Blue */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Otis Blue (2014)</h3>
            <p className="text-gray-600 mb-2"><strong>Dam:</strong> Numero Uno</p>
            <div className="text-gray-700 leading-relaxed space-y-2">
              <p>🏆 6-year-old division champion in Wellington, Florida (2020)</p>
              <p>🏆 Competed at 1.45+ level (2022)</p>
              <p>🏆 Placed 2* 140 at World Cup, Herning, Denmark as 7-year-old</p>
            </div>
          </div>

          {/* Other Notable Offspring */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Other Notable Offspring</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="border-l-4 border-blue-600 pl-4">
                <h4 className="font-bold text-gray-900 mb-1">J&apos;Adore Z (2019)</h4>
                <p className="text-gray-700">Free jumping at BWP Wambeek</p>
              </div>
              <div className="border-l-4 border-blue-600 pl-4">
                <h4 className="font-bold text-gray-900 mb-1">Just Gran van Ten Bos (2014)</h4>
                <p className="text-gray-700">Showing 1.30+ in Mexico</p>
              </div>
              <div className="border-l-4 border-blue-600 pl-4">
                <h4 className="font-bold text-gray-900 mb-1">J&apos;Adore van Paemel (2013)</h4>
                <p className="text-gray-700">Jumping 1.35 by 2022</p>
              </div>
              <div className="border-l-4 border-blue-600 pl-4">
                <h4 className="font-bold text-gray-900 mb-1">Additional Progeny</h4>
                <p className="text-gray-700">Multiple offspring competing at 1.20-1.30+ levels</p>
              </div>
            </div>
          </div>

          {/* Breed Registrations */}
          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-3">Breed Registrations</h3>
            <p className="text-gray-700">
              Offspring include <strong>Zangersheide</strong> and <strong>Belgian Warmblood</strong> registrations,
              demonstrating the quality and versatility of Jaguar&apos;s breeding program.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">Interested in Breeding?</h2>
          <p className="text-xl text-gray-700 mb-8">
            Contact us to learn more about breeding to Jaguar van Paemel
          </p>
          <Link
            href="/contact"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
