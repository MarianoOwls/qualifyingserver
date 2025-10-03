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
const users_model_1 = __importDefault(require("../users/users.model"));
const Tracking_model_1 = __importDefault(require("../point tracking/Tracking.model"));
const collaboration_task_model_1 = require("../collaboration task/collaboration_task.model");
const CompeleteIdentityTask = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const session = yield mongoose_1.default.startSession();
    try {
        const user_payload = (_a = req === null || req === void 0 ? void 0 : req.body) === null || _a === void 0 ? void 0 : _a.user;
        const taskId = (_b = req === null || req === void 0 ? void 0 : req.body) === null || _b === void 0 ? void 0 : _b.taskId;
        const user = yield users_model_1.default.findById(user_payload === null || user_payload === void 0 ? void 0 : user_payload._id).session(session);
        const task = yield collaboration_task_model_1.Collaboration_Task_Model.findById(taskId).session(session);
        console.log(task);
        if (!(user === null || user === void 0 ? void 0 : user._id)) {
            throw new Error("user might be have any isssued!");
        }
        if (!(task === null || task === void 0 ? void 0 : task._id)) {
            throw new Error("task might be have any isssued!");
        }
        if ((task === null || task === void 0 ? void 0 : task.recuring) === 'one_time') {
            const isCompleted = yield Tracking_model_1.default.findOne({
                userId: user_payload === null || user_payload === void 0 ? void 0 : user_payload._id,
                taskId: taskId
            });
            if (isCompleted === null || isCompleted === void 0 ? void 0 : isCompleted._id) {
                throw new Error("already completed that task...");
            }
        }
        user.point += task === null || task === void 0 ? void 0 : task.point;
        yield user.save({ session });
        yield Tracking_model_1.default.create([{ category: (task === null || task === void 0 ? void 0 : task.category) || 'any', type: 'identity_task', point: task === null || task === void 0 ? void 0 : task.point, taskId: task === null || task === void 0 ? void 0 : task._id, userId: user === null || user === void 0 ? void 0 : user._id }], { session });
        res.send((0, FormatedResponse_1.default)(http_status_codes_1.OK, 'Task Info', task));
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
exports.default = CompeleteIdentityTask;
