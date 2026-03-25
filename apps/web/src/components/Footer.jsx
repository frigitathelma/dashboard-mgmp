const Footer = () => {
  return (
    <footer className="w-full flex flex-col md:flex-row justify-between items-center px-12 py-8 mt-auto bg-[#0E0E0E] border-t border-[#FAF5F0]/10">
      <div className="flex flex-col items-center md:items-start gap-2 mb-6 md:mb-0">
        <p className="font-['Plus_Jakarta_Sans'] text-xs text-[#FAF5F0]/60">© 2025 E-MGMP Toraya. Empowering Modern Education.</p>
      </div>
      <div className="flex gap-4 mt-6 md:mt-0">
        <span className="material-symbols-outlined text-[#FAF5F0]/30 hover:text-[#C8531A] cursor-pointer">social_leaderboard</span>
        <span className="material-symbols-outlined text-[#FAF5F0]/30 hover:text-[#C8531A] cursor-pointer">language</span>
      </div>
    </footer>
  );
};

export default Footer;
