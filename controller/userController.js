import User from "../models/userModel.js";
import bcrypt from "bcrypt";
export const registerUser = async (req, res) => {
   
    try {
        const email = req.body.email;
    const password = req.body.password; 

        if(!email || !password){
            return res.status(400).json({
                status:false,
                message: "Please provide email and password"});
        }
        // password hashing
        const hashedPassword = await bcrypt.hash(password, 10);
        console.log("Hashed Password:", hashedPassword);


        const newUser = new User({
            email: email, password: hashedPassword});
            // password: password

        await newUser.save();
        res.status(201).json({
            status:true,
            message: "User registered successfully",
            user: newUser
        });
    } catch (error) {
        console.error("Error registering user:", error);
        res.status(500).json({status:false, message: "Server error"});    
    }
    }
      export const loginUser = async (req, res) => {
        const id=req.params.id;
        try {
            const user = await User.findById(id);
            if (!user) {
                return res.status(404).json({
                    status:false,
                     message: "User not found"});
            }
            res.status(200).json({status:true, message: "User found", user: user});
        } catch (error) {
            console.error("Error logging in user:", error);
            res.status(500).json({status:false, message: "Server error"});
        }
      }  