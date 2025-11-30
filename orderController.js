const Order = require('../models/orderModel');

// Função para criar pedido
exports.createOrder = async (req, res) => {
    try {
        // Transformação do JSON (mapping)
        const { numeroPedido, valorTotal, dataCriacao, items } = req.body;

        const mappedItems = items.map(item => ({
            productId: parseInt(item.idItem),
            quantity: item.quantidadeItem,
            price: item.valorItem
        }));

        const newOrder = new Order({
            orderId: numeroPedido,
            value: valorTotal,
            creationDate: new Date(dataCriacao),
            items: mappedItems
        });

        await newOrder.save();
        res.status(201).json({ message: 'Pedido criado com sucesso', order: newOrder });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao criar pedido' });
    }
};

// Obter pedido pelo ID
exports.getOrder = async (req, res) => {
    try {
        const orderId = req.params.id;
        const order = await Order.findOne({ orderId });
        if (!order) return res.status(404).json({ error: 'Pedido não encontrado' });
        res.status(200).json(order);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao buscar pedido' });
    }
};

// Listar todos os pedidos
exports.listOrders = async (req, res) => {
    try {
        const orders = await Order.find();
        res.status(200).json(orders);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao listar pedidos' });
    }
};

// Atualizar pedido
exports.updateOrder = async (req, res) => {
    try {
        const orderId = req.params.id;
        const { valorTotal, dataCriacao, items } = req.body;

        const mappedItems = items?.map(item => ({
            productId: parseInt(item.idItem),
            quantity: item.quantidadeItem,
            price: item.valorItem
        }));

        const updatedOrder = await Order.findOneAndUpdate(
            { orderId },
            {
                value: valorTotal,
                creationDate: dataCriacao ? new Date(dataCriacao) : undefined,
                items: mappedItems
            },
            { new: true }
        );

        if (!updatedOrder) return res.status(404).json({ error: 'Pedido não encontrado' });

        res.status(200).json({ message: 'Pedido atualizado com sucesso', order: updatedOrder });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao atualizar pedido' });
    }
};

// Deletar pedido
exports.deleteOrder = async (req, res) => {
    try {
        const orderId = req.params.id;
        const deletedOrder = await Order.findOneAndDelete({ orderId });
        if (!deletedOrder) return res.status(404).json({ error: 'Pedido não encontrado' });

        res.status(200).json({ message: 'Pedido deletado com sucesso' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao deletar pedido' });
    }
};
