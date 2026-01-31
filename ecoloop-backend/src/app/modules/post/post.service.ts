import { TPost } from "./post.interface.js";
import { Post } from "./post.model.js";


const createOrUpdatePostIntoDB = async (sellerId: string, payload: Partial<TPost>) => {
  const existingPost = await Post.findOne({ seller: sellerId, status: 'active' });

  if (existingPost) {
    // if present, update the existing post's bag counts
    const newBags = payload.bags || [];
    
    newBags.forEach((newBag) => {
      const existingBagIndex = existingPost.bags.findIndex(b => b.bagType === newBag.bagType);
      
      if (existingBagIndex > -1) {
        // if same bag type exists, increase the count
        const existingBag = existingPost.bags[existingBagIndex];
        if (existingBag) {
          existingBag.count = (existingBag.count ?? 0) + (newBag.count ?? 0);
        } else {
          // fallback: ensure a valid bag object is stored
          existingPost.bags[existingBagIndex] = { ...newBag, count: newBag.count ?? 0 };
        }
      } else {
        // push new bag type
        existingPost.bags.push({ ...newBag, count: newBag.count ?? 0 });
      }
    });

    if (payload.description !== undefined) {
      existingPost.description = payload.description;
    }
    const result = await existingPost.save();
    return { message: "আপনার বিদ্যমান পোস্টে বস্তার সংখ্যা আপডেট করা হয়েছে।", data: result };
  }

  // if not present, create a new post
  const result = await Post.create({ ...payload, seller: sellerId });
  return { message: "নতুন পোস্ট সফলভাবে তৈরি হয়েছে।", data: result };
};

const getAllPostsFromDB = async () => {
  return await Post.find({ status: 'active' }).populate('seller', 'name email');
};

const getSinglePostFromDB = async (id: string) => {
  return await Post.findById(id).populate('seller', 'name email');
};

export const PostServices = {
  createOrUpdatePostIntoDB,
  getAllPostsFromDB,
  getSinglePostFromDB,
};