const { readData, writeData } =require('../utils/fileDB.js')
const { calculateOrderPrice, canAffordOrder, applyDiscount } = require('./orderService.js')
// const db = require('../utils/db.js');
const { getOrdersByUserId, createOrder } = require('../repositories/orderRepository.js');
const { updateUserCredit } = require('../repositories/userRepository.js');

const coffeeMenu = {
  espresso: 2,
  latte: 3.5,
  cappuccino: 4,
  ristretto: 1.8
};
const maxOrdersPerHour = 3;

function validateOrder(orderData) {
  if (!Array.isArray(orderData.items) || orderData.items.length === 0) {
    return 'Order must contain at least one item';
  }
  for (const item of orderData.items) {
    if (!coffeeMenu.hasOwnProperty(item.name.toLowerCase())) {
      return `Invalid coffee type: ${item.name}`;
    }
    if (item.name.toLowerCase() === 'ristretto' && item.sugar) {
      return 'No sugar allowed in ristretto';
    }
    if (item.price !== coffeeMenu[item.name.toLowerCase()]) {
      return `Price mismatch for ${item.name}`;
    }
  }
  return null;
}

async function createCoffeeOrder(user, orderData) {
  const error = validateOrder(orderData);
  if (error) return { error };

  const rawTotal = calculateOrderPrice(orderData.items);
  const total = applyDiscount(rawTotal);

  if (!canAffordOrder(user, total)) {
    return { error: 'Insufficient credit' };
  }

  const oneHourAgo = Date.now() - 3600000;
  const recentOrders = await db('orders')
    .where('userId', user.id)
    .andWhere('createdAt', '>', new Date(oneHourAgo).toISOString());

  if (recentOrders.length >= maxOrdersPerHour) {
    return { error: 'Order limit reached' };
  }

  const newOrder = {
    userId: user.id,
    items: JSON.stringify(orderData.items),
    total,
    createdAt: new Date().toISOString()
  };

  const [order] = await createOrder(newOrder);

  await updateUserCredit(user.id, user.credit - total);

  return { id: order.id, ...newOrder, items: orderData.items };
}

async function getCoffeeOrders(userId) {
  return getOrdersByUserId(userId);
}

module.exports = {
  createCoffeeOrder,
  getCoffeeOrders
};