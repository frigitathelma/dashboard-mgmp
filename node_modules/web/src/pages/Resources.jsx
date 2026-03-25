import React from 'react';

const Resources = () => {
  return (
    <div className="px-6 md:px-12 pa-sekong-pattern min-h-full pb-20">
      {/* Header Section */}
      <section className="max-w-7xl mx-auto mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-2">
            <span className="text-tertiary font-bold tracking-[0.2em] text-xs uppercase">Arsip Dokumen</span>
            <h1 className="text-5xl font-extrabold tracking-tighter text-[#FAF5F0] text-glow-orange">Sumber Daya</h1>
            <p className="text-on-surface-variant max-w-xl body-lg">Akses modul ajar, materi presentasi, dan dokumen administrasi kurikulum merdeka yang telah dikurasi oleh tim MGMP.</p>
          </div>
          {/* Search Component */}
          <div className="relative w-full md:w-96 group">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-tertiary transition-colors">search</span>
            <input className="w-full bg-surface-container-highest border-none focus:ring-0 focus:border-b focus:border-tertiary text-on-surface py-4 pl-12 pr-4 rounded-lg placeholder:text-on-surface-variant/50 transition-all outline-none" placeholder="Cari dokumen atau modul..." type="text" />
          </div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="max-w-7xl mx-auto mb-10 overflow-x-auto">
        <div className="flex gap-4 min-w-max pb-4">
          <button className="px-8 py-3 bg-primary-container text-on-primary font-bold rounded-DEFAULT shadow-[0_0_20px_rgba(233,107,50,0.2)]">Semua Berkas</button>
          <button className="px-8 py-3 bg-surface-container-low border border-outline-variant/20 hover:border-primary-container/50 transition-colors text-on-surface font-medium">Fase A (Kelas VII)</button>
          <button className="px-8 py-3 bg-surface-container-low border border-outline-variant/20 hover:border-primary-container/50 transition-colors text-on-surface font-medium">Fase B (Kelas VIII)</button>
          <button className="px-8 py-3 bg-surface-container-low border border-outline-variant/20 hover:border-primary-container/50 transition-colors text-on-surface font-medium">Fase C (Kelas IX)</button>
          <button className="px-8 py-3 bg-surface-container-low border border-outline-variant/20 hover:border-primary-container/50 transition-colors text-on-surface font-medium">Administrasi</button>
        </div>
      </section>

      {/* Resources Bento Grid */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {/* Resource Card 1 */}
        <div className="group relative bg-surface-container-low rounded-xl overflow-hidden hover:translate-y-[-4px] transition-all duration-300">
          <div className="absolute left-0 top-0 w-1 h-full bg-primary-container"></div>
          <div className="p-6">
            <div className="flex justify-between items-start mb-8">
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-secondary-container/30">
                <span className="material-symbols-outlined text-secondary">picture_as_pdf</span>
              </div>
              <span className="px-3 py-1 bg-surface-container-highest text-tertiary text-[10px] font-bold uppercase tracking-widest rounded-full">Fase A</span>
            </div>
            <h3 className="text-lg font-bold text-on-surface leading-tight mb-2 group-hover:text-primary-container transition-colors">Modul Ajar: Introducing Yourself</h3>
            <p className="text-xs text-on-surface-variant mb-6 line-clamp-2">Memperkenalkan diri menggunakan bahasa Inggris sederhana.</p>
            <div className="flex items-center justify-between border-t border-outline-variant/10 pt-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-xs text-on-surface-variant">download</span>
                <span className="text-xs font-semibold text-on-surface-variant">0 Unduhan</span>
              </div>
              <button className="p-2 rounded-full hover:bg-primary-container/10 text-primary-container">
                <span className="material-symbols-outlined">download_for_offline</span>
              </button>
            </div>
          </div>
        </div>

        {/* Resource Card 2 */}
        <div className="group relative bg-surface-container-low rounded-xl overflow-hidden hover:translate-y-[-4px] transition-all duration-300">
          <div className="p-6">
            <div className="flex justify-between items-start mb-8">
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-blue-900/20">
                <span className="material-symbols-outlined text-blue-400">description</span>
              </div>
              <span className="px-3 py-1 bg-surface-container-highest text-tertiary text-[10px] font-bold uppercase tracking-widest rounded-full">Administrasi</span>
            </div>
            <h3 className="text-lg font-bold text-on-surface leading-tight mb-2 group-hover:text-primary-container transition-colors">Template RPP Inspiratif Semester Ganjil</h3>
            <p className="text-xs text-on-surface-variant mb-6 line-clamp-2">Format DOCX yang mudah diedit sesuai kebutuhan sekolah masing-masing.</p>
            <div className="flex items-center justify-between border-t border-outline-variant/10 pt-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-xs text-on-surface-variant">download</span>
                <span className="text-xs font-semibold text-on-surface-variant">0 Unduhan</span>
              </div>
              <button className="p-2 rounded-full hover:bg-primary-container/10 text-primary-container">
                <span className="material-symbols-outlined">download_for_offline</span>
              </button>
            </div>
          </div>
        </div>

        {/* Resource Card 3 (Asymmetric Hero Card) */}
        <div className="md:col-span-2 group relative overflow-hidden rounded-xl bg-surface-container-high border border-outline-variant/10">
          <div className="absolute inset-0 z-0">
            <img alt="Toraja traditional house roof" className="w-full h-full object-cover opacity-20 group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7kauNaMqJttvjD6-7Qbk4Z9eDTuG3a6YyZHYiOaZmWoZg0Mj2SMqo84QrfMwpp3JThB9rY96ubVJiZgJf4FRH-Dqwy-u3IbfxBO9GHklNDoS3B_6GiqvApNkjsNYZXALMmlgmAgF9lt-HWKHIBUDOPAstWys4a6tEvmOlN5jj1uSWHNnwn1ZA-64QjrtK5fs-3Ju9bnLyHyanYIWEE8SihJ3HPk84bj9gA8q8l2DfgLDq4scbcI1CLosHr5eazkGQUyOR26lwtvue" />
            <div className="absolute inset-0 bg-gradient-to-r from-surface-container-high via-surface-container-high/60 to-transparent"></div>
          </div>
          <div className="relative z-10 p-8 h-full flex flex-col justify-center">
            <span className="text-tertiary font-bold tracking-[0.2em] text-[10px] uppercase mb-2">Featured Material</span>
            <h3 className="text-3xl font-extrabold text-[#FAF5F0] max-w-md mb-4 leading-tight">Mastery Course: English Communication Skills</h3>
            <p className="text-on-surface-variant max-w-sm mb-8">Pelajari keterampilan berbahasa Inggris melalui praktik komunikasi interaktif untuk siswa Fase A.</p>
            <div className="flex items-center gap-6">
              <button className="bg-primary-container text-on-primary px-6 py-3 rounded-DEFAULT font-bold flex items-center gap-3 hover:bg-primary-fixed-dim transition-colors">
                <span className="material-symbols-outlined">cloud_download</span>
                Unduh Paket Lengkap (25MB)
              </button>
              <span className="text-sm font-semibold text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">visibility</span> 0 Views
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Empty State / Load More Section */}
      <section className="max-w-7xl mx-auto mt-16 text-center border-t border-outline-variant/10 pt-12">
        <p className="text-on-surface-variant text-sm mb-6 italic">Menampilkan 4 dari 10 sumber daya yang tersedia.</p>
        <button className="bg-surface-container border border-outline-variant/30 text-[#FAF5F0] px-10 py-4 font-bold uppercase tracking-widest text-xs hover:bg-surface-container-high transition-colors">Muat Lebih Banyak</button>
      </section>
    </div>
  );
};

export default Resources;
