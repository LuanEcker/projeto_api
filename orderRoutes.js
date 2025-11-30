const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

// Criar pedido
router.post('/', orderController.createOrder);

// Obter pedido por ID
router.get('/:id', orderController.getOrder);

// Listar todos os pedidos
router.get('/list', orderController.listOrders);

// Atualizar pedido
router.put('/:id', orderController.updateOrder);

// Deletar pedido
router.delete('/:id', orderController.deleteOrder);

module.exports = router;
