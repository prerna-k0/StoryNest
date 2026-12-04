import toast from 'react-hot-toast';
import { assets } from '../../assets/assets';
import { useAppContext } from '../../context/AppContext';

const CommentTableItem = ({ comment, fetchComments }) => {
  const { axios } = useAppContext();
  const { blog, createdAt, _id } = comment;
  const BlogDate = new Date(createdAt);

  const approveComment = async () => {
    try {
      const { data } = await axios.post('/api/admin/approve-comment', { id: _id });
      if (data.success) {
        toast.success(data.message);
        fetchComments();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const deleteComment = async () => {
    const confirmDelete = window.confirm('Are you sure you want to delete this comment?');
    if (!confirmDelete) return;

    try {
      const { data } = await axios.post('/api/admin/delete-comment', { id: _id });
      if (data.success) {
        toast.success(data.message);
        fetchComments();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <tr className="border-t border-[#EFE5DE]">
      <td className="px-6 py-4 text-xs leading-relaxed">
        <b className="font-semibold text-[#2C2724]">Blog:</b> {blog?.title || 'Deleted Blog'}
        {comment.parentComment && (
          <span className="ml-2 px-2 py-0.5 text-[10px] rounded-full bg-[#F3E4DB] text-[#6B5041]">
            Reply
          </span>
        )}
        <br />
        <br />
        <b className="font-semibold text-[#2C2724]">Name:</b> {comment.name}
        <br />
        <b className="font-semibold text-[#2C2724]">Comment:</b> {comment.content}
      </td>

      <td className="px-6 py-4 max-sm:hidden text-xs text-[#766C65]">
        {BlogDate.toLocaleDateString()}
      </td>

      <td className="px-6 py-4">
        <div className="inline-flex items-center gap-4">
          {!comment.isApproved ? (
            <img
              onClick={approveComment}
              src={assets.tick_icon}
              alt="Approve"
              title="Approve comment"
              className="w-5 hover:scale-110 transition-all cursor-pointer"
            />
          ) : (
            <p className="text-[11px] border border-emerald-600 bg-emerald-50 text-emerald-700 rounded-full px-3 py-0.5">
              Approved
            </p>
          )}
          <img
            onClick={deleteComment}
            src={assets.bin_icon}
            alt="Delete"
            title="Delete comment"
            className="w-5 hover:scale-110 transition-all cursor-pointer"
          />
        </div>
      </td>
    </tr>
  );
};

export default CommentTableItem;
