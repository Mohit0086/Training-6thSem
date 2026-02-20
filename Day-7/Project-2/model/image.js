import mongoose from "mongoose";

const imageSchema = new mongoose.Schema({
    filename: {type: String},
    createdAt: {type: Date, default: Date.now}
});

export const Image = mongoose.model("Image", imageSchema);