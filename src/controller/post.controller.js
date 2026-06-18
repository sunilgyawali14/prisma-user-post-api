import { prisma } from "../config/db.js";

// Post CRUD operations
const createPost = async (req, res) => {
  try {
    const { title, content, published = false, authorId } = req.body;

    // Prefer authenticated user id when available
    const authorIdToUse = req.userId || authorId;

    if (!authorIdToUse) {
      return res.status(400).json({ error: "authorId is required" });
    }

    // DB call section: use Prisma client to create a Post record
    const post = await prisma.post.create({
      data: {
        title,
        content,
        published,
        authorId: authorIdToUse,
      },
    });

    return res.status(201).json(post);
  } catch (error) {
    console.error("createPost error:", error);
    return res.status(500).json({ error: "Unable to create post" });
  }
};

const getPosts = async (req, res) => {
  try {
    const posts = await prisma.post.findMany({
      include: { author: true },
    });
    return res.status(200).json(posts);
  } catch (error) {
    console.error("getPosts error:", error);
    return res.status(500).json({ error: "Unable to fetch posts" });
  }
};

const getPostById = async (req, res) => {
  try {
    const { id } = req.params;
    const post = await prisma.post.findUnique({
      where: { id },
      include: { author: true },
    });

    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    return res.status(200).json(post);
  } catch (error) {
    console.error("getPostById error:", error);
    return res.status(500).json({ error: "Unable to fetch post" });
  }
};

const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, published } = req.body;

    const post = await prisma.post.update({
      where: { id },
      data: { title, content, published },
    });

    return res.status(200).json(post);
  } catch (error) {
    console.error("updatePost error:", error);
    return res.status(500).json({ error: "Unable to update post" });
  }
};

const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.post.delete({
      where: { id },
    });

    return res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    console.error("deletePost error:", error);
    return res.status(500).json({ error: "Unable to delete post" });
  }
};

export  {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
};
