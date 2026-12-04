import { useAppContext } from '../context/AppContext';

const stripHtml = (html) => {
  if (!html) return '';
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
};

const BlogCard = ({ blog }) => {
  const { title, description, subTitle, category, image, _id, likes = [] } = blog;
  const { navigate, getImageUrl, toggleLike, toggleBookmark, bookmarks, likerKey } = useAppContext();

  const excerpt = subTitle || stripHtml(description);
  const isLiked = likes.includes(likerKey);
  const isBookmarked = bookmarks.some((id) => id?.toString() === _id);

  const handleLike = (e) => {
    e.stopPropagation();
    toggleLike(_id);
  };

  const handleBookmark = (e) => {
    e.stopPropagation();
    toggleBookmark(_id);
  };

  return (
    <div
      onClick={() => navigate(`/blog/${_id}`)}
      className="w-full rounded-xl overflow-hidden bg-white border border-[#EFE5DE] shadow-sm hover:scale-102 hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col"
    >
      <img
        src={getImageUrl(image)}
        alt={title}
        className="w-full aspect-video object-cover"
      />

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <span className="mb-3 px-3 py-1 inline-block bg-[#F3E4DB] rounded-full text-[#6B5041] text-xs font-medium">
            {category}
          </span>

          <h5 className="mb-2 font-medium text-[#2C2724] text-base leading-snug line-clamp-2">
            {title}
          </h5>

          <p className="text-xs text-[#766C65] leading-relaxed line-clamp-2">
            {excerpt}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-[#F4ECE6] flex items-center justify-between text-xs text-[#766C65]">
          <button
            type="button"
            onClick={handleLike}
            aria-label="Like blog"
            className={`inline-flex items-center gap-1.5 cursor-pointer transition ${
              isLiked ? 'text-[#8D4B4B] font-medium' : 'hover:text-[#2C2724]'
            }`}
          >
            <svg
              className="w-4 h-4"
              fill={isLiked ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 20s-7.5-4.7-9-9.7C1.8 6.8 4.6 4 8 4c2 0 3.5 1 4 2.5C12.5 5 14 4 16 4c3.4 0 6.2 2.8 5 6.3-1.5 5-9 9.7-9 9.7z"
              />
            </svg>
            <span>{likes.length}</span>
          </button>

          <button
            type="button"
            onClick={handleBookmark}
            aria-label="Bookmark blog"
            className={`inline-flex items-center gap-1 cursor-pointer transition ${
              isBookmarked ? 'text-[#8D6B58] font-medium' : 'hover:text-[#2C2724]'
            }`}
          >
            <svg
              className="w-4 h-4"
              fill={isBookmarked ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 4h12a1 1 0 011 1v15l-7-4-7 4V5a1 1 0 011-1z"
              />
            </svg>
            <span>{isBookmarked ? 'Saved' : 'Save'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
