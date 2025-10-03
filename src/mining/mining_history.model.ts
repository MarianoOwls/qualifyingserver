import { model, ObjectId, Schema } from "mongoose"

export interface mining_history {
    infoId: ObjectId
    userId: ObjectId
    startedAt: number
    endedAt: number
    isClaimed: boolean
}

const mining_schema = new Schema<mining_history>({
    infoId: { type: Object, required: true },
    userId: { type: Object, required: true },
    startedAt: { type: Number, required: true, default: new Date().getTime() },
    endedAt: { type: Number, required: true },
    isClaimed: { type: Boolean, required: true, default: false }
}, {
    timestamps: true
});

export const MiningHistoryModel = model("mining_history", mining_schema);