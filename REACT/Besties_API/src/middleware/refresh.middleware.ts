import { NextFunction, Request, Response } from "express";
import { CatchError } from "../util/Error";
import AuthModel from "../Modal/auth.modal";
import moment from "moment";
import { SessionInterface } from "./auth.middleware";

const RefreshTokenMid = async(req:SessionInterface,res:Response,next:NextFunction)=>{
    try {
        const refreshToken = req.cookies.refreshToken

        if(!refreshToken){
            throw TypeError("Failed to Refresh Tokena")
        }  

        const user = await AuthModel.findOne({refreshToken})
        if(!user){
            throw TypeError("Failed to Refresh Tokenb")   
        }
        
        const today = moment()
        const expiry = moment(user.expiry);

       const isExpired = today.isAfter(expiry)
       if(isExpired){
            throw TypeError("Failed to Refresh Tokenc")   
       }

       req.session = {
            id: user._id,
            email : user.email,
            mobile: user.mobile,
            fullname : user.fullname,
            image: user.image
        }

       next()
    } catch (err) {
        CatchError(err,res,"Failed to Refresh Tokend")
    }
}

export default RefreshTokenMid;