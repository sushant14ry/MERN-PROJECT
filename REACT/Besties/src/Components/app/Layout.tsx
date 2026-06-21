import { Link,Outlet,useLocation,useNavigate } from "react-router-dom"
import Avatar from "../Shared/Avatar"
import Card from "../Shared/Card"
import { useContext, useEffect, useState } from "react"
import Dashboard from "./Dashboard"
import Context from "../../Context"
import HttpInterceptor from "../../lib/HttpInterceptor"
import {v4 as uuid} from 'uuid'
import useSwR, { mutate } from 'swr'
import Fetcher from "../../lib/fetcher"
import CatchError from "../../lib/CatchError"
import { toast } from "react-toastify"
import FriendSuggestion from "./Friend/FriendSuggestion"
import FriendRequest from "./Friend/FriendRequest"
import FriendsList from "./Friend/FriendsList"
import { useMediaQuery } from 'react-responsive'
import Logo from "../Shared/Logo"
import IconButton from "../Shared/IconButton"
import FriendsOnline from "./Friend/FriendsOnline"

const EightMinutInMs = 8*60*1000

const Layout = () => {
    const isMobile = useMediaQuery({ query: '(max-width: 1224px)' })
    const {pathname} = useLocation();
    const {session,setsession} = useContext(Context)

    const FriendsUIBlackList = [
            "/app/friends",
            "/app/chat",
            "/app/audio-call",
            "/app/vidoe-chat"
        ]

    const isBlackListed = FriendsUIBlackList.some((path)=> path === pathname)
    const navigate = useNavigate()
    const [leftasidesize,setleftasidesize] = useState(0)
    const rightasidesize = 450
    const [collapseSize,setcollapseSize] = useState(0)
    


    const {data,error} = useSwR('/auth/refresh-token',Fetcher,{
        refreshInterval:EightMinutInMs,
        // shouldRetryOnError:false
    })
    data && console.log(data.message)

    error && console.log(error.message)

    useEffect(()=>{
        if(error){
            Logout()
        }
    },[error])

    useEffect(()=>(
        setleftasidesize(isMobile ? 0 : 350),
        setcollapseSize(isMobile ? 0 : 140)
    ),[isMobile])

    const Logout = async()=>{
        try {
          const {data} = await HttpInterceptor.post('/auth/logout')
          console.log(data)
          toast.success('User Logout Successfull')
          navigate('/login')
        } catch (err) {
            CatchError(err)
        }
    }
    const menu = [
        {
            href:'/app/dashboard',
            label:"Dashboard",
            icon:"home-9-line"
        },
         {
            href:'/app/posts',
            label:"My Post",
            icon:"chat-smile-3-line"
        },
         {
            href:'/app/friends',
            label:"Friends",
            icon:"group-line"
        }
    ]

    const getPathname = (path:string)=>{
        const firstpath = path.split("/").pop()
        const finalpath = firstpath?.split("-").join(" ")
        return finalpath;
    }

    const uploadImage = ()=>{
        
        const input = document.createElement('input');
        input.type = "file"
        input.accept = "image/*"
        input.click()
        input.onchange = async()=>{
            if(!input.files)
                return 

           const file = input.files[0]
           const path = `profile-pictures/${uuid()}.png`
           const payload = {
                path,
                type : file.type
           }

           try {
            const options = {
                headers:{
                    "Content-Type": file.type
                }
            }
            const {data} =  await HttpInterceptor.put("/storage/upload",payload)

            await HttpInterceptor.put(data.url, file, options)
            const {data:user} = await HttpInterceptor.put('/auth/profile-picture',{path})
            console.log(user)
            setsession({...session,image:user.image})
            mutate("/auth/refresh-token")

            
           } catch (err) {
                console.log(err)
           }
        }
    }

  return (
    <div className="min-h-screen">
        <nav className="lg:hidden flex justify-between bg-gradient-to-br from-indigo-900 via-purple-800 to-blue-900 sticky fixed top-0 left-0 z-50 w-full py-4 px-6 ">
            <Logo /> 
            <div className="flex gap-4">
                <IconButton onClick={Logout} icon="logout-circle-line" type="success" />
                <Link to="/app/friends">
                    <IconButton icon="chat-ai-line" type="danger" />
                </Link>
                <IconButton onClick={()=>setleftasidesize(leftasidesize === 250 ? collapseSize : 250)} icon="menu-line" type="warning" />
            </div>
        </nav>
        {/* left Side  */}
      <aside className="bg-white fixed top-0 left-0 h-full lg:p-8 overflow-auto z-50" style={{width: leftasidesize, transition:'0.2s'}}>

        <div className="h-full lg:rounded-2xl p-8 bg-gradient-to-br from-indigo-900 via-purple-800 to-blue-900 space-y-8">
            {
                leftasidesize === collapseSize ? 
                <i className="ri-user-fill text-lg text-white animate__animated animate__fadeIn"></i> : 
                <div className="animate__animated animate__fadeIn">
                    {
                        session && 
                            <Avatar 
                                title= {session.fullname}
                                subtitle={session.email} 
                                image={session.image || "/images/avt.avif"} titleColor="white" 
                                subtitleColor="#ddd" 
                                onClick={uploadImage}
                            />
                    }
                </div>
            }
            <div>
                {
                    menu.map((item,index)=>(
                        <Link key={index} to={item.href} className="flex items-center gap-4 text-gray-300 py-3 hover:text-white">
                            <i className={`ri-${item.icon} text-xl`} title={item.label}></i>
                            <label className={`capitalize ${leftasidesize === collapseSize ? 'hidden' : ''}`}>{item.label}</label>
                        </Link>
                    ))
                }
                <button onClick={Logout} className="flex items-center gap-3 text-gray-300 py-3 hover:text-white">
                    <i className="ri-logout-circle-line text-xl"></i>
                    <label className={`capitalize ${leftasidesize === collapseSize ? 'hidden' : ''}`} title="Logout">Log out</label>
                </button>
            </div>
                
            
        </div>
      </aside>

        {/* Main Content  */}
      <section className="rounded-2xl lg:py-8 lg:px-1 p-6 space-y-8" style={{
        width: isMobile ? "100%" : `calc(100% - ${leftasidesize+rightasidesize}px)`,
        marginLeft: isMobile ? 0 : leftasidesize,

      }}>
        
        {
            !isBlackListed &&
            <FriendRequest />

        }
        <Card title={
            <div className="flex items-center gap-4">
                <button className="lg:block hidden bg-gray-100 w-12 h-12 rounded-full hover:bg-slate-200" onClick={()=>setleftasidesize(leftasidesize === 350 ? collapseSize : 350)}>
                    <i className="ri-arrow-left-line"></i>
                </button>
                <h1>{getPathname(pathname)}</h1>
            </div>
        } divider> 
        {
            !pathname === '/app' ? 
            <Dashboard /> : <Outlet />
        }
            
        </Card>
        {
            !isBlackListed &&
            <FriendRequest />
        }
      </section>

        {/* Right Side  */}
       <aside className="lg:block hidden bg-white fixed top-0 right-0 h-full p-8 overflow-auto "
            style={{width:rightasidesize, transition:'0.2s'}}>
        
       <FriendsOnline />
      </aside>
      

    </div>
  )
}

export default Layout
