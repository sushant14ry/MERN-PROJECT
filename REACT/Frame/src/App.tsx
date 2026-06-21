import { useState, type ChangeEvent } from 'react'
import 'remixicon/fonts/remixicon.css'
import useSWR,{mutate} from 'swr'
import axios from 'axios'
import { FormEvent } from 'react';
axios.defaults.baseURL = 'http://localhost:3400'

const fetcher = async(url:string)=>{
    try {
      const {data} =  await axios.get(url)
      return data 
    } catch (err:any) {
        throw new Error(err)
    }
}

const App = () => {
   const {data:products,error:productError,isLoading:productLoading} = useSWR("/product",fetcher)

    const [form,setform] = useState({
        title:'',
        price:'',
        discount:''
    })

    const handleForm = (e:ChangeEvent<HTMLInputElement>)=>{
        const input = e.target;
        const name = input.name;
        const value = input.value;
        setform({
            ...form,
            [name]:value
        })
    }


    const addproduct = async(e:FormEvent<HTMLFormElement>)=>{
        try {
            e.preventDefault()
            const {data} = await axios.post("/product",form)
            console.log(data)
            mutate("/product")
        } catch (err) {
            console.log(err)
        }
    }

    const deleteProduct = async(id:string)=>{
        try {
            await axios.delete(`/product/${id}`)
            mutate("/product")
        } catch (err) {
          console.log(err)  
        }
    }
   

  return (
    <div className='w-10/12 mx-auto p-12 bg-gray-200 flex gap-12'>
      <div className='w-[400px]'>
        <h1 className='text-4xl font-bold mb-8'>Data Fetcher</h1>
        <form className='flex flex-col gap-5' onSubmit={addproduct}>
            <input name="title" onChange={handleForm} placeholder='TItle' className='bg-white p-3 rounded' required />
            <input type='number' name="price" onChange={handleForm} placeholder='Price' className='bg-white p-3 rounded' required />
            <input type="number" name="discount" onChange={handleForm} placeholder='Discount' className='bg-white p-3 rounded' required />
            <button className='bg-blue-500 text-white p-3 rounded'>Add Product</button>
        </form>
      </div>
       <div className='flex-1 grid grid-cols-3 gap-6'>
        {
            productLoading && <h1>Loading....</h1>
        }
        {
            products && products.map((item:any,index:number)=>(
                <div className='bg-white rounded-lg p-8 shadow' key={index}>
                    <h1 className='text-xl font-semibold'>{item.title}</h1>
                    <p className='text-lg text-gray-500'>Rs. {item.price}</p>
                    <button onClick={()=>deleteProduct(item._id)} className='p-3 bg-rose-500 rounded hover:bg-rose-600'><i className='ri-delete-bin-2-line'></i></button>
                </div>
            ))
        }
      </div>
    </div>
  )
}

export default App
