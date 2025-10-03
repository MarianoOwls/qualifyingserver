import { NextFunction, Request, Response } from "express";
import mongoose from "mongoose";
import { BAD_REQUEST, OK } from "http-status-codes";
import FormatedResponse from "../utils/FormatedResponse";
import FormatedError from "../utils/FormatedError";
import User from "../users/users.interface";
import UserModel from "../users/users.model";
import TrackingModel from "../point tracking/Tracking.model"; 

const TONTransaction2 = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const session = await mongoose.startSession();
    try {
        const user_payload: User = req?.body?.user;
        const boc = req?.body?.boc;

        if (!boc) {
            throw new Error("Bag of ceil is not found.");
        }

        const user = await UserModel.findById(user_payload?._id).session(session);
        if (!user?._id) {
            throw new Error("user might be have any issued!");
        }
        
        user.point += Number(process.env.TON_REWARD2);
        await user.save({ session });
        await TrackingModel.create([{ category: boc, type: 'TON', point: process.env.TON_REWARD2, taskId: null, TgId: user?._id }], { session });

        res.send(FormatedResponse(OK, 'Ton Transaction Compelete', boc));
    } catch (error) {
        if (error instanceof Error) {
            res.status(BAD_REQUEST).send(FormatedError(BAD_REQUEST, error.message));
        } else {
            next(error);
        }
    } finally {
        session.endSession();
    }
};

export default TONTransaction2;