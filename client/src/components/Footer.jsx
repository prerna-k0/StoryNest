import { useAppContext } from '../context/AppContext';

const footerSections = [
  {
    title: 'Quick Links',
    links: [
      { label: 'Home', target: 'top' },
      { label: 'Latest Posts', target: 'latest-posts' },
      { label: 'Lifestyle', category: 'Lifestyle' },
      { label: 'Productivity', category: 'Productivity' },
      { label: 'Write a Blog', route: '/admin' },
    ],
  },
  {
    title: 'Categories',
    links: [
      { label: 'All Stories', category: 'All' },
      { label: 'Technical', category: 'Technical' },
      { label: 'Politics', category: 'Politics' },
      { label: 'Mental Health', category: 'Mental Health' },
      { label: 'Finance', category: 'Finance' },
    ],
  },
  {
    title: 'Follow Us',
    links: [
      { label: 'Instagram', href: '#newsletter' },
      { label: 'Twitter', href: '#newsletter' },
      { label: 'Facebook', href: '#newsletter' },
      { label: 'YouTube', href: '#newsletter' },
    ],
  },
];

const Footer = () => {
  const { navigate, setActiveCategory, setInput } = useAppContext();

  const handleLinkClick = (item) => {
    if (item.route) {
      navigate(item.route);
      return;
    }
    if (item.category) {
      setActiveCategory(item.category);
      setInput('');
      navigate('/');
      setTimeout(() => {
        document.getElementById('latest-posts')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    if (item.target === 'top') {
      setActiveCategory('All');
      setInput('');
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (item.target) {
      navigate('/');
      setTimeout(() => {
        document.getElementById(item.target)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  };

  return (
    <footer className="px-6 md:px-16 lg:px-24 xl:px-32 bg-[#F4EAE3]/65 border-t border-[#EAE0D8]">
      <div className="flex flex-col md:flex-row items-start justify-between gap-10 py-12 border-b border-[#D8C8BD]/70 text-[#6D635D]">
        {/* Left: Brand & Description */}
        <div>
          <button
            type="button"
            onClick={() => handleLinkClick({ target: 'top' })}
            className="flex items-center gap-2.5 cursor-pointer"
          >
            <span className="w-8 h-8 rounded-lg bg-[#8D6B58] text-white flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l1.8 4.8L18.5 9.5l-4.7 1.7L12 16l-1.8-4.8L5.5 9.5l4.7-1.7L12 3z" />
              </svg>
            </span>
            <span className="text-2xl font-semibold tracking-tight text-[#2C2724]">
              Story<span className="text-[#8D6B58]">Nest</span>
            </span>
          </button>

          <p className="max-w-md mt-5 text-sm leading-relaxed text-[#766C65]">
            StoryNest is a modern blogging platform where readers discover thoughtful stories
            and writers share ideas, everyday reflections, and inspiration with the community.
          </p>
        </div>

        {/* Right: 3 Columns */}
        <div className="flex flex-wrap justify-between w-full md:w-[48%] gap-6">
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold text-sm text-[#2C2724] md:mb-4 mb-2">
                {section.title}
              </h3>
              <ul className="text-xs sm:text-sm space-y-2">
                {section.links.map((item) => (
                  <li key={item.label}>
                    {item.href ? (
                      <a href={item.href} className="hover:text-[#2C2724] hover:underline transition">
                        {item.label}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleLinkClick(item)}
                        className="hover:text-[#2C2724] hover:underline transition cursor-pointer"
                      >
                        {item.label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <p className="py-5 text-center text-xs sm:text-sm text-[#766C65]">
        Copyright 2026 © StoryNest - All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;
