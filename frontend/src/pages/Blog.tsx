import { useParams } from "react-router-dom";
import { useBlog } from "../hooks/useBlog";
import { FullBlog } from "../components/FullBlog";
import { SingleBlogSkeleton } from "../components/SingleBlogSkeletion";
import { EditBlog } from "./EditBlog";

const sampleData = {
  author: { name: "", email: "" },
  title: "",
  content: "",
  id: "",
  publishedOn: new Date(),
};

const Blog = ({ path }: { path: string }) => {
  const { id } = useParams();

  const { loading, blog, deleteBlog, editBlog } = useBlog({ id: id || "" });

  if (loading) {
    return (
      <div className="flex justify-center h-screen">
        <SingleBlogSkeleton />
      </div>
    );
  }
  return path.startsWith("/edit/") ? (
    <EditBlog blog={blog || sampleData} editBlog={editBlog} />
  ) : (
    <FullBlog blog={blog || sampleData} deleteBlog={deleteBlog} />
  );
};

export default Blog;
