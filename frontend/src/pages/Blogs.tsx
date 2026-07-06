import { useMemo } from "react";
import { BlogCard } from "../components/BlogCard";
import { BlogSkeleton } from "../components/BlogSkeleton";
import { useBlogs } from "../hooks/useBlogs";

const Blogs = () => {
  const { blogs, loading } = useBlogs();

  const blogCards = useMemo(
    () =>
      blogs.map((blog) => (
        <BlogCard
          key={blog.id}
          id={blog.id}
          authorName={blog.author.name || "Anonymous"}
          title={blog.title}
          content={blog.content}
          publishedOn={blog.publishedOn}
        />
      )),
    [blogs]
  );

  if (loading) {
    return (
      <div className="flex justify-center">
        <div>
          {Array.from({ length: 4 }).map((_, index) => (
            <BlogSkeleton key={index} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center">
      <div>
        {blogs.length > 0 ? (
          blogCards
        ) : (
          <p className="text-center">No blogs available.</p>
        )}
      </div>
    </div>
  );
};

export default Blogs;
