import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import fs from 'fs';
import dotenv from 'dotenv';
dotenv.config();

export const register = async (req,res,next)=>{
    try{
        const profilePicture = req.file ? req.file.path.replace(/\\/g,'/') : null;
        const user = await User.create({...req.body, profilePicture});
        const token = jwt.sign({id:user.id}, process.env.JWT_SECRET, {expiresIn:'1d'});
        res.status(201).json({success:true,message:'User registered successfully',token,data:{id:user.id,username:user.username,email:user.email,profilePicture:user.profilePicture}});
    } catch(err){next(err);}
};

export const login = async (req,res,next)=>{
    try{
        const user = await User.findOne({where:{email:req.body.email}});
        if(!user) return res.status(401).json({error:'Invalid credentials'});
        const valid = await import('bcryptjs').then(b=>b.compare(req.body.password,user.password));
        if(!valid) return res.status(401).json({error:'Invalid credentials'});
        const token = jwt.sign({id:user.id},process.env.JWT_SECRET,{expiresIn:'1d'});
        res.json({token});
    } catch(err){next(err);}
};

export const uploadProfilePicture = async (req,res,next)=>{
    try{
        if(!req.file) return res.status(400).json({success:false,error:'No file uploaded'});
        const user = await User.findByPk(req.user.id);
        if(user.profilePicture) try{fs.unlinkSync(user.profilePicture);}catch{}
        user.profilePicture = req.file.path.replace(/\\/g,'/');
        await user.save();
        res.json({success:true,message:'Profile picture updated',data:{profilePicture:user.profilePicture}});
    } catch(err){next(err);}
};
