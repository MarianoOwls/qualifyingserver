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
const FormatedError_1 = __importDefault(require("../../utils/FormatedError"));
const FormatedResponse_1 = __importDefault(require("../../utils/FormatedResponse"));
const users_model_1 = __importDefault(require("../../users/users.model"));
const Tracking_model_1 = __importDefault(require("../../point tracking/Tracking.model"));
const DashboardStats = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const session = yield mongoose_1.default.startSession();
    try {
        const last30D = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000); // 30 days ago
        const last7D = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000); // 7 days ago
        const last1D = new Date(Date.now() - 24 * 60 * 60 * 1000); // 1 day ago
        const user = yield users_model_1.default.estimatedDocumentCount();
        const user30d = yield users_model_1.default.countDocuments({
            createdAt: { $gte: last30D }
        });
        const activeUser = yield users_model_1.default.countDocuments({
            createdAt: { $gte: last7D }
        });
        const activeUser1d = yield users_model_1.default.countDocuments({
            createdAt: { $gte: last1D }
        });
        const taskComplete = yield Tracking_model_1.default.estimatedDocumentCount();
        const taskComplete30d = yield Tracking_model_1.default.countDocuments({
            createdAt: { $gte: last30D }
        });
        const pointHolding = yield users_model_1.default.aggregate([
            {
                $group: {
                    _id: null,
                    point: { $sum: '$point' }
                }
            }
        ]);
        const pointHolding30d = yield users_model_1.default.aggregate([
            {
                $match: { createdAt: { $gte: last30D } }
            },
            {
                $group: {
                    _id: null,
                    point: { $sum: '$point' }
                }
            }
        ]);
        res.send((0, FormatedResponse_1.default)(http_status_codes_1.OK, 'Stats is retrived', {
            user,
            user30d,
            activeUser,
            activeUser1d,
            taskComplete,
            taskComplete30d,
            pointHolding: ((_a = pointHolding[0]) === null || _a === void 0 ? void 0 : _a.point) || 0,
            pointHolding30d: ((_b = pointHolding30d[0]) === null || _b === void 0 ? void 0 : _b.point) || 0
        }));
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
exports.default = DashboardStats;
