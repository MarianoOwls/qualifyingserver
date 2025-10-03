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
const Collaboration_identity_model_1 = require("./Collaboration_identity.model");
const GetIdentity = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const session = yield mongoose_1.default.startSession();
    try {
        const result = yield Collaboration_identity_model_1.Collaboration_Identity_Model
            .aggregate([
            {
                $lookup: {
                    from: "collaboration_tasks",
                    localField: "_id",
                    foreignField: "identity",
                    as: "tasks"
                }
            },
            {
                $addFields: {
                    point: { $sum: "$tasks.point" }
                }
            },
            {
                $project: {
                    tasks: 0
                }
            }
        ]);
        res.send((0, FormatedResponse_1.default)(http_status_codes_1.OK, 'informission retrived!', result));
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
exports.default = GetIdentity;
