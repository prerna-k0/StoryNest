import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import CommentTableItem from '../../components/admin/CommentTableItem';
import { useAppContext } from '../../context/AppContext';

const Comments = () => {
  const { axios } = useAppContext();
  const [comments, setComments] = useState([]);
  const [filter, setFilter] = useState('Not Approved');

  const fetchComments = useCallback(async () => {
    try {
      const { data } = await axios.get('/api/admin/comments');
      if (data.success) {
        setComments(data.comments);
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
      .get('/api/admin/comments')
      .then(({ data }) => {
        if (!ignore && data.success) setComments(data.comments);
      })
      .catch((error) => {
        if (!ignore) toast.error(error.message);
      });
    return () => {
      ignore = true;
    };
  }, [axios]);

  const filteredComments = comments.filter((comment) => {
    if (filter === 'Approved') return comment.isApproved === true;
    return comment.isApproved === false;
  });

  return (
    <div className="flex-1 p-4 sm:p-8 bg-[#FBF7F4]">
      <div className="flex flex-wrap justify-between items-center gap-3 max-w-3xl mb-4">
        <h1 className="text-xl sm:text-2xl font-semibold text-[#2C2724]">Comments</h1>
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={() => setFilter('Approved')}
            className={`border px-4 py-1.5 rounded-full text-xs cursor-pointer transition ${
              filter === 'Approved'
                ? 'bg-[#8D6B58] text-white border-[#8D6B58]'
                : 'bg-white text-[#6D635D] border-[#E2D4CA]'
            }`}
          >
            Approved
          </button>
          <button
            type="button"
            onClick={() => setFilter('Not Approved')}
            className={`border px-4 py-1.5 rounded-full text-xs cursor-pointer transition ${
              filter === 'Not Approved'
                ? 'bg-[#8D6B58] text-white border-[#8D6B58]'
                : 'bg-white text-[#6D635D] border-[#E2D4CA]'
            }`}
          >
            Not Approved
          </button>
        </div>
      </div>

      <div className="relative max-w-3xl overflow-x-auto bg-white border border-[#EAE0D8] rounded-xl shadow-2xs">
        <table className="w-full text-sm text-[#4D4540]">
          <thead className="text-[11px] text-[#766C65] text-left uppercase bg-[#F8EFE9]">
            <tr>
              <th scope="col" className="px-6 py-3.5">Blog Title &amp; Comment</th>
              <th scope="col" className="px-6 py-3.5 max-sm:hidden">Date</th>
              <th scope="col" className="px-6 py-3.5">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredComments.length > 0 ? (
              filteredComments.map((comment, index) => (
                <CommentTableItem
                  key={comment._id}
                  comment={comment}
                  index={index + 1}
                  fetchComments={fetchComments}
                />
              ))
            ) : (
              <tr>
                <td colSpan="3" className="px-6 py-8 text-center text-xs text-[#8A7E77]">
                  No {filter.toLowerCase()} comments found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Comments;
