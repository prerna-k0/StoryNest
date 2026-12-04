import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import BlogTableItem from '../../components/admin/BlogTableItem';
import { useAppContext } from '../../context/AppContext';

const ListBlog = () => {
  const { axios } = useAppContext();
  const [blogs, setBlogs] = useState([]);

  const fetchBlogs = useCallback(async () => {
    try {
      const { data } = await axios.get('/api/admin/blogs');
      if (data.success) {
        setBlogs(data.blogs);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  }, [axios]);

  useEffect(() => {
    let ignore = false;
    axios
      .get('/api/admin/blogs')
      .then(({ data }) => {
        if (!ignore && data.success) setBlogs(data.blogs);
      })
      .catch((error) => {
        if (!ignore) toast.error(error.message);
      });
    return () => {
      ignore = true;
    };
  }, [axios]);

  return (
    <div className="flex-1 p-4 sm:p-8 bg-[#FBF7F4]">
      <h1 className="text-xl sm:text-2xl font-semibold text-[#2C2724] mb-4">All Blogs</h1>

      <div className="relative max-w-4xl overflow-x-auto bg-white border border-[#EAE0D8] rounded-xl shadow-2xs">
        <table className="w-full text-sm text-[#4D4540]">
          <thead className="text-[11px] text-[#766C65] text-left uppercase bg-[#F8EFE9]">
            <tr>
              <th scope="col" className="px-4 py-3.5">#</th>
              <th scope="col" className="px-4 py-3.5">Blog Title</th>
              <th scope="col" className="px-4 py-3.5 max-sm:hidden">Date</th>
              <th scope="col" className="px-4 py-3.5 max-sm:hidden">Status</th>
              <th scope="col" className="px-4 py-3.5">Actions</th>
            </tr>
          </thead>
          <tbody>
            {blogs.map((blog, index) => (
              <BlogTableItem
                key={blog._id}
                blog={blog}
                fetchBlogs={fetchBlogs}
                index={index + 1}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ListBlog;
