import express from "express";
import mongoose from "mongoose";
import Recipe from "../models/Recipe.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Get all recipes
router.get("/", async (req, res) => {
  try {
    const recipes = await Recipe.find().populate("createdBy", "name");

    res.json({
      success: true,
      recipes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch recipes"
    });
  }
});

// Get one recipe
router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid recipe ID"
      });
    }

    const recipe = await Recipe.findById(req.params.id)
      .populate("createdBy", "name");

    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: "Recipe not found"
      });
    }

    res.json({ success: true, recipe });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch recipe"
    });
  }
});

// Create recipe
router.post("/", authMiddleware, async (req, res) => {
  try {
    const {
      title,
      description,
      ingredients,
      instructions,
      category,
      cookingTime,
      servings,
      image
    } = req.body;

    const recipe = await Recipe.create({
      title,
      description,
      ingredients,
      instructions,
      category,
      cookingTime,
      servings,
      image,
      createdBy: req.user._id
    });

    res.status(201).json({
      success: true,
      recipe
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to create recipe"
    });
  }
});

// Update recipe
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid recipe ID"
      });
    }

    const recipe = await Recipe.findOneAndUpdate(
      {
        _id: req.params.id,
        createdBy: req.user._id
      },
      {
  title: req.body.title,
  description: req.body.description,
  ingredients: req.body.ingredients,
  instructions: req.body.instructions,
  category: req.body.category,
  cookingTime: req.body.cookingTime,
  servings: req.body.servings,
  image: req.body.image
},
      {
        new: true,
        runValidators: true
      }
    );

    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: "Recipe not found or you are not the owner"
      });
    }

    res.json({ success: true, recipe });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to update recipe"
    });
  }
});

// Delete recipe
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid recipe ID"
      });
    }

    const recipe = await Recipe.findOneAndDelete({
      _id: req.params.id,
      createdBy: req.user._id
    });

    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: "Recipe not found or you are not the owner"
      });
    }

    res.json({
      success: true,
      message: "Recipe deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete recipe"
    });
  }
});

export default router;