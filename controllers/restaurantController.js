import Restaurant from '../models/Restaurant.js';
import fs from 'fs';

export const createRestaurant = async (req,res,next)=>{
    try{
        const coverImage = req.file ? req.file.path.replace(/\\/g,'/') : null;
        const restaurant = await Restaurant.create({...req.body,coverImage});
        res.status(201).json({success:true,data:restaurant});
    }catch(err){next(err);}
};

export const updateRestaurant = async (req,res,next)=>{
    try{
        const restaurant = await Restaurant.findByPk(req.params.id);
        if(!restaurant) return res.status(404).json({error:'Not found'});
        if(req.file){
            if(restaurant.coverImage) try{fs.unlinkSync(restaurant.coverImage);}catch{}
            req.body.coverImage = req.file.path.replace(/\\/g,'/');
        }
        await restaurant.update(req.body);
        res.json({success:true,data:restaurant});
    }catch(err){next(err);}
};

export const deleteRestaurant = async (req,res,next)=>{
    try{
        const restaurant = await Restaurant.findByPk(req.params.id);
        if(!restaurant) return res.status(404).json({error:'Not found'});
        if(restaurant.coverImage) try{fs.unlinkSync(restaurant.coverImage);}catch{}
        await restaurant.destroy();
        res.json({success:true});
    }catch(err){next(err);}
};
