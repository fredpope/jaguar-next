import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-[500px] bg-gradient-to-r from-gray-800 to-gray-900 text-white">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Jaguar van Paemel
            </h1>
            <p className="text-xl md:text-2xl mb-6">
              2009 Zangersheide Showjumper Stallion
            </p>
            <p className="text-lg md:text-xl text-gray-200">
              Competing at Grand Prix level with phenomenal technique, beautiful style, and scope to spare
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/gallery"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                View Gallery
              </Link>
              <Link
                href="/offspring-media"
                className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                Offspring Media
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900">About Jaguar van Paemel</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Jaguar van Paemel is a 2009 Belgian Warmblood stallion bred by Luc Van Eeckhoudt and
                Karin Verdeyen of Stoeterij Van Paemel in Brussels. The stallion was approved by both
                BWP and Zangersheide (2012), where evaluators deemed him <strong>&quot;one of the best stallions.&quot;</strong>
              </p>
              <p>
                His sire is <strong>Cicero Z van Paemel</strong>, also bred by Stoeterij Paemel.
                His dam, Sissi, traces to <strong>Sandro</strong> and <strong>Argentan</strong>.
              </p>
              <p>
                Under rider Dirk Demeersman in Europe, Jaguar competed in over 100 FEI classes up to
                1m50 (Grand Prix level). He subsequently competed with Aldrick Cheronnet of France at
                heights up to 1.60m before relocating to America in March 2019.
              </p>
            </div>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Expert observation noted that he demonstrates <strong>&quot;phenomenal technique and a beautiful
                style with scope to spare&quot;</strong> along with <strong>&quot;a big stride, and moves across the
                ground with a dignified grace.&quot;</strong>
              </p>
              <p>
                Jaguar sired approximately 75 foals in Europe before arriving in North America.
                His offspring have entered competition, and his son <strong>Jewel ASK Z</strong> achieved
                stallion approval in Denmark. He is <strong>WFFS negative</strong>.
              </p>
              <p>
                The stallion exhibits a calm disposition, living safely with dogs, children, and nearby
                mares without requiring electric fencing or barred stall doors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Highlights */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-900 text-center">Key Highlights</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-blue-600 text-4xl mb-4">🏆</div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">Competition Record</h3>
              <p className="text-gray-700">
                Over 100 FEI classes at Grand Prix level (1m50-1m60), competing across Europe
                and now in America.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-blue-600 text-4xl mb-4">🐴</div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">Superior Pedigree</h3>
              <p className="text-gray-700">
                Sired by Cicero Z van Paemel, approved by BWP and Zangersheide.
                Dam line traces to Sandro and Argentan.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-blue-600 text-4xl mb-4">⭐</div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">Proven Producer</h3>
              <p className="text-gray-700">
                Approximately 75 foals with successful offspring competing internationally,
                including approved stallions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Notable Offspring Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900">Notable Offspring</h2>
          <div className="space-y-6">
            <div className="border-l-4 border-blue-600 pl-6 py-2">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Jewel ASK Z (2016)</h3>
              <p className="text-gray-700">
                <strong>Dam:</strong> Diamant de Semilly. Premium stallion approved for breeding in Denmark.
                &quot;Jumps with good bascule and good hind technique. Jumps with a good overview and powerful leaving the ground.&quot;
              </p>
            </div>
            <div className="border-l-4 border-blue-600 pl-6 py-2">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Otis Blue (2014)</h3>
              <p className="text-gray-700">
                <strong>Dam:</strong> Numero Uno. 6-year-old division champion in Wellington, Florida (2020).
                Competed at 1.45+ level (2022). Placed 2* 140 at World Cup, Herning, Denmark as 7-year-old.
              </p>
            </div>
            <div className="border-l-4 border-blue-600 pl-6 py-2">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Additional Successful Progeny</h3>
              <ul className="text-gray-700 space-y-1 list-disc list-inside">
                <li>J&apos;Adore Z (2019) - Free jumping at BWP Wambeek</li>
                <li>Just Gran van Ten Bos (2014) - Showing 1.30+ in Mexico</li>
                <li>J&apos;Adore van Paemel (2013) - Jumping 1.35 by 2022</li>
                <li>Multiple other offspring competing at 1.20-1.30+ levels</li>
              </ul>
            </div>
          </div>
          <div className="mt-8">
            <Link
              href="/offspring-media"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
            >
              View All Offspring Media
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Questions or Inquiries?</h2>
          <p className="text-xl mb-8 text-gray-300">
            Contact us to learn more about Jaguar van Paemel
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
