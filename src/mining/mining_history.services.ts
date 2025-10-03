import { NextFunction, Request, Response } from "express";
import { MiningInfoModel } from "./mining_info.model";
import { BAD_REQUEST } from "http-status-codes";
import User from "../users/users.interface";
import { MiningHistoryModel } from "./mining_history.model";
import mongoose from "mongoose";
import UserModel from "../users/users.model";

const startMining = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const session = await mongoose.startSession();
    try {
        await session.startTransaction();

        const { infoId } = req.body;
        const user_payload: User = req?.body?.user;

        if (!infoId) {
            throw new Error("wrong mining info, please restart and try later");
        }

        const info = await MiningInfoModel.findById(infoId).session(session);
        if (!info) {
            throw new Error("mining request is invaild");
        }


        const current = new Date();
        const endedAt = current.getTime() + (info?.miningTimeInMin * 60 * 1000);

        const query = await MiningHistoryModel.findOne({
            infoId: infoId,
            endedAt: { $gt: current }
        }).session(session);

        if (query) {
            throw new Error("Already ongoing a session, first wait to claim and then you can again start a new mining");
        }

        const create = await MiningHistoryModel.create([{
            userId: user_payload?._id,
            infoId,
            endedAt,
        }], { session });

        await session.commitTransaction();
        await session.endSession();
        res.send({ msg: "Mining Created", data: create });
        return;
    } catch (error) {
        await session.abortTransaction();
        await session.endSession();
        if (error instanceof Error) {
            res.status(BAD_REQUEST).send({ msg: error?.message || "Something went wrong", error })
        }
        return;
    }
};

const claimMining = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const session = await mongoose.startSession();
    try {
        await session.startTransaction();

        const { historyId } = req.body;
        const user_payload: User = req?.body?.user;

        if (!historyId) {
            throw new Error("wrong mining id, please restart and try later");
        }

        const info = await MiningHistoryModel
            .findById(historyId)
            .session(session);
        if (!info) {
            throw new Error("mining claim request is invaild");
        }

        const user = await UserModel.findById(user_payload._id).session(session);
        if (!user) {
            throw new Error("user not found");
        }

        const history = await MiningInfoModel.findById(info.infoId).session(session);
        if (!history) {
            throw new Error("more info not found");
        }

        const current = new Date();


        if (info?.isClaimed) {
            throw new Error("Already claimed reward");
        }
        
        if (info?.endedAt > current?.getTime()) {
            throw new Error("time is not finished");
        }

        info.isClaimed = true;
        await info.save({ session });

        user.point += history?.reward;
        await user.save({session});

        await session.commitTransaction();
        await session.endSession();
        res.send({ msg: "Mining Claimed", data: info });
        return;
    } catch (error) {
        await session.abortTransaction();
        await session.endSession();
        if (error instanceof Error) {
            res.status(BAD_REQUEST).send({ msg: error?.message || "Something went wrong", error })
        }
        return;
    }
};

const mining_history = {
    startMining,
    claimMining
};

export default mining_history;