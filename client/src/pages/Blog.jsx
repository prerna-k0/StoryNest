import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';
import Loader from '../components/Loader';
import BlogCard from '../components/BlogCard';
import Moment from 'moment';
import toast from 'react-hot-toast';
import { assets } from '../assets/assets';
import { useAppContext } from '../context/AppContext';

const Blog = () => {
  const { id } = useParams();
  const {
    axios,
    navigate,
    getImageUrl,
    toggleLike,
    toggleBookmark,
    bookmarks,
    likerKey,
    user,
  } = useAppContext();

  const [data, setData] = useState(null);
  const [comments, setComments] = useState([]);
  const [relatedBlogs, setRelatedBlogs] = useState([]);
  const [summary, setSummary] = useState('');
  const [summarizing, setSummarizing] = useState(false);

  const [name, setName] = useState(() => user?.name || '');
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [replyingTo, setReplyingTo] = useState(null);
  const [replyName, setReplyName] = useState(() => user?.name || '');
  const [replyContent, setReplyContent] = useState('');

  const handleLike = async () => {
    const res = await toggleLike(id);
    if (res) {
      setData((prev) => (prev ? { ...prev, likes: res.likes } : prev));
    }
  };

  const handleSummarize = async () => {
    setSummarizing(true);
    try {
      const { data: res } = await axios.post('/api/blog/summarize', { blogId: id });
      if (res.success) {
        setSummary(res.summary);
      } else {
        toast.error(res.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSummarizing(false);
    }
  };

  const addComment = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const { data: res } = await axios.post('/api/blog/add-comment', {
        blog: id,
        name,
        content,
      });
      if (res.success) {
        toast.success(res.message);
        setContent('');
        if (!user?.name) setName('');
      } else {
        toast.error(res.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  const addReply = async (e, parentId) => {
    e.preventDefault();
    try {
      const { data: res } = await axios.post('/api/blog/add-comment', {
        blog: id,
        name: replyName,
        content: replyContent,
        parentComment: parentId,
      });
      if (res.success) {
        toast.success('Reply submitted for review');
        setReplyContent('');
        setReplyingTo(null);
      } else {
        toast.error(res.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    let ignore = false;

    const loadPost = async () => {
      setData(null);
      setSummary('');
      setReplyingTo(null);
      try {
        const [blogRes, commentsRes, relatedRes] = await Promise.all([
          axios.get(`/api/blog/${id}`),
          axios.post('/api/blog/comments', { blogId: id }),
          axios.get(`/api/blog/related/${id}`),
        ]);

        if (!ignore) {
          if (blogRes.data.success) {
            setData(blogRes.data.blog);
            if (blogRes.data.blog.summary) {
              setSummary(blogRes.data.blog.summary);
            }
          } else {
            toast.error(blogRes.data.message);
          }
          if (commentsRes.data.success) {
            setComments(commentsRes.data.comments);
          }
          if (relatedRes.data.success) {
            setRelatedBlogs(relatedRes.data.blogs);
          }
        }
      } catch (error) {
        if (!ignore) toast.error(error.message);
      }
    };

    loadPost();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    return () => {
      ignore = true;
    };
  }, [axios, id]);

  if (!data) return <Loader />;

  const likes = data.likes || [];
  const isLiked = likes.includes(likerKey);
  const isBookmarked = bookmarks.some((bId) => bId?.toString() === data._id);

  // Organize comments into top-level and nested replies
  const topComments = comments.filter((c) => !c.parentComment);
  const repliesByParent = comments.reduce((acc, item) => {
    if (item.parentComment) {
      const key = item.parentComment.toString();
      acc[key] = acc[key] ? [...acc[key], item] : [item];
    }
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-[#FBF7F4] text-[#332E2A]">
      <NavBar />

      <article className="max-w-5xl mx-auto px-5 sm:px-8 pt-4 pb-16">
        <div className="mb-6">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="text-xs tracking-wider uppercase text-[#766C65] hover:text-[#332E2A] cursor-pointer"
          >
            ← Back to all posts
          </button>
        </div>

        {/* Post Header */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs tracking-[0.18em] uppercase text-[#8A7E77] mb-2">
            {data.category} • {Moment(data.createdAt).format('MMMM Do YYYY')}
          </p>
          <h1 className="text-3xl sm:text-5xl font-semibold text-[#2C2724] leading-tight">
            {data.title}
          </h1>
          {data.subTitle && (
            <p className="mt-4 text-sm sm:text-base text-[#6D635D]">
              {data.subTitle}
            </p>
          )}
          <div className="mt-5 inline-block px-4 py-1 bg-[#F3E4DB] text-[#6B5041] text-xs font-medium rounded-full">
            {data.authorName || 'StoryNest'}
          </div>
        </div>

        {/* Cover Image */}
        <div className="mt-8 mb-6 max-w-3xl mx-auto">
          <img
            src={getImageUrl(data.image)}
            alt={data.title}
            className="w-full max-h-[460px] object-cover rounded-xl shadow-sm"
          />
        </div>

        {/* Reader Action Bar: Like, Bookmark, AI Summary */}
        <div className="max-w-2xl mx-auto mb-8 flex flex-wrap items-center justify-between gap-3 py-3 px-4 bg-white border border-[#EAE0D8] rounded-xl">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleLike}
              className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border cursor-pointer transition ${
                isLiked
                  ? 'bg-[#F8E7E7] border-[#D9A7A7] text-[#8D4B4B] font-medium'
                  : 'border-[#E2D4CA] text-[#5C534D] hover:bg-[#F8EFE9]'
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
              <span>{likes.length} {likes.length === 1 ? 'Like' : 'Likes'}</span>
            </button>

            <button
              type="button"
              onClick={() => toggleBookmark(data._id)}
              className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border cursor-pointer transition ${
                isBookmarked
                  ? 'bg-[#F3E4DB] border-[#C4A494] text-[#6B5041] font-medium'
                  : 'border-[#E2D4CA] text-[#5C534D] hover:bg-[#F8EFE9]'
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
              <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
            </button>
          </div>

          <button
            type="button"
            disabled={summarizing}
            onClick={handleSummarize}
            className="inline-flex items-center gap-1.5 text-xs px-4 py-1.5 rounded-full bg-[#8D6B58] hover:bg-[#755746] text-white cursor-pointer transition disabled:opacity-60"
          >
            <span>{summarizing ? 'Summarizing...' : summary ? 'AI Summary Ready' : 'AI Summary'}</span>
          </button>
        </div>

        {/* AI Summary Card */}
        {summary && (
          <div className="max-w-2xl mx-auto mb-8 p-5 rounded-xl bg-[#F3E4DB]/80 border border-[#DFC9BA]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#6B5041] mb-1.5">
              AI Quick Summary
            </p>
            <p className="text-xs sm:text-sm text-[#3D3632] leading-relaxed">{summary}</p>
          </div>
        )}

        {/* Rich Text Content */}
        <div
          className="rich-text max-w-2xl mx-auto"
          dangerouslySetInnerHTML={{ __html: data.description }}
        />

        {/* Nested Comments Section */}
        <div className="mt-16 pt-10 border-t border-[#EAE0D8] max-w-2xl mx-auto">
          <h2 className="text-xl font-semibold text-[#2C2724] mb-5">
            Comments ({comments.length})
          </h2>

          {topComments.length === 0 ? (
            <p className="text-xs text-[#766C65] mb-8">
              No approved comments yet. Be the first to share your thoughts!
            </p>
          ) : (
            <div className="flex flex-col gap-4 mb-10">
              {topComments.map((item) => {
                const replies = repliesByParent[item._id] || [];
                return (
                  <div key={item._id} className="bg-white border border-[#EFE5DE] rounded-xl p-4">
                    <div className="flex items-center gap-2.5 mb-2">
                      <img src={assets.user_icon} alt="" className="w-5 opacity-75" />
                      <p className="text-xs font-semibold text-[#2C2724]">{item.name}</p>
                      <span className="ml-auto text-[11px] text-[#8A7E77]">
                        {Moment(item.createdAt).fromNow()}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#4D4540] pl-7 leading-relaxed">
                      {item.content}
                    </p>

                    <div className="pl-7 mt-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          setReplyingTo((prev) => (prev === item._id ? null : item._id))
                        }
                        className="text-[11px] font-medium text-[#8D6B58] hover:underline cursor-pointer"
                      >
                        {replyingTo === item._id ? 'Cancel Reply' : 'Reply'}
                      </button>
                    </div>

                    {/* Inline Reply Form */}
                    {replyingTo === item._id && (
                      <form
                        onSubmit={(e) => addReply(e, item._id)}
                        className="mt-3 ml-7 p-3 bg-[#FBF7F4] border border-[#EAE0D8] rounded-lg flex flex-col gap-2.5"
                      >
                        <input
                          type="text"
                          required
                          placeholder="Your name"
                          value={replyName}
                          onChange={(e) => setReplyName(e.target.value)}
                          className="bg-white p-2 text-xs border border-[#E2D4CA] rounded outline-none"
                        />
                        <textarea
                          required
                          placeholder={`Reply to ${item.name}...`}
                          value={replyContent}
                          onChange={(e) => setReplyContent(e.target.value)}
                          className="bg-white p-2 text-xs border border-[#E2D4CA] rounded outline-none h-20 resize-none"
                        />
                        <div>
                          <button
                            type="submit"
                            className="bg-[#8D6B58] hover:bg-[#755746] text-white text-xs px-4 py-1.5 rounded cursor-pointer"
                          >
                            Post Reply
                          </button>
                        </div>
                      </form>
                    )}

                    {/* Nested Replies */}
                    {replies.length > 0 && (
                      <div className="mt-3 ml-7 pl-4 border-l-2 border-[#E7D5C8] flex flex-col gap-2.5">
                        {replies.map((reply) => (
                          <div key={reply._id} className="bg-[#FBF7F4] p-3 rounded-lg">
                            <div className="flex items-center gap-2 mb-1">
                              <img src={assets.user_icon} alt="" className="w-4 opacity-70" />
                              <p className="text-xs font-semibold text-[#2C2724]">{reply.name}</p>
                              <span className="ml-auto text-[10px] text-[#8A7E77]">
                                {Moment(reply.createdAt).fromNow()}
                              </span>
                            </div>
                            <p className="text-xs text-[#4D4540] pl-6 leading-relaxed">
                              {reply.content}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Add Top-Level Comment Form */}
          <div className="bg-white border border-[#EAE0D8] rounded-xl p-6">
            <h3 className="text-base font-semibold text-[#2C2724] mb-4">Add your comment</h3>
            <form onSubmit={addComment} className="flex flex-col gap-3.5">
              <input
                type="text"
                placeholder="Your name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#FBF7F4] p-2.5 text-xs border border-[#E2D4CA] rounded-md outline-none focus:border-[#8D6B58]"
              />
              <textarea
                placeholder="Write your comment..."
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full bg-[#FBF7F4] p-2.5 text-xs border border-[#E2D4CA] rounded-md outline-none focus:border-[#8D6B58] h-28 resize-none"
              />
              <div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-[#8D6B58] hover:bg-[#755746] text-white text-xs font-medium px-6 py-2.5 rounded-full cursor-pointer transition disabled:opacity-60"
                >
                  {submitting ? 'Submitting...' : 'Submit Comment'}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Related Posts Suggestion */}
        {relatedBlogs.length > 0 && (
          <div className="mt-16 pt-10 border-t border-[#EAE0D8]">
            <h2 className="text-xl font-semibold text-[#2C2724] mb-6">
              Related Posts You Might Enjoy
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedBlogs.map((rel) => (
                <BlogCard key={rel._id} blog={rel} />
              ))}
            </div>
          </div>
        )}
      </article>

      <Footer />
    </div>
  );
};

export default Blog;
