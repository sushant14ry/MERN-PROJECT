import { Button, Card } from "antd"
import { Navigate } from "react-router-dom"
import { useProduct } from "../zustand"


const ProductDetails = () => {
    const {product} = useProduct((state)=>state);

    if(!product)
        return <Navigate to="/products" />

    return (
    <div className="w-6/12 mx-auto py-16">
        <Card cover={<img src={product?.image} className="h-[350px] object-cover"  />}>
            <Card.Meta 
                title={product?.title} 
                description={product?.description}
                />
            <Button size="large" type="primary" danger className="!w-full !mt-6">
                CheckOut Now
            </Button>
        </Card>
    </div>
  )
}

export default ProductDetails
