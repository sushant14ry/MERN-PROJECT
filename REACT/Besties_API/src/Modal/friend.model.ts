import mongoose, {Schema,model} from 'mongoose'

const friendSchema = new Schema({
    user:{
        type:mongoose.Types.ObjectId,
        ref:'Auth'
    },
    friend:{
        type:mongoose.Types.ObjectId,
        ref:'Auth'
    },
    status:{
        type:String,
        enum:['requested','rejected','accepted'],
        default:'requested'
    },
   
},{timestamps:true})

friendSchema.pre('save', async function(){
    try {
       const count = await model('Friend').countDocuments({user:this.user,friend:this.friend})
        if(count > 0){
            throw new Error('Friend Request Already sent ')
        }
    } catch (error) {
        throw new Error('Failed to send Friend Request')
    }
})

const FriendModel = model('Friend',friendSchema)
export default FriendModel