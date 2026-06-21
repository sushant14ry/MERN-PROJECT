import{Schema, model, models} from "mongoose"

const ProductSchema = new Schema({
    title:{
        type:String,
        required: true
    },
     price:{
        type:Number,
        required: true
    },
}, {timestamps:true})


const ProductModel =  models.Product || model("Product", ProductSchema)
export default ProductModel
