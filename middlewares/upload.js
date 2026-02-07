const multer = require("multer");
const storage = require("../src/config/cloudinary");

const upload = multer({ storage });

module.exports = upload;
