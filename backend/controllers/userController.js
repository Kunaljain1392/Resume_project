import User from '../models/Usermodel.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

// JWT token 
const genrateToken = (userId)=>{
    return jwt.sign({id: userId}, process.env.JWT_SECRET, {expiresIn: '7d'})
}

// Register User

export const registerUser = async (req,res)=>{
    try {
        const {name, email, password} = req.body;
        // check if user already exist
        const userExist = await User.findOne({email})
        if(userExist){
            return res.status(400).json({message: 'User Already exists'})
        }
        if(password.length < 8){
            return res.status(400).json({success: false, message: 'Password must be atleast 8 characters'})
        }
        // hasing password
        const salt = await bcrypt.genSalt(10);
        const hashpass = await bcrypt.hash(password, salt)
        // create user
        const user = await User.create({
            name,
            email,
            password: hashpass,
        })
        res.status(201).json({
            id: user._id,
            name: user.name,
            email: user.email,
            token: genrateToken(user._id)

        })
    } catch (error) {
        res.status(500).json({message: 'Server Error', error: error.message})
    }
}

export const loginUser = async (req,res)=>{
    try {
        const {email,password} = req.body;
        const user = await User.findOne({email})
        // user nhi milta ha to
        if(!user) {
            return res.status(401).json({message: 'Invalid email or password'})
        }
        // user milne ke baad password ko milayenge 
        const isMatch = await bcrypt.compare(password,user.password)
        if(!isMatch) {
            return res.status(401).json({message: 'Invalid email or password'})
        }

        res.status(201).json({
            id: user._id,
            name: user.name,
            email: user.email,
            token: genrateToken(user._id)

        })

    } catch (error) {
        res.status(500).json({message: 'Server Error', error: error.message})
    }
}

// get user profile function 

export const getUserProfile = async (req,res)=>{
    try {
        const user = await User.findById(req.user.id).select('-password')
        if(!user) {
            return res.status(404).json({message:"User not found"})
        }
        res.json(user)
    } catch (error) {
        res.status(500).json({message: 'Server Error', error: error.message})
    }
}