import React, { useState } from 'react';

const galleryItems = [
  {
    id: 1,
    type: 'Kegiatan',
    title: 'Pertemuan Perdana',
    location: 'Aula Dinas Pendidikan',
    date: '2025',
    src: '/Images/foto-kegiatan-1.jpeg',
    alt: 'Pertemuan Perdana guru-guru Bahasa Inggris',
    desc: 'Melakukan pertemuan perdana untuk membahas pengurus baru'
  },
  {
    id: 2,
    type: 'Kegiatan',
    title: 'Pertemuan Perdana',
    location: 'Aula Dinas Pendidikan',
    date: '2025',
    src: '/Images/foto-kegiatan-2.jpeg',
    alt: 'Pertemuan Perdana guru-guru Bahasa Inggris',
    desc: 'Melakukan pertemuan perdana untuk membahas pengurus baru'
  },
  {
    id: 3,
    type: 'Workshop',
    title: "RPP",
    location: 'Aula Dinas Pendidikan',
    date: '2025',
    src: '/Images/foto-kegiatan-3.jpeg',
    alt: 'Diskusi RPP',
    desc: "Diskusi RPP dan kegiatan lainnnya"
  },
  {
    id: 4,
    type: 'Lomba',
    title: 'Lomba Inovasi Media Pembelajaran',
    location: 'Lokasi',
    date: 'date',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAY3RVgAKfz93xz4sNa1R89Q4dYWoa8B45NcWWIl8UeMf7KzAO2ssmR4eGvzWVsnwXI5i_SS65JIf1Hp_CrxV6A-rWm7lbKB-y5Y1b4Jm6N8SjxwTfSJyP9ykPOc-pjX-rP47myw0aTwWQyxKW2MYJ0onuyFAgeoGw72YkaCWE7yD-8ifw-oYC5qj7gbywy3WyZVWpn9jpuzJI7eoCWLqAy7KQajKgH7uAU8UvLak88mIE4SPlJqRNQuxY3n6fRjHTJlav-n_xzV5jL',
    alt: 'Lomba Inovasi Media Pembelajaran',
    desc: 'Lomba inovasi media pembelajaran berbasis digital tingkat kabupaten Tana Toraja.'
  },
  {
    id: 5,
    type: 'Kegiatan',
    title: "RPP",
    location: 'Aula Dinas Pendidikan',
    date: '2025',
    src: '/Images/foto-kegiatan-3.jpeg',
    alt: 'Diskusi RPP',
    desc: "Diskusi RPP dan kegiatan lainnnya"
  },
];

const Galeri = () => {
  const [activeFilter, setActiveFilter] = useState('Semua');
  const [selectedImage, setSelectedImage] = useState(null);

  const filters = ['Semua', 'Workshop', 'Lomba', 'Kegiatan'];

  const filteredItems = activeFilter === 'Semua'
    ? galleryItems
    : galleryItems.filter(item => item.type === activeFilter);

  const openLightbox = (item) => setSelectedImage(item);
  const closeLightbox = () => setSelectedImage(null);

  const navigateLightbox = (direction) => {
    if (!selectedImage) return;
    const currentIndex = filteredItems.findIndex(i => i.id === selectedImage.id);
    if (currentIndex === -1) return;

    let nextIndex = currentIndex + direction;
    if (nextIndex < 0) nextIndex = filteredItems.length - 1;
    if (nextIndex >= filteredItems.length) nextIndex = 0;

    setSelectedImage(filteredItems[nextIndex]);
  };

  return (
    <div className="px-6 md:px-12 py-8 md:py-12 pa-sekong-pattern flex-1">
      {/* Hero / Section Header */}
      <section className="max-w-7xl mx-auto mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#FAF5F0] tracking-tighter mb-4 leading-tight">
              Dokumentasi <br /><span className="text-primary">Jejak Digital</span> Pendidik
            </h2>
            <p className="text-on-surface-variant text-lg font-light leading-relaxed">
              Arsip visual kegiatan kolaboratif guru MGMP Bahasa Inggris di Tana Toraja. Menjaga semangat kebersamaan dan pengembangan profesional.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 bg-surface-container-low p-1.5 rounded-lg border border-outline-variant/10 shadow-xl overflow-x-auto">
            {filters.map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 md:px-6 py-2 text-sm font-medium transition-colors rounded-md whitespace-nowrap ${activeFilter === filter
                  ? 'bg-primary-container text-white font-bold tracking-wide'
                  : 'text-on-surface/60 hover:text-on-surface'
                  }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Masonry Grid */}
      <section className="max-w-7xl mx-auto">
        <div className="masonry-grid">
          {filteredItems.map(item => (
            <div
              key={item.id}
              className="masonry-item group relative overflow-hidden bg-surface-container rounded-xl cursor-pointer"
              onClick={() => openLightbox(item)}
            >
              <img
                className="w-full transition-transform duration-700 group-hover:scale-110"
                src={item.src}
                alt={item.alt}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-6 flex flex-col justify-end">
                <span className="text-primary text-[10px] font-bold uppercase tracking-widest mb-2">{item.type}</span>
                <h3 className="text-white text-xl font-bold mb-1">{item.title}</h3>
                <p className="text-white/60 text-sm">{item.location} • {item.date}</p>
              </div>
            </div>
          ))}
          {filteredItems.length === 0 && (
            <div className="text-center py-12 text-on-surface-variant col-span-full">
              Tidak ada foto untuk kategori ini.
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto mt-24">
        <div className="bg-surface-container-low border border-outline-variant/15 p-8 md:p-12 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 hidden md:block">
            <span className="material-symbols-outlined text-9xl text-primary">collections</span>
          </div>
          <div className="relative z-10">
            <h2 className="text-2xl md:text-3xl font-bold text-[#FAF5F0] mb-4">Punya Dokumentasi Kegiatan?</h2>
            <p className="text-on-surface-variant max-w-lg mb-8 text-sm md:text-base">
              Bantu kami memperkaya arsip MGMP. Unggah foto kegiatan terbaik Anda untuk dibagikan kepada rekan sejawat.
            </p>
            <button className="px-6 md:px-8 py-3 bg-primary-container text-white font-bold rounded hover:bg-on-primary-fixed-variant transition-all flex items-center gap-2 group text-sm md:text-base">
              Unggah Foto <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">upload</span>
            </button>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-6">
          <button
            className="absolute top-6 right-6 md:top-8 md:right-8 text-white/60 hover:text-white z-50"
            onClick={closeLightbox}
          >
            <span className="material-symbols-outlined text-4xl">close</span>
          </button>

          <div className="max-w-5xl w-full flex flex-col items-center relative z-10">
            <img
              className="max-h-[60vh] md:max-h-[768px] object-contain border border-white/10"
              src={selectedImage.src}
              alt={selectedImage.alt}
            />
            <div className="mt-8 text-center max-w-2xl px-4">
              <h4 className="text-xl md:text-2xl font-bold text-white mb-2">{selectedImage.title}</h4>
              <p className="text-white/70 text-sm md:text-base">{selectedImage.desc}</p>
            </div>
          </div>

          <button
            className="absolute left-4 md:left-8 text-white/40 hover:text-white z-50 p-2"
            onClick={(e) => { e.stopPropagation(); navigateLightbox(-1); }}
          >
            <span className="material-symbols-outlined text-4xl md:text-6xl">chevron_left</span>
          </button>
          <button
            className="absolute right-4 md:right-8 text-white/40 hover:text-white z-50 p-2"
            onClick={(e) => { e.stopPropagation(); navigateLightbox(1); }}
          >
            <span className="material-symbols-outlined text-4xl md:text-6xl">chevron_right</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default Galeri;
