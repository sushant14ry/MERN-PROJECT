import { useContext, useEffect, useRef, useState, type ChangeEvent, type FC } from "react"
import socket from "../../lib/socket"
import Avatar from "../Shared/Avatar"
import Button from "../Shared/Button"
import Form from "../Shared/Form"
import Input from "../Shared/Input"
import Context from "../../Context"
import { useParams } from "react-router-dom"
import  useSWR  from 'swr';
import Fetcher from "../../lib/fetcher"
import CatchError from "../../lib/CatchError"
import HttpInterceptor from "../../lib/HttpInterceptor"
import {v4 as uuid} from 'uuid'
import Card from "../Shared/Card"
import SmallButton from "../Shared/SmallButton"
import moment  from 'moment';

interface messageRecievedInterface extends AttachementInterface {
    from:string,
    message:string,
}

interface AttachementInterface {
   file:{
    path:string,
    type:string
   }
}

const AttachmentUI:FC<AttachementInterface> = ({file}) =>{
    if(file.type.startsWith('video/')){
        return (
            <video className="w-[100px] h-[100px]" src={file.path} />
        )
    }

    if(file.type.startsWith('image/')){
        return (
            <img className="w-[100px] h-[100px]" src={file.path} />
        )
    }

    return(
        <Card>
            <i className="ri-file-line text-5xl"></i>
        </Card>
    )
    
}

const Chat = () => {
    const chatContainer = useRef<HTMLDivElement | null>(null)
    const [chats,setchats] = useState<any>([])
    const {session} = useContext(Context)
    const {id} = useParams()
    const {data} = useSWR(id ? `/chat/${id}` : null, id ? Fetcher : null)

   const sendMessage = (value:any) =>{
    const payload = {
        from : session,
        to: id,
        message: value.message
    }
    setchats((prev:any)=>[...prev,payload])
    socket.emit("message",payload)

   }

   const messageHandler = (messageRecieved:messageRecievedInterface) =>{
    setchats((prev:any)=>[...prev,messageRecieved])

   }

   const AttachmentHandler = (messageRecieved:any)=>{
    console.log(messageRecieved)
    setchats((prev:any)=>[...prev,messageRecieved])
        
   }

   // listening Recieved Message
   useEffect(()=>{
        socket.on("message",messageHandler)
        socket.on('attachment', AttachmentHandler)
        return () => {
            socket.off("message", messageHandler)
            socket.off('attachment', AttachmentHandler)
        }
   })

   // Setting old Chats
   useEffect(()=>{
        if(data){
            setchats(data)
        }
   },[data])


   // setup Scrollbar Position
   useEffect(()=>{
        const chatDiv = chatContainer.current
        if(chatDiv){
            chatDiv.scrollTop = chatDiv.scrollHeight
        }
   },[chats])


   const fileSharing = async(e:ChangeEvent<HTMLInputElement>)=>{
    try {
        const input = e.target
        if(!input.files)
            return 

        const file = input.files[0]
        const url = URL.createObjectURL(file)
        // console.log(file)

        // find Extension Code
        const extfile = file.name.split('.').pop();
        const filename = `${uuid()}.${extfile}`
        const path =  `chats/${filename}`

        const payload = {
            path,
            type: file.type,
            status: 'private'
        }

        const options = {
            headers:{
                'Content-Type': file.type
            }
        }
        const {data} = await HttpInterceptor.put('/storage/upload',payload)
        await HttpInterceptor.put(data.url,file,options)

        // console.log(data)
        const remoteMetadata = {
            file :{
                path:path,
                type:file.type
            }
        }  
        
        const localMetadata = {
            file :{
                path:url,
                type:file.type
            }
        }  

        const attachmentPayload = {
            from: session,
            to: id,
            message:filename,
        }

        setchats((prev:any)=>[...prev, {...attachmentPayload, localMetadata}])
        socket.emit("attachment",{...attachmentPayload, ...remoteMetadata})
    } catch (error) {
        CatchError(error)
    }
    }

    const download = async(filename:string) =>{
        try {
            const path = `chats/${filename}`
            const {data} = await HttpInterceptor.post('/storage/download', {path})
            const a = document.createElement('a')
            a.href = data.url
            a.download = filename
            a.click()
            a.remove()
        } catch (err) {
            CatchError(err)
        }
    }
  return (
    <div>
        <div className="h-[450px] overflow-auto space-y-8" ref={chatContainer}>
        {
            chats.map((items:any,index:number)=>(
                <div className="space-y-8" key={index} >
                    {
                        (items.from.id === session.id) || (items.from._id === session.id)  ? 

                        <div className="flex gap-4 items-start" >
                        <Avatar image={session.image || "/images/avt.avif"} size="md" />
                        <div className="bg-rose-50 gP px-4 py-2 rounded-lg flex-1 text-pink border border-rose-100 relative">
                        <h1 className="text-black font-medium">You</h1>
                        {
                            items.file &&
                            <AttachmentUI file={items.file} />
                        }
                        {
                            !items.file && <label>{items.message} </label>
                        }
                        {
                            items.file && 
                            <div className="mt-2">
                                <SmallButton onClick={()=>download(items.file.path)} type="danger">Download</SmallButton>
                            </div>
                        }
                        <div className="text-gray-500 text-right text-xs">
                            {moment().format('DD MM YYYY, hh:mm A')}
                        </div>
                        <i className="ri-arrow-left-s-fill absolute top-0 -left-6 text-4xl text-rose-100"></i>
                        </div>
                    </div>  
                    :
                    <div className="flex gap-4 items-start">
                        <div className="bg-green-50 px-4 py-2 rounded-lg flex-1 text-blue-500 border border-green-50 relative">
                        <h1 className="text-black font-medium">{items.from.fullname}</h1>
                        {
                            items.file &&
                            <AttachmentUI file={items.file}  />
                        }
                         {
                            items.file && 
                            <div className="mt-2">
                                <SmallButton onClick={()=>download(items.message)} type="success">Download</SmallButton>
                            </div>
                        }
                        <div className="text-gray-500 text-right text-xs">
                            {moment().format('DD MM YYYY, hh:mm A')}
                        </div>
                       
                        {
                            !items.file && <label>{items.message} </label>
                        }
                        <i className="ri-arrow-right-s-fill absolute top-0 -right-6 text-4xl text-green-50"></i>
                        </div>
                        <Avatar image={items.from.image || "/images/avt.avif"}  size="md" />
                    </div>
                }
            </div>
            ))
        }
        </div>
        
        <div className="p-3">
            <div className="flex items-center gap-4">
                <Form className="flex gap-4 flex-1" onValue={sendMessage} reset>
                    <Input  name="message" placeholder="Type your message here"/>
                    <Button type="secondary" icon="send-plane-fill">Send</Button>
                </Form>
                <button className="w-12 h-12 bg-rose-50 text-rose-500 rounded-full hover:bg-rose-400 relative hover:text-white">
                    <i className="ri-attachment-2"></i>
                    <input type="file" onChange={fileSharing}  className="opacity-0 w-full h-full absolute top-0 left-0 rounded-full "  />
                </button>
            </div>
        </div>
    </div>
  )
}

export default Chat
