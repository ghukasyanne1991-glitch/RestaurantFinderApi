import Product from '../models/Product.js';
import fs from 'fs';

export const createProduct = async (req,res,next)=>{
    try{
        const images = req.files ? req.files.map(f=>f.path.replace(/\\/g,'/')) : [];
        const product = await Product.create({...req.body,restaurantId:req.params.restaurantId,images});
        res.status(201).json({success:true,data:product});
    }catch(err){next(err);}
};

export const updateProduct = async (req,res,next)=>{
    try{
        const product = await Product.findByPk(req.params.productId);
        if(!product) return res.status(404).json({error:'Not found'});
        let images = product.images;
        if(req.files && req.files.length>0){
            if(product.images) product.images.forEach(img=>{try{fs.unlinkSync(img);}catch{}});
            images = req.files.map(f=>f.path.replace(/\\/g,'/'));
        }
        await product.update({...req.body,images});
        res.json({success:true,data:product});
    }catch(err){next(err);}
};

export const deleteProduct = async (req,res,next)=>{
    try{
        const product = await Product.findByPk(req.params.productId);
        if(!product) return res.status(404).json({error:'Not found'});
        if(product.images) product.images.forEach(img=>{try{fs.unlinkSync(img);}catch{}});
        await product.destroy();
        res.json({success:true});
    }catch(err){next(err);}
};
