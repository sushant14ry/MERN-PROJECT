import { Server } from "socket.io"
import { CreateChat } from "../Controller/chat.controller"
import { DownloadObject } from "../util/s3"

const ChatSocket = (io:Server) =>{
    io.on('connection',(socket)=>{
        socket.on("message",(payload)=>{
            CreateChat({
                ...payload,
                from : payload.from.id,
            })

            io.to(payload.to).emit("message", {
                from : payload.from,
                message:payload.message
            })
        })
        
        socket.on('attachment', async(payload)=>{
            CreateChat({
                ...payload,
                from : payload.from.id,
            })

            io.to(payload.to).emit("message", {
                from : payload.from,
                message: payload.message,
                file: {
                    path: await DownloadObject(payload.file.path) ,
                    type: payload.file.type
                }
            })
        })
    })

}

export default ChatSocket