import toast from 'react-hot-toast';
import { assets } from '../../assets/assets';
import { useAppContext } from '../../context/AppContext';

const BlogTableItem = ({ blog, fetchBlogs, index }) => {
  const { axios, fetchBlogs: refreshPublicBlogs } = useAppContext();
  const { title, createdAt, _id } = blog;
  const BlogDate = new Date(createdAt);

  const deleteBlog = async () => {
    const confirmDelete = window.confirm('Are you sure you want to delete this blog?');
    if (!confirmDelete) return;

    try {
      const { data } = await axios.post('/api/blog/delete', { id: _id });
      if (data.success) {
        toast.success(data.message);
        await fetchBlogs();
        await refreshPublicBlogs();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const togglePublish = async () => {
    try {
      const { data } = await axios.post('/api/blog/toggle-publish', { id: _id });
      if (data.success) {
        toast.success(data.message);
        await fetchBlogs();
        await refreshPublicBlogs();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <tr className="border-t border-[#EFE5DE]">
      <th className="px-4 py-3.5 font-normal text-left">{index}</th>
      <td className="px-4 py-3.5">{title}</td>
      <td className="px-4 py-3.5 max-sm:hidden text-xs text-[#766C65]">
        {BlogDate.toDateString()}
      </td>
      <td className="px-4 py-3.5 max-sm:hidden text-xs">
        <p className={blog.isPublished ? 'text-emerald-700 font-medium' : 'text-amber-700 font-medium'}>
          {blog.isPublished ? 'Published' : 'Unpublished'}
        </p>
      </td>
      <td className="px-4 py-3.5 flex items-center text-xs gap-3">
        <button
          type="button"
          onClick={togglePublish}
          className="border border-[#D8C5B8] px-2.5 py-1 hover:bg-[#F3E4DB] transition cursor-pointer"
        >
          {blog.isPublished ? 'Unpublish' : 'Publish'}
        </button>
        <img
          onClick={deleteBlog}
          src={assets.cross_icon}
          alt="Delete"
          className="w-7 hover:scale-110 transition-all cursor-pointer"
        />
      </td>
    </tr>
  );
};

export default BlogTableItem;
