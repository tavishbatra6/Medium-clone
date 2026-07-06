import { verify } from "hono/jwt";

export const verifyToken = async (c: any, next: any) => {
  const auth_header = c.req.header("Authorization");
  if (!auth_header?.startsWith("Bearer ")) {
    c.status(401);
    return c.json({ error: "Unauthorized" });
  }

  const auth_token = auth_header.split(" ")[1];
  try {
    const decode = await verify(auth_token, c.env.JWT_SECRET);
    if (!decode?.id) {
      c.status(401);
      return c.json({ error: "Unauthorized" });
    }

    c.set("userId", decode.id as string);
    await next();
  } catch {
    c.status(401);
    return c.json({ error: "Unauthorized" });
  }
};
