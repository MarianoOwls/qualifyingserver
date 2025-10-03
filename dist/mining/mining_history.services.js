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
const mining_info_model_1 = require("./mining_info.model");
const http_status_codes_1 = require("http-status-codes");
const mining_history_model_1 = require("./mining_history.model");
const mongoose_1 = __importDefault(require("mongoose"));
const users_model_1 = __importDefault(require("../users/users.model"));
const startMining = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const session = yield mongoose_1.default.startSession();
    try {
        yield session.startTransaction();
        const { infoId } = req.body;
        const user_payload = (_a = req === null || req === void 0 ? void 0 : req.body) === null || _a === void 0 ? void 0 : _a.user;
        if (!infoId) {
            throw new Error("wrong mining info, please restart and try later");
        }
        const info = yield mining_info_model_1.MiningInfoModel.findById(infoId).session(session);
        if (!info) {
            throw new Error("mining request is invaild");
        }
        const current = new Date();
        const endedAt = current.getTime() + ((info === null || info === void 0 ? void 0 : info.miningTimeInMin) * 60 * 1000);
        const query = yield mining_history_model_1.MiningHistoryModel.findOne({
            infoId: infoId,
            endedAt: { $gt: current }
        }).session(session);
        if (query) {
            throw new Error("Already ongoing a session, first wait to claim and then you can again start a new mining");
        }
        const create = yield mining_history_model_1.MiningHistoryModel.create([{
                userId: user_payload === null || user_payload === void 0 ? void 0 : user_payload._id,
                infoId,
                endedAt,
            }], { session });
        yield session.commitTransaction();
        yield session.endSession();
        res.send({ msg: "Mining Created", data: create });
        return;
    }
    catch (error) {
        yield session.abortTransaction();
        yield session.endSession();
        if (error instanceof Error) {
            res.status(http_status_codes_1.BAD_REQUEST).send({ msg: (error === null || error === void 0 ? void 0 : error.message) || "Something went wrong", error });
        }
        return;
    }
});
const claimMining = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const session = yield mongoose_1.default.startSession();
    try {
        yield session.startTransaction();
        const { historyId } = req.body;
        const user_payload = (_a = req === null || req === void 0 ? void 0 : req.body) === null || _a === void 0 ? void 0 : _a.user;
        if (!historyId) {
            throw new Error("wrong mining id, please restart and try later");
        }
        const info = yield mining_history_model_1.MiningHistoryModel
            .findById(historyId)
            .session(session);
        if (!info) {
            throw new Error("mining claim request is invaild");
        }
        const user = yield users_model_1.default.findById(user_payload._id).session(session);
        if (!user) {
            throw new Error("user not found");
        }
        const history = yield mining_info_model_1.MiningInfoModel.findById(info.infoId).session(session);
        if (!history) {
            throw new Error("more info not found");
        }
        const current = new Date();
        if (info === null || info === void 0 ? void 0 : info.isClaimed) {
            throw new Error("Already claimed reward");
        }
        if ((info === null || info === void 0 ? void 0 : info.endedAt) > (current === null || current === void 0 ? void 0 : current.getTime())) {
            throw new Error("time is not finished");
        }
        info.isClaimed = true;
        yield info.save({ session });
        user.point += history === null || history === void 0 ? void 0 : history.reward;
        yield user.save({ session });
        yield session.commitTransaction();
        yield session.endSession();
        res.send({ msg: "Mining Claimed", data: info });
        return;
    }
    catch (error) {
        yield session.abortTransaction();
        yield session.endSession();
        if (error instanceof Error) {
            res.status(http_status_codes_1.BAD_REQUEST).send({ msg: (error === null || error === void 0 ? void 0 : error.message) || "Something went wrong", error });
        }
        return;
    }
});
const mining_history = {
    startMining,
    claimMining
};
exports.default = mining_history;
