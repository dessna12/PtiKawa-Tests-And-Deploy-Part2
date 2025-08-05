const db = require('../config/db');

async function getUserById(userId) {
  return db('users')
    .where({ id: userId })
    .first();
}

async function updateUserCredit(userId, newCredit) {
  db('users')
    .where({ id: userId })
    .update({ credit: newCredit })

    const updatedUser = await db('users')
    .where({ id: userId })
    .select('id', 'credit')
    .first();

  return updatedUser;
}

module.exports = {
  getUserById,
  updateUserCredit
};