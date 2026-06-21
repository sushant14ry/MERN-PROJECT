import dotenv from 'dotenv'
dotenv.config();

import mongoose from 'mongoose'
mongoose.connect(process.env.DB as string)

import express from 'express'
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import AuthRouter from './Routes/auth.routes';
import cookieParser from 'cookie-parser'
import StorageRouter from './Routes/storage.route';
import AuthMiddleware from './middleware/auth.middleware';
import FriendRouter from './Routes/friend.routes';
import SwaggerConfig from './util/Swagger';
import { serve, setup } from 'swagger-ui-express';
import StatusSocket from './socket/Status.socket';
import CorsConfig from './util/cors';
import ChatSocket from './socket/chat.socket';
import ChatRouter from './Routes/chat.router';
import VideoSocket from './socket/video.socket';


const app = express();
const server = createServer(app);

// Socket Connections
const io = new Server(server,{
  cors:CorsConfig
})
StatusSocket(io)
ChatSocket(io)
VideoSocket(io)


const PORT = process.env.PORT || 8080

// Middleware
app.use(cors({
  origin: process.env.CLIENT,
  credentials:true
}))
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({extended:false}))

// Routes And Routes Middleware
app.use('/auth',AuthRouter)
app.use('/storage',AuthMiddleware,StorageRouter)
app.use('/friend',AuthMiddleware,FriendRouter)
app.use('/api-docs',serve,setup(SwaggerConfig))
app.use('/chat',ChatRouter)

app.get('/', (req, res) => {
    res.send('Hello World!')
  })

server.listen(PORT,()=>{
    console.log(`Server is Running on Port : ${PORT}`);
})
