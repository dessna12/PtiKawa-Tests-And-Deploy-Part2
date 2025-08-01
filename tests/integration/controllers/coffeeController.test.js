const request = require('supertest');
const app = require('../../../src/app.js');

// Jeton de test pour simuler un utilisateur connecté
const validToken = 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiaWF0IjoxNzU0MDQxNTcyLCJleHAiOjE3NTQwNDUxNzJ9.Da_pfaP35eYYVS9LaxZKF2_YeGvmQOy_HU3N0b7vuGw';

describe('☕ Tests d’intégration API Café', () => {

  // ----------------------
  // 1️⃣ TESTER POST /orders
  // ----------------------
  describe('POST /orders', () => {
    it('devrait créer une commande valide et retourner 201', async () => {
      const orderData = {
        items: [
          {
            name: 'Latte',
            price: 3.5
          }
        ]
      };

      //TODO 1 : Créer une variable res qui appelle de manière asyncrone le request(app) puis la route post / orders avec un header Authorization

      // TODO 2 : Envoyez votre orderData avec .send()

      // TODO 3 : Vérifiez que le statut HTTP est 201

      // TODO 4 : Vérifiez que la réponse contient bien un id de commande
    });

    it('devrait retourner 400 pour une commande invalide', async () => {
      // TODO 5 : Créez un invalidOrderData qui ne correspond pas au schéma attendu

      const res = await request(app)
        .post('/orders')
        .set('Authorization', validToken)
        .send(invalidOrderData);

      // TODO 6 : Vérifiez que le statut HTTP est 400

      // TODO 7 : Vérifiez que la réponse contient bien une propriété "error"
    });
  });

  // ----------------------
  // 2️⃣ TESTER GET /orders
  // ----------------------
  describe('GET /orders', () => {
    it('devrait retourner la liste des commandes de l’utilisateur', async () => {
      const res = await request(app)
        .get('/orders')
        .set('Authorization', validToken);

      // TODO 8 : Vérifiez que le statut HTTP est 200

      // TODO 9 : Vérifiez que la réponse est bien un tableau (Array.isArray)
    });
  });

  // ------------------------------
  // 3️⃣ TESTER POST /credit/recharge
  // ------------------------------
  describe('POST /credit/recharge', () => {
    it('devrait recharger le crédit avec un montant valide', async () => {
      // TODO 10 : Choisissez un montant de recharge (positif)
      
      const res = await request(app)
        .post('/credit/recharge')
        .set('Authorization', validToken)
        .send({ amount }); // Remplacez "amount" par votre variable

      // TODO 11 : Vérifiez que le statut HTTP est 200

      // TODO 12 : Vérifiez que la réponse contient bien "credit" et que c’est un nombre
    });

    it('devrait retourner 400 pour un montant invalide', async () => {
      const res = await request(app)
        .post('/credit/recharge')
        .set('Authorization', validToken)
        .send({ amount: -10 });

      // TODO 13 : Vérifiez que le statut HTTP est 400
      // TODO 14 : Vérifiez que la réponse contient bien une propriété "error"
    });
  });

  // ----------------------
  // BONUS : Tests Auth
  // ----------------------
  // Idées de tests supplémentaires :
  //
  // 1. Tester qu’une route protégée sans token retourne bien 401
  // 2. Tester le login avec des identifiants valides et invalides
  // 3. Vérifier que le token retourné par le login fonctionne pour /orders
  //
  // TODO BONUS : Créez un describe('AuthController') avec ces cas si vous avez le temps
});
