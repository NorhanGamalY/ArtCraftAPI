const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

const mongoose = require("mongoose");
const cloudinary = require("cloudinary").v2;
const fs = require("fs");

const Painting = require("../models/Painting");

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_KEY,
    api_secret: process.env.CLOUDINARY_SECRET
});

(async () => {
    try {
    await mongoose.connect(process.env.MONGO_URI);

    const dataPath = path.join(__dirname, "../assets/paintings/data.json");
    const imagesFolder = path.join(__dirname, "../assets/paintings");

    const paintings = JSON.parse(fs.readFileSync(dataPath));

    for (const item of paintings) {
    const imagePath = path.join(imagesFolder, item.file);

    const upload = await cloudinary.uploader.upload(imagePath, {
        folder: "paintings"
    });

    await Painting.create({
        title: item.title,
        material: item.material,
        dimensions: item.dimensions,
        price: item.price,
        description: item.description,
        date: item.date,
        status: item.status,
        image: upload.secure_url
        });

        console.log("Added:", item.title);
    }

    console.log("All paintings seeded successfully");
    process.exit();
    } catch (err) {
    console.error(err);
    process.exit(1);
    }
})();
