import { useState } from 'react';
import toast from 'react-hot-toast';
import { useAppContext } from '../../context/AppContext';

const Login = () => {
  const { axios, setToken, navigate } = useAppContext();

  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const endpoint = isSignUp ? '/api/user/register' : '/api/user/login';
      const payload = isSignUp ? { name, email, password } : { email, password };

      const { data } = await axios.post(endpoint, payload);
      if (data.success) {
        setToken(data.token, data.user);
        toast.success(isSignUp ? 'Account created! Welcome to StoryNest.' : 'Welcome back!');
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF7F4] flex flex-col items-center justify-center px-5">
      <button
        type="button"
        onClick={() => navigate('/')}
        className="flex items-center gap-2.5 mb-6 cursor-pointer"
      >
        <span className="w-8 h-8 rounded-lg bg-[#8D6B58] text-white flex items-center justify-center shadow-xs">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l1.8 4.8L18.5 9.5l-4.7 1.7L12 16l-1.8-4.8L5.5 9.5l4.7-1.7L12 3z" />
          </svg>
        </span>
        <span className="text-2xl font-semibold tracking-tight text-[#2C2724]">
          Story<span className="text-[#8D6B58]">Nest</span>
        </span>
      </button>

      <div className="w-full max-w-sm bg-white p-8 rounded-xl border border-[#EAE0D8] shadow-sm">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-semibold text-[#2C2724]">
            {isSignUp ? 'Create Account' : 'Welcome Back'}
          </h1>
          <p className="text-xs text-[#766C65] mt-1">
            {isSignUp
              ? 'Sign up to write and manage your own blogs'
              : 'Login to access your StoryNest dashboard'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs text-[#4D4540]">
          {isSignUp && (
            <div className="flex flex-col gap-1.5">
              <label className="uppercase tracking-[0.14em] text-[10px] text-[#766C65]">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="border border-[#E2D4CA] rounded-md p-2.5 outline-none focus:border-[#8D6B58]"
              />
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label className="uppercase tracking-[0.14em] text-[10px] text-[#766C65]">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="border border-[#E2D4CA] rounded-md p-2.5 outline-none focus:border-[#8D6B58]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="uppercase tracking-[0.14em] text-[10px] text-[#766C65]">
              Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={isSignUp ? 'At least 6 characters' : 'Enter your password'}
              className="border border-[#E2D4CA] rounded-md p-2.5 outline-none focus:border-[#8D6B58]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 mt-2 bg-[#8D6B58] hover:bg-[#755746] text-white rounded-md text-xs tracking-[0.15em] uppercase font-medium cursor-pointer transition disabled:opacity-60"
          >
            {loading ? 'Please wait...' : isSignUp ? 'Sign Up' : 'Login'}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-[#F0E6DF] text-center text-xs text-[#766C65]">
          {isSignUp ? (
            <p>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => setIsSignUp(false)}
                className="text-[#8D6B58] font-semibold hover:underline cursor-pointer"
              >
                Login here
              </button>
            </p>
          ) : (
            <p>
              New to StoryNest?{' '}
              <button
                type="button"
                onClick={() => setIsSignUp(true)}
                className="text-[#8D6B58] font-semibold hover:underline cursor-pointer"
              >
                Create an account
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
