const Supplier = require('../models/supplier.model');

exports.index = async (req, res) => {
  console.log("👉 SupplierController.index called");
  const suppliers = await Supplier.find().lean();
  res.render('suppliers/index', { suppliers, title: 'Suppliers' });
};

exports.createForm = (req, res) => res.render('suppliers/form', { supplier: {} });

exports.create = async (req, res) => {
  try {
    await Supplier.create(req.body);
    res.redirect('/suppliers');
  } catch (err) {
    res.render('suppliers/form', { supplier: req.body, error: err.message });
  }
};

exports.editForm = async (req, res) => {
  const supplier = await Supplier.findById(req.params.id).lean();
  res.render('suppliers/form', { supplier });
};

exports.update = async (req, res) => {
  await Supplier.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/suppliers');
};

exports.remove = async (req, res) => {
  await Supplier.findByIdAndDelete(req.params.id);
  res.redirect('/suppliers');
};
