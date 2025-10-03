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
Object.defineProperty(exports, "__esModule", { value: true });
const mining_info_model_1 = require("./mining_info.model");
const http_status_codes_1 = require("http-status-codes");
const create = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const create = yield mining_info_model_1.MiningInfoModel.create(req === null || req === void 0 ? void 0 : req.body);
        res.send({ msg: "Info Created", data: create });
        return;
    }
    catch (error) {
        res.status(http_status_codes_1.BAD_REQUEST).send({ msg: "Something went wrong", error });
        return;
    }
});
const get = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const user_payload = (_a = req === null || req === void 0 ? void 0 : req.body) === null || _a === void 0 ? void 0 : _a.user;
    const response = yield mining_info_model_1.MiningInfoModel.aggregate([
        {
            $graphLookup: {
                from: "mining_histories",
                startWith: { $toString: "$_id" },
                connectFromField: "_id",
                connectToField: "infoId",
                as: "mining_info",
                restrictSearchWithMatch: {
                    userId: user_payload === null || user_payload === void 0 ? void 0 : user_payload._id
                }
            }
        },
        {
            $set: {
                mining_info: {
                    $slice: [
                        {
                            $sortArray: {
                                input: "$mining_info",
                                sortBy: { createdAt: -1 }
                            }
                        },
                        1
                    ]
                }
            }
        },
        {
            $unwind: {
                path: "$mining_info",
                preserveNullAndEmptyArrays: true
            }
        },
        {
            $group: {
                _id: "$_id",
                title: {
                    $first: "$title"
                },
                logo: {
                    $first: "$logo"
                },
                time: {
                    $first: "$miningTimeInMin"
                },
                reward: {
                    $first: "$reward"
                },
                isClaim: {
                    $first: "$mining_info.isClaimed"
                },
                startedAt: {
                    $first: "$mining_info.startedAt"
                },
                endedAt: {
                    $first: "$mining_info.endedAt"
                },
                historyId: {
                    $first: "$mining_info._id"
                }
            }
        }
    ]);
    res.send(response);
    return;
});
const deleteInfo = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const create = yield mining_info_model_1.MiningInfoModel.findByIdAndDelete((_a = req === null || req === void 0 ? void 0 : req.body) === null || _a === void 0 ? void 0 : _a.id);
        res.send({ msg: "Info Deleted", data: create });
        return;
    }
    catch (error) {
        res.status(http_status_codes_1.BAD_REQUEST).send({ msg: "Something went wrong", error });
        return;
    }
});
const mining_info = {
    create,
    get,
    deleteInfo
};
exports.default = mining_info;
