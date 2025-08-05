const { updateUserCredit } = require('../repositories/userRepository.js');

async function recharge(userId, amount) {
  if (amount <= 0) return null;
  const user = await updateUserCredit(userId, amount);
  console.log(user);
  return user.credit;
}


module.exports = {
  recharge
};