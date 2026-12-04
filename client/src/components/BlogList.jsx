import { motion } from 'motion/react';
import { blogCategories } from '../assets/assets';
import { useAppContext } from '../context/AppContext';
import BlogCard from './BlogCard';

const BlogList = () => {
  const { blogs, input, setInput, activeCategory, setActiveCategory } = useAppContext();

  const filteredBlogs = blogs.filter((blog) => {
    const matchesCategory =
      activeCategory === 'All' || blog.category.toLowerCase() === activeCategory.toLowerCase();
    const matchesSearch =
      input.trim() === '' ||
      blog.title.toLowerCase().includes(input.toLowerCase()) ||
      blog.category.toLowerCase().includes(input.toLowerCase()) ||
      (blog.subTitle && blog.subTitle.toLowerCase().includes(input.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="latest-posts" className="w-full px-6 sm:px-10 pb-12">
      {/* Category Pills Row */}
      <div className="flex flex-wrap justify-center gap-3 sm:gap-7 my-10 relative">
        {blogCategories.map((item) => (
          <div key={item} className="relative">
            <button
              type="button"
              onClick={() => setActiveCategory(item)}
              className={`relative z-10 cursor-pointer text-sm px-4 py-1 transition ${
                activeCategory === item ? 'text-white font-medium' : 'text-[#6D635D] hover:text-[#2C2724]'
              }`}
            >
              {item}
              {activeCategory === item && (
                <motion.div
                  layoutId="underline"
                  transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                  className="absolute inset-0 -z-10 bg-[#8D6B58] rounded-full"
                />
              )}
            </button>
          </div>
        ))}
      </div>

      {/* 4-Column Blog Cards Grid */}
      {filteredBlogs.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-7 max-w-6xl mx-auto mb-16">
          {filteredBlogs.map((blog) => (
            <BlogCard key={blog._id} blog={blog} />
          ))}
        </div>
      ) : (
        <div className="bg-white border border-[#EFE5DE] rounded-xl py-12 px-6 text-center max-w-md mx-auto mb-16">
          <p className="text-base font-medium text-[#2C2724] mb-1">No blogs found</p>
          <p className="text-xs text-[#766C65] mb-4">
            Try clearing your search or selecting another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('All');
              setInput('');
            }}
            className="bg-[#8D6B58] text-white text-xs px-5 py-2 rounded-full cursor-pointer"
          >
            Show All Blogs
          </button>
        </div>
      )}
    </section>
  );
};

export default BlogList;
