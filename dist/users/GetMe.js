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
exports.Friends = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const FormatedError_1 = __importDefault(require("../utils/FormatedError"));
const http_status_codes_1 = require("http-status-codes");
const users_model_1 = __importDefault(require("./users.model"));
const FormatedResponse_1 = __importDefault(require("../utils/FormatedResponse"));
const GetMe = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const session = yield mongoose_1.default.startSession();
    try {
        const user = yield users_model_1.default.findById((_b = (_a = req === null || req === void 0 ? void 0 : req.body) === null || _a === void 0 ? void 0 : _a.user) === null || _b === void 0 ? void 0 : _b._id).session(session);
        if (!(user === null || user === void 0 ? void 0 : user._id)) {
            throw new Error("not exist!");
        }
        res.send((0, FormatedResponse_1.default)(http_status_codes_1.OK, 'informission retrived!', user));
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
exports.default = GetMe;
const Friends = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const session = yield mongoose_1.default.startSession();
    try {
        const user = yield users_model_1.default.findById((_b = (_a = req === null || req === void 0 ? void 0 : req.body) === null || _a === void 0 ? void 0 : _a.user) === null || _b === void 0 ? void 0 : _b._id).session(session);
        const fren = yield users_model_1.default.find({ refer_by: user === null || user === void 0 ? void 0 : user.refer_code }).session(session);
        if (!(user === null || user === void 0 ? void 0 : user._id)) {
            throw new Error("not exist!");
        }
        res.send((0, FormatedResponse_1.default)(http_status_codes_1.OK, 'informission retrived!', fren));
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
exports.Friends = Friends;
