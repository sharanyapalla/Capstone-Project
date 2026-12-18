
const express = require("express");
const router = express.Router();

const Resource = require("../models/Resourcemodel");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// 1. Get all resources + Search + Category Filter - Public
router.get("/", async (req, res) => {
    try {
        const { search, category } = req.query;
        let filter = {};

        if (search) {
            filter.title = {
                $regex: search,
                $options: "i"
            };
        }

        if (category) {
            filter.category = category;
        }

        const resources = await Resource.find(filter);
        res.status(200).json(resources);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 2. Get single resource by ID - Public
router.get("/:id", async (req, res) => {
  console.log("GET SINGLE RESOURCE ROUTE HIT:", req.params.id);
    try {
        const resource = await Resource.findById(req.params.id);

        if (!resource) {
            return res.status(404).json({
                message: "Resource not found"
            });
        }

        res.status(200).json(resource);

    } catch (error) {
        res.status(400).json({
            message: "Invalid resource ID"
        });
    }
});

// 3. Add resource - Admin only
router.post("/", authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const resource = new Resource(req.body);
        const savedResource = await resource.save();

        res.status(201).json(savedResource);

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// 4. Update resource - Admin only
router.put("/:id", authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const updatedResource = await Resource.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedResource) {
            return res.status(404).json({
                message: "Resource not found"
            });
        }

        res.status(200).json(updatedResource);

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// 5. Delete resource - Admin only
router.delete("/:id", authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const deletedResource = await Resource.findByIdAndDelete(req.params.id);

        if (!deletedResource) {
            return res.status(404).json({
                message: "Resource not found"
            });
        }

        res.status(200).json({
            message: "Resource deleted successfully"
        });

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
