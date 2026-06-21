import { Link, useNavigate } from "react-router-dom"
import Button from "./Shared/Button"
import Card from "./Shared/Card"
import Input from "./Shared/Input"
import Form, { type FormDataType } from "./Shared/Form"
import HttpInterceptor from "../lib/HttpInterceptor"
import { toast } from "react-toastify"
import axios from "axios"

const Singup = () => {
  const navigate = useNavigate()
  const singup = async(values:FormDataType)=>{
    try {
      const {data} =  await HttpInterceptor.post('/auth/singup',values)
      toast.success(data.message)
      navigate('/login')
    } catch (err:unknown) {
      // Server Machine Error
      if(axios.isAxiosError(err)){
        return toast.error(err.response?.data.message)
      }

      // Client Machine Error
      if(err instanceof Error){
        return toast.error(err.message)
      }
           
      toast.error('Network Error')
    }
  }
  return (
    <div className="bg-gray-100 flex items-center justify-center h-screen">
      <div className="w-6/12">
        <Card noPadding>
          <div className="grid grid-cols-2 animate__animated animate__fadeIn">
            <div className="p-8 space-y-6">
              <div >
                <h1 className="text-xl font-bold text-black">SING UP</h1>
                <p className="text-gray-500">Start your First Chat Now !</p>
              </div>
             <Form className="space-y-6" onValue={singup}>
              <Input name="fullname" placeholder="Full Name" />
              <Input name="email" placeholder="Email Id" />
              <Input name="mobile" placeholder="Mobile Number" />
              <Input type="password" name="password" placeholder="Password" />
              <Button type="danger" icon="arrow-right-line">Sing Up</Button>
             </Form>
             <div className="flex gap-2">
              <p>Already have an Account ? </p>
              <Link to="/login" className="text-green-400 font-medium hover:underline">Sing In</Link>
             </div>
            </div>

            <div className="h-[500px] bg-linear-to-t from-sky-500 to-indigo-500 rounded-r-md flex items-center justify-center overflow-hidden">
              <img src="/images/singin.svg" alt="Auth" className="w-full animate__animated animate__slideInUp animate__faster" />
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Singup
