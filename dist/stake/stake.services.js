"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const stake_model_1 = __importDefault(require("./stake.model"));
const users_model_1 = __importDefault(require("../users/users.model"));
const active_stake = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c, _d, _e;
    try {
        const body = req.body;
        const user = yield users_model_1.default.findById((_b = (_a = req === null || req === void 0 ? void 0 : req.body) === null || _a === void 0 ? void 0 : _a.user) === null || _b === void 0 ? void 0 : _b._id);
        if (!(user === null || user === void 0 ? void 0 : user._id)) {
            throw new Error("user not found");
        }
        if ((user === null || user === void 0 ? void 0 : user.point) <= Number(body === null || body === void 0 ? void 0 : body.balance)) {
            throw new Error("not have enough balance");
        }
        const result = yield stake_model_1.default.create([{
                balance: body === null || body === void 0 ? void 0 : body.amount,
                duration: body === null || body === void 0 ? void 0 : body.time,
                userId: (_d = (_c = req === null || req === void 0 ? void 0 : req.body) === null || _c === void 0 ? void 0 : _c.user) === null || _d === void 0 ? void 0 : _d._id,
                stake_startAt: new Date(),
                stake_endAt: stake_endAt(body === null || body === void 0 ? void 0 : body.time)
            }]);
        user.point -= (_e = result[0]) === null || _e === void 0 ? void 0 : _e.balance;
        user.save();
        res.send({
            msg: 'Successfully activated new stake.',
            data: result[0]
        });
    }
    catch (error) {
        if (error instanceof Error) {
            res.status(400).send({
                msg: error === null || error === void 0 ? void 0 : error.message,
                status: 400
            });
            return;
        }
        else {
            res.status(400).send({
                msg: "Something went wrong",
                status: 400
            });
            return;
        }
    }
});
const stake_endAt = (duration) => {
    const date = new Date();
    const daysToAdd = {
        "1_week": 7,
        "3_week": 21,
        "3_month": 90
    }[duration];
    date.setDate(date.getDate() + daysToAdd);
    return date;
};
const cancel = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c;
    try {
        const stake = yield stake_model_1.default.findById((_a = req === null || req === void 0 ? void 0 : req.body) === null || _a === void 0 ? void 0 : _a._id);
        if (!(stake === null || stake === void 0 ? void 0 : stake._id)) {
            throw new Error("stake is not found.");
        }
        const user = yield users_model_1.default.findById((_c = (_b = req === null || req === void 0 ? void 0 : req.body) === null || _b === void 0 ? void 0 : _b.user) === null || _c === void 0 ? void 0 : _c._id);
        if (!(user === null || user === void 0 ? void 0 : user._id)) {
            throw new Error("user not found.");
        }
        user.point += stake.balance;
        yield user.save();
        stake.status = "cancel";
        yield stake.save();
        res.send({
            msg: 'Stake is cancelled.',
            data: stake
        });
    }
    catch (error) {
        if (error instanceof Error) {
            res.send({
                msg: error === null || error === void 0 ? void 0 : error.message,
                status: 400
            });
            return;
        }
        else {
            res.send({
                msg: "Something went wrong",
                status: 400
            });
            return;
        }
    }
});
const claim = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c;
    try {
        const stake = yield stake_model_1.default.findById((_a = req === null || req === void 0 ? void 0 : req.body) === null || _a === void 0 ? void 0 : _a._id);
        if (!(stake === null || stake === void 0 ? void 0 : stake._id)) {
            throw new Error("stake is not found.");
        }
        if ((stake === null || stake === void 0 ? void 0 : stake.status) === "pending" && (new Date(stake === null || stake === void 0 ? void 0 : stake.stake_endAt) >= new Date())) {
            throw new Error("staking is not mature");
        }
        const user = yield users_model_1.default.findById((_c = (_b = req === null || req === void 0 ? void 0 : req.body) === null || _b === void 0 ? void 0 : _b.user) === null || _c === void 0 ? void 0 : _c._id);
        if (!(user === null || user === void 0 ? void 0 : user._id)) {
            throw new Error("user not found.");
        }
        user.point += (stake.balance) + ((stake.balance / 100) * 6);
        yield user.save();
        stake.status = "claimed";
        yield stake.save();
        res.send({
            msg: 'Stake is claimed.',
            data: stake
        });
    }
    catch (error) {
        if (error instanceof Error) {
            res.send({
                msg: error === null || error === void 0 ? void 0 : error.message,
                status: 400
            });
            return;
        }
        else {
            res.send({
                msg: "Something went wrong",
                status: 400
            });
            return;
        }
    }
});
const getStake = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    try {
        const stake = yield stake_model_1.default.find({ userId: (_b = (_a = req === null || req === void 0 ? void 0 : req.body) === null || _a === void 0 ? void 0 : _a.user) === null || _b === void 0 ? void 0 : _b._id });
        res.send({
            msg: 'Stake is retrive.',
            data: stake
        });
    }
    catch (error) {
        if (error instanceof Error) {
            res.send({
                msg: error === null || error === void 0 ? void 0 : error.message,
                status: 400
            });
            return;
        }
        else {
            res.send({
                msg: "Something went wrong",
                status: 400
            });
            return;
        }
    }
});
const stake = {
    active_stake,
    claim,
    cancel,
    getStake
};
exports.default = stake;
