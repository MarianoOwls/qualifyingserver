import { model, Schema, Types } from "mongoose";

export interface DailyCheckIn {
    user: Types.ObjectId,
    reward: number
    createdAt?: string
}

const schema = new Schema<DailyCheckIn>({
    user: {
        type:  Schema.Types.ObjectId,
        required: true,
        ref: "user"
    },
    reward: {
        type: Number,
        required: true
    }
},{
    timestamps: true
});

export const DailyCheckInModel = model("dailycheckin", schema);
