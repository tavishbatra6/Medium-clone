import { useEffect, useState } from "react";
import axios from "axios";
import { BACKEND_URL } from "../config";
import { useAuth } from "../context/useAuth";

interface BlogData {
  title: string;
  content: string;
  id: string;
  author: { name: string };
  publishedOn: Date;
}

export const useBlogs = () => {
  const { authToken } = useAuth();
  const [loading, setLoading] = useState(true);
  const [blogs, setBlogs] = useState<BlogData[]>([]);

  useEffect(() => {
    axios
      .get(`${BACKEND_URL}/blog/bulk`, {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      })
      .then((response) => {
        setBlogs(response.data);
        setLoading(false);
      })
      .catch((err) => console.log(err));
  }, [authToken]);

  return {
    blogs,
    loading,
  };
};
