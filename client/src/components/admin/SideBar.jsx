import { NavLink } from 'react-router-dom';
import { assets } from '../../assets/assets';

const navItems = [
  { to: '/admin', label: 'Dashboard', icon: assets.home_icon, end: true },
  { to: '/admin/addBlog', label: 'Add Blog', icon: assets.add_icon },
  { to: '/admin/listBlog', label: 'Blog List', icon: assets.list_icon },
  { to: '/admin/comments', label: 'Comments', icon: assets.comment_icon },
  { to: '/admin/bookmarks', label: 'Bookmarks', icon: null },
];

const SideBar = ({ mobileOpen, onClose }) => {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 py-3.5 px-5 md:px-7 text-xs tracking-wider uppercase cursor-pointer transition ${
      isActive
        ? 'bg-[#F3E4DB] border-r-4 border-[#8D6B58] text-[#2C2724] font-semibold'
        : 'text-[#6D635D] hover:bg-[#F8EFE9]'
    }`;

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col border-r border-[#EAE0D8] bg-white min-w-56 lg:min-w-64 pt-6">
        {navItems.map((item) => (
          <NavLink key={item.to} end={item.end} to={item.to} className={linkClass}>
            {item.icon ? (
              <img src={item.icon} alt="" className="w-4 opacity-75" />
            ) : (
              <svg className="w-4 h-4 opacity-75" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 4h12a1 1 0 011 1v15l-7-4-7 4V5a1 1 0 011-1z" />
              </svg>
            )}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden flex">
          <div className="fixed inset-0 bg-black/30" onClick={onClose} />
          <aside className="relative z-50 w-64 bg-white h-full border-r border-[#EAE0D8] pt-5 flex flex-col">
            <div className="flex items-center justify-between px-5 pb-4 border-b border-[#EAE0D8]">
              <span className="font-semibold text-base text-[#2C2724]">Menu</span>
              <button type="button" onClick={onClose} className="text-xs text-[#6D635D] cursor-pointer">
                Close
              </button>
            </div>
            <div className="pt-2 flex flex-col">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  end={item.end}
                  to={item.to}
                  onClick={onClose}
                  className={linkClass}
                >
                  {item.icon ? (
                    <img src={item.icon} alt="" className="w-4 opacity-75" />
                  ) : (
                    <svg className="w-4 h-4 opacity-75" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 4h12a1 1 0 011 1v15l-7-4-7 4V5a1 1 0 011-1z" />
                    </svg>
                  )}
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </div>
          </aside>
        </div>
      )}
    </>
  );
};

export default SideBar;
