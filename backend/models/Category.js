import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        slug: { type: String, unique: true },
        image: { type: String },
        isActive: { type: Boolean, default: true }, // show/hide toggle
    },
    {
        timestamps: true,
        collection: "category" // 👈 explicitly set collection name
    }
);

export default mongoose.model("Category", categorySchema); // model name can be any
