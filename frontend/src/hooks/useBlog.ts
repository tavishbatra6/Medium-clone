import { useEffect, useState } from "react";
import axios from "axios";
import { BACKEND_URL } from "../config";
import { useAuth } from "../context/useAuth";

export interface BlogData {
  title: string;
  content: string;
  id: string;
  publishedOn: Date;
  author: { name: string; email: string };
}

export const useBlog = ({ id }: { id: string }) => {
  const [loading, setLoading] = useState(true);
  const [blog, setBlog] = useState<BlogData>();
  const { authToken } = useAuth();

  const deleteBlog = async () => {
    setLoading(true);
    axios
      .delete(`${BACKEND_URL}/blog/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("auth-token")}`,
        },
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const editBlog = async ({
    title,
    content,
  }: {
    title: string;
    content: string;
  }) => {
    setLoading(true);
    const response = await axios.put(
      `${BACKEND_URL}/blog`,
      {
        id,
        title,
        content,
      },
      {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      }
    );

    setLoading(false);

    return response.data;
  };

  useEffect(() => {
    axios
      .get(`${BACKEND_URL}/blog/${id}`, {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      })
      .then((response) => {
        setBlog(response.data);
        setLoading(false);
      })
      .catch((err) => console.log(err));
  }, [id, authToken]);

  return {
    blog,
    loading,
    deleteBlog,
    editBlog,
  };
};
