import { useContext, useEffect } from "react"
import Context from "../Context"
import HttpInterceptor from "../lib/HttpInterceptor"
import { Navigate, Outlet } from "react-router-dom"


const RedirectGuards = () => {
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
        return null
    }

    if(session === false){
        // return 
        return <Navigate to="/app" />

    }

    return <Outlet />
}



export default RedirectGuards
