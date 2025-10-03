import { Router } from "express";
import stake from "../stake/stake.services";
import DecodeAuth from "../utils/DecodeAuth";

const StakeRoutes = Router();

StakeRoutes.post('/active',DecodeAuth, stake.active_stake);
StakeRoutes.patch('/claim', DecodeAuth, stake.claim);
StakeRoutes.patch('/cancel', DecodeAuth, stake.cancel);
StakeRoutes.get('/', DecodeAuth, stake.getStake);

export default StakeRoutes;