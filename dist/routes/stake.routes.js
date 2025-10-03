"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const stake_services_1 = __importDefault(require("../stake/stake.services"));
const DecodeAuth_1 = __importDefault(require("../utils/DecodeAuth"));
const StakeRoutes = (0, express_1.Router)();
StakeRoutes.post('/active', DecodeAuth_1.default, stake_services_1.default.active_stake);
StakeRoutes.patch('/claim', DecodeAuth_1.default, stake_services_1.default.claim);
StakeRoutes.patch('/cancel', DecodeAuth_1.default, stake_services_1.default.cancel);
StakeRoutes.get('/', DecodeAuth_1.default, stake_services_1.default.getStake);
exports.default = StakeRoutes;
