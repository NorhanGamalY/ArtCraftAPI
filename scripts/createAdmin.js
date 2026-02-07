require("dotenv").config({ path: require("path").resolve(__dirname, "../.env") });

console.log("MONGO_URI =", process.env.MONGO_URI);

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const Admin = require("../models/Admin");

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const email = "norhanmahmood@artcraft.com";
    const plainPassword = "6192103";
    await Admin.deleteOne({ email });

    const hashed = await bcrypt.hash(plainPassword, 10);

    await Admin.create({
    email,
    password: hashed
    });

    console.log("Admin Created:", email);
    process.exit(0);
  } catch (err) {
    console.error("Create admin error:", err);
    process.exit(1);
  }
})();