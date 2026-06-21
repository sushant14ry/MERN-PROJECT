import { Link, useNavigate } from "react-router-dom"
import Card from "./Shared/Card"
import Button from "./Shared/Button"
import Input from "./Shared/Input"
import Form, { type FormDataType } from "./Shared/Form"
import HttpInterceptor from "../lib/HttpInterceptor"
import { toast } from "react-toastify"
import CatchError from "../lib/CatchError"

const Login = () => {
  const navigate = useNavigate()
  const login = async(values:FormDataType)=>{
    try {
     const {data} = await HttpInterceptor.post('/auth/login',values)
     toast.success(data.message)
     navigate('/app')
    } catch (err:unknown) {
     CatchError(err,"bottom-center")
    }
  }
  return (
       <div className="bg-gray-100 flex items-center justify-center h-screen">
      <div className="w-6/12">
        <Card noPadding>
          <div className="grid grid-cols-2 animate__animated animate__fadeIn">
            <div className="p-8 space-y-6">
              <div >
                <h1 className="text-xl font-bold text-black">SING IN </h1>
                <p className="text-gray-500">Start your First Chat Now !</p>
                
              </div>
             <Form className="space-y-6" onValue={login} >
              <Input name="email" placeholder="Email Id" />
              <Input type="password" name="password" placeholder="Password" />
              <Button type="danger" icon="arrow-right-line">Sing In</Button>
             </Form>
             <div className="flex gap-2">
              <p>Already have an Account ? </p>
              <Link to="/singup" className="text-green-400 font-medium hover:underline">Sing Up</Link>
             </div>
            </div>

            <div className="h-[500px] bg-linear-to-t from-sky-500 to-indigo-500 rounded-r-md flex items-center justify-center overflow-hidden">
              <img src="/images/auth.svg" alt="Auth" className="w-[70%] animate__animated animate__slideInUp animate__faster" />
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Login
