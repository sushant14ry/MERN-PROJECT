import 'animate.css';
import { useEffect, useState } from 'react';
import axios from 'axios';
import {ToastContainer, toast} from 'react-toastify'
import 'remixicon/fonts/remixicon.css'
import 'animate.css';

const API_KEY = "AQ5Up5Ssru3Dl7e1cQ7csY7Upn0CoyBiCLUlCFxum0LwKXfQE3LmizdA"


function App() {
    const [photos, setphotos] = useState([])
    const [loading, setloading] = useState(false)


    const fetchImages = async() =>{
        try {
            setloading(true)
            const options = {
                headers:{
                    Authorization: API_KEY
                }
            }
            const res =  await axios.get('https://api.pexels.com/v1/search?query=people&page=12', options)
            console.log(res.data)
            setphotos(res.data.photos)
        } catch (err) {
            toast.error('Failed to Fetch Images',err)   
        }finally{
            setloading(false)
        }
    }

    useEffect(()=>{
        fetchImages()
    },[])

  return (
    <div className='bg-gray-100 min-h-screen flex flex-col items-center py-8 gap-12 animate__animated animate__fadeIn'>
      <h1 className='text-4xl font-bold text-indigo-600'> 🛑 Image Finder</h1>
      
      <form >
        <input 
            className=" p-3 bg-white rounded-l-lg w-[400px] focus:outline-indigo-500" 
            placeholder="Search Images Here"
            required />
        <button className='bg-gradient-to-br from-indigo-600 via-blue-500 to-indigo-600 text-white py-3 font-bold px-8 rounded-r-lg scale-105 transition-transform duration-300 hover:scale-110'>Search</button>
      </form>
      <div className="grid lg:grid-cols-4 lg:gap-12 gap-8 w-9/12">
        {
            photos.map((photo, index)=>(
                 <div key={index} className="bg-white rounded-xl p-12">
                    <img 
                        src={photo.src.medium} 
                        alt={photo.alt} 
                        className="w-full object-cover rounded-t-lg h-[180px] transition-transform duration-300" />
                    <div className='p-3'>
                        <h1 className='text-xl font-medium'>{photo.photographer}</h1>
                        <a className='mt-'>
                            <i className='ri-download-line'>Download</i>
                        </a>
                    </div>
                 </div>
            ))
        }
      </div>
      {
        loading && 
       <i class="ri-loader-line text-4xl text-gray-400 animate__animated animate__spin"></i>
      }
      <ToastContainer />
    </div>
  )
}

export default App
