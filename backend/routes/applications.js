const express = require("express");
const router = express.Router();
const Application = require("../models/Application");

// GET all applications
router.get("/", async (req, res) => {
  try {
    const applications = await Application.find().populate("schemeId");
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET a specific application
router.get("/:id", async (req, res) => {
  try {
    const application = await Application.findById(req.params.id).populate(
      "schemeId"
    );
    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }
    res.json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// CREATE a new application
router.post("/", async (req, res) => {
  const application = new Application({
    fullName: req.body.fullName,
    email: req.body.email,
    phone: req.body.phone,
    schemeId: req.body.schemeId,
    schemeName: req.body.schemeName,
    address: req.body.address,
    documents: req.body.documents,
  });

  try {
    const newApplication = await application.save();
    res.status(201).json(newApplication);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// UPDATE an application status
router.patch("/:id", async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);
    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    if (req.body.status != null) {
      application.status = req.body.status;
    }

    const updatedApplication = await application.save();
    res.json(updatedApplication);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE an application
router.delete("/:id", async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);
    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    await Application.deleteOne({ _id: req.params.id });
    res.json({ message: "Application deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
