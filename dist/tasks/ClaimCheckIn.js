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
const FormatedResponse_1 = __importDefault(require("../utils/FormatedResponse"));
const FormatedError_1 = __importDefault(require("../utils/FormatedError"));
const Tracking_model_1 = __importDefault(require("../point tracking/Tracking.model"));
const DailyCheckIn_1 = require("./DailyCheckIn");
const setting_model_1 = __importDefault(require("../settings/setting.model"));
const users_model_1 = __importDefault(require("../users/users.model"));
const ClaimCheckIn = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const user_payload = (_a = req === null || req === void 0 ? void 0 : req.body) === null || _a === void 0 ? void 0 : _a.user;
        const today = new Date();
        const startOfDay = new Date(today.setHours(0, 0, 0, 0));
        const endOfDay = new Date(today.setHours(23, 59, 59, 999));
        const setting = yield setting_model_1.default.findOne({});
        const user = yield users_model_1.default.findById(user_payload === null || user_payload === void 0 ? void 0 : user_payload._id);
        if (!user) {
            throw new Error("user not found!");
        }
        const DailyCheckIns = yield DailyCheckIn_1.DailyCheckInModel.findOne({
            user: user_payload === null || user_payload === void 0 ? void 0 : user_payload._id,
            createdAt: {
                $gte: startOfDay,
                $lt: endOfDay
            }
        });
        if (DailyCheckIns === null || DailyCheckIns === void 0 ? void 0 : DailyCheckIns._id) {
            throw new Error("Task is already compeleted!");
        }
        yield Tracking_model_1.default.create([{
                userId: user_payload === null || user_payload === void 0 ? void 0 : user_payload._id,
                category: "check-in",
                type: "daily",
                point: (setting === null || setting === void 0 ? void 0 : setting.dailyCheckReward) || 200,
                taskId: setting === null || setting === void 0 ? void 0 : setting._id,
            }]);
        yield DailyCheckIn_1.DailyCheckInModel.create([{
                user: user_payload === null || user_payload === void 0 ? void 0 : user_payload._id,
                reward: (setting === null || setting === void 0 ? void 0 : setting.dailyCheckReward) || 200,
            }]);
        user.point += (setting === null || setting === void 0 ? void 0 : setting.dailyCheckReward) || 200;
        yield user.save();
        res.send((0, FormatedResponse_1.default)(http_status_codes_1.OK, 'Daily Check-in compelete.', []));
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
exports.default = ClaimCheckIn;
