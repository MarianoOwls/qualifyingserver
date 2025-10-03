import { model, Schema, Types } from "mongoose";

export interface task_request {
    _id?: Schema.Types.ObjectId,
    userId: Schema.Types.ObjectId
    type: string,
    category: string,
    title: string,
    href: string,
    createdAt?: string,
    isComplete?: boolean,
    updatedAt?: string,
}

const TaskRequestSchema: Schema = new Schema<task_request>({
    userId: { type: Schema.Types.ObjectId, required: true, ref: 'user', },
    type: { type: String, required: true },
    category: { type: String, required: true },
    title: { type: String, required: true },
    href: { type: String, required: true },
    isComplete: { type: Boolean, default: false },
}, {
    timestamps: true 
});

export const TaskRequestModel = model("task_request", TaskRequestSchema);