import Card from '../../Shared/Card'
import SmallButton from '../../Shared/SmallButton'
import IconButton from '../../Shared/IconButton'
import { Link } from 'react-router-dom'
import { FC } from 'react';

interface FriendListInterface{
  gaps?:number
  columns?:number
}

const FriendsList:FC<FriendListInterface> = ({gaps=8,columns=4}) => {
  return (
    <div className={`grid grid-cols-${columns} gap-${gaps}`}>
        {Array(12).fill(0).map((item,index)=>(
          <Card>
              <div className='flex flex-col items-center gap-3'>
                <img src='/images/avt.avif' className='rounded-full object-cover w-[80px] h-[80px]' />
                <h1>Sushant</h1>
                <div className='relative'>
                  <SmallButton type='danger' icon="user-minus-line">Unfollow</SmallButton>
                  <div className='w-2 h-2 bg-green-400 rounded-full absolute top-3 -right-3.5 animate__animated animate__pulse animate__infinite' />
                </div>
                <div className='flex gap-3 mt-2'>
                  <Link to="/app/chat">
                    <IconButton icon='chat-ai-line' type="warning" />
                  </Link>
                  <Link to="/app/audio-call">
                    <IconButton icon='phone-line' type="success" />
                  </Link>
                  <Link to="/app/vidoe-chat">
                    <IconButton icon='video-on-ai-line' type="danger" />
                  </Link>
                </div>
              </div>
          </Card>
        ))}
    </div>
  )
}

export default FriendsList
