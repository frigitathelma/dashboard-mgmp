import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import MobileNav from './MobileNav';
import Footer from './Footer';

function Layout() {
  return (
    <>
      <Header />
      <Sidebar />
      <main className="lg:ml-64 pt-16 min-h-screen flex flex-col">
        <Outlet />
        <Footer />
      </main>
      <MobileNav />
    </>
  );
}

export default Layout;
