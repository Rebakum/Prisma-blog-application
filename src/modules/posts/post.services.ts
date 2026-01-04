import { Post } from "@prisma/client";
import { prisma } from "../../lib/prisma";

const createPost = async (
  data: Omit<Post, "id" | "createdAt" | "updatedAt">
) => {
  const result = await prisma.post.create({
    data,
  });
  console.log(result);
  return result;
};

export const PostService = {
  createPost,
};
