import { useEffect, useRef, useState } from 'react';
import Quill from 'quill';
import toast from 'react-hot-toast';
import { assets, blogCategories } from '../../assets/assets';
import { useAppContext } from '../../context/AppContext';

const AddBlog = () => {
  const { axios, fetchBlogs } = useAppContext();

  const editorRef = useRef(null);
  const quillRef = useRef(null);

  const [image, setImage] = useState(false);
  const [title, setTitle] = useState('');
  const [subTitle, setSubTitle] = useState('');
  const [category, setCategory] = useState('Lifestyle');
  const [isPublished, setIsPublished] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [checkingGrammar, setCheckingGrammar] = useState(false);
  const [grammarTips, setGrammarTips] = useState([]);

  const categories = blogCategories.filter((item) => item !== 'All');

  const generateContent = async () => {
    if (!title.trim()) {
      return toast.error('Please enter a blog title first');
    }
    setGenerating(true);
    try {
      const { data } = await axios.post('/api/blog/generate', { prompt: title });
      if (data.success) {
        quillRef.current.root.innerHTML = data.content;
        setGrammarTips([]);
        toast.success('Draft content generated!');
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setGenerating(false);
    }
  };

  const handleGrammarCheck = async () => {
    const html = quillRef.current?.root?.innerHTML || '';
    if (!quillRef.current?.getText().trim()) {
      return toast.error('Write some content before checking grammar');
    }

    setCheckingGrammar(true);
    try {
      const { data } = await axios.post('/api/blog/grammar-check', { html });
      if (data.success) {
        quillRef.current.root.innerHTML = data.correctedHtml;
        setGrammarTips(data.suggestions || []);
        toast.success('Grammar check complete!');
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setCheckingGrammar(false);
    }
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (!image) {
      return toast.error('Please upload a thumbnail image');
    }

    setIsAdding(true);
    try {
      const blog = {
        title,
        subTitle,
        description: quillRef.current.root.innerHTML,
        category,
        isPublished,
      };

      const formData = new FormData();
      formData.append('blog', JSON.stringify(blog));
      formData.append('image', image);

      const { data } = await axios.post('/api/blog/add', formData);

      if (data.success) {
        toast.success(data.message);
        setImage(false);
        setTitle('');
        setSubTitle('');
        quillRef.current.root.innerHTML = '';
        setGrammarTips([]);
        setCategory('Lifestyle');
        setIsPublished(false);
        fetchBlogs();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsAdding(false);
    }
  };

  useEffect(() => {
    if (!quillRef.current && editorRef.current) {
      quillRef.current = new Quill(editorRef.current, { theme: 'snow' });
    }
  }, []);

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex-1 bg-[#FBF7F4] text-[#4D4540] p-4 sm:p-8 overflow-y-auto"
    >
      <div className="bg-white border border-[#EAE0D8] rounded-xl w-full max-w-3xl p-5 sm:p-8 shadow-2xs">
        <h1 className="text-xl sm:text-2xl font-semibold text-[#2C2724] mb-6">
          Write a New Blog
        </h1>

        <p className="text-xs uppercase tracking-wider text-[#766C65]">Upload thumbnail</p>
        <label htmlFor="image" className="inline-block mt-2">
          <img
            src={!image ? assets.upload_area : URL.createObjectURL(image)}
            alt="Thumbnail preview"
            className="h-20 object-cover border border-[#EAE0D8] rounded-md cursor-pointer"
          />
          <input
            onChange={(e) => setImage(e.target.files[0])}
            type="file"
            id="image"
            accept="image/*"
            hidden
          />
        </label>

        <p className="mt-5 text-xs uppercase tracking-wider text-[#766C65]">Blog Title</p>
        <input
          type="text"
          placeholder="Type here"
          required
          className="w-full max-w-lg mt-2 p-2.5 text-sm border border-[#E2D4CA] rounded-md outline-none focus:border-[#8D6B58]"
          onChange={(e) => setTitle(e.target.value)}
          value={title}
        />

        <p className="mt-5 text-xs uppercase tracking-wider text-[#766C65]">Sub Title</p>
        <input
          type="text"
          placeholder="Type here"
          required
          className="w-full max-w-lg mt-2 p-2.5 text-sm border border-[#E2D4CA] rounded-md outline-none focus:border-[#8D6B58]"
          onChange={(e) => setSubTitle(e.target.value)}
          value={subTitle}
        />

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 max-w-lg">
          <p className="text-xs uppercase tracking-wider text-[#766C65]">Blog Description</p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={checkingGrammar}
              onClick={handleGrammarCheck}
              className="text-[11px] border border-[#8D6B58] text-[#8D6B58] hover:bg-[#F3E4DB] px-3 py-1 rounded-full cursor-pointer transition disabled:opacity-60"
            >
              {checkingGrammar ? 'Checking...' : 'AI Grammar Check'}
            </button>
            <button
              type="button"
              disabled={generating}
              onClick={generateContent}
              className="text-[11px] text-white bg-[#8D6B58] hover:bg-[#755746] px-3 py-1 rounded-full cursor-pointer transition disabled:opacity-60"
            >
              {generating ? 'Generating...' : 'Generate with AI'}
            </button>
          </div>
        </div>

        <div className="max-w-lg h-72 pb-12 pt-2">
          <div ref={editorRef} />
        </div>

        {/* Grammar Check Feedback Box */}
        {grammarTips.length > 0 && (
          <div className="max-w-lg mt-6 p-3.5 bg-[#F3E4DB]/70 border border-[#E2CBB9] rounded-lg text-xs text-[#4D4540]">
            <p className="font-semibold text-[#6B5041] mb-1">Grammar &amp; Readability Notes:</p>
            <ul className="list-disc pl-4 space-y-1">
              {grammarTips.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          </div>
        )}

        <p className="mt-6 text-xs uppercase tracking-wider text-[#766C65]">Blog Category</p>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          name="category"
          className="mt-2 px-3 py-2 text-sm border border-[#E2D4CA] rounded-md text-[#4D4540] outline-none focus:border-[#8D6B58]"
        >
          {categories.map((item, index) => (
            <option value={item} key={index}>
              {item}
            </option>
          ))}
        </select>

        <div className="flex items-center gap-2.5 mt-5">
          <input
            id="publish-now"
            type="checkbox"
            checked={isPublished}
            className="scale-110 cursor-pointer accent-[#8D6B58]"
            onChange={(e) => setIsPublished(e.target.checked)}
          />
          <label htmlFor="publish-now" className="text-xs uppercase tracking-wider cursor-pointer">
            Publish now
          </label>
        </div>

        <button
          type="submit"
          disabled={isAdding}
          className="mt-8 px-8 h-10 bg-[#8D6B58] hover:bg-[#755746] text-white rounded-full text-xs tracking-wider uppercase font-medium cursor-pointer transition disabled:opacity-60"
        >
          {isAdding ? 'Adding...' : 'Add Blog'}
        </button>
      </div>
    </form>
  );
};

export default AddBlog;
