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
const mongoose_1 = __importDefault(require("mongoose"));
const http_status_codes_1 = require("http-status-codes");
const FormatedResponse_1 = __importDefault(require("../utils/FormatedResponse"));
const FormatedError_1 = __importDefault(require("../utils/FormatedError"));
const tasks_model_1 = __importDefault(require("./tasks.model"));
const Tracking_model_1 = __importDefault(require("../point tracking/Tracking.model"));
const DailyCheckIn_1 = require("./DailyCheckIn");
const GetAllTaskForUser = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const session = yield mongoose_1.default.startSession();
    try {
        const user_payload = (_a = req === null || req === void 0 ? void 0 : req.body) === null || _a === void 0 ? void 0 : _a.user;
        const task = yield tasks_model_1.default.find({}).sort('-updatedAt').session(session);
        const today = new Date();
        const startOfDay = new Date(today.setHours(0, 0, 0, 0));
        const endOfDay = new Date(today.setHours(23, 59, 59, 999));
        const DailyCheckIns = yield DailyCheckIn_1.DailyCheckInModel.findOne({
            user: user_payload === null || user_payload === void 0 ? void 0 : user_payload._id,
            createdAt: {
                $gte: startOfDay,
                $lt: endOfDay
            }
        });
        const completedTask = yield Tracking_model_1.default.find({ userId: user_payload === null || user_payload === void 0 ? void 0 : user_payload._id }).session(session);
        const filter = task.map((item) => {
            const isComplete = completedTask.some((a) => {
                return String(a === null || a === void 0 ? void 0 : a.taskId) === String(item === null || item === void 0 ? void 0 : item._id) ? true : false;
            });
            return { item, isComplete };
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
            });
        }
        else {
            filter.push({
                isComplete: true,
                item: {
                    type: "special",
                    category: "check_in",
                    title: "Daily Check-in",
                    point: 100,
                    href: 'n/a',
                }
            });
        }
        res.send((0, FormatedResponse_1.default)(http_status_codes_1.OK, 'Task Info', filter));
    }
    catch (error) {
        if (error instanceof Error) {
            res.status(http_status_codes_1.BAD_REQUEST).send((0, FormatedError_1.default)(http_status_codes_1.BAD_REQUEST, error.message));
        }
        else {
            next(error);
        }
    }
    finally {
        session.endSession();
    }
});
exports.default = GetAllTaskForUser;
