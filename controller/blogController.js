import Blog from "../models/blogModel.js";
// create a blog
export const createBlog = async (req, res) => {
    try {
        console.log("Request Body:", req.body); // Log the request body to check if it's being received correctly
        const { title, content, auther } = req.body;
        const newBlog = new Blog({
             title,
              content,
               auther 
            });
const savedBlog = await newBlog.save();
res.status(201).json(savedBlog);

    }catch (error) {
        console.error("Error creating blog:", error);
        res.status(500).json({
            status:false,
            message: "Server error"
        });
    }
}