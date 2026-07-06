import { useCallback, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import RichText from "../components/RichText";
import { BlogData } from "../hooks/useBlog";
import { SingleBlogSkeleton } from "../components/SingleBlogSkeletion";

export const EditBlog = ({
  blog,
  editBlog,
}: {
  blog: BlogData;
  editBlog: ({
    title,
    content,
  }: {
    title: string;
    content: string;
  }) => Promise<{ id: string }>;
}) => {
  const initialTitle = useMemo(() => blog?.title ?? "", [blog]);
  const initialContent = useMemo(() => blog?.content ?? "", [blog]);

  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);

  const navigate = useNavigate();

  const handleEdit = useCallback(async () => {
    const response = await editBlog({ title, content });

    navigate(`/blog/${response?.id}`);
  }, [content, editBlog, navigate, title]);

  if (!blog) {
    return (
      <div className="flex justify-center h-screen">
        <SingleBlogSkeleton />
      </div>
    );
  }

  return (
    <div className="flex justify-center pt-8">
      <div className="w-full max-w-screen-lg">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="outline-none border border-gray-200 text-gray-900 text-sm rounded-lg block w-full p-2.5 mb-4"
          placeholder="Enter Title"
        />
        <RichText content={content} setContent={setContent} />
        {/* TODO: Add disable to disable when publishing & add react-toastify */}
        <button
          type="submit"
          onClick={handleEdit}
          className="mt-4 inline-flex items-center px-5 py-2.5 text-sm font-medium text-center text-white bg-blue-700 rounded-lg focus:ring-4"
        >
          Edit post
        </button>
      </div>
    </div>
  );
};
