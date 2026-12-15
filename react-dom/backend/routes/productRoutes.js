const express = require("express");

const router = express.Router();

const Product = require("../models/Product");

// GET - Display All Products

router.get("/", async (req, res) => {

    try {

        const products = await Product.find();

        res.json(products);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// POST - Insert New Product

router.post("/", async (req, res) => {

    try {

        const product = await Product.create(req.body);

        res.status(201).json(product);

    } catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

});

// PUT – Update Product

router.put("/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({
        message: "Product Not Found"
      });
    }

    res.json(product);

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

// DELETE – Delete Product

// DELETE – Delete Product

router.delete("/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(
      req.params.id
    );

    if (!product) {
      return res.status(404).json({
        message: "Product Not Found"
      });
    }

    res.json({
      message: "Product Deleted Successfully"
    });

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

module.exports = router;