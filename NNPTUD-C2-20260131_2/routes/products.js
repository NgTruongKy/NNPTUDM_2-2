var express = require('express');
var router = express.Router();
var path = require('path');

// Load products data
const products = require('../data/products.json');

/**
 * GET /api/v1/products
 * Lấy danh sách sản phẩm với hỗ trợ filter
 * Query parameters:
 * - title: lọc theo tiêu đề (chứa/contains)
 * - minPrice: giá tối thiểu
 * - maxPrice: giá tối đa
 * - slug: lọc theo slug (exact match)
 */
router.get('/', function(req, res, next) {
  try {
    const { title, minPrice, maxPrice, slug } = req.query;
    
    let filteredProducts = [...products];

    // Filter by slug (exact match)
    if (slug) {
      filteredProducts = filteredProducts.filter(product => 
        product.slug === slug
      );
    }

    // Filter by title (contains)
    if (title) {
      filteredProducts = filteredProducts.filter(product =>
        product.title.toLowerCase().includes(title.toLowerCase())
      );
    }

    // Filter by minPrice
    if (minPrice) {
      const min = parseFloat(minPrice);
      if (!isNaN(min)) {
        filteredProducts = filteredProducts.filter(product =>
          product.price >= min
        );
      }
    }

    // Filter by maxPrice
    if (maxPrice) {
      const max = parseFloat(maxPrice);
      if (!isNaN(max)) {
        filteredProducts = filteredProducts.filter(product =>
          product.price <= max
        );
      }
    }

    res.json({
      status: true,
      message: 'Lấy danh sách sản phẩm thành công',
      data: {
        products: filteredProducts,
        total: filteredProducts.length
      }
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: 'Lỗi khi lấy danh sách sản phẩm',
      error: error.message
    });
  }
});

/**
 * GET /api/v1/products/:id
 * Lấy chi tiết sản phẩm theo id
 */
router.get('/:id', function(req, res, next) {
  try {
    const { id } = req.params;
    const productId = parseInt(id);

    if (isNaN(productId)) {
      return res.status(400).json({
        status: false,
        message: 'ID sản phẩm không hợp lệ'
      });
    }

    const product = products.find(p => p.id === productId);

    if (!product) {
      return res.status(404).json({
        status: false,
        message: 'Không tìm thấy sản phẩm'
      });
    }

    res.json({
      status: true,
      message: 'Lấy chi tiết sản phẩm thành công',
      data: product
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: 'Lỗi khi lấy chi tiết sản phẩm',
      error: error.message
    });
  }
});

module.exports = router;
