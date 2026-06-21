import { useContext, useEffect } from "react"
import Context from "../Context"
import HttpInterceptor from "../lib/HttpInterceptor"
import { Navigate, Outlet } from "react-router-dom"
import { Skeleton } from "antd"


const AuthGuards = () => {
    const {session,setsession} = useContext(Context)
    
    const getSession = async()=>{
        try {
           const {data} =  await HttpInterceptor.get("/auth/session")
            // console.log(data)
            setsession(data)
        } catch (err) {
            // console.log(error)
            setsession(false)
        }
    }

    useEffect(()=>{
        getSession()
    },[])

    if(session === null){
        return <Skeleton active/>
    }

    if(session === false){
        return <Navigate to="/login" />
    }

    return <Outlet />
}

export default AuthGuards
