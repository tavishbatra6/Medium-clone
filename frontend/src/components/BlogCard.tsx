import { Link } from "react-router-dom";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

import { Avatar } from "./Avatar";
import "./BlogCard.scss";

interface BlogCardProps {
  id: string;
  authorName: string;
  title: string;
  content: string;
  publishedOn: Date;
}

export const BlogCard = ({
  id,
  authorName,
  title,
  content,
  publishedOn,
}: BlogCardProps) => {
  const date = new Date(publishedOn);
  const dateTimeFormatter = new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
  });
  const formatDate = dateTimeFormatter.format(date);
  const calTimePassed = (): string => {
    const newDate = new Date();

    const passedTime = Math.ceil((newDate.getTime() - date.getTime()) / 1000);
    if (passedTime < 60) {
      return `${passedTime} sec ago`;
    } else if (passedTime < 3600) {
      return `${Math.floor(passedTime / 60)} mins ago`;
    } else if (passedTime < 86400) {
      return `${Math.floor(passedTime / 3600)} hours ago`;
    } else if (passedTime < 604800) {
      return `${Math.floor(passedTime / 86400)} days ago`;
    } else if (passedTime < 2592000) {
      return `${Math.floor(passedTime / 604800)} weeks ago`;
    } else if (passedTime < 31536000) {
      return `${Math.floor(passedTime / 2592000)} months ago`;
    } else {
      return `${Math.floor(passedTime / 31536000)} years ago`;
    }
  };
  const editor = useEditor({
    editable: false,
    content: content.slice(0, 100) + "...",
    extensions: [StarterKit],
  });
  return (
    <Link to={`/blog/${id}`}>
      <div className="p-4 border-b border-slate-200 pb-4 w-screen max-w-screen-md cursor-pointer">
        <div className="flex items-center">
          <Avatar name={authorName} size={"small"} />
          <div className="font-extralight pl-2 text-sm">{authorName}</div>
          <div className="pl-2">
            <Circle />
          </div>
          <div className="pl-2 font-thin text-slate-400 text-sm">
            {formatDate}
          </div>
        </div>
        <div className="text-xl font-semibold pt-2">{title}</div>
        <div className="text-md font-thin">
          {<EditorContent className="blog-card" editor={editor} />}
        </div>
        <div className="text-slate-500 text-sm font-thin pt-4">
          {calTimePassed()}
        </div>
      </div>
    </Link>
  );
};

function Circle() {
  return <div className="w-1 h-1 rounded-full bg-slate-400"></div>;
}
