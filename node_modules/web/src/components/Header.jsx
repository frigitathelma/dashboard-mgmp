import { NavLink } from 'react-router-dom';

const Header = () => {
  return (
    <header className="fixed top-0 w-full flex justify-between items-center px-6 h-16 bg-[#1C1B1B]/80 backdrop-blur-md border-b border-[#FAF5F0]/15 z-50 shadow-[0_4px_40px_0_rgba(200,83,26,0.15)]">
      <div className="flex items-center gap-2">
        <span className="text-2xl font-bold text-[#FAF5F0] tracking-tighter">E-MGMP Toraya</span>
      </div>
      <nav className="hidden md:flex items-center gap-8">
        <NavLink to="/" className={({ isActive }) => isActive ? "text-[#D4A843] font-['Plus_Jakarta_Sans'] font-semibold tracking-tight transition-colors" : "text-[#FAF5F0]/90 font-['Plus_Jakarta_Sans'] font-semibold tracking-tight hover:text-[#C8531A] transition-colors"}>Home</NavLink>
        <NavLink to="/profile" className={({ isActive }) => isActive ? "text-[#D4A843] font-['Plus_Jakarta_Sans'] font-semibold tracking-tight transition-colors" : "text-[#FAF5F0]/90 font-['Plus_Jakarta_Sans'] font-semibold tracking-tight hover:text-[#C8531A] transition-colors"}>Profil</NavLink>
        <NavLink to="/galeri" className={({ isActive }) => isActive ? "text-[#D4A843] font-['Plus_Jakarta_Sans'] font-semibold tracking-tight transition-colors" : "text-[#FAF5F0]/90 font-['Plus_Jakarta_Sans'] font-semibold tracking-tight hover:text-[#C8531A] transition-colors"}>Galeri</NavLink>
        <NavLink to="/resources" className={({ isActive }) => isActive ? "text-[#D4A843] font-['Plus_Jakarta_Sans'] font-semibold tracking-tight transition-colors" : "text-[#FAF5F0]/90 font-['Plus_Jakarta_Sans'] font-semibold tracking-tight hover:text-[#C8531A] transition-colors"}>Sumber Daya</NavLink>
      </nav>
      <div className="flex items-center gap-4">
        <button className="material-symbols-outlined text-[#FAF5F0]/90 hover:text-[#C8531A] transition-colors">notifications</button>
        <button className="material-symbols-outlined text-[#FAF5F0]/90 hover:text-[#C8531A] transition-colors">settings</button>
        <div className="w-8 h-8 rounded-full overflow-hidden bg-surface-container border border-outline-variant">
          <img alt="Teacher Profile Avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGP0l5bh4Ek-buP6eaTSeJhIu7Nj1yUtggsw2aXriH_H_suFjhr5sNjr6egjoZwLXitMKPFHLTcaSzl-ByC4v5rF9fND8MMZaKji6wEmV8n83egznFXmDsEkH1kPIn_x-GZdkBKiVH7ikD5tfDoEZbAw0EyaTseOQFi38DaH-iMUbpw6K50MP4ecK77ggigg8B6YmPt40OvE4Xty4ul2aB2vlI6UxjPG5KVJ0HkxoiQYUfzhqzA6C6oEaRHUGqitKFSZbCpq8lwrP-" />
        </div>
      </div>
    </header>
  );
};

export default Header;
