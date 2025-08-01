# ✅ Plan de tests — Application PtiKawa

Structure des tests : par **type** (unit, integration, e2e)

---

## 📋 Table de planification

| Fonction / Endpoint         | Type de test     | Entrées principales                      | Résultat attendu                          | Cas limites à tester                           |
|-----------------------------|------------------|-------------------------------------------|--------------------------------------------|------------------------------------------------|
| `calculateOrderPrice()`     | Unitaire 🧪       | Liste de produits avec prix               | Total correct                              | Aucun produit, prix négatif, article gratuit   |
| `getUserById(id)`           | Unitaire 🧪       | ID existant/non-existant                  | Renvoie le bon user ou null                | ID invalide, user inexistant                   |
| `rechargeCredit(userId, amount)` | Intégration 🔁 | Utilisateur + montant                     | Crédit mis à jour, persistance fichier     | Montant négatif, user introuvable              |
| `POST /auth/register`       | Intégration 🔁    | JSON { email, password }                  | 201 Created + user JSON                    | Email déjà utilisé, password vide              |
| `POST /auth/login`          | Intégration 🔁    | JSON { email, password }                  | 200 OK + token                             | Mauvais mot de passe, user inconnu             |
| `POST /orders`              | End-to-End ✅     | Auth token + commande JSON                | 201 Created + JSON                         | Token invalide, commande vide, stock négatif   |
| `GET /users/me`             | End-to-End ✅     | Token JWT                                 | Profil utilisateur                         | Token expiré ou absent                         |
| `GET /products`             | End-to-End ✅     | -                                         | Liste de produits                          | Aucun produit existant                         |
| `POST /credit/recharge`     | End-to-End ✅     | Token + body { amount }                   | Crédit augmenté                            | Montant nul, token manquant                    |

---

## 📂 Organisation des fichiers de test

```bash 
tests/
├── unit/
│ ├── services/
│ │ └── orderService.test.js # Test de calculateOrderPrice()
│ └── models/
│ └── userModel.test.js # Test de getUserById()
├── integration/
│ ├── controllers/
│ │ ├── creditController.test.js # rechargeCredit
│ │ └── authController.test.js # login & register
├── e2e/
│ ├── auth.e2e.test.js # login, register, /me
│ ├── orders.e2e.test.js # POST /orders
│ └── credit.e2e.test.js # POST /credit/recharge
```

## 📋 Fiche complète des cas de test
### ⚙️ Fonction : `calculateOrderPrice(products)`

| ID      | Description du test                            | Pré-conditions  | Entrées                                                | Étapes                                      | Résultat attendu         |
|---------|-------------------------------------------------|------------------|--------------------------------------------------------|----------------------------------------------|--------------------------|
| TC-001  | Calcule le total pour 2 produits                | -                | `[{name: "Latte", price: 3}, {name: "Espresso", price: 2}]` | Appeler la fonction                          | Retourne `5`             |
| TC-002  | Gère une liste vide                             | -                | `[]`                                                   | Appeler la fonction                          | Retourne `0`             |
| TC-003  | Ignore les produits à prix négatif              | -                | `[{name: "Bug", price: -5}]`                           | Appeler la fonction                          | Retourne `0`             |
| TC-004  | Accepte les produits à prix 0                   | -                | `[{name: "Offre", price: 0}]`                          | Appeler la fonction                          | Retourne `0`             |

---

### 🧑 Fonction : `getUserById(id)`

| ID      | Description du test                            | Pré-conditions           | Entrées             | Étapes                         | Résultat attendu                 |
|---------|-------------------------------------------------|---------------------------|---------------------|----------------------------------|----------------------------------|
| TC-005  | Trouve un utilisateur existant par son ID       | `users.json` contient ID 1 | `1`                 | Appeler la fonction             | Renvoie l’objet utilisateur      |
| TC-006  | Retourne null si l'utilisateur n'existe pas     | -                         | `999`               | Appeler la fonction             | Renvoie `null`                   |
| TC-007  | Gère un ID non numérique                        | -                         | `"abc"`             | Appeler la fonction             | Renvoie `null` ou erreur contrôlée |

---

### 💳 Fonction : `rechargeCredit(userId, amount)`

| ID      | Description du test                            | Pré-conditions             | Entrées                        | Étapes                                       | Résultat attendu                       |
|---------|-------------------------------------------------|-----------------------------|--------------------------------|-----------------------------------------------|----------------------------------------|
| TC-008  | Recharge le crédit d’un utilisateur existant    | Utilisateur dans `users.json` | `1, 10`                        | Appeler la fonction                          | Crédit mis à jour dans le fichier      |
| TC-009  | Refuse une recharge négative                    | -                           | `1, -5`                        | Appeler la fonction                          | Erreur ou rejet                        |
| TC-010  | Gère un utilisateur inexistant                  | -                           | `999, 10`                      | Appeler la fonction                          | Erreur ou retour `false`               |

---

### 🔐 Route : `POST /auth/register`

| ID      | Description du test                            | Pré-conditions             | Corps de requête                   | Étapes                         | Résultat attendu                   |
|---------|-------------------------------------------------|-----------------------------|------------------------------------|----------------------------------|------------------------------------|
| TC-011  | Enregistre un nouvel utilisateur                | Email non utilisé           | `{ email: "test@mail.com", password: "123" }` | POST sur `/auth/register`       | 201 + user JSON                    |
| TC-012  | Refuse un email déjà enregistré                 | Email déjà en base          | `{ email: "admin@mail.com", password: "123" }` | POST sur `/auth/register`       | 400 + message d'erreur             |
| TC-013  | Refuse un mot de passe vide                     | -                           | `{ email: "x@mail.com", password: "" }`       | POST sur `/auth/register`       | 400 + message d’erreur             |

---

### 🔐 Route : `POST /auth/login`

| ID      | Description du test                            | Pré-conditions             | Corps de requête                   | Étapes                         | Résultat attendu                   |
|---------|-------------------------------------------------|-----------------------------|------------------------------------|----------------------------------|------------------------------------|
| TC-014  | Authentifie un utilisateur avec bon mdp         | Utilisateur existant        | `{ email: "admin@mail.com", password: "admin" }` | POST sur `/auth/login`         | 200 + token JWT                    |
| TC-015  | Refuse un mot de passe incorrect                | -                           | `{ email: "admin@mail.com", password: "wrong" }` | POST sur `/auth/login`         | 401 Unauthorized                   |
| TC-016  | Refuse un email inconnu                         | -                           | `{ email: "ghost@mail.com", password: "123" }`   | POST sur `/auth/login`         | 401 Unauthorized                   |

---

### ☕ Route : `POST /orders`

| ID      | Description du test                            | Pré-conditions                  | Corps de requête + token        | Étapes                         | Résultat attendu                   |
|---------|-------------------------------------------------|----------------------------------|----------------------------------|----------------------------------|------------------------------------|
| TC-017  | Crée une commande valide                        | Authentifié, produits OK         | `{ items: [...] }` + token      | POST sur `/orders`              | 201 Created + JSON                 |
| TC-018  | Refuse une commande sans token                  | -                                | `{ items: [...] }`              | POST sur `/orders`              | 401 Unauthorized                   |
| TC-019  | Refuse une commande vide                        | Authentifié                      | `{ items: [] }` + token         | POST sur `/orders`              | 400 Bad Request                    |

---

### 👤 Route : `GET /users/me`

| ID      | Description du test                            | Pré-conditions             | Header                          | Étapes                         | Résultat attendu                   |
|---------|-------------------------------------------------|-----------------------------|----------------------------------|----------------------------------|------------------------------------|
| TC-020  | Retourne les infos du user connecté             | Authentifié                 | `Authorization: Bearer token`   | GET `/users/me`                 | 200 + infos utilisateur            |
| TC-021  | Refuse l’accès sans token                       | -                           | -                                | GET `/users/me`                 | 401 Unauthorized                   |

---

### 💰 Route : `POST /credit/recharge`

| ID      | Description du test                            | Pré-conditions             | Corps + header                   | Étapes                         | Résultat attendu                   |
|---------|-------------------------------------------------|-----------------------------|----------------------------------|----------------------------------|------------------------------------|
| TC-022  | Recharge le crédit de l'utilisateur             | Authentifié                 | `{ amount: 10 }` + token         | POST `/credit/recharge`         | 200 OK + crédit mis à jour         |
| TC-023  | Refuse un montant nul                           | -                           | `{ amount: 0 }` + token          | POST `/credit/recharge`         | 400 Bad Request                    |
| TC-024  | Refuse sans token                               | -                           | `{ amount: 10 }`                 | POST `/credit/recharge`         | 401 Unauthorized                   |

---

🧪 **Total de cas de test : 24**

