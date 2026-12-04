import { useState } from 'react';
import toast from 'react-hot-toast';
import { useAppContext } from '../context/AppContext';

const Newsletter = () => {
  const { axios } = useAppContext();
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      const { data } = await axios.post('/api/blog/subscribe', { email });
      if (data.success) {
        toast.success(data.message);
        setEmail('');
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="newsletter"
      className="flex flex-col items-center justify-center text-center space-y-2 my-24 px-5"
    >
      <h2 className="md:text-4xl text-2xl font-semibold text-[#2C2724]">
        Never Miss a Blog!
      </h2>
      <p className="md:text-base text-sm text-[#766C65] pb-6 max-w-lg">
        Subscribe to get the latest blog, new stories, and exclusive updates.
      </p>

      <form
        onSubmit={handleSubscribe}
        className="flex items-center justify-between max-w-xl w-full md:h-13 h-12"
      >
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email id"
          className="border border-[#DFCFC4] bg-white rounded-md h-full border-r-0 outline-none w-full rounded-r-none px-4 text-sm text-[#332E2A] placeholder:text-[#9E928A]"
        />
        <button
          type="submit"
          disabled={submitting}
          className="md:px-10 px-6 h-full text-sm font-medium text-white bg-[#8D6B58] hover:bg-[#755746] transition-all cursor-pointer rounded-md rounded-l-none disabled:opacity-60"
        >
          {submitting ? 'Sending...' : 'Subscribe'}
        </button>
      </form>
    </section>
  );
};

export default Newsletter;
