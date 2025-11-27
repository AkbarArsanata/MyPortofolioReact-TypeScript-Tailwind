// src/components/Certificates.tsx
import React, { useState, useMemo } from 'react';
import { certificatesData, certificateCategories } from '../assets/certificates/certificatesData';
import type { Certificate as CertificateType } from '../assets/certificates/certificatesData'; // <-- Type-only import

// JANGAN import react-pdf atau pdfjs

const Certificates: React.FC = () => {
  const [currentFilter, setCurrentFilter] = useState<string>('all');
  const [shownCount, setShownCount] = useState<number>(3);

  const initialCount = 3;
  const loadMoreCount = 3;

  // Filter dan urutkan berdasarkan currentFilter
  const filteredAndSortedCertificates = useMemo(() => {
    let results = [...certificatesData];
    if (currentFilter !== 'all') {
      results = results.filter(cert => cert.category === currentFilter);
    }
    results.sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      if (dateA > dateB) return -1;
      if (dateA < dateB) return 1;
      return b.id.localeCompare(a.id); // Urutkan ID descending jika tanggal sama
    });
    return results;
  }, [currentFilter]);

  const displayedCertificates = filteredAndSortedCertificates.slice(0, shownCount);

  const showMoreButton = filteredAndSortedCertificates.length > shownCount;
  const showLessButton = shownCount > initialCount;

  const handleShowMore = () => {
    setShownCount(prev => prev + loadMoreCount);
  };

  const handleShowLess = () => {
    setShownCount(initialCount);
  };

  // Fungsi untuk memformat tanggal
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  // Hitung jumlah sertifikat per kategori untuk tampilan tombol filter
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: certificatesData.length };
    certificatesData.forEach(cert => {
      counts[cert.category] = (counts[cert.category] || 0) + 1;
    });
    return counts;
  }, []);

  // --- Komponen untuk Kartu Sertifikat ---
  const CertificateCard: React.FC<{ cert: CertificateType }> = ({ cert }) => {
    // Gunakan thumbnailUrl yang sudah dihasilkan di certificatesData.tsx
    const thumbnailPath = cert.thumbnailUrl;

    return (
      <a
        key={cert.id}
        href={cert.pdfUrl} // Tetap gunakan href untuk membuka PDF asli
        target="_blank"
        rel="noopener noreferrer"
        className="block group"
        aria-label={`View certificate: ${cert.title} issued by ${cert.issuer}`}
      >
        <div className="bg-slate-800/40 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6 flex flex-col h-full cursor-pointer hover:shadow-xl hover:shadow-slate-800/30 transition-all duration-300">
          {/* Badge Penerbit */}
          <div className="mb-4">
            <span className="px-3 py-1 bg-slate-700 text-green-400 rounded-full text-xs border border-slate-600 whitespace-nowrap">
              {cert.issuer}
            </span>
          </div>

          {/* Container untuk Preview Gambar Statis dari certificatesData.tsx */}
          <div className="relative rounded-xl overflow-hidden mb-4 bg-slate-700/30 flex items-center justify-center aspect-video">
            {/* Gambar thumbnail statis dari folder public, path diambil dari certificatesData */}
            <img
              src={thumbnailPath}
              alt={`HD Thumbnail for ${cert.title}`}
              className="w-full h-full object-contain max-h-[150px] max-w-full"
              loading="lazy" // Gunakan lazy loading untuk efisiensi
              // Tambahkan fallback jika thumbnail tidak ditemukan
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.onerror = null; // Hindari loop jika fallback gagal
                // Ganti dengan placeholder
                target.src = '/path/to/your/placeholder-image.png'; // Ganti dengan path placeholder kamu
              }}
            />
          </div>

          <div className="flex-1">
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-green-400 transition-colors duration-300">
              {cert.title}
            </h3>
            {cert.description && (
              <p className="text-slate-400 mb-4 text-sm flex-1">
                {cert.description}
              </p>
            )}
            <div className="space-y-2">
              {cert.duration && (
                <div className="flex items-center text-slate-500 text-xs">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {cert.duration}
                </div>
              )}
              <div className="flex items-center text-slate-500 text-xs">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {formatDate(cert.date)}
              </div>
            </div>
          </div>
        </div>
      </a>
    );
  };

  return (
    <section id="certificates" className="py-20 md:py-28 bg-linear-to-br from-slate-900 via-gray-900 to-slate-900 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_30%,rgba(100,116,139,0.1)_1px,transparent_1px),radial-gradient(circle_at_80%_70%,rgba(148,163,184,0.1)_1px,transparent_1px)] bg-size-[200px_200px,150px_150px]"></div>
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-16">
            <div className="text-center md:text-left mb-8 md:mb-0">
              <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                My <span className="bg-linear-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">Learning Journey</span>
              </h2>
              <p className="text-slate-400 text-lg max-w-2xl">
                Certificates that validate my expertise in data science and artificial intelligence
              </p>
              <div className="flex justify-center md:justify-start gap-6 mt-6">
                <div className="bg-slate-800/60 rounded-lg p-4 border border-slate-700">
                  <div className="text-2xl font-bold text-green-400">{certificatesData.length}</div>
                  <div className="text-slate-400 text-sm">Total Certificates</div>
                </div>
                <div className="bg-slate-800/60 rounded-lg p-4 border border-slate-700">
                  <div className="text-2xl font-bold text-blue-400">{displayedCertificates.length}</div>
                  <div className="text-slate-400 text-sm">Currently Showing</div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {certificateCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setCurrentFilter(cat.id);
                  setShownCount(initialCount);
                }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${currentFilter === cat.id
                  ? 'bg-slate-800/80 text-green-400 border-green-500/50 shadow-lg shadow-green-500/20'
                  : 'bg-slate-800/40 text-slate-300 border-slate-700 hover:bg-slate-700/50 hover:text-white'
                  }`}
              >
                {cat.label} <span className="text-slate-400">({categoryCounts[cat.id] || 0})</span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {displayedCertificates.map((cert) => (
              <CertificateCard key={cert.id} cert={cert} />
            ))}
          </div>

          {(showMoreButton || showLessButton) && (
            <div className="flex justify-center gap-4">
              {showMoreButton && (
                <button
                  onClick={handleShowMore}
                  className="px-6 py-3 bg-linear-to-r from-green-500/20 to-blue-500/20 text-green-400 font-semibold rounded-xl transition-all duration-300 shadow-sm border border-green-500/30 hover:bg-linear-to-r hover:from-green-500/40 hover:to-blue-500/40 hover:text-white hover:shadow-lg cursor-pointer"
                  type="button"
                  aria-label="Show more certificates"
                >
                  Show More Certificates
                </button>
              )}
              {showLessButton && (
                <button
                  onClick={handleShowLess}
                  className="px-6 py-3 bg-slate-800/80 hover:bg-slate-700/80 text-white font-semibold rounded-xl transition-all duration-300 shadow-sm border border-slate-600 hover:border-slate-500 hover:shadow-lg cursor-pointer"
                  type="button"
                  aria-label="Show fewer certificates"
                >
                  Show Less
                </button>
              )}
            </div>
          )}

          {filteredAndSortedCertificates.length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">📋</div>
              <h3 className="text-2xl font-bold text-slate-300">No certificates found</h3>
              <p className="text-slate-500 mt-2">Try adjusting your filters</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Certificates;