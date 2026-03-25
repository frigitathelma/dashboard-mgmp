const Testimonial = () => {
  return (
    <section className="px-8 md:px-16 py-32 bg-surface-container-low border-y border-[#FAF5F0]/5">
      <div className="max-w-4xl mx-auto text-center">
        <span className="material-symbols-outlined text-primary-container text-6xl mb-8" style={{ fontVariationSettings: "'FILL' 1" }}>format_quote</span>
        <blockquote className="text-2xl md:text-4xl font-light italic leading-snug mb-12 text-[#FAF5F0]">
          "E-MGMP Toraya “Inspiring English Teachers for a Brighter Future,Teaching with Heart, Leading with Knowledge, togethers to Innovate, Educate, Elevate, “Shaping Minds, Building Character, and Transforming Education."
        </blockquote>
        <div className="flex flex-col items-center">
          <div className="w-20 h-20 rounded-full bg-surface-container-highest border-2 border-primary mb-4 overflow-hidden">
            <img alt="Sherly Surentu" src="/sherly-surentu.png" className="w-full h-full object-cover" />
          </div>
          <p className="font-bold text-lg">Sherly Surentu, S.Pd, S.Th.</p>
          <p className="text-primary font-['Plus_Jakarta_Sans'] text-xs uppercase tracking-widest mt-1">Ketua MGMP Bahasa Inggris Tana Toraja</p>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
