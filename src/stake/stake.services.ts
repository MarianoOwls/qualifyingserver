import { RequestHandler } from "express";
import stake_model from "./stake.model";
import UserModel from "../users/users.model";

const active_stake: RequestHandler = async (req, res) => {
    try {
        const body = req.body;

        const user = await UserModel.findById(req?.body?.user?._id);

        if (!user?._id) {
            throw new Error("user not found");
        }

        if (user?.point <= Number(body?.balance)) {
            throw new Error("not have enough balance");
        }

        const result = await stake_model.create([{
            balance: body?.amount,
            duration: body?.time,
            userId: req?.body?.user?._id,
            stake_startAt: new Date(),
            stake_endAt: stake_endAt(body?.time)
        }]);

        user.point -= result[0]?.balance;
        user.save();

        res.send({
            msg: 'Successfully activated new stake.',
            data: result[0]
        });
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).send({
                msg: error?.message,
                status: 400
            })
            return;
        } else {
            res.status(400).send({
                msg: "Something went wrong",
                status: 400
            })
            return;
        }
    }
};

const stake_endAt = (duration: "1_week" | "3_week" | "3_month"): Date => {
    const date = new Date();

    const daysToAdd = {
        "1_week": 7,
        "3_week": 21,
        "3_month": 90
    }[duration];

    date.setDate(date.getDate() + daysToAdd);
    return date;
};


const cancel: RequestHandler = async (req, res) => {
    try {
        const stake = await stake_model.findById(req?.body?._id);
        if (!stake?._id) {
            throw new Error("stake is not found.");
        }

        const user = await UserModel.findById(req?.body?.user?._id);
        if (!user?._id) {
            throw new Error("user not found.");
        }

        user.point += stake.balance;
        await user.save();

        stake.status = "cancel";
        await stake.save();

        res.send({
            msg: 'Stake is cancelled.',
            data: stake
        });
    } catch (error) {
        if (error instanceof Error) {
            res.send({
                msg: error?.message,
                status: 400
            })
            return;
        } else {
            res.send({
                msg: "Something went wrong",
                status: 400
            })
            return;
        }
    }
};


const claim: RequestHandler = async (req, res) => {
    try {
        const stake = await stake_model.findById(req?.body?._id);
        if (!stake?._id) {
            throw new Error("stake is not found.");
        }

        if (stake?.status === "pending" && (new Date(stake?.stake_endAt) >= new Date())) {
            throw new Error("staking is not mature");
        }

        const user = await UserModel.findById(req?.body?.user?._id);
        if (!user?._id) {
            throw new Error("user not found.");
        }

        user.point += (stake.balance) + ((stake.balance / 100) * 6);
        await user.save();

        stake.status = "claimed";
        await stake.save();

        res.send({
            msg: 'Stake is claimed.',
            data: stake
        });
    } catch (error) {
        if (error instanceof Error) {
            res.send({
                msg: error?.message,
                status: 400
            })
            return;
        } else {
            res.send({
                msg: "Something went wrong",
                status: 400
            })
            return;
        }
    }
};

const getStake: RequestHandler = async (req, res) => {
    try {
        const stake = await stake_model.find({ userId: req?.body?.user?._id });

        res.send({
            msg: 'Stake is retrive.',
            data: stake
        });
    } catch (error) {
        if (error instanceof Error) {
            res.send({
                msg: error?.message,
                status: 400
            })
            return;
        } else {
            res.send({
                msg: "Something went wrong",
                status: 400
            })
            return;
        }
    }
};

const stake = {
    active_stake,
    claim,
    cancel,
    getStake
}

export default stake;