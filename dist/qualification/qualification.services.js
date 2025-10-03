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
const http_status_codes_1 = require("http-status-codes");
const FormatedError_1 = __importDefault(require("../utils/FormatedError"));
const users_model_1 = __importDefault(require("../users/users.model"));
const stake_model_1 = __importDefault(require("../stake/stake.model"));
const qualification_model_1 = require("./qualification.model");
const get = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    try {
        const userId = (_b = (_a = req.body) === null || _a === void 0 ? void 0 : _a.user) === null || _b === void 0 ? void 0 : _b._id;
        if (!userId) {
            res.status(http_status_codes_1.BAD_REQUEST).send((0, FormatedError_1.default)(http_status_codes_1.BAD_REQUEST, "User ID required"));
            return;
        }
        const user = yield users_model_1.default.findById(userId);
        if (!user) {
            res.send({ status: false, reason: "User does not exist" });
            return;
        }
        const qualificationEntity = yield qualification_model_1.QualificationModal.findOne({
            userId: user === null || user === void 0 ? void 0 : user._id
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
        const stake = yield stake_model_1.default.findOne({
            userId: user._id,
            status: "claimed",
        });
        if (!stake) {
            res.send({ status: false, reason: "No claimed stake found" });
            return;
        }
        const friendsCount = yield users_model_1.default.countDocuments({
            refer_by: user.refer_code,
        });
        if (friendsCount < 3) {
            res.send({ status: false, reason: "Not enough referrals" });
            return;
        }
        res.send({ status: true });
        return;
    }
    catch (error) {
        if (error instanceof Error) {
            res.status(http_status_codes_1.BAD_REQUEST).send((0, FormatedError_1.default)(http_status_codes_1.BAD_REQUEST, error.message));
        }
        else {
            next(error);
        }
    }
});
const confirmQualification = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    try {
        const userId = (_b = (_a = req.body) === null || _a === void 0 ? void 0 : _a.user) === null || _b === void 0 ? void 0 : _b._id;
        if (!userId) {
            res.status(http_status_codes_1.BAD_REQUEST).send((0, FormatedError_1.default)(http_status_codes_1.BAD_REQUEST, "User ID required"));
            return;
        }
        const user = yield users_model_1.default.findById(userId);
        if (!user) {
            res.send({ status: false, reason: "User does not exist" });
            return;
        }
        const create = yield qualification_model_1.QualificationModal.create({
            userId: user === null || user === void 0 ? void 0 : user._id,
            name: user === null || user === void 0 ? void 0 : user.name,
            username: user === null || user === void 0 ? void 0 : user.username,
            tgId: user === null || user === void 0 ? void 0 : user.TgId,
            wallet: user === null || user === void 0 ? void 0 : user.wallet
        });
        res.send({ status: true, qualification: create });
        return;
    }
    catch (error) {
        if (error instanceof Error) {
            res.status(http_status_codes_1.BAD_REQUEST).send((0, FormatedError_1.default)(http_status_codes_1.BAD_REQUEST, error.message));
        }
        else {
            next(error);
        }
    }
});
const Qualification = {
    get,
    confirmQualification
};
exports.default = Qualification;
