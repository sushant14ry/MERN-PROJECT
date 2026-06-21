import { CarOutlined } from "@ant-design/icons"
import { Button, Card, Skeleton } from "antd"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import useSWR from "swr"
import { useProduct } from "../zustand"

const Fetcher = async(url:string)=>{
  try {
    const {data} = await axios.get(url)
    return data
  } catch (err) {
    if(err instanceof Error){
      throw new Error(err.message)
    }
  }
}
const Products = () => {
  const navigate = useNavigate()
  const {setProduct} = useProduct((state)=>state)

  const {data,isLoading,error} = useSWR("https://fakestoreapi.com/products",Fetcher)
  // console.log(data)

  const buyNow = (item:any) =>{
    setProduct(item)
    navigate(`/products/${item.title.split(" ").join("-")}`)
  }

  if(isLoading)
    return <Skeleton active/>

  if(error)
    return <h1>{error.messsage}</h1>

  return (
    <div className="grid grid-cols-4 gap-12 w-10/12 mx-auto py-16">
      {
        data.map((item:any,index:number)=>(
          <Card cover={<img src={item.image} className="h-[150px] object-cover"/>} 
              actions={[
                <Button key="add-to-cart" type="primary" icon={<CarOutlined />} >Add to Cart</Button>,
                <Button key="buy-now" type="primary" danger onClick={()=>buyNow(item)}>Buy Now</Button>
              ]}>
              <Card.Meta 
                  title={item.title} 
                  description={item.price}
                  />
          </Card>
        ))
      }
    </div>
  )
}

export default Products
