import { Router } from 'express';
import { getSession, Login, Logout, refreshToken, SingUp, updateprofilePicture } from '../Controller/auth.controller';
import AuthMiddleware from '../middleware/auth.middleware';
import RefreshTokenMid from '../middleware/refresh.middleware';

const AuthRouter = Router();

AuthRouter.post('/singup',SingUp)
AuthRouter.post('/login',Login)
AuthRouter.post('/logout',Logout)
AuthRouter.get('/refresh-token',RefreshTokenMid,refreshToken)

AuthRouter.get('/session',getSession)
AuthRouter.put('/profile-picture',AuthMiddleware,updateprofilePicture)

export default AuthRouter