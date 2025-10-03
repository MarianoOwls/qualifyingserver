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
require("dotenv/config");
const app_1 = __importDefault(require("./app"));
const admin_model_1 = __importDefault(require("./admin/admin.model"));
const setting_model_1 = __importDefault(require("./settings/setting.model"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
function main() {
    return __awaiter(this, void 0, void 0, function* () {
        yield mongoose_1.default.connect(process.env.MONGODB_ATLAS_URI);
        yield defaultAdmin();
        app_1.default.listen(process.env.PORT, () => __awaiter(this, void 0, void 0, function* () {
            console.log(`- LIVE: http://localhost:${process.env.PORT}/`);
            // await bot.launch();
            // // await defaultSetting();
            // // await bot.telegram.setWebhook(webhookUrl);
        }));
    });
}
function defaultAdmin() {
    return __awaiter(this, void 0, void 0, function* () {
        const admin = yield admin_model_1.default.findOne({});
        if (!(admin === null || admin === void 0 ? void 0 : admin._id)) {
            const admin = yield admin_model_1.default.create({ email: process.env.EMAIL, password: process.env.PASSWORD });
            console.log(`- NEW ADMIN CREATED! ${admin === null || admin === void 0 ? void 0 : admin.email}`);
        }
        else {
            console.log(`- ALREADY HAVE AN ADMIN! ${admin === null || admin === void 0 ? void 0 : admin.email}`);
        }
        const setting = yield setting_model_1.default.findOne({});
        if (!(setting === null || setting === void 0 ? void 0 : setting._id)) {
            yield setting_model_1.default.create({
                botToken: process.env.BOT_TOKEN,
                channelLink: 'https://t.me/marianocropfarm',
                newcomerBonus: 5000,
                newcomerPremiumReferrelBonus: 15000,
                newcomerReferrelBonus: 10000,
                projectName: 'Mariano Crops Farm',
                projectSymbol: 'CROPS',
                referralCommissionRate: 20,
                tonTransferAmount: '0.5',
                tonWalletAddress: process.env.TON_WALLET_ADDRESS,
                tonTransferReward: 5000,
                genarelReferringBonus: 1000,
                premiumReferringBonus: 2000,
                dailyCheckReward: 1000,
            });
            console.log('- DEFAULT SETTING CREATED');
        }
        else {
            console.log('- ALREADY HAVE A SETTING');
        }
    });
}
main();
