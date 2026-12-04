import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import BlogCard from '../../components/BlogCard';
import { useAppContext } from '../../context/AppContext';

const Bookmarks = () => {
  const { axios, navigate, bookmarks } = useAppContext();
  const [savedBlogs, setSavedBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;
    axios
      .get('/api/user/bookmarks')
      .then(({ data }) => {
        if (!ignore) {
          if (data.success) {
            setSavedBlogs(data.bookmarks);
          } else {
            toast.error(data.message);
          }
          setLoading(false);
        }
      })
      .catch((error) => {
        if (!ignore) {
          toast.error(error.message);
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, [axios, bookmarks.length]);

  return (
    <div className="flex-1 p-4 sm:p-8 bg-[#FBF7F4]">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-[#2C2724]">Saved Bookmarks</h1>
          <p className="text-xs text-[#766C65] mt-0.5">
            Stories you saved to revisit anytime
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="text-xs bg-[#F3E4DB] hover:bg-[#E7D3C6] text-[#6B5041] px-4 py-2 rounded-full cursor-pointer transition"
        >
          Explore More Posts
        </button>
      </div>

      {loading ? (
        <p className="text-xs text-[#766C65]">Loading your saved stories...</p>
      ) : savedBlogs.length === 0 ? (
        <div className="bg-white border border-[#EAE0D8] rounded-xl p-10 text-center max-w-md">
          <p className="text-sm font-medium text-[#2C2724] mb-1">No bookmarks yet</p>
          <p className="text-xs text-[#766C65] mb-4">
            Click &quot;Save&quot; on any blog card or article to keep it in your reading list.
          </p>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="bg-[#8D6B58] text-white text-xs px-5 py-2 rounded-full cursor-pointer"
          >
            Browse Blogs
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedBlogs.map((blog) => (
            <BlogCard key={blog._id} blog={blog} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Bookmarks;
