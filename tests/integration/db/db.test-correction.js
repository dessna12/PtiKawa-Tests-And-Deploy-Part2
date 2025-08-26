// tests/db.test.js

const db = require('../../../src/config/db.js'); 

describe('Tests base de données PtitKawa', () => {
  beforeAll(async () => {
    // On pourrait ici lancer les migrations si besoin
  });

  beforeEach(async () => {
    // Désactiver les contraintes FK MySQL
    await db.raw('SET FOREIGN_KEY_CHECKS = 0');
    
    // Vider les tables dans l'ordre inverse des dépendances
    await db('orders').truncate();
    await db('users').truncate();
    await db('order_items').truncate();

    // Réactiver les contraintes FK
    await db.raw('SET FOREIGN_KEY_CHECKS = 1');
  });

  afterAll(async () => {
    await db.destroy(); // fermer la connexion à la BDD
  });

  test('La table users est bien vide après nettoyage', async () => {
    const users = await db('users').select();
    expect(users).toHaveLength(0);
  });

  test('La table orders est bien vide après nettoyage', async () => {
    const orders = await db('orders').select();
    expect(orders).toHaveLength(0);
  });

    test('Créer un utilisateur', async () => {
    const [userId] = await db('users').insert({
      username: 'testuser',
      password: 'password123',
      credit: 100,
    });
    expect(userId).toBeDefined();

    const user = await db('users').where({ id: userId }).first();
    expect(user.username).toBe('testuser');
    expect(user.credit).toBe(100);
  });

  test('Lire un utilisateur existant', async () => {
    const [userId] = await db('users').insert({
      username: 'reader',
      password: 'pass',
      credit: 50,
    });

    const user = await db('users').where({ id: userId }).first();
    expect(user).toMatchObject({ username: 'reader', credit: 50 });
  });

  test('Mettre à jour le crédit utilisateur', async () => {
    const [userId] = await db('users').insert({
      username: 'updater',
      password: 'pass',
      credit: 50,
    });

    const affectedRows = await db('users')
      .where({ id: userId })
      .update({ credit: 80 });

    expect(affectedRows).toBe(1);

    const updatedUser = await db('users').where({ id: userId }).first();
    expect(updatedUser.credit).toBe(80);
  });

  test('Supprimer un utilisateur', async () => {
    const [userId] = await db('users').insert({
      username: 'deleter',
      password: 'pass',
      credit: 50,
    });

    const deletedRows = await db('users').where({ id: userId }).del();
    expect(deletedRows).toBe(1);

    const user = await db('users').where({ id: userId }).first();
    expect(user).toBeUndefined();
  });

test('Créer une commande avec ses items liée à un utilisateur', async () => {
  const [userId] = await db('users').insert({
    username: 'orderuser',
    password: 'pass',
    credit: 100,
  });

  // Création de la commande dans orders
  const [orderId] = await db('orders').insert({
    userId,
    total: 5.5,
    createdAt: new Date(),
  });

  // Création des items liés à la commande dans order_items
  const items = [
    { orderId, name: 'Latte', price: 3.5 },
    { orderId, name: 'Espresso', price: 2.0 },
  ];
  await db('order_items').insert(items);

  // Vérifications
  const order = await db('orders').where({ id: orderId }).first();
  expect(order.userId).toBe(userId);
  expect(parseFloat(order.total)).toBeCloseTo(5.5);

  const orderItems = await db('order_items').where({ orderId });
  expect(orderItems).toHaveLength(2);
  expect(orderItems[0].name).toBe('Latte');
  expect(parseFloat(orderItems[0].price)).toBeCloseTo(3.5);
  expect(orderItems[1].name).toBe('Espresso');
  expect(parseFloat(orderItems[1].price)).toBeCloseTo(2.0);
});

test('Lire toutes les commandes avec items d’un utilisateur', async () => {
  const [userId] = await db('users').insert({
    username: 'multiorder',
    password: 'pass',
    credit: 100,
  });

  // Insertion de deux commandes
  const [orderId1] = await db('orders').insert({
    userId,
    total: 3.5,
    createdAt: new Date(),
  });
  const [orderId2] = await db('orders').insert({
    userId,
    total: 2.0,
    createdAt: new Date(),
  });

  // Insertion des items correspondants
  await db('order_items').insert([
    { orderId: orderId1, name: 'Latte', price: 3.5 },
    { orderId: orderId2, name: 'Espresso', price: 2.0 },
  ]);

  // Récupérer toutes les commandes de l'utilisateur
  const orders = await db('orders').where({ userId });

  expect(orders).toHaveLength(2);

  // Pour chaque commande, on récupère ses items
  for (const order of orders) {
    const items = await db('order_items').where({ orderId: order.id });
    expect(items.length).toBeGreaterThan(0);
    // On peut tester un peu plus en détail selon le total par exemple
  }
});

});
