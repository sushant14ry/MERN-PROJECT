import ProductModel from "@/model/product.model";
import mongoose from "mongoose";
mongoose.connect(process.env.DB!)
.then(()=>{
   console.log("Connection Success")
})
.catch(()=>{
   console.log("Connection Failed")
})

import { NextRequest,NextResponse as res } from "next/server";


export const GET = async(req:NextRequest)=>{
   try {
      const products = await ProductModel.find();
      return res.json(products)
   } catch (err) {
      if(err instanceof Error){
          return res.json({message:err.message},{status:500})
      }
   }
}

export const POST = async(req:NextRequest) =>{
   try {
     const body = await req.json()
     const product = await ProductModel.create(body)
     return res.json(product)
     
   } catch (err) {
      if(err instanceof Error){
         return res.json({message:err.message},{status:500})
      }  
   }
}

