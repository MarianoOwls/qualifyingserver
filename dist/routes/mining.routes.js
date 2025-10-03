"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const DecodeAuth_1 = __importDefault(require("../utils/DecodeAuth"));
const AuthenticationAdmin_1 = __importDefault(require("../utils/AuthenticationAdmin"));
const mining_info_services_1 = __importDefault(require("../mining/mining_info.services"));
const mining_history_services_1 = __importDefault(require("../mining/mining_history.services"));
const MiningRoutes = (0, express_1.Router)();
MiningRoutes.post('/info', AuthenticationAdmin_1.default, mining_info_services_1.default.create);
MiningRoutes.get('/info', DecodeAuth_1.default, mining_info_services_1.default.get);
MiningRoutes.delete('/info', AuthenticationAdmin_1.default, mining_info_services_1.default.deleteInfo);
MiningRoutes.post('/start', DecodeAuth_1.default, mining_history_services_1.default.startMining);
MiningRoutes.patch('/claim', DecodeAuth_1.default, mining_history_services_1.default.claimMining);
exports.default = MiningRoutes;
