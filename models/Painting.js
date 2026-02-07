const mongoose = require("mongoose");

const paintingSchema = new mongoose.Schema(
    {
    title: { type: String, required: true },

    image: { type: String, required: true },

    material: String,

    dimensions: String,

    price: { type: Number, required: true },

    description: String,

    date: Date,

    status: {
    type: String,
    enum: ["available", "sold_out"],
    default: "available"
    },

    collection: {
    name: { type: String, trim: true }
    }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Painting", paintingSchema);
