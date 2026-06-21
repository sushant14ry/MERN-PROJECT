import useSWR, { mutate } from "swr"
import Card from "../Shared/Card"
import Fetcher from "../../lib/fetcher"
import {Empty, Skeleton} from 'antd'
import Error from "../Shared/Error"
import CatchError from "../../lib/CatchError"
import HttpInterceptor from "../../lib/HttpInterceptor"
import { useState } from "react"
import SmallButton from "../Shared/SmallButton"
import { toast } from "react-toastify"


const FriendSuggestion = () => {
    const [loading,setloading] = useState({state:false,index:0})
    const {data,error,isLoading} = useSWR('/friend/suggestion',Fetcher)
//   console.log(data)

  const sendFriendRequest = async(id:string,index:number)=>{
    try {
      setloading({state:true,index:index})
      const {data} =  await HttpInterceptor.post('/friend',{friend:id})
    //   console.log(data)
      toast.success('Friend Request Sent Successfull')
      mutate("/friend/suggestion")
      mutate('/friend')
    } catch (err) {
        CatchError(err)
    }finally{
        setloading({state:false,index:0})

    }
  }
  return (
    <div className="h-[350px] overflow-auto space-y-4 ">
            <Card title="Add New Friends" divider>
                {
                    isLoading && <Skeleton active/> 
                }
                {
                    error &&  <Error message={error.message} />
                }
                {
                    data && 
                    <div className="space-y-8">
                    {
                        data.map((item:any,index:number)=>(
                            <div key={index} className="flex gap-4 items-center">
                                <img src={item.image || '/images/avt.avif'} alt="avf" className="w-12 h-12 rounded object-cover" />
                                <div className="space-y-1">
                                    <h1 className="text-black font-medium capitalize">{item.fullname}</h1>
                                    <SmallButton loading={loading.state && loading.index === index} onClick={()=>sendFriendRequest(item._id,index)} type="secondary" icon="user-add-line">Add Friend</SmallButton>
                                </div>
                            </div>          
                        ))
                    }

                    {
                        (data && data.length === 0) && <Empty  />
                    }
                </div>
                }
                
            </Card>
        </div>
  )
}

export default FriendSuggestion
