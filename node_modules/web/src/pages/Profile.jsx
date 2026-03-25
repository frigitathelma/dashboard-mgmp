const Profile = () => {
  return (
    <div className="w-full">
      {/* Top App Bar is theoretically in Layout or we can include the specific Profile app bar here if needed.
          Wait, the provided HTML has a Top App Bar specific to Profile. Since Header.jsx is used in Layout, 
          let's assume Header handles it, or we can just render the hero section directly below.
          Actually, the HTML structure in the prompt has a `<header>` inside `<main>`. 
          Let's include it in Profile.jsx or modify the Layout if Header is global. 
          For now, I'll include the Profile-specific header inside the Profile component 
          to match the design exactly if Header.jsx is different. Let's just follow the provided HTML first. */}

      {/* Top App Bar inside Profile (override or additional) */}
      <header className="sticky top-0 w-full flex justify-between items-center px-12 h-20 bg-surface/80 backdrop-blur-md z-40 border-b border-on-surface/10">
        <div className="flex items-center gap-4">
          <span className="text-2xl font-bold text-on-surface tracking-tighter">Profil <span className="text-primary-container">Organisasi</span></span>
        </div>
        <div className="flex items-center gap-6">
          <button className="text-on-surface/70 hover:text-primary-container transition-colors">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="text-on-surface/70 hover:text-primary-container transition-colors">
            <span className="material-symbols-outlined">settings</span>
          </button>
          <div className="w-10 h-10 rounded-full overflow-hidden border border-primary-container/30">
            <img
              alt="Profile"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDaHgvVDTjaSPaiVQbMuvQhFM3_Cl0AK7PF4hQYKN9pYyGiybPYGY0z1ejyIpf3kJExMCkZqzL0FBtmKQPgaR0OnNKUmGD7SNyV4YhHPJWMowdXbLGmQiJcdWSlIOgTKVPdR9tIgkFcl3DjNlvpFhjYnyN9Q92DnUfhmEqGpn87QmuJTSUJYeP2qbjKvTpvNrjuexP_cV55hf-pLD1z9bs4O2rYkrfkiOz4vs9tFZnGExHdOfGWVOk6HzJloFTd_jE5ZRg0PxsX2GCG"
            />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative px-12 py-24 overflow-hidden bg-surface pa-sekong-pattern">
        <div className="max-w-4xl relative z-10">
          <h2 className="text-headline-lg lg:text-display-lg font-headline font-extrabold tracking-tighter text-on-surface leading-tight mb-6">
            Mewarisi Tradisi, <br />
            <span className="toraja-gradient-text">Mengukir Masa Depan.</span>
          </h2>
          <p className="text-body-lg text-on-surface/70 leading-relaxed max-w-2xl">
            Musyawarah Guru Mata Pelajaran (MGMP) Bahasa Inggris Kabupaten Tana Toraja merupakan wadah profesional bagi para guru Bahasa Inggris pada jenjang SMP/MTs yang bertujuan untuk meningkatkan kompetensi dan kualitas pembelajaran Bahasa Inggris di sekolah. MGMP ini menjadi forum kolaboratif bagi para guru untuk saling berbagi pengalaman, pengetahuan, serta strategi pembelajaran yang inovatif dan relevan dengan perkembangan pendidikan.
          </p>
        </div>
        {/* Decorative Element */}
        <div className="absolute right-0 top-0 w-1/3 h-full opacity-10 pointer-events-none">
          <img
            alt="Pattern"
            className="w-full h-full object-cover grayscale invert"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7pWStmuoKx7AKsaC4-HVBlswS5By0NXqSeU8cM87BwMXzgY87oe4zEWjCHTEpIOwjymIcxUVBg1XiPQ21HuzK5dBdImfD1X8eMAdYXE_sFIbFzXNoAo7firxdcyBkJFbqtMGsx0znSdHzauaRK13igzZaGBExfiGGkVWtQVnDsLsnyTpNQ3qDg4I6xpyneh7U4-2Inw72VNABNuFP6q5kGZ_KvE-Gw79v6jcK9qU7N3m_84I17C4mQvLZ0BmoNXMXERs1Z86Xusxy"
          />
        </div>
      </section>

      {/* Visi & Misi Section */}
      <section className="px-12 py-20 bg-surface-container-low">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Visi */}
          <div className="bg-surface-container p-10 relative group hover:bg-surface-container-high transition-all duration-500">
            <div className="w-16 h-16 bg-primary-container/10 flex items-center justify-center mb-8 border border-primary-container/20">
              <span className="material-symbols-outlined text-primary-container text-4xl">visibility</span>
            </div>
            <h3 className="text-2xl font-bold mb-4 ghost-border pb-4">Visi Kami</h3>
            <p className="text-on-surface/80 leading-relaxed italic">
              "Terwujudnya komunitas MGMP Bahasa Inggris Tana Toraja yang beriman dan bertaqwa kepada Tuhan Yang Maha Esa, profesional, kreatif, berpikir kritis, serta berkarakter dalam meningkatkan kompetensi guru untuk mewujudkan pembelajaran Bahasa Inggris yang berkualitas, inovatif, dan berintegritas.”"
            </p>
          </div>

          {/* Misi */}
          <div className="bg-surface-container p-10 relative group hover:bg-surface-container-high transition-all duration-500 border-l-4 border-primary-container">
            <div className="w-16 h-16 bg-tertiary/10 flex items-center justify-center mb-8 border border-tertiary/20">
              <span className="material-symbols-outlined text-tertiary text-4xl">auto_awesome</span>
            </div>
            <h3 className="text-2xl font-bold mb-4 ghost-border pb-4">Misi Organisasi</h3>
            <ul className="space-y-4 text-on-surface/80">
              <li className="flex gap-3">
                <span className="text-primary-container font-bold">01.</span>
                <span>Menumbuhkan nilai keimanan dan ketaqwaan kepada Tuhan Yang Maha Esa dalam setiap kegiatan MGMP sebagai landasan moral dan etika profesi guru.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary-container font-bold">02.</span>
                <span>Meningkatkan kompetensi profesional guru Bahasa Inggris melalui pelatihan, workshop, diskusi ilmiah, dan berbagi praktik baik dalam pembelajaran.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary-container font-bold">03.</span>
                <span>Mengembangkan kemampuan berpikir kritis, kreatif, dan inovatif dalam merancang serta melaksanakan pembelajaran Bahasa Inggris yang menarik dan bermakna.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary-container font-bold">04.</span>
                <span>Mendorong peningkatan kompetensi kognitif guru melalui penguatan penguasaan materi, strategi pembelajaran, serta pemanfaatan teknologi pendidikan.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary-container font-bold">05.</span>
                <span>Membangun karakter guru yang berintegritas, kolaboratif, dan beretika dalam menjalankan tugas sebagai pendidik.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary-container font-bold">06.</span>
                <span>Menciptakan komunitas belajar yang saling mendukung untuk meningkatkan kualitas pembelajaran dan hasil belajar siswa.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary-container font-bold">07.</span>
                <span>Mengembangkan kegiatan refleksi dan penguatan spiritual untuk membentuk guru yang tidak hanya cerdas secara intelektual tetapi juga matang secara spiritual dan karakter.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="px-12 py-24">
        <div className="mb-16">
          <h2 className="text-headline-md font-bold uppercase tracking-[0.2em] text-primary-container mb-2">Lini Masa</h2>
          <h3 className="text-4xl font-extrabold tracking-tighter">Jejak Perjalanan</h3>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Center Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-px h-full bg-on-surface/10 hidden md:block"></div>

          <div className="space-y-12 md:space-y-24 relative">
            {/* Event 1 */}
            <div className="flex flex-col md:flex-row items-center w-full group">
              <div className="w-full md:w-1/2 md:pr-12 md:text-right mb-8 md:mb-0">
                <span className="text-tertiary font-bold text-xl mb-2 block">2012</span>
                <h4 className="text-xl font-bold mb-2">Peletakan Batu Pertama</h4>
                <p className="text-on-surface/60 text-sm">Pembentukan inisiasi MGMP pertama oleh 15 guru pelopor di Rantepao untuk menyatukan visi pendidikan daerah.</p>
              </div>
              <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-primary-container border-4 border-surface ring-4 ring-primary-container/20 mt-1"></div>
              <div className="hidden md:block w-1/2 pl-12"></div>
            </div>

            {/* Event 2 */}
            <div className="flex flex-col md:flex-row items-center w-full group">
              <div className="hidden md:block w-1/2 pr-12"></div>
              <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-on-surface/30 border-4 border-surface group-hover:bg-primary-container transition-colors mt-1"></div>
              <div className="w-full md:w-1/2 md:pl-12 text-left">
                <span className="text-tertiary font-bold text-xl mb-2 block">2018</span>
                <h4 className="text-xl font-bold mb-2">Ekspansi Digital</h4>
                <p className="text-on-surface/60 text-sm">Peluncuran modul pembelajaran digital pertama yang menjangkau sekolah-sekolah di pelosok Toraja Barat.</p>
              </div>
            </div>

            {/* Event 3 */}
            <div className="flex flex-col md:flex-row items-center w-full group">
              <div className="w-full md:w-1/2 md:pr-12 md:text-right mb-8 md:mb-0">
                <span className="text-tertiary font-bold text-xl mb-2 block">2024</span>
                <h4 className="text-xl font-bold mb-2">E-MGMP Toraya</h4>
                <p className="text-on-surface/60 text-sm">Transformasi menjadi platform digital sanctuary yang terintegrasi, mendukung ribuan guru secara real-time.</p>
              </div>
              <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-on-surface/30 border-4 border-surface group-hover:bg-primary-container transition-colors mt-1"></div>
              <div className="hidden md:block w-1/2 pl-12"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Board of Committee */}
      <section className="px-12 py-24 bg-surface-container-lowest">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-headline-md font-bold uppercase tracking-[0.2em] text-primary-container mb-2">Struktur</h2>
            <h3 className="text-4xl font-extrabold tracking-tighter">Pengurus Inti</h3>
          </div>
          <p className="text-on-surface/60 max-w-sm text-sm">
            Dipimpin oleh para ahli pendidikan yang berkomitmen penuh pada transparansi dan integritas akademik.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Member 1: Ketua */}
          <div className="group text-center">
            <div className="relative mb-6 inline-block">
              <div className="w-48 h-48 rounded-full overflow-hidden border-2 border-primary-container/20 group-hover:border-primary-container transition-all duration-500 group-hover:scale-105">
                <img
                  alt="Ketua"
                  className="w-full h-full object-cover"
                  src="/sherly-surentu.png"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-tertiary rounded-full flex items-center justify-center text-on-tertiary shadow-lg">
                <span className="material-symbols-outlined text-2xl">verified</span>
              </div>
            </div>
            <h4 className="text-xl font-bold text-on-surface">Sherly Surentu, S.Pd, S.Th</h4>
            <p className="text-primary-container text-xs uppercase tracking-widest font-semibold mt-1">Ketua</p>
          </div>

          {/* Member 2: Wakil Ketua */}
          <div className="group text-center">
            <div className="relative mb-6 inline-block">
              <div className="w-48 h-48 rounded-full overflow-hidden border-2 border-primary-container/20 group-hover:border-primary-container transition-all duration-500 group-hover:scale-105">
                <img
                  alt="Wakil Ketua"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBn6vFUIwhy9HlO0YNhBMYMrLk7rBw2TX1y9eVbB0MXavNe0NEqjehw8b8N7ND4KjL1py9SaRny8GDqo06c27JdGZzflOtL7zb-Y9REwComKQyUW33A7mLKVcxPKJTS63nHSABl-4uo0zSKpPn8hWNGs42jznH3M_30Sd2tDc8ztBt2t9ULo7UlbR77YM4J9lntUcpuISiF_LZD6iC-D21h95kIUaBim7G7k9IcLKqZ_41ndm7SMmhhdgkTsyeQBGq_r4rusF7HVbvz"
                />
              </div>
            </div>
            <h4 className="text-xl font-bold text-on-surface">Herman Parapasan, S.Pd</h4>
            <p className="text-primary-container text-xs uppercase tracking-widest font-semibold mt-1">Wakil Ketua</p>
          </div>

          {/* Member 3: Sekretaris */}
          <div className="group text-center">
            <div className="relative mb-6 inline-block">
              <div className="w-48 h-48 rounded-full overflow-hidden border-2 border-primary-container/20 group-hover:border-primary-container transition-all duration-500 group-hover:scale-105">
                <img
                  alt="Sekretaris"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXUe8UQYrz2jkURdvGGeSNImWcpjoQGt7uu2y6_meIC-jebNLVwc5-ovwWfHCgS2R8X34Y7gh2WiTyk2c7rdvC8Q1G4AF_xwTF_93Ssam5KWcPoPHKMWvXSRNxLyPBmSELZjhWFnXwf-eQ6552ToJBQmBDCUsBx5GIEHHOEi3ogYHWv3o51C5gQm6tUIawCm67SMvMj6XP3pMbwAy--GigGlt_Ir7-2pD2gpik_hm7ql6s3krfeyyRe66HlS8blfXCiJ9RdYeLLseJ"
                />
              </div>
            </div>
            <h4 className="text-xl font-bold text-on-surface">Marwati Ali, S.Pd</h4>
            <p className="text-primary-container text-xs uppercase tracking-widest font-semibold mt-1">Sekretaris</p>
          </div>

          {/* Member 4: Bendahara */}
          <div className="group text-center">
            <div className="relative mb-6 inline-block">
              <div className="w-48 h-48 rounded-full overflow-hidden border-2 border-primary-container/20 group-hover:border-primary-container transition-all duration-500 group-hover:scale-105">
                <img
                  alt="Bendahara"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2lkDwwusf14Hg5HecRxZk7eyd5QOMRZy2JUOkxA_PWFOZRWGSQ5uOuSUxDZVnk0dVchObbX8xftr4xTCpaLkYCI17r6oDEsWoWmScjGdFzJ7oce7lGIsoceks2nFBfAskmf5_5zKRHe9k4x4W0MELiURwZvFzC1LcH6xI9Iyvw6CPHZTx5QpL-KaajOqilHxk4xxVl-Zmi-QdOpmO1dGfn3WMxBSyhSkBow2zZhHSlIByeh_q7ZuLnPmkQQJrC65QLVpc2ZsJqnbM"
                />
              </div>
            </div>
            <h4 className="text-xl font-bold text-on-surface">Santiani Palangiran, S.Pd, M.Pd</h4>
            <p className="text-primary-container text-xs uppercase tracking-widest font-semibold mt-1">Bendahara</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Profile;
