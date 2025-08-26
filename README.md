# ☕ PtitKawa — Partie 4 : Tests integration API

Dans ce TP, vous allez apprendre à :

1. Écrire des **tests d’intégration** pour vos routes Express.
2. Vérifier que les réponses HTTP et le contenu JSON sont corrects.
3. Tester les routes protégées par un **token JWT**.
4. (Bonus) Tester votre **authController**.

---

## 🎯 Objectif du TP

Vous devez compléter les **TODO** du fichier de test pour :

- Tester **POST /orders** :
  - ✅ Cas valide : création de commande → doit retourner **201** et un **id**
  - ❌ Cas invalide : commande incorrecte → doit retourner **400** et un **error**

- Tester **GET /orders** :
  - ✅ Vérifier que la route retourne **200** et un **tableau**

- Tester **POST /credit/recharge** :
  - ✅ Cas valide : recharge de crédit → doit retourner **200** et une propriété **credit**
  - ❌ Cas invalide : montant négatif → doit retourner **400** et un **error**

---

## 📝 Étapes à suivre

1. **Renommez votre .env.example en .env** et compléter le SECRET_TOKEN de votre choix.

2. Lancer l'application avec `npm run start`

3. Générer un token en suivant les routes /login et en complétant d'un utilisateur déjà présent 

```json
{ 
    "username" : "alice",
    "passord" : "secret123"
}
```

4. Remplacer le token par un valide dans `coffeeController.test.js` après Bearer. Attention à chaque fois que vous redémarrez l'application il faudra regénérer un token. 


5. **Complétez les TODO** dans l’ordre :

- `TODO 1 → 4` : POST `/orders` valide
- `TODO 5 → 7` : POST `/orders` invalide
- `TODO 8 → 9` : GET `/orders`
- `TODO 10 → 12` : POST `/credit/recharge` valide
- `TODO 13 → 14` : POST `/credit/recharge` invalide

6. **Exécutez vos tests** :

```bash
npm test
```

## 💡 Conseils

- request(app).post('/orders') permet d’appeler directement l’API dans vos tests sans lancer le serveur.

- Pour envoyer un token, utilisez :
  ```js
  .set('Authorization', validToken)
  ```

- Pour envoyer un body JSON, utilisez :
  ```js 
  .send(orderData)
  ```

- Pour vérifier le contenu d’une réponse :
  ```
  expect(res.statusCode).toBe(201);
  expect(res.body).toHaveProperty('id');
  ```

## ⭐ Bonus : Tester l’AuthController

Si vous avez fini avant la fin du TP, créez un fichier tests/integration/authController.test.js et testez :

- POST /auth/login avec des identifiants valides → doit retourner un token

- POST /auth/login avec des identifiants invalides → doit retourner 401 ou 400

- Accédez à /orders sans token → doit retourner 401