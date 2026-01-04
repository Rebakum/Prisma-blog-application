import { Request, Response } from "express";
import { PostService } from "./post.services";

const createPost = async (req: Request, res: Response) => {
  try {
    console.log(req.body);
    const result = await PostService.createPost(req.body);

    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({
      error: "Post creation failed",
      default: error,
    });
  }
};
export const PostController = {
  createPost,
};
