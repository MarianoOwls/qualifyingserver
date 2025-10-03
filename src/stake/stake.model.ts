import { model, Schema, Types } from "mongoose"

interface stake {
    userId: Types.ObjectId
    balance: number
    duration: "1_week" | "2_week" | "3_week"
    stake_startAt: Date
    stake_endAt: Date
    status: "pending" | "cancel" | "claimed"
}

const schema = new Schema<stake>({
    userId: {
        type: Schema.ObjectId,
        required: true,
        ref: "user"
    },
    balance: {
        type: Number,
        required: true
    },
    duration: {
        type: String,
        enum: ["1_week", "3_week", "3_month"],
        required: true
    },
    status: {
        type: String,
        enum: ["pending", "cancel", "claimed"],
        required: true,
        default: "pending"
    },
    stake_startAt: {
        type: Date,
        required: true,
    },
    stake_endAt: {
        type: Date,
        required: true,
    },
}, {
    timestamps: true
});

const stake_model = model("stake", schema);
export default stake_model;