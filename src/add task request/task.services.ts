import { NextFunction, Request, Response } from "express";
import mongoose from "mongoose";
import { TaskRequestModel } from "./taskRequest";

const new_request = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const body = req.body;

    const response = await TaskRequestModel.create({...body, userId: req?.body?.user?._id});
    res.send(response);
};

const getRequest = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const response = await TaskRequestModel.find({}).populate("userId");
    res.send(response);
};

const TaskRequest = {
    new_request,
    getRequest
};

export default TaskRequest;43
