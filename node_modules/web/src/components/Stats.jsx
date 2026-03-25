const Stats = () => {
  return (
    <section className="px-8 md:px-16 py-20 bg-surface-container-lowest pa-sekong-pattern">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Stat 1 */}
        <div className="bg-surface-container-low p-8 relative overflow-hidden group">
          <div className="absolute top-0 left-0 h-full w-1 bg-primary-container"></div>
          <p className="text-primary font-bold text-5xl tracking-tighter mb-2 group-hover:scale-110 transition-transform">65</p>
          <p className="font-['Plus_Jakarta_Sans'] text-sm uppercase tracking-widest text-[#FAF5F0]/60">Guru Aktif</p>
          <div className="mt-8 text-[10px] text-[#FAF5F0]/30 italic">Pendidik profesional dari berbagai pelosok Toraja</div>
        </div>
        {/* Stat 2 */}
        <div className="bg-surface-container-low p-8 relative overflow-hidden group">
          <div className="absolute top-0 left-0 h-full w-1 bg-secondary-container"></div>
          <p className="text-on-surface font-bold text-5xl tracking-tighter mb-2 group-hover:scale-110 transition-transform">25</p>
          <p className="font-['Plus_Jakarta_Sans'] text-sm uppercase tracking-widest text-[#FAF5F0]/60">Sekolah Binaan</p>
          <div className="mt-8 text-[10px] text-[#FAF5F0]/30 italic">SMP/SMA/SMK yang terintegrasi secara digital</div>
        </div>
        {/* Stat 3 */}
        <div className="bg-surface-container-low p-8 relative overflow-hidden group">
          <div className="absolute top-0 left-0 h-full w-1 bg-tertiary"></div>
          <p className="text-tertiary font-bold text-5xl tracking-tighter mb-2 group-hover:scale-110 transition-transform">12</p>
          <p className="font-['Plus_Jakarta_Sans'] text-sm uppercase tracking-widest text-[#FAF5F0]/60">Event Tahunan</p>
          <div className="mt-8 text-[10px] text-[#FAF5F0]/30 italic">Workshop, Seminar, dan English Competition</div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
