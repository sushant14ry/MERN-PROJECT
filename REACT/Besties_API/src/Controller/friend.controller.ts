import { Request, Response } from "express";
import { CatchError, TryError } from "../util/Error";
import FriendModel from "../Modal/friend.model";
import { SessionInterface } from "../middleware/auth.middleware";
import AuthModel from "../Modal/auth.modal";
import mongoose from "mongoose";

export const addFriend = async(req:SessionInterface,res:Response)=>{
    try {
        req.body.user = req.session?.id
        const friend = await FriendModel.create(req.body)
        res.json(friend)

    } catch (err) {
        CatchError(err,res,'Failed to send friend Request')
    }
}

export const fetchFriend = async(req:SessionInterface,res:Response)=>{
    try {
        const user = req.session?.id
        const friends = await FriendModel.find({user}).populate('friend')
        res.json(friends)
    } catch (err) {
        CatchError(err,res,'Failed to fetch friends')
    }
}

export const deleteFriend = async(req:Request,res:Response)=>{
    try {
        // const {id} = req.params
        await FriendModel.deleteOne({_id:req.params.id})
        res.json({message: "Friend Deleted Successfully"})
    } catch (err) {
        CatchError(err,res,'Failed to fetch friends')
    }
}

export const suggestedFriends = async (req: SessionInterface, res: Response) => {
  try {

    if (!req.session) {
      throw TryError("Failed to Suggest Friends", 401);
    }

    const userId = new mongoose.Types.ObjectId(req.session.id);

    const friends = await AuthModel.aggregate([
      {
        $match: {
          _id: { $ne: userId }
        }
      },
      { $sample: { size: 10 } },
      {
        $project: {
          fullname: 1,
          image: 1
        }
      }
    ]);

    const modified = await Promise.all(
      friends.map(async (item) => {
        const count = await FriendModel.countDocuments({
          $or: [
            { user: userId, friend: item._id },
            { user: item._id, friend: userId }
          ]
        });

        return count === 0 ? item : null;
      })
    );

    const filtered = modified.filter((item) => item !== null);

    return res.json(filtered);

  } catch (err) {
    return CatchError(err, res, "Failed to fetch friends");
  }
};


export const FriendRequest = async (req: SessionInterface, res: Response) => {
  try {
    if(!req.session)
      throw TryError('Failed to fetch friend Request')

    const friends = await FriendModel.find({friend:req.session.id,status:'requested'}).populate('user', 'fullname image')
    res.json(friends)

  } catch (err) {
    return CatchError(err, res, "Failed to fetch Friend Request");
  }
};

export const UpdateFriendStatus = async (req: SessionInterface, res: Response) =>{
  try {
    if(!req.session)
      throw TryError('Failed to fetch friend Status')

    const friends = await FriendModel.updateOne(
      {_id:req.params.id},
      {$set:{status:req.body.status}})

      res.json({message:"Friend Status Updated Successfully"})

  } catch (error) {
    CatchError(error,res,'Failed to Update Friend Status')
  }
}

