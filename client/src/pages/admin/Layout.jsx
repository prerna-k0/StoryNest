import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import SideBar from '../../components/admin/SideBar';
import { useAppContext } from '../../context/AppContext';

const Layout = () => {
  const { setToken, user, navigate } = useAppContext();
  const [mobileOpen, setMobileOpen] = useState(false);

  const logout = () => {
    setToken(null);
    navigate('/');
  };

  const tabClass = ({ isActive }) =>
    `whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs transition ${
      isActive ? 'bg-[#8D6B58] text-white font-medium' : 'bg-[#F3E4DB]/70 text-[#5C534D]'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF7F4]">
      <div className="flex items-center justify-between h-16 px-4 sm:px-8 bg-white border-b border-[#EAE0D8]">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
            className="md:hidden p-1.5 text-[#332E2A] cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-2 cursor-pointer"
          >
            <span className="w-7 h-7 rounded-lg bg-[#8D6B58] text-white flex items-center justify-center">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l1.8 4.8L18.5 9.5l-4.7 1.7L12 16l-1.8-4.8L5.5 9.5l4.7-1.7L12 3z" />
              </svg>
            </span>
            <span className="text-lg sm:text-xl font-semibold tracking-tight text-[#2C2724]">
              Story<span className="text-[#8D6B58]">Nest</span>
            </span>
          </button>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {user?.name && (
            <span className="hidden sm:inline-block text-xs text-[#6D635D] bg-[#F3E4DB] px-3 py-1 rounded-full">
              Hi, {user.name}
            </span>
          )}
          <button
            type="button"
            onClick={() => navigate('/')}
            className="text-xs text-[#6D635D] hover:text-[#2C2724] px-2.5 py-1.5 cursor-pointer"
          >
            View Blog
          </button>
          <button
            type="button"
            onClick={logout}
            className="text-xs px-4 sm:px-5 py-2 bg-[#8D6B58] hover:bg-[#755746] text-white rounded-full cursor-pointer transition"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Quick Mobile Horizontal Navigation */}
      <div className="md:hidden flex items-center gap-2 overflow-x-auto px-4 py-2.5 bg-white border-b border-[#EAE0D8]">
        <NavLink end to="/admin" className={tabClass}>Dashboard</NavLink>
        <NavLink to="/admin/addBlog" className={tabClass}>Add Blog</NavLink>
        <NavLink to="/admin/listBlog" className={tabClass}>Blogs</NavLink>
        <NavLink to="/admin/comments" className={tabClass}>Comments</NavLink>
        <NavLink to="/admin/bookmarks" className={tabClass}>Bookmarks</NavLink>
      </div>

      <div className="flex flex-1">
        <SideBar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
