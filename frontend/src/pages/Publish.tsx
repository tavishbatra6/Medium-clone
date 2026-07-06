import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import { BACKEND_URL } from "../config";
import RichText from "../components/RichText";
import { useAuth } from "../context/useAuth";

const Publish = () => {
  //add react-query
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { authToken } = useAuth();

  const navigate = useNavigate();

  const handlePost = useCallback(async () => {
    if (!title.trim() || !content.trim()) {
      setError("Title and content cannot be empty.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      setLoading(true);
      const response = await axios.post(
        `${BACKEND_URL}/blog`,
        {
          title,
          content,
        },
        {
          headers: {
            Authorization: `Bearer ${authToken}`,
          },
        }
      );
      navigate(`/blog/${response.data.id}`);
    } catch (error) {
      setError("Failed to publish the post. Please try again.");
      console.log(error);
    } finally {
      setLoading(false);
    }
  }, [authToken, content, navigate, title]);
  return (
    <div>
      <div className="flex justify-center pt-8">
        <div className="w-full max-w-screen-lg">
          <input
            type="text"
            onChange={(e) => setTitle(e.target.value)}
            className="outline-none border border-gray-200 text-gray-900 text-sm rounded-lg block w-full p-2.5 mb-4"
            placeholder="Enter Title"
          />
          <RichText content={content} setContent={setContent} />
          {error && <p className="text-red-500 mt-2">{error}</p>}
          <button
            type="submit"
            onClick={handlePost}
            disabled={loading}
            className={`mt-4 inline-flex items-center px-5 py-2.5 text-sm font-medium text-center text-white ${
              loading ? "bg-gray-500 cursor-not-allowed" : "bg-blue-700"
            } rounded-lg focus:ring-4`}
          >
            {loading ? "Publishing..." : "Publish post"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Publish;
