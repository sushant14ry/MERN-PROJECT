import ProductModel from "../model/product.model.js";

export const createProduct = async (req, res) => {
  try {
    const product = await ProductModel.create(req.body);
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const fetchProduct = async (req, res) => {
  try {
    const product = await ProductModel.find().sort({ createdAt: -1 });
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const id = req.params.id;
    const product = await ProductModel.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    if (!product) {
      return res.status(404).json({ error: "Product Not Found" });
    }

    res.status(200).json({
      message: "Product Updated Successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const id = req.params.id;
    const product = await ProductModel.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({ error: "Product Not Found" });
    }

    res.status(200).json({
      message: "Product Deleted Successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
