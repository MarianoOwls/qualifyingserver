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
const FormatedError_1 = __importDefault(require("../utils/FormatedError"));
const http_status_codes_1 = require("http-status-codes");
const FormatedResponse_1 = __importDefault(require("../utils/FormatedResponse"));
const collaboration_task_model_1 = require("./collaboration_task.model");
const Tracking_model_1 = __importDefault(require("../point tracking/Tracking.model"));
const GetTask = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const session = yield mongoose_1.default.startSession();
    try {
        const identity = (_a = req === null || req === void 0 ? void 0 : req.query) === null || _a === void 0 ? void 0 : _a.identity;
        const user_payload = (_b = req === null || req === void 0 ? void 0 : req.body) === null || _b === void 0 ? void 0 : _b.user;
        // const result = await Collaboration_Task_Model.find({ identity: identity }).session(session);
        const task = yield collaboration_task_model_1.Collaboration_Task_Model.find({ identity: identity })
            .sort('-updatedAt')
            .select('-recuring -identity -createdAt -updatedAt -__v ')
            .session(session);
        const completedTask = yield Tracking_model_1.default.find({ userId: user_payload === null || user_payload === void 0 ? void 0 : user_payload._id }).session(session);
        const filter = task.map((item) => {
            const isComplete = completedTask.some((a) => {
                return String(a === null || a === void 0 ? void 0 : a.taskId) === String(item === null || item === void 0 ? void 0 : item._id) ? true : false;
            });
            return { item, isComplete };
        });
        res.send((0, FormatedResponse_1.default)(http_status_codes_1.OK, 'informission retrived!', filter));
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
exports.default = GetTask;
