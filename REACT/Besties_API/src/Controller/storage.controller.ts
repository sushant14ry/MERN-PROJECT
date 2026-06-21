import { Request, Response } from "express";
import { CatchError, TryError } from "../util/Error";
import { DownloadObject, isFileExist, UploadFileObject } from "../util/s3";


export const downloadFile = async(req:Request,res:Response)=>{
    try{
    const path = req.body?.path
    if(!path){
        throw TryError("Failed to Generate Download URL, Path is Missing",400)
    }

    const isExist = isFileExist(path)
    if(!isExist){
        throw TryError('File does not Exist',404)
    }

    const url  = await DownloadObject(path)
    res.json({url})


    }catch(err){
        CatchError(err,res,"Failed to generate download url")
    }
}

export const uploadFile = async(req:Request,res:Response)=>{
    try {
        const path = req.body?.path
        const type = req.body?.path

        const url = await UploadFileObject(path,type)
        res.json({url})
    } catch (err) {
        CatchError(err,res,"Failed to generate Upload url")
    }
}