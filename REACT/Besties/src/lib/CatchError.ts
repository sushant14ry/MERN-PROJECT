import axios from "axios"
import { toast, type ToastPosition } from "react-toastify"

const CatchError = (err:unknown,position:ToastPosition ="top-center") => {
   // Server Machine Error
      if(axios.isAxiosError(err)){
        return toast.error(err.response?.data.message,{position})
      }

      // Client Machine Error
      if(err instanceof Error){
        return toast.error(err.message,{position})
      }
           
      return toast.error('Network Error',{position})
}

export default CatchError
