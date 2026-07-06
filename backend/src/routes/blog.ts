import { Hono } from "hono";
import { blogDataPOST, blogDataPUT } from "@tavish_batra/blog-common";

import { getPrisma } from "../lib/prisma";
import { verifyToken } from "../middleware/auth";

type Variables = {
  userId: string;
};

const blog = new Hono<{
  Bindings: {
    DATABASE_URL: string;
    JWT_SECRET: string;
  }; // env variables
  Variables: Variables; // passed from middleware -> for type safety
}>();

blog.post("/", verifyToken, async (c) => {
  const prisma = getPrisma(c.env.DATABASE_URL);

  const userId = c.get("userId");
  const { title, content } = await c.req.json();

  const { success, error } = blogDataPOST.safeParse({ title, content });
  if (!success) {
    c.status(404);
    return c.json(error);
  }

  try {
    const newPost = await prisma.post.create({
      data: {
        title,
        content,
        authorId: userId,
      },
    });

    return c.json(newPost);
  } catch (error) {
    c.status(403);
    return c.json({ error: "Error while posting the blog" });
  }
});

blog.put("/", verifyToken, async (c) => {
  const prisma = getPrisma(c.env.DATABASE_URL);

  const userId = c.get("userId");
  const { id, title, content } = await c.req.json();

  const { success, error } = blogDataPUT.safeParse({ id, title, content });
  if (!success) {
    c.status(404);
    return c.json(error);
  }

  try {
    const post = await prisma.post.findUnique({
      where: {
        id,
      },
    });

    if (!post) {
      c.status(404);
      return c.json({ error: "Blog does not exist" });
    }

    if (post.authorId !== userId) {
      c.status(401);
      return c.json({ message: "You are not authorized to edit this blog" });
    }

    const updatedPost = await prisma.post.update({
      where: {
        id,
      },
      data: {
        title,
        content,
      },
    });
    console.log(updatedPost);
    return c.json(updatedPost);
  } catch (error) {
    c.status(403);
    return c.json({ error: "Unable to update post" });
  }
});

blog.delete("/:id", verifyToken, async (c) => {
  const prisma = getPrisma(c.env.DATABASE_URL);

  const userId = c.get("userId");
  const id = c.req.param("id");

  try {
    const post = await prisma.post.findUnique({
      where: {
        id,
      },
    });

    if (!post) {
      c.status(404);
      return c.json({ error: "Blog does not exist" });
    }

    if (post.authorId !== userId) {
      c.status(401);
      return c.json({ message: "You are not authorized to edit this blog" });
    }
    const deletedPost = await prisma.post.delete({
      where: {
        id,
      },
    });

    return c.json({ deletedPost });
  } catch (error) {
    c.status(403);
    return c.json({ error: "Unable to delete post" });
  }
});

blog.get("/bulk", verifyToken, async (c) => {
  const prisma = getPrisma(c.env.DATABASE_URL);

  try {
    const allPosts = await prisma.post.findMany({
      select: {
        content: true,
        title: true,
        id: true,
        publishedOn: true,
        author: {
          select: {
            name: true,
          },
        },
      },
    });

    return c.json(allPosts);
  } catch (error) {
    c.status(404);
    return c.json({ error: "Unable to get posts" });
  }
});

blog.get("/:id", async (c) => {
  const prisma = getPrisma(c.env.DATABASE_URL);

  const id = c.req.param("id");

  try {
    const post = await prisma.post.findUnique({
      where: {
        id,
      },
      select: {
        content: true,
        title: true,
        id: true,
        createdAt: true,
        publishedOn: true,
        author: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    });

    if (!post) {
      c.status(404);
      return c.json({ error: "No post found" });
    }

    return c.json(post);
  } catch (error) {
    c.status(403);
    return c.json({ error: "Unable to get post" });
  }
});

export default blog;
