const db = require('../config/db');

async function getOrdersByUserId(userId) {
  return db('orders')
    .where({ userId })
    .select('id', 'total', 'createdAt');
}

async function createOrder(orderData) {
    db('orders').insert(orderData)

    return db('orders')
    .where({ userId: orderData.userId })
    .select('id', 'userId', 'total');
}

async function getOrders() {
    return db('orders')
    .select('id', 'userId', 'total', 'createdAt');
}

async function updateOrder(orderId, orderData) {
  db('orders')
    .where({ id: orderId })
    .update(orderData)

    return db('orders')
    .where({ id: orderId });

}

async function deleteOrder(orderId) {
  return db('orders')
    .where({ id: orderId })
    .del();
}

module.exports = {
  getOrdersByUserId,
  createOrder,
  getOrders,
  updateOrder,
  deleteOrder
};
