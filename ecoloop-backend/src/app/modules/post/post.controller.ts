import { Request, Response } from 'express';
import { PostServices } from './post.service.js';


const handlePost = async (req: Request, res: Response) => {
  const sellerId = req.user.id; // find from auth middleware
  const result = await PostServices.createOrUpdatePostIntoDB(sellerId, req.body);
  res.status(200).json({ success: true, ...result });
};

const getAllPosts = async (req: Request, res: Response) => {
  const result = await PostServices.getAllPostsFromDB();
  res.status(200).json({ success: true, data: result });
};

const getSinglePost = async (req: Request, res: Response) => {
  const idParam = req.params.id;
  if (!idParam || Array.isArray(idParam)) {
    return res.status(400).json({ success: false, message: 'Invalid or missing post id' });
  }
  const result = await PostServices.getSinglePostFromDB(idParam);
  res.status(200).json({ success: true, data: result });
};

export const PostControllers = {
  handlePost,
  getAllPosts,
  getSinglePost,
};