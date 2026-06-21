import useSWR, { mutate } from "swr"
import Card from "../Shared/Card"
import Fetcher from "../../lib/fetcher"
import {Empty, Skeleton} from 'antd'
import Error from "../Shared/Error"
import HttpInterceptor from "../../lib/HttpInterceptor"
import { useState } from "react"
import SmallButton from "../Shared/SmallButton"
import { toast } from "react-toastify"
import CatchError from "../../lib/CatchError"


const FriendRequest = () => {
    const [loading,setloading] = useState({state:false,index:0})
    const {data,error,isLoading} = useSWR('/friend/request',Fetcher)
    console.log(data)

    const AcceptFriendRequest = async(id:Request,index:number)=>{
        try {
            setloading({state:true,index:index})
            const {data} = await HttpInterceptor.put(`/friend/${id}`,{status:'accepted'})
            console.log(data)
            toast.success('Friend Request Accepted Successfull')
            mutate('/friend/request')
            mutate('/friend')
        } catch (err) {
            CatchError(err)
        }
    }


  return (
    <div className="h-[350px] overflow-auto space-y-4 ">
            <Card title="Friends Request" divider>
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
                                <img src={item.user.image || '/images/avt.avif'} alt="avf" className="w-12 h-12 rounded object-cover" />
                                <div className="space-y-1">
                                    <h1 className="text-black font-medium capitalize">{item.user.fullname}</h1>
                                    <SmallButton loading={loading.state && loading.index === index} 
                                        onClick={()=>AcceptFriendRequest(item._id,index)} 
                                        type="danger" icon="check-double-line">Accept</SmallButton>
                                </div>
                            </div>          
                        ))
                    }
                    {
                        (data && data.length === 0) && <Empty />
                    }
                </div>
                }
                
            </Card>
        </div>
  )
}

export default FriendRequest
