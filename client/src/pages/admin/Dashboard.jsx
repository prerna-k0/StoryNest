import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { assets } from '../../assets/assets';
import BlogTableItem from '../../components/admin/BlogTableItem';
import { useAppContext } from '../../context/AppContext';

const Dashboard = () => {
  const { axios, user, navigate } = useAppContext();

  const [dashboardData, setDashboardData] = useState({
    blogs: 0,
    comments: 0,
    drafts: 0,
    likes: 0,
    bookmarks: 0,
    recentBlogs: [],
  });

  const fetchDashboard = useCallback(async () => {
    try {
      const { data } = await axios.get('/api/admin/dashboard');
      if (data.success) {
        setDashboardData(data.dashboardData);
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
      .get('/api/admin/dashboard')
      .then(({ data }) => {
        if (!ignore && data.success) setDashboardData(data.dashboardData);
      })
      .catch((error) => {
        if (!ignore) toast.error(error.message);
      });
    return () => {
      ignore = true;
    };
  }, [axios]);

  return (
    <div className="flex-1 p-4 sm:p-6 md:p-10 bg-[#FBF7F4]">
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white border border-[#EAE0D8] rounded-xl p-5 mb-6 shadow-2xs">
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#8A7E77]">
            {user?.role === 'admin' ? 'Admin Workspace' : 'Writer Dashboard'}
          </p>
          <h1 className="text-xl sm:text-2xl font-semibold text-[#2C2724] mt-0.5">
            Welcome back, {user?.name || 'Writer'}
          </h1>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => navigate('/admin/addBlog')}
            className="bg-[#8D6B58] hover:bg-[#755746] text-white text-xs px-5 py-2.5 rounded-full cursor-pointer transition"
          >
            + Write a Blog
          </button>
          <button
            type="button"
            onClick={() => navigate('/admin/bookmarks')}
            className="bg-[#F3E4DB] hover:bg-[#E7D3C6] text-[#6B5041] text-xs px-5 py-2.5 rounded-full cursor-pointer transition"
          >
            Saved ({dashboardData.bookmarks || 0})
          </button>
        </div>
      </div>

      {/* Responsive Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          onClick={() => navigate('/admin/listBlog')}
          className="flex items-center gap-3.5 bg-white border border-[#EAE0D8] rounded-xl p-4 shadow-2xs cursor-pointer hover:border-[#C4A494] transition"
        >
          <img src={assets.dashboard_icon_1} alt="" className="w-9 sm:w-10" />
          <div>
            <p className="text-xl font-semibold text-[#2C2724]">{dashboardData.blogs}</p>
            <p className="text-[11px] uppercase tracking-wider text-[#766C65]">Blogs</p>
          </div>
        </div>

        <div
          onClick={() => navigate('/admin/comments')}
          className="flex items-center gap-3.5 bg-white border border-[#EAE0D8] rounded-xl p-4 shadow-2xs cursor-pointer hover:border-[#C4A494] transition"
        >
          <img src={assets.dashboard_icon_2} alt="" className="w-9 sm:w-10" />
          <div>
            <p className="text-xl font-semibold text-[#2C2724]">{dashboardData.comments}</p>
            <p className="text-[11px] uppercase tracking-wider text-[#766C65]">Comments</p>
          </div>
        </div>

        <div className="flex items-center gap-3.5 bg-white border border-[#EAE0D8] rounded-xl p-4 shadow-2xs">
          <img src={assets.dashboard_icon_3} alt="" className="w-9 sm:w-10" />
          <div>
            <p className="text-xl font-semibold text-[#2C2724]">{dashboardData.drafts}</p>
            <p className="text-[11px] uppercase tracking-wider text-[#766C65]">Drafts</p>
          </div>
        </div>

        <div className="flex items-center gap-3.5 bg-white border border-[#EAE0D8] rounded-xl p-4 shadow-2xs">
          <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#F3E4DB] text-[#8D6B58] flex items-center justify-center">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 20s-7.5-4.7-9-9.7C1.8 6.8 4.6 4 8 4c2 0 3.5 1 4 2.5C12.5 5 14 4 16 4c3.4 0 6.2 2.8 5 6.3-1.5 5-9 9.7-9 9.7z" />
            </svg>
          </span>
          <div>
            <p className="text-xl font-semibold text-[#2C2724]">{dashboardData.likes || 0}</p>
            <p className="text-[11px] uppercase tracking-wider text-[#766C65]">Total Likes</p>
          </div>
        </div>
      </div>

      {/* Latest Blogs */}
      <div className="mt-8">
        <div className="flex items-center gap-2.5 mb-3 text-[#4D4540]">
          <img src={assets.dashboard_icon_4} alt="" className="w-5" />
          <p className="text-xs uppercase tracking-[0.18em] font-semibold">Latest Blogs</p>
        </div>

        {dashboardData.recentBlogs.length === 0 ? (
          <div className="bg-white border border-[#EAE0D8] rounded-xl p-8 text-center text-xs text-[#766C65]">
            You haven&apos;t written any blogs yet. Click &quot;+ Write a Blog&quot; above to publish your first story!
          </div>
        ) : (
          <div className="relative overflow-x-auto bg-white border border-[#EAE0D8] rounded-xl shadow-2xs">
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
                {dashboardData.recentBlogs.map((blog, index) => (
                  <BlogTableItem
                    key={blog._id}
                    blog={blog}
                    fetchBlogs={fetchDashboard}
                    index={index + 1}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
