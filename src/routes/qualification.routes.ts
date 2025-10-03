import { Router } from "express";
import Qualification from "../qualification/qualification.services";
import DecodeAuth from "../utils/DecodeAuth";

const QualificationRoutes = Router();

QualificationRoutes.get("/", DecodeAuth, Qualification.get);
QualificationRoutes.post("/", DecodeAuth, Qualification.confirmQualification);


export default QualificationRoutes;