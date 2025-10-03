"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const DecodeAuth_1 = __importDefault(require("../utils/DecodeAuth"));
const AuthenticationAdmin_1 = __importDefault(require("../utils/AuthenticationAdmin"));
const task_services_1 = __importDefault(require("../add task request/task.services"));
const TaskRequestRoutes = (0, express_1.Router)();
TaskRequestRoutes.post('/', DecodeAuth_1.default, task_services_1.default.new_request);
TaskRequestRoutes.get('/', AuthenticationAdmin_1.default, task_services_1.default.getRequest);
// TaskRequestRoutes.post('/', DecodeAuth, CompeleteATask);
exports.default = TaskRequestRoutes;
