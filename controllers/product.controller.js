// controllers/product.controller.js
const Product = require('../models/product.model');
const Supplier = require('../models/supplier.model');

// List products (populate supplier)
exports.index = async (req, res) => {
  try {
    console.log('👉 Product.index called');
    const products = await Product.find().populate('supplierId').lean();
    res.render('products/index', { products, title: 'Products' });
  } catch (err) {
    console.error('Product index error:', err);
    res.status(500).send('Server error: ' + err.message);
  }
};

// Show create form
exports.createForm = async (req, res) => {
  try {
    console.log('👉 Product.createForm called');
    const suppliers = await Supplier.find().lean();
    res.render('products/form', { product: {}, suppliers, title: 'Create Product' });
  } catch (err) {
    console.error('Product createForm error:', err);
    res.status(500).send('Server error: ' + err.message);
  }
};

// Create product
exports.create = async (req, res) => {
  try {
    console.log('👉 Product.create body:', req.body);
    // Basic validation: require supplierId
    if (!req.body.supplierId) {
      const suppliers = await Supplier.find().lean();
      return res.status(400).render('products/form', {
        product: req.body,
        suppliers,
        error: 'Please choose a supplier',
        title: 'Create Product'
      });
    }

    await Product.create({
      name: req.body.name,
      price: req.body.price,
      quantity: req.body.quantity,
      supplierId: req.body.supplierId
    });
    res.redirect('/products');
  } catch (err) {
    console.error('Product create error:', err);
    const suppliers = await Supplier.find().lean();
    res.status(500).render('products/form', {
      product: req.body,
      suppliers,
      error: err.message,
      title: 'Create Product'
    });
  }
};

// Show edit form
exports.editForm = async (req, res) => {
  try {
    console.log('👉 Product.editForm called, id=', req.params.id);
    const product = await Product.findById(req.params.id).lean();
    if (!product) return res.status(404).send('Product not found');
    const suppliers = await Supplier.find().lean();
    res.render('products/form', { product, suppliers, title: 'Edit Product' });
  } catch (err) {
    console.error('Product editForm error:', err);
    res.status(500).send('Server error: ' + err.message);
  }
};

// Update product
exports.update = async (req, res) => {
  try {
    console.log('👉 Product.update id=', req.params.id, ' body=', req.body);
    await Product.findByIdAndUpdate(req.params.id, {
      name: req.body.name,
      price: req.body.price,
      quantity: req.body.quantity,
      supplierId: req.body.supplierId
    });
    res.redirect('/products');
  } catch (err) {
    console.error('Product update error:', err);
    const suppliers = await Supplier.find().lean();
    res.status(500).render('products/form', {
      product: { _id: req.params.id, ...req.body },
      suppliers,
      error: err.message,
      title: 'Edit Product'
    });
  }
};

// Delete product
exports.remove = async (req, res) => {
  try {
    console.log('👉 Product.remove id=', req.params.id);
    await Product.findByIdAndDelete(req.params.id);
    res.redirect('/products');
  } catch (err) {
    console.error('Product remove error:', err);
    res.status(500).send('Server error: ' + err.message);
  }
};
