import mongoose from "mongoose";
import "dotenv/config";
import app from "./app";
import AdminModel from "./admin/admin.model";
import SettingModel from "./settings/setting.model";
import dotenv from 'dotenv';
dotenv.config();


async function main() {
    await mongoose.connect(process.env.MONGODB_ATLAS_URI as string);
    await defaultAdmin();
    
    app.listen(process.env.PORT, async () => {
        console.log(`- LIVE: http://localhost:${process.env.PORT}/`);
        // await bot.launch();
        // // await defaultSetting();
        // // await bot.telegram.setWebhook(webhookUrl);
    })
}

async function defaultAdmin() {
    const admin = await AdminModel.findOne({});
    if (!admin?._id) {
        const admin = await AdminModel.create({ email: process.env.EMAIL, password: process.env.PASSWORD });
        console.log(`- NEW ADMIN CREATED! ${admin?.email}`);
    }else{
        console.log(`- ALREADY HAVE AN ADMIN! ${admin?.email}`);
    }

    const setting = await SettingModel.findOne({});
        if (!setting?._id) {
            await SettingModel.create({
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
        }else {
        console.log('- ALREADY HAVE A SETTING');
    }
}

main();