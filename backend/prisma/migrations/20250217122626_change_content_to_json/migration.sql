/*
  Warnings:

  - Changed the type of `content` on the `Post` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable

ALTER TABLE "Post" ADD COLUMN "content_json" JSONB; 

UPDATE "Post" SET "content_json" = to_json("content"::text); 

ALTER TABLE "Post" DROP COLUMN "content"; 

ALTER TABLE "Post" RENAME COLUMN "content_json" TO "content";
