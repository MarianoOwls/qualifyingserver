import { model, Schema } from "mongoose";

export interface qualification {
    _id: Schema.Types.ObjectId,
    userId: Schema.Types.ObjectId,
    name: string,
    tgId: string,
    username?: string,
    wallet: string,
    createdAt?: Date
    updatedAt?: Date
}

const schema = new Schema<qualification>({
    userId: {
        type: Schema.ObjectId,
        required: true,
        ref: "user"
    },
    name: {
        type: String,
        required: true
    },
    username: {
        type: String,
        required: false
    },
    tgId: {
        type: String,
        required: true
    },
    wallet: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});

export const QualificationModal = model("qualification", schema);