"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const qualification_services_1 = __importDefault(require("../qualification/qualification.services"));
const DecodeAuth_1 = __importDefault(require("../utils/DecodeAuth"));
const QualificationRoutes = (0, express_1.Router)();
QualificationRoutes.get("/", DecodeAuth_1.default, qualification_services_1.default.get);
QualificationRoutes.post("/", DecodeAuth_1.default, qualification_services_1.default.confirmQualification);
exports.default = QualificationRoutes;
