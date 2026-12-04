import { useAppContext } from '../context/AppContext';

const NavBar = () => {
  const { navigate, token, setActiveCategory, setInput } = useAppContext();

  const handleLogoClick = () => {
    setActiveCategory('All');
    setInput('');
    navigate('/');
  };

  return (
    <header className="w-full bg-[#FBF7F4]">
      <nav className="max-w-6xl mx-auto px-6 sm:px-10 py-5 flex items-center justify-between">
        {/* Left: Logo */}
        <button
          type="button"
          onClick={handleLogoClick}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <span className="w-8 h-8 rounded-lg bg-[#8D6B58] text-white flex items-center justify-center shadow-xs group-hover:bg-[#755746] transition">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l1.8 4.8L18.5 9.5l-4.7 1.7L12 16l-1.8-4.8L5.5 9.5l4.7-1.7L12 3z" />
            </svg>
          </span>
          <span className="text-xl sm:text-2xl font-semibold tracking-tight text-[#2C2724]">
            Story<span className="text-[#8D6B58]">Nest</span>
          </span>
        </button>

        {/* Right: Login / Dashboard Pill */}
        <button
          type="button"
          onClick={() => navigate('/admin')}
          className="flex items-center gap-2 rounded-full text-xs sm:text-sm cursor-pointer bg-[#8D6B58] hover:bg-[#755746] text-white px-6 sm:px-8 py-2.5 transition shadow-xs"
        >
          <span>{token ? 'Dashboard' : 'Login'}</span>
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
          </svg>
        </button>
      </nav>
    </header>
  );
};

export default NavBar;
