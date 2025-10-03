import { NextFunction, Request, Response } from "express";
import { MiningInfoModel } from "./mining_info.model";
import { BAD_REQUEST } from "http-status-codes";
import User from "../users/users.interface";
import { Types } from "mongoose";

const create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const create = await MiningInfoModel.create(req?.body);
        res.send({ msg: "Info Created", data: create });
        return;
    } catch (error) {
        res.status(BAD_REQUEST).send({ msg: "Something went wrong", error })
        return;
    }
};

const get = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const user_payload: User = req?.body?.user;

    const response = await MiningInfoModel.aggregate([
        {
            $graphLookup: {
                from: "mining_histories",
                startWith: { $toString: "$_id" },
                connectFromField: "_id",
                connectToField: "infoId",
                as: "mining_info",
                restrictSearchWithMatch: {
                    userId: user_payload?._id
                }
            }
        },
        {
            $set: {
                mining_info: {
                    $slice: [
                        {
                            $sortArray: {
                                input: "$mining_info",
                                sortBy: { createdAt: -1 }
                            }
                        },
                        1
                    ]
                }
            }
        },
        {
            $unwind: {
                path: "$mining_info",
                preserveNullAndEmptyArrays: true
            }
        },
        {
            $group: {
                _id: "$_id",
                title: {
                    $first: "$title"
                },
                logo: {
                    $first: "$logo"
                },
                time: {
                    $first: "$miningTimeInMin"
                },
                reward: {
                    $first: "$reward"
                },
                isClaim: {
                    $first: "$mining_info.isClaimed"
                },
                startedAt: {
                    $first: "$mining_info.startedAt"
                },
                endedAt: {
                    $first: "$mining_info.endedAt"
                },
                historyId: {
                    $first: "$mining_info._id"
                }
            }
        }
    ]);

    res.send(response);
    return;
};

const deleteInfo = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const create = await MiningInfoModel.findByIdAndDelete(req?.body?.id);
        res.send({ msg: "Info Deleted", data: create });
        return;
    } catch (error) {
        res.status(BAD_REQUEST).send({ msg: "Something went wrong", error })
        return;
    }
};

const mining_info = {
    create,
    get,
    deleteInfo
};

export default mining_info;