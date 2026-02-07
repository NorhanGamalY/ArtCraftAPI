const router = require("express").Router();
const Painting = require("../models/Painting");
const auth = require("../middlewares/authMiddleware");
const upload = require("../middlewares/upload");

// Public
router.get("/paintings", async (req, res) => {
  const paintings = await Painting.find();
  res.json(paintings);
});

// Admin only
router.post(
  "/paintings",
  auth,
  upload.single("image"),
  async (req, res) => {
    const painting = await Painting.create({
      title: req.body.title,
      material: req.body.material,
      dimensions: req.body.dimensions,
      price: req.body.price,
      description: req.body.description,
      image: req.file.path
    });

    res.status(201).json(painting);
  }
);

router.put("/paintings/:id", auth, async (req, res) => {
  const updated = await Painting.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  if (!updated)
    return res.status(404).json({ message: "Not found" });

  res.json(updated);
});

router.delete("/paintings/:id", auth, async (req, res) => {
  const deleted = await Painting.findByIdAndDelete(req.params.id);

  if (!deleted)
    return res.status(404).json({ message: "Not found" });

  res.json(deleted);
});

module.exports = router;
