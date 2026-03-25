import { NavLink } from 'react-router-dom';

const MobileNav = () => {
  const getLinkClasses = ({ isActive }) => {
    if (isActive) {
      return "text-[#D4A843] flex flex-col items-center gap-1";
    }
    return "text-[#FAF5F0]/60 flex flex-col items-center gap-1 hover:text-[#FAF5F0] transition-colors";
  };

  return (
    <div className="md:hidden fixed bottom-0 left-0 w-full h-16 bg-[#1C1B1B]/95 backdrop-blur-lg flex justify-around items-center z-50 border-t border-[#FAF5F0]/10">
      <NavLink to="/" className={({ isActive }) => getLinkClasses({ isActive: isActive && window.location.pathname === '/' })} end>
        <span className="material-symbols-outlined">home</span>
        <span className="text-[10px] font-bold">HOME</span>
      </NavLink>
      <NavLink to="/profile" className={getLinkClasses}>
        <span className="material-symbols-outlined">person</span>
        <span className="text-[10px] font-bold">PROFIL</span>
      </NavLink>
      <NavLink to="/galeri" className={getLinkClasses}>
        <span className="material-symbols-outlined">collections</span>
        <span className="text-[10px] font-bold">GALERI</span>
      </NavLink>
    </div>
  );
};

export default MobileNav;
