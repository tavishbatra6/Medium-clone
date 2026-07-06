import { Hono } from "hono";
import { sign } from "hono/jwt";

import { getPrisma } from "../lib/prisma";
import { hashPassword, verifyPassword } from "../utils/auth";
import { signInParams, signUpParams } from "@tavish_batra/blog-common";
import { verifyToken } from "../middleware/auth";

type Variables = {
  userId: string;
};

const user = new Hono<{
  Bindings: {
    DATABASE_URL: string;
    JWT_SECRET: string;
  };
  Variables: Variables;
}>();

user.post("/signup", async (c) => {
  const prisma = getPrisma(c.env.DATABASE_URL);

  const body = await c.req.json();

  const { name, email, password } = body;

  const { success, error } = signUpParams.safeParse({ name, email, password });
  if (!success) {
    c.status(403);
    return c.json(error);
  }

  try {
    const checkUser = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (checkUser) {
      c.status(401);
      return c.json({ error: "User already exists" });
    }

    const hashedPassword = await hashPassword(password);
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });

    const token = await sign({ id: user.id }, c.env.JWT_SECRET);

    return c.json({ auth_token: token });
  } catch (error) {
    console.error("Signup failed", error);
    c.status(403);
    return c.json({ error: "Error while signing up" });
  }
});

user.post("/signin", async (c) => {
  const prisma = getPrisma(c.env.DATABASE_URL);

  const { email, password } = await c.req.json();

  const { success, error } = signInParams.safeParse({ email, password });
  if (!success) {
    c.status(403);
    return c.json(error);
  }

  try {
    const user = await prisma.user.findFirst({
      where: {
        email,
      },
    });

    if (!user) {
      c.status(404);
      return c.json({ error: "No user found" });
    }

    const verifiedPassword = await verifyPassword(user.password, password);
    if (!verifiedPassword) {
      c.status(401);
      return c.json({ error: "Password Incorrect" });
    }

    const token = await sign({ id: user.id }, c.env.JWT_SECRET);

    return c.json({ auth_token: token });
  } catch (error) {
    console.error("Signin failed", error);
    c.status(403);
    return c.json({ error: "Error while signing in" });
  }
});

user.get("/profile", verifyToken, async (c) => {
  const prisma = getPrisma(c.env.DATABASE_URL);

  const userId = c.get("userId");

  try {
    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
      select: {
        email: true,
        name: true,
      },
    });

    if (!user) {
      c.status(404);
      return c.json({ error: "User data not found" });
    }

    return c.json({ user });
  } catch (error) {
    console.error("Profile fetch failed", error);
    c.status(404);
    return c.json({ error: "Error while getting user data" });
  }
});

export default user;
