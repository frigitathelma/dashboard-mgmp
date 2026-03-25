const Highlight = () => {
  return (
    <section className="px-8 md:px-16 py-24 bg-surface">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div className="max-w-xl">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6">Highlight Kegiatan</h2>
          <p className="text-[#FAF5F0]/60 leading-relaxed">Menelusuri jejak langkah kami dalam memajukan literasi bahasa Inggris melalui pendekatan budaya lokal.</p>
        </div>
        <a className="text-tertiary font-bold text-sm uppercase tracking-widest flex items-center gap-2 hover:translate-x-2 transition-transform" href="#">
          Lihat Semua <span className="material-symbols-outlined">arrow_right_alt</span>
        </a>
      </div>
      <div className="grid grid-cols-12 gap-6">
        {/* Large Featured Card */}
        <div className="col-span-12 md:col-span-8 bg-surface-container relative h-[500px] overflow-hidden group">
          <img alt="Teacher Workshop" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQgNMUihOezeVv9qf3Na58VZOiH3-XRBTVyjqNJVdf8bgF80Y_NCs6KRzgizztDqCXISe8NGtVr4ZNx3tWUPq_-Rse4tsht2GnlAutcj-dghK3tZMnw6ymx1g5kktyUfFVJdj35jRtsYKYouOYJIPgkYFdHIR9tjSs1VS5t8h2X_KEg0RkssqE60OTC-ukhCpGXieqjMWWdyMDx8MAeBwqP7wGqTXZxhdz2NU3Ix2Ij48ovE8Ancv7D7guA-EgID-XRkvXq8_pAkbz" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-8">
            <span className="bg-primary-container text-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest mb-4 inline-block">Workshop Utama</span>
            <h3 className="text-3xl font-bold text-white mb-2">Kurikulum Merdeka di Bumi Toraya</h3>
            <p className="text-white/70 text-sm max-w-md">Strategi pengajaran Bahasa Inggris kontekstual berbasis kearifan lokal Tana Toraja.</p>
          </div>
        </div>
        {/* Small Cards Stack */}
        <div className="col-span-12 md:col-span-4 flex flex-col gap-6">
          <div className="flex-1 bg-surface-container p-6 relative group overflow-hidden">
            <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity">
              <img alt="Cultural Event" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAm6m5uJJD0hSKCd-t-LzzJJ5f2X13OURCgLL0bv5jWeGVFTU1AATfSH81Y88WEtuXDP3BBnO7cdne9GdgDDVaUJHuxrY7iL9lV7s78nPywpmzG19D62vrRAKTeLKceMSkQo72QkopTMFoXrjfm9nhnKgZMWtmzfKL7ClYV9thUjJ-3ljmgGxuxh335Y6qzyySkWvv_Wc5j_I5Wy7JrEJowGxWEKAlBE1OrdUmLRDWBLwXlgHn7UJ0KjlUx5OE05EdJHq8DCcNLVrqH" />
            </div>
            <div className="relative z-10 h-full flex flex-col justify-end">
              <p className="text-tertiary font-bold text-xs mb-1">CULTURAL TRIP</p>
              <h4 className="text-xl font-bold">Field Trip Pendidik ke Kete' Kesu</h4>
            </div>
          </div>
          <div className="flex-1 bg-surface-container p-6 relative group overflow-hidden">
            <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity">
              <img alt="Meeting" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAi9Bl7M3aSXfLF2HslcQw_IEemGlHU6CUA8zFJCl0dYgIASjQU42WBYfwW_HqLq418GdsZ0FStmzpqkGPF2XmmRoPsPs9FtUQmOBbbKZmPwLyZ9YZfsBdw4P7iuJDcuL72Ee4LtffWZoDNhmC0CZRDKWGdeM5dcvKCuMr4DIOE_z6w75ry2vGhcmUmRa3pjzaxBtP-gbtVG2kedDkik_zdxhCBQwHfX8cPn-Ie7s0_qRxQT9_F4rCXsIiIH3wQKv-tFma-T_laNJC" />
            </div>
            <div className="relative z-10 h-full flex flex-col justify-end">
              <p className="text-tertiary font-bold text-xs mb-1">PLANNING</p>
              <h4 className="text-xl font-bold">Rapat Koordinasi Semester Genap</h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Highlight;
