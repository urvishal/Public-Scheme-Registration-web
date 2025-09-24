const express = require("express");
const router = express.Router();
const Scheme = require("../models/Scheme");

// GET all schemes
router.get("/", async (req, res) => {
  try {
    const schemes = await Scheme.find({ status: "active" });
    res.json(schemes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET a specific scheme
router.get("/:id", async (req, res) => {
  try {
    const scheme = await Scheme.findById(req.params.id);
    if (!scheme) {
      return res.status(404).json({ message: "Scheme not found" });
    }
    res.json(scheme);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// CREATE a new scheme
router.post("/", async (req, res) => {
  const scheme = new Scheme({
    title: req.body.title,
    description: req.body.description,
    eligibility: req.body.eligibility,
    benefits: req.body.benefits,
    category: req.body.category,
  });

  try {
    const newScheme = await scheme.save();
    res.status(201).json(newScheme);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// UPDATE a scheme
router.patch("/:id", async (req, res) => {
  try {
    const scheme = await Scheme.findById(req.params.id);
    if (!scheme) {
      return res.status(404).json({ message: "Scheme not found" });
    }

    if (req.body.title != null) {
      scheme.title = req.body.title;
    }
    if (req.body.description != null) {
      scheme.description = req.body.description;
    }
    if (req.body.eligibility != null) {
      scheme.eligibility = req.body.eligibility;
    }
    if (req.body.benefits != null) {
      scheme.benefits = req.body.benefits;
    }
    if (req.body.category != null) {
      scheme.category = req.body.category;
    }
    if (req.body.status != null) {
      scheme.status = req.body.status;
    }

    const updatedScheme = await scheme.save();
    res.json(updatedScheme);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE a scheme
router.delete("/:id", async (req, res) => {
  try {
    const scheme = await Scheme.findById(req.params.id);
    if (!scheme) {
      return res.status(404).json({ message: "Scheme not found" });
    }

    await Scheme.deleteOne({ _id: req.params.id });
    res.json({ message: "Scheme deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
