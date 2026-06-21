import mongoose from "mongoose";
mongoose.connect(process.env.DB!)

import ProductModel from "@/model/product.model";
import { NextRequest, NextResponse as res } from 'next/server'

interface ContextInterface {
    params:{
        id:string
    }
}
export const GET = async (req: NextRequest, { params }: { params: { id: string } }) => {
    try {
        const {id} = await params;
        const product = await ProductModel.findById(id)
        if(!product){
            return res.json({message:"Product Not Found"})
        }
        return res.json(product)

    } catch (err) {
        if(err instanceof Error){
            return res.json({message:err.message},{status:500})
        }
    }
}

export const PUT = async(req:NextRequest, { params }: { params: { id: string } }) =>{
     try {
        const {id} = await params;
        const body = await req.json()
        const product = await ProductModel.findByIdAndUpdate(id, body,{new:true})
        
        if(!product){
            return res.json({message:"Product Not Found with Id"}, {status:404})
        }
        return res.json(product)

    } catch (err) {
        if(err instanceof Error){
            return res.json({message:err.message},{status:500})
        }
    }
}

export const DELETE = async(req:NextRequest, { params }: { params: { id: string } }) =>{
    try {
        const body = await req.json()
        const {id} = await params;

        const product = await ProductModel.findByIdAndDelete(id)
        
        
        if(!product){
            return res.json({message:"Product Not Found with Id"}, {status:404})
        }
        return res.json({message: "Product Deleted Successfully !"})

    } catch (err) {
        if(err instanceof Error){
            return res.json({message:err.message},{status:500})
        }
    }
}