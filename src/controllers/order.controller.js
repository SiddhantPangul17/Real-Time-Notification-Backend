const Order = require("../models/order.model");
const { getIO } = require("../sockets/socket");


// CREATE ORDER
const createOrder = async (req, res) => {
  try {
    const order = await Order.create(req.body);

    // Emit realtime event
    const io = getIO();

    io.to(`store-${order.storeId}`).emit(
      "new-order",
      order
    );

    res.status(201).json(order);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



// GET STORE ORDERS
const getOrdersByStore = async (req, res) => {
  try {
    const storeId = req.params.storeId;

    const orders = await Order.find({
      storeId,
    }).sort({ createdAt: -1 });

    res.json(orders);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};




// UPDATE STATUS
const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      {
        status: req.body.status,
      },
      { new: true }
    );

    // Emit realtime update
    const io = getIO();

    io.to(`store-${order.storeId}`).emit(
      "order-status-updated",
      order
    );

    res.json(order);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createOrder,
  getOrdersByStore,
  updateOrderStatus,
};