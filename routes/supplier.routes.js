// routes/supplier.routes.js
const express = require('express');
const router = express.Router();
const supplierController = require('../controllers/supplier.controller');

// Danh sách suppliers
router.get('/', supplierController.index);

// Form tạo mới
router.get('/create', supplierController.createForm);
router.post('/create', supplierController.create);

// Form sửa
router.get('/:id/edit', supplierController.editForm);
router.post('/:id/edit', supplierController.update);

// Xóa
router.post('/:id/delete', supplierController.remove);

module.exports = router;
