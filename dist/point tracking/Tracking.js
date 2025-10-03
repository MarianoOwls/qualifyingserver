"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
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
const mongoose_1 = __importStar(require("mongoose"));
const FormatedError_1 = __importDefault(require("../utils/FormatedError"));
const http_status_codes_1 = require("http-status-codes");
const FormatedResponse_1 = __importDefault(require("../utils/FormatedResponse"));
const Tracking_model_1 = __importDefault(require("./Tracking.model"));
const Tracking = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j;
    const session = yield mongoose_1.default.startSession();
    try {
        const social = yield Tracking_model_1.default.aggregate([
            {
                '$match': {
                    'userId': new mongoose_1.Types.ObjectId((_b = (_a = req === null || req === void 0 ? void 0 : req.body) === null || _a === void 0 ? void 0 : _a.user) === null || _b === void 0 ? void 0 : _b._id),
                    'type': 'social'
                }
            }, {
                '$group': {
                    '_id': null,
                    'point': {
                        '$sum': '$point'
                    }
                }
            }
        ]);
        const special = yield Tracking_model_1.default.aggregate([
            {
                '$match': {
                    'userId': new mongoose_1.Types.ObjectId((_d = (_c = req === null || req === void 0 ? void 0 : req.body) === null || _c === void 0 ? void 0 : _c.user) === null || _d === void 0 ? void 0 : _d._id),
                    'type': 'special'
                }
            }, {
                '$group': {
                    '_id': null,
                    'point': {
                        '$sum': '$point'
                    }
                }
            }
        ]);
        const friend = yield Tracking_model_1.default.aggregate([
            {
                '$match': {
                    'userId': new mongoose_1.Types.ObjectId((_f = (_e = req === null || req === void 0 ? void 0 : req.body) === null || _e === void 0 ? void 0 : _e.user) === null || _f === void 0 ? void 0 : _f._id),
                    'type': 'friend'
                }
            }, {
                '$group': {
                    '_id': null,
                    'point': {
                        '$sum': '$point'
                    }
                }
            }
        ]);
        res.send((0, FormatedResponse_1.default)(http_status_codes_1.OK, 'informission retrived!', {
            social: (_g = social[0]) === null || _g === void 0 ? void 0 : _g.point,
            special: (_h = special[0]) === null || _h === void 0 ? void 0 : _h.point,
            friend: (_j = friend[0]) === null || _j === void 0 ? void 0 : _j.point,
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
exports.default = Tracking;
