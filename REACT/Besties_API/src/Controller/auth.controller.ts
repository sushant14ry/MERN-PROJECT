import {Request,Response} from 'express'
import AuthModel from '../Modal/auth.modal'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { CatchError, TryError } from '../util/Error'
import { PayloadInterface, SessionInterface } from '../middleware/auth.middleware'
import { DownloadObject } from '../util/s3'

import {v4 as uuid} from 'uuid'
import moment from "moment";

const accessTokenExpiry = '10m'
const tenMinutes = (10 * 60) * 1000;
const SevenDays = (7 * 24 * 60 * 60) * 1000;

type TokenType = "at" | "rt";

const generateToken = (payload:PayloadInterface)=>{
   const accessToken = jwt.sign(payload,process.env.AUTH_SECRET!,{expiresIn:accessTokenExpiry})
   const refreshToken = uuid();
   return {
      accessToken,
      refreshToken
   };
}

const getOptions=(tokenType:TokenType)=>{
   return{
      httpOnly:true,
      maxAge: tokenType === 'at' ? tenMinutes : SevenDays,
      secure:false,
      domain:'localhost'
   } 
}
export const SingUp = async(req:Request,res:Response)=>{
    try {
       const user =  await AuthModel.create(req.body);
       res.status(200).json({message:"User Created Successfully",user})
    } catch (err:unknown) {
        if(err instanceof Error){
            res.status(500).json({message:err.message})
        }
    }
}

export const Login = async(req:Request,res:Response)=>{
    try {
        const {email,password} = req.body
        const user = await AuthModel.findOne({email})
        if(!user){
           throw TryError('User Not Found , Please try to Singup First',401)
        }

       const isLogin = await bcrypt.compare(password,user.password);
       if(!isLogin){
          throw TryError('invalid Credientials Email or Password not Matched',404)
       }
       
     
    //    Generate Token Payload
       const payload={
        id:user._id,
        fullname: user.fullname,
        email:user.email,
        mobile:user.mobile,
        image: user.image ? await DownloadObject(user.image) : null
       }
       const {accessToken,refreshToken} = generateToken(payload);

      await AuthModel.updateOne({_id:user}, {$set:{
         refreshToken,
         expiry:moment().add(7,'days').toDate()
      }})

       // Set Cookie
       res.cookie('accessToken',accessToken,getOptions('at'))
       res.cookie('refreshToken',refreshToken,getOptions('rt'))

       res.json({message:"Login Successfully",user})
    } catch (err:any) {
       CatchError(err,res,'Login Failed Please Try After Sometime')
    }
}

export const refreshToken = async(req:SessionInterface,res:Response)=>{
   try {
      if(!req.session)
         throw TryError('Failed to Refresh Token')

      req.session.image = (req.session.image ? await DownloadObject(req.session.image) : null)
      const {accessToken,refreshToken} = generateToken(req.session)
      await AuthModel.updateOne({_id: req.session.id},{$set:{
         refreshToken,
         expiry:moment().add(7,'days').toDate()
      }})
      
      res.cookie('accessToken',accessToken,getOptions('at'))
      res.cookie('refreshToken',refreshToken,getOptions('rt'))

      res.json({message:"Token Refreshed"})
   } catch (err) {
      CatchError(err,res,'Failed to Refresh Token')
   }
}

export const getSession = async(req:Request,res:Response)=>{
   try {
    const accessToken = req.cookies.accessToken;
    if(!accessToken){
       throw TryError('Session Invalid',401)
    }

    const session = await jwt.verify(accessToken,process.env.AUTH_SECRET!)
    res.json(session)
   } catch (error) {
        console.log("Invalid Session",error)
   }
}


export const updateprofilePicture = async(req:SessionInterface,res:Response)=>{
   try {
      const path = req.body.path
      if(!path || !req.session)
         throw TryError("Failed to Update Profile Picture",400)

      await AuthModel.updateOne({_id:req.session.id},{$set:{image:path}})

      const url = await DownloadObject(path)
      res.json({image:url})

   } catch (error) {
        CatchError(error,res,"Faild to Update Profile Picture")
   }
}

export const Logout = async(req:Request,res:Response)=>{
   try {
      const options = {
         httpOnly:true,
         maxAge: 0,
         secure:false,
         domain:'localhost'
      }
      res.clearCookie('accessToken',options);
      res.clearCookie('refreshToken',options);
      res.json({message:"Logout Success"})
   } catch (error) {
        CatchError(error,res,"Faild to Update Profile Picture")
   }
}



