const Hero = () => {
  return (
    <section className="relative h-[819px] flex items-center justify-start px-8 md:px-16 overflow-hidden">
      {/* Background Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
      </div>
      {/* Content */}
      <div className="relative z-10 max-w-2xl">
        <div className="flex items-center gap-4 mb-6">
          <div className="h-[1px] w-12 bg-primary"></div>
          <span className="font-['Plus_Jakarta_Sans'] text-xs uppercase tracking-[0.3em] text-primary">Musyawarah Guru Mata Pelajaran</span>
        </div>
        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter text-[#FAF5F0] leading-none mb-4 text-glow-primary">
          E-MGMP<br /><span className="text-primary-container">Toraya</span>
        </h1>
        <p className="text-lg md:text-xl text-[#FAF5F0]/80 font-light max-w-lg mb-10 leading-relaxed">
          Digital Hub MGMP Bahasa Inggris Kabupaten Tana Toraja. Wadah kolaborasi, inovasi, dan peningkatan kompetensi pendidik di bumi Lakipadada.
        </p>
        <div className="flex flex-wrap gap-4">
          <button className="px-10 py-4 bg-primary-container text-white font-bold rounded-DEFAULT hover:bg-on-primary-fixed-variant transition-all active:scale-95 duration-150">
            Jelajahi
          </button>
          <button className="px-10 py-4 border border-on-surface/20 text-[#FAF5F0] font-bold rounded-DEFAULT hover:bg-surface-container-low transition-all active:scale-95 duration-150 backdrop-blur-sm">
            Masuk
          </button>
        </div>
      </div>
      {/* Pa'sekong Lolo Accent Watermark */}
      <div className="absolute right-[-100px] top-1/2 -translate-y-1/2 opacity-5 pointer-events-none hidden xl:block">
        <span className="material-symbols-outlined text-[600px] text-primary select-none">temp_preferences_custom</span>
      </div>
    </section>
  );
};

export default Hero;
