# ☕ PtitKawa — Partie 5 : Tests integration Base de données

## 📚 Contexte

Dans ce TP, vous allez manipuler une base de données MySQL représentant un système simple de gestion de café, avec des utilisateurs, des commandes (`orders`) et des articles de commande (`order_items`).

Vous utiliserez **Knex.js** pour interagir avec la base, et **Jest** pour écrire des tests automatisés qui vérifient que vos opérations CRUD fonctionnent correctement.

L’objectif est de bien comprendre comment :

- nettoyer les données avant chaque test (pour éviter les conflits)
- insérer, lire, modifier, supprimer des données en base
- tester les relations entre tables (ex : commandes liées aux utilisateurs, items liés aux commandes)

---

## 🏗️ Structure des tables

- `users` : utilisateurs du café (`id`, `username`, `password`, `credit`)
- `orders` : commandes passées par les utilisateurs (`id`, `userId`, `total`, `createdAt`)
- `order_items` : articles de chaque commande (`id`, `orderId`, `name`, `price`)

La relation entre `orders` et `users` est définie par `userId`.  
Chaque commande peut avoir plusieurs `order_items` liés par `orderId`.

---

## ⚙️ Ce que fait le fichier `tests/integration/db/db.test.js`

### Setup

- Avant chaque test (`beforeEach`), on **vide les tables** (`order_items`, `orders`, `users`) dans le bon ordre, en désactivant temporairement les contraintes FK, pour repartir d’une base propre.

- Après tous les tests, on ferme la connexion à la base (`afterAll`).

### Tests réalisés

- ✔️ Vérifier que les tables sont vides après nettoyage (ex : `users` vide).
- ✔️ Insérer un utilisateur, vérifier qu’il existe et que ses champs sont corrects.
- ✔️ Lire un utilisateur existant.
- ✔️ Mettre à jour le crédit d’un utilisateur.
- ✔️ Supprimer un utilisateur.
- ✔️ Créer une commande liée à un utilisateur, insérer ses items, et vérifier la cohérence des données.
- ✔️ Lire toutes les commandes et leurs items d’un utilisateur.

---

## 📝 Avant de commencer

### Création d’une base de test MySQL

Pour isoler vos tests, créez une base dédiée, par exemple `ptitkawa_test` :
Un fichier `init_test.sql`vous est fourni

### Configuration de l’environnement de test

Créez un fichier .env.test à la racine de votre projet avec les variables de connexion à la base du projet :

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=VOTREMOTDEPASSEACHANGERHEIN!
DB_NAME=ptitkawa_test
```

## 🚦 Comment avancer sur ce TP

### Lisez bien les tests existants

Les tests contiennent des commentaires `//TODO` où vous devez compléter les assertions ou actions manquantes.

Exemple pour vider une table :

```js
//TODO : Vider la table orders
await db('orders').truncate();
```

Ou pour vérifier un champ :
```js
//TODO : Vérifier que l'utilisateur a bien été créé avec valeur
expect(user.username).toBe('value');
```

## Conseils pratiques

Pour les assertions sur les colonnes DECIMAL, convertissez la valeur en nombre avec `parseFloat()` avant d’utiliser `.toBeCloseTo()`.
Exemple
```js
expect(parseFloat(order.total)).toBeCloseTo(5.5);
```

Respectez l’ordre de nettoyage des tables dans beforeEach : d’abord désactivation des contraintes FK, vider order_items, puis orders, puis users, puis réactivation des contraintes.

Lancez vos tests fréquemment en ciblant uniquement ce fichier :

```bash
npx jest tests/integration/db/db.test.js
```

Ne modifiez pas la structure des tables. Concentrez-vous sur la logique CRUD et les assertions dans les tests.
