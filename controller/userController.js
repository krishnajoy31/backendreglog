import User from "../models/userModel.js";
import bcrypt from "bcrypt";

import { generateToken } from "../middleware/middlewareSetup.js";

export const registerUser = async (req, res) => {
   
    try {
        const email = req.body.email;
    const password = req.body.password; 
    // email and password validation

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

            const token = generateToken(req,res);
            console.log(token);

            // save user to database
            const newuser=new User({
                email: email,
                password: hashedPassword,
                
            })

        await newUser.save();
        res.status(201).json({
            status:true,
            message: "User registered successfully",
            hpass: hashedPassword,
            data: newUser
        });
    } catch (error) {
        console.error("Error registering user:", error);
        res.status(500).json({
            status:false,
             message: "Server error"});    
    }
    }
    // login user
      export const loginUser = async (req, res) => {
        const email=req.body.email;
        const password=req.body.password;

        try {
            const user = await User.findOne({ email: email });
            if (!user) {
                return res.status(404).json({
                    status:false,
                     message: "User not found"
                    });
            }

            const isPasswordValid = await bcrypt.compare(password, user.password);
            if (!isPasswordValid) {
                return res.status(401).json({
                    status:false,
                     message: "Invalid password"
                    });
                }
                const token = generateToken(user._id);
                console.log("Generated Token:", token);





            res.status(200).json({
                status:true, 
                message: "login successfull",
                login:{
                    email:user.email,
                    password:user.password,
                    token:token

                } 
            });
        } catch (error) {
            console.error("Error logging in user:", error);
            res.status(500).json({status:false, message: "Server error"
                
            });
        }
      }  