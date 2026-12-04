import { createContext, useCallback, useContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL || "http://localhost:3000";

const AppContext = createContext();

const getOrCreateVisitorId = () => {
  let id = localStorage.getItem("storynest_visitor_id");
  if (!id) {
    id = `guest_${Math.random().toString(36).slice(2, 11)}`;
    localStorage.setItem("storynest_visitor_id", id);
  }
  return id;
};

export const AppProvider = ({ children }) => {
  const navigate = useNavigate();

  const [token, setToken] = useState(() => {
    const saved = localStorage.getItem("token");
    if (saved) {
      axios.defaults.headers.common["Authorization"] = saved;
    }
    return saved;
  });

  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const [blogs, setBlogs] = useState([]);
  const [input, setInput] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [visitorId] = useState(getOrCreateVisitorId);

  const saveAuth = useCallback((newToken, newUser = null) => {
    if (newToken) {
      localStorage.setItem("token", newToken);
      axios.defaults.headers.common["Authorization"] = newToken;
      setToken(newToken);
      if (newUser) {
        localStorage.setItem("user", JSON.stringify(newUser));
        setUser(newUser);
      }
    } else {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      delete axios.defaults.headers.common["Authorization"];
      setToken(null);
      setUser(null);
    }
  }, []);

  const fetchBlogs = useCallback(async () => {
    try {
      const { data } = await axios.get("/api/blog/all");
      if (data.success) {
        setBlogs(data.blogs);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  }, []);

  const toggleLike = useCallback(
    async (blogId) => {
      try {
        const { data } = await axios.post("/api/blog/like", { blogId, visitorId });
        if (data.success) {
          setBlogs((prev) =>
            prev.map((b) => (b._id === blogId ? { ...b, likes: data.likes } : b))
          );
          return data;
        }
        toast.error(data.message);
      } catch (error) {
        toast.error(error.message);
      }
      return null;
    },
    [visitorId]
  );

  const toggleBookmark = useCallback(
    async (blogId) => {
      if (!token) {
        toast.error("Please login to save bookmarks");
        navigate("/admin");
        return null;
      }
      try {
        const { data } = await axios.post("/api/user/bookmark", { blogId });
        if (data.success) {
          setUser((prev) => {
            if (!prev) return prev;
            const updated = { ...prev, bookmarks: data.bookmarks };
            localStorage.setItem("user", JSON.stringify(updated));
            return updated;
          });
          toast.success(data.message);
          return data;
        }
        toast.error(data.message);
      } catch (error) {
        toast.error(error.message);
      }
      return null;
    },
    [token, navigate]
  );

  const getImageUrl = (image) => {
    if (!image) return "";
    if (image.startsWith("http") || image.startsWith("data:") || image.startsWith("/assets")) {
      return image;
    }
    if (image.startsWith("/uploads")) {
      return `${axios.defaults.baseURL}${image}`;
    }
    return image;
  };

  useEffect(() => {
    let ignore = false;
    axios
      .get("/api/blog/all")
      .then(({ data }) => {
        if (!ignore && data.success) {
          setBlogs(data.blogs);
        }
      })
      .catch(() => {});

    if (token) {
      axios
        .get("/api/user/me")
        .then(({ data }) => {
          if (!ignore && data.success && data.user) {
            setUser(data.user);
            localStorage.setItem("user", JSON.stringify(data.user));
          }
        })
        .catch(() => {});
    }

    return () => {
      ignore = true;
    };
  }, [token]);

  const likerKey = user?.email || visitorId;
  const bookmarks = user?.bookmarks || [];

  const value = {
    axios,
    navigate,
    token,
    user,
    setToken: saveAuth,
    blogs,
    setBlogs,
    input,
    setInput,
    activeCategory,
    setActiveCategory,
    fetchBlogs,
    getImageUrl,
    toggleLike,
    toggleBookmark,
    bookmarks,
    likerKey,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAppContext = () => {
  return useContext(AppContext);
};
