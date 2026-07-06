import { useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

import { BlogData } from "../hooks/useBlog";
import { Avatar } from "./Avatar";

import "./FullBlog.scss";
import { useAuth } from "../context/useAuth";
import { ActionButton } from "./ActionButton";
import { DeleteIcon, EditIcon } from "../assets/icons";

const formatDate = (date: Date) => {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "long" }).format(
    new Date(date)
  );
};

export const FullBlog = ({
  blog,
  deleteBlog,
}: {
  blog: BlogData;
  deleteBlog: () => void;
}) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleDelete = useCallback(() => {
    navigate("/blogs");
    deleteBlog();
  }, [deleteBlog, navigate]);

  const isEditable = useMemo(
    () => user?.email === blog.author.email,
    [user, blog.author.email]
  );

  const editor = useEditor({
    editable: false,
    content: blog.content,
    extensions: [StarterKit],
  });

  return (
    <div>
      <div className="flex justify-center">
        <div className="grid grid-cols-12 px-10 w-full max-w-screen-xl pt-12">
          <div className="col-span-8">
            <div className="text-5xl font-extrabold">{blog.title}</div>
            <div className="text-slate-500 pt-2">
              Post on {formatDate(blog.publishedOn)}
            </div>
            <div className="fullblog">
              <EditorContent editor={editor} />
            </div>
            <div className="mt-2">
              {isEditable && (
                <div>
                  <ActionButton
                    onClick={() => navigate(`/edit/${blog.id}`)}
                    label="Edit"
                    className={"bg-blue-600 hover:bg-blue-700 mr-4"}
                    icon={<EditIcon />}
                  />

                  <ActionButton
                    onClick={handleDelete}
                    className={"bg-red-600 hover:bg-red-700"}
                    label="Delete"
                    icon={<DeleteIcon />}
                  />
                </div>
              )}
            </div>
          </div>
          <div className="col-span-4">
            <div className="text-slate-600 text-lg">Author</div>
            <div className="flex items-center">
              <div className="pr-4">
                <Avatar size="big" name={blog.author.name ?? "Anonymous"} />
              </div>
              <div>
                <div className="text-xl font-bold">
                  {blog.author.name || "Anonymous"}
                </div>
                <div className="pt-2 text-slate-500">
                  Random catch phrase about the author's ability to grab user's
                  attention
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
