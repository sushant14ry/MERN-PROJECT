import AuthAPiDoc from "../Swagger/auth.swagger"
import FriendApiDocs from "../Swagger/friend.swagger"
import StorageApiDocs from "../Swagger/storage.swagger"

const SwaggerConfig = {
    openapi : "3.0.0",
    info : {
        title:"Bestie Official API",
        description :"All the Private and public apis listed here",
        version : "1.0.0",
        contact:{
            name:"Sushant chaudhary",
            email:"csushant224@gmail.com"
        }
    },
    servers : [
        {
            url: process.env.SERVER
        }
    ],
    paths:{
        ...AuthAPiDoc,
        ...StorageApiDocs,
        ...FriendApiDocs
    }
}

export default SwaggerConfig