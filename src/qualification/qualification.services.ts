import { RequestHandler } from "express";
import { BAD_REQUEST } from "http-status-codes";
import FormatedError from "../utils/FormatedError";
import UserModel from "../users/users.model";
import stake_model from "../stake/stake.model";
import { QualificationModal } from "./qualification.model";

const get: RequestHandler = async (req, res, next) => {
    try {
        const userId = req.body?.user?._id;
        if (!userId) {
            res.status(BAD_REQUEST).send(FormatedError(BAD_REQUEST, "User ID required"));
            return;
        }

        const user = await UserModel.findById(userId);
        if (!user) {
            res.send({ status: false, reason: "User does not exist" });
            return;
        }

        const qualificationEntity = await QualificationModal.findOne({
            userId: user?._id
        });

        if (qualificationEntity) {
            res.send({ done: true });
            return;
        }

        if (user.point < 200000) {
            res.send({ status: false, reason: "Insufficient points" });
            return;
        }

        if (!user.is_Verify) {
            res.send({ status: false, reason: "User not verified" });
            return;
        }

        //   if (!user.wallet) {
        //     res.send({ status: false, reason: "Wallet is not connected" });
        //     return;
        // }

        const stake = await stake_model.findOne({
            userId: user._id,
            status: "claimed",
        });
        if (!stake) {
            res.send({ status: false, reason: "No claimed stake found" });
            return;
        }

        const friendsCount = await UserModel.countDocuments({
            refer_by: user.refer_code,
        });

        if (friendsCount < 3) {
            res.send({ status: false, reason: "Not enough referrals" });
            return;
        }

        res.send({ status: true });
        return;
    } catch (error) {
        if (error instanceof Error) {
            res.status(BAD_REQUEST).send(FormatedError(BAD_REQUEST, error.message));
        } else {
            next(error);
        }
    }
};


const confirmQualification: RequestHandler = async (req, res, next) => {
    try {
        const userId = req.body?.user?._id;
        if (!userId) {
            res.status(BAD_REQUEST).send(FormatedError(BAD_REQUEST, "User ID required"));
            return;
        }

        const user = await UserModel.findById(userId);
        if (!user) {
            res.send({ status: false, reason: "User does not exist" });
            return;
        }

        const create = await QualificationModal.create({
            userId: user?._id,
            name: user?.name,
            username: user?.username,
            tgId: user?.TgId,
            wallet: user?.wallet
        })

        res.send({ status: true, qualification: create });
        return;
    } catch (error) {
        if (error instanceof Error) {
            res.status(BAD_REQUEST).send(FormatedError(BAD_REQUEST, error.message));
        } else {
            next(error);
        }
    }
};

const Qualification = {
    get,
    confirmQualification
}

export default Qualification;