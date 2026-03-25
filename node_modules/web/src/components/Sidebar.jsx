import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const getLinkClasses = ({ isActive }) => {
    const baseClasses = "flex items-center gap-3 py-3 px-6 font-['Plus_Jakarta_Sans'] text-sm uppercase tracking-[0.05em] transition-all";
    if (isActive) {
      return `${baseClasses} text-[#C8531A] font-bold border-l-4 border-[#C8531A] bg-[#1C1B1B]`;
    }
    return `${baseClasses} text-[#FAF5F0]/70 hover:bg-[#1C1B1B] hover:text-[#FAF5F0]`;
  };

  return (
    <aside className="fixed left-0 top-0 h-full overflow-y-auto z-40 bg-[#0E0E0E] w-64 border-r border-[#FAF5F0]/10 hidden lg:block pt-20">
      <div className="px-6 mb-10">
        <h2 className="text-[#FAF5F0] font-bold text-lg">E-MGMP</h2>
        <p className="font-['Plus_Jakarta_Sans'] text-[10px] uppercase tracking-[0.1em] text-[#C8531A]">MGMP BAHASA INGGRIS</p>
      </div>
      <nav className="flex flex-col">
        <NavLink to="/" className={({ isActive }) => getLinkClasses({ isActive: isActive && window.location.pathname === '/' })} end>
          <span className="material-symbols-outlined">home</span> Home
        </NavLink>
        <NavLink to="/profile" className={getLinkClasses}>
          <span className="material-symbols-outlined">person</span> Profil
        </NavLink>
        <NavLink to="/galeri" className={getLinkClasses}>
          <span className="material-symbols-outlined">collections</span> Galeri
        </NavLink>
        <NavLink to="/resources" className={getLinkClasses}>
          <span className="material-symbols-outlined">folder_open</span> Sumber Daya
        </NavLink>
      </nav>
      <div className="mt-12 px-6">
        <button className="w-full bg-primary-container text-white py-3 rounded-DEFAULT font-bold text-xs uppercase tracking-widest hover:bg-on-primary-fixed-variant transition-colors">
          Buka Materi
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
