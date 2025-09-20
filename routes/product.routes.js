const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');

// Danh sách sản phẩm
router.get('/', productController.index);

// Form tạo mới
router.get('/create', productController.createForm);

// Tạo mới (match form action '/products/create')
router.post('/create', productController.create);

// Form sửa
router.get('/:id/edit', productController.editForm);

// Cập nhật (match form action '/products/:id/edit')
router.post('/:id/edit', productController.update);

// Xóa
router.post('/:id/delete', productController.remove);

module.exports = router;
