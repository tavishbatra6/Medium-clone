import { PrismaClient as PrismaClientWithAdapter } from "@prisma/client";
import { PrismaClient as PrismaClientWithAccelerate } from "@prisma/client/edge";
import { PrismaPg } from "@prisma/adapter-pg-worker";
import { withAccelerate } from "@prisma/extension-accelerate";
import { Pool } from "@prisma/pg-worker";

export const getPrisma = (databaseUrl: string) => {
  if (databaseUrl.startsWith("prisma://")) {
    return new PrismaClientWithAccelerate({
      datasourceUrl: databaseUrl,
    }).$extends(withAccelerate());
  }

  const pool = new Pool({ connectionString: databaseUrl });
  const adapter = new PrismaPg(pool);

  return new PrismaClientWithAdapter({ adapter });
};
