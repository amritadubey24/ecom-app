import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        slug: { type: String, },
        brand: { type: String },

        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Category",
            required: true
        },
        visibility: {
            type: String,
            enum: ['show', 'hide'],
            default: 'show'
        },

        sku: { type: String, unique: true },
        description: { type: String },
        price: { type: Number, required: true },
        offerPrice: { type: Number, default: null },
        variants: {
            colors: [String],
            sizes: [String]
        },
        productCode: {
            type: String,
            unique: true,
            index: true
        },

        stock: {
            type: Number,
            default: 0
        },

        image: { type: String, required: true },

        status: {
            type: String,
            enum: ["in_stock", "out_of_stock", "pre_order"],
            default: "in_stock"
        }
    },
    { timestamps: true, collection: "products" }
);

export default mongoose.model("Product", productSchema);
