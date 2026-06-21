import {Router} from 'express'
import AuthMiddleware from '../middleware/auth.middleware'
import { fetchChats } from '../Controller/chat.controller'

const ChatRouter = Router()

ChatRouter.get('/:to',AuthMiddleware,fetchChats)


export default ChatRouter

