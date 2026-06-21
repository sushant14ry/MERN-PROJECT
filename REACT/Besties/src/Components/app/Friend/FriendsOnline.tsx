import { useContext, useEffect, useState } from 'react'
import Card from '../../Shared/Card'
import socket from '../../../lib/socket'
import { Link } from 'react-router-dom'
import IconButton from '../../Shared/IconButton'
import Context from '../../../Context'

const FriendsOnline = () => {
    const [onlineUsers,setOnlineUsers] = useState([])
    const {session} = useContext(Context)

    // console.log(onlineUsers)

    const onlineHandler = (user:any) =>{
      // console.log(user)
      setOnlineUsers(user)
    }

    useEffect(()=>{
        socket.on("online",onlineHandler)

        socket.emit("get-online")


    },[])
  return (
    <div>
      <Card title="Online Friends">
          {
            session && onlineUsers.filter((item)=> item.id !== session.id).map((item:any,index)=>(
              <div key={index} className='flex'>
                <img src='/images/avt.avif' className='w-8 h-8 rounded-full object-cover' />
                <div className='flex gap-4 flex-col'>
                  <h1 className='font-medium ml-4'>{item.fullname}</h1>
                  <div className='flex items-center gap-3 mb-4'>
                      <label className='text-[10px] font-medium text-green-400 '>Online</label>
                      <Link to={`/app/chat/${item.id}`} target='_blank'>
                        <IconButton icon='chat-ai-line' type="warning" />
                      </Link>
                      <Link to={`/app/audio-call/${item.id}`}>
                        <IconButton icon='phone-line' type="success" />
                      </Link>
                      <Link to={`/app/vidoe-chat/${item.id}`}>
                        <IconButton icon='video-on-ai-line' type="danger" />
                      </Link>
                  </div>
                </div>
              </div>
            ))
          }
      </Card>
    </div>
  )
}

export default FriendsOnline
