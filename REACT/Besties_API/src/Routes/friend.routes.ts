import {Router} from 'express'
import { addFriend, deleteFriend, fetchFriend, FriendRequest, suggestedFriends, UpdateFriendStatus} from '../Controller/friend.controller';

const FriendRouter = Router();

FriendRouter.post('/',addFriend)
FriendRouter.get('/',fetchFriend)
FriendRouter.get('/suggestion',suggestedFriends)
FriendRouter.get('/request',FriendRequest)

FriendRouter.put('/:id',UpdateFriendStatus)

FriendRouter.delete('/:id',deleteFriend)

export default FriendRouter