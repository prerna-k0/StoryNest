import { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const Header = () => {
  const { input, setInput } = useAppContext();
  const [searchText, setSearchText] = useState(input);

  const onSubmitHandler = (e) => {
    e.preventDefault();
    setInput(searchText);
  };

  const onClear = () => {
    setSearchText('');
    setInput('');
  };

  return (
    <section className="mx-6 sm:mx-14 xl:mx-24 relative">
      <div className="text-center mt-12 mb-8">
        {/* Top Pill Badge */}
        <div className="inline-flex items-center justify-center gap-2 px-5 py-1.5 mb-5 border border-[#C4A494]/50 bg-[#F3E4DB]/80 rounded-full text-xs sm:text-sm text-[#6B5041]">
          <p>New: AI feature integrated</p>
          <svg className="w-3.5 h-3.5 text-[#8D6B58]" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2l2.1 6.1L20 10l-5.9 1.9L12 18l-2.1-6.1L4 10l5.9-1.9L12 2z" />
          </svg>
        </div>

        {/* Hero Heading */}
        <h1 className="text-3xl sm:text-6xl font-semibold sm:leading-tight text-[#2C2724]">
          Your own <span className="text-[#8D6B58]">blogging</span>
          <br />
          platform.
        </h1>

        {/* Subtitle */}
        <p className="my-6 sm:my-7 max-w-2xl m-auto text-xs sm:text-sm text-[#6D635D] leading-relaxed">
          This is your space to think out loud, to share what matters, and to write without
          filters. Whether it&apos;s one word or a thousand, your story starts right here.
        </p>

        {/* Search Bar */}
        <form
          onSubmit={onSubmitHandler}
          className="flex justify-between max-w-lg mx-auto border border-[#DFCFC4] bg-white rounded-md overflow-hidden shadow-xs"
        >
          <input
            type="text"
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
              setInput(e.target.value);
            }}
            placeholder="Search for blogs"
            className="w-full pl-4 py-2.5 text-sm outline-none text-[#332E2A] placeholder:text-[#9E928A]"
          />
          {searchText && (
            <button
              type="button"
              onClick={onClear}
              className="text-xs text-[#8A7E77] hover:text-[#332E2A] px-2 cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            type="submit"
            className="bg-[#8D6B58] hover:bg-[#755746] text-white text-sm px-7 py-2 m-1.5 rounded transition-all cursor-pointer"
          >
            Search
          </button>
        </form>
      </div>
    </section>
  );
};

export default Header;
