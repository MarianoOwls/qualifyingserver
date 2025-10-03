import { NextFunction, Request, Response } from "express";
import { BAD_REQUEST, OK } from "http-status-codes";
import FormatedResponse from "../utils/FormatedResponse";
import FormatedError from "../utils/FormatedError";
import User from "../users/users.interface";
import TrackingModel from "../point tracking/Tracking.model";
import { DailyCheckInModel } from "./DailyCheckIn";
import SettingModel from "../settings/setting.model";
import UserModel from "../users/users.model";

const ClaimCheckIn = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const user_payload: User = req?.body?.user;

        const today = new Date();
        const startOfDay = new Date(today.setHours(0, 0, 0, 0));
        const endOfDay = new Date(today.setHours(23, 59, 59, 999));

        const setting = await SettingModel.findOne({});
        const user = await UserModel.findById(user_payload?._id);

        if (!user) {
            throw new Error("user not found!");
        }

        const DailyCheckIns = await DailyCheckInModel.findOne({
            user: user_payload?._id,
            createdAt: {
                $gte: startOfDay,
                $lt: endOfDay
            }
        });

        if (DailyCheckIns?._id) {
            throw new Error("Task is already compeleted!");
        }

        await TrackingModel.create([{
            userId: user_payload?._id,
            category: "check-in",
            type: "daily",
            point: setting?.dailyCheckReward || 200,
            taskId: setting?._id,
        }]);

        await DailyCheckInModel.create([{
            user: user_payload?._id,
            reward: setting?.dailyCheckReward || 200,
        }])

        user.point += setting?.dailyCheckReward || 200;
        await user.save();

        res.send(FormatedResponse(OK, 'Daily Check-in compelete.', []));
    } catch (error) {
        if (error instanceof Error) {
            res.status(BAD_REQUEST).send(FormatedError(BAD_REQUEST, error.message));
        } else {
            next(error);
        }
    }
};

export default ClaimCheckIn;