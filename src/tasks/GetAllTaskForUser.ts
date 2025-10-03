import { NextFunction, Request, Response } from "express";
import mongoose, { Types } from "mongoose";
import { BAD_REQUEST, OK } from "http-status-codes";
import FormatedResponse from "../utils/FormatedResponse";
import FormatedError from "../utils/FormatedError";
import TaskModel from "./tasks.model";
import User from "../users/users.interface";
import TrackingModel from "../point tracking/Tracking.model";
import { DailyCheckInModel } from "./DailyCheckIn";

const GetAllTaskForUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const session = await mongoose.startSession();
    try {
        const user_payload: User = req?.body?.user;
        const task = await TaskModel.find({}).sort('-updatedAt').session(session);

        const today = new Date();
        const startOfDay = new Date(today.setHours(0, 0, 0, 0));
        const endOfDay = new Date(today.setHours(23, 59, 59, 999));

        const DailyCheckIns = await DailyCheckInModel.findOne({
            user: user_payload?._id,
            createdAt: {
                $gte: startOfDay,
                $lt: endOfDay
            }
        });

        const completedTask = await TrackingModel.find({ userId: user_payload?._id }).session(session);

        const filter: any = task.map((item) => {
            const isComplete = completedTask.some((a) => {
                return String(a?.taskId) === String(item?._id) ? true : false;
            });

            return { item, isComplete }
        });

        if (DailyCheckIns === null) {
            filter.push({
                isComplete: false,
                item: {
                    type: "special",
                    category: "check_in",
                    title: "Daily Check-in",
                    point: 100,
                    href: 'n/a',
                }
            })
        } else {
            filter.push({
                isComplete: true,
                item: {
                    type: "special",
                    category: "check_in",
                    title: "Daily Check-in",
                    point: 100,
                    href: 'n/a',
                }
            })
        }

        res.send(FormatedResponse(OK, 'Task Info', filter));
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

export default GetAllTaskForUser;