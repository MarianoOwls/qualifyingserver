import { model, Schema } from "mongoose"

export interface mining_info {
    title: string
    logo: string
    miningTimeInMin: number
    reward: number
}

const mining_schema = new Schema<mining_info>({
    title: { type: String, required: true },
    logo: { type: String, required: true },
    miningTimeInMin: { type: Number, required: true },
    reward: { type: Number, required: true }
},{
    timestamps: true
});

export const MiningInfoModel = model("mining_info", mining_schema);