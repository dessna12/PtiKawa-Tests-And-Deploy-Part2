-- Initialisation de la base de données pour l'application PtitKawa
CREATE DATABASE IF NOT EXISTS ptitkawa_test;
USE ptitkawa_test;

-- Supprimer les tables si elles existent déjà (ordre important à cause des contraintes)
DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS users;

-- Table users
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) NOT NULL,
    password VARCHAR(255) NOT NULL,
    credit INT NOT NULL DEFAULT 0
);

-- Table orders
CREATE TABLE orders (
    id INT PRIMARY KEY AUTO_INCREMENT,
    userId INT NOT NULL,
    total DECIMAL(10, 2) NOT NULL,
    createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);

-- Table order_items
CREATE TABLE order_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    orderId INT NOT NULL,
    name VARCHAR(50) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (orderId) REFERENCES orders(id) ON DELETE CASCADE
);

-- Seed data users
INSERT INTO users (username, password, credit) VALUES
('alice', 'secret123', 223),
('bob', 'coffeelover', 5),
('charlie', 'espresso4life', 20);

-- Seed data orders
INSERT INTO orders (userId, total, createdAt) VALUES
(3, 5.5, '2025-07-25 10:35:00'),
(1, 3.0, '2025-07-25 11:00:00'),
(2, 4.5, '2025-07-25 11:15:00'),
(1, 2.0, '2025-07-25 11:30:00');

-- Seed data order_items
-- orderId 1 (userId 3)
INSERT INTO order_items (orderId, name, price) VALUES
(1, 'Latte', 3.5),
(1, 'Espresso', 2.0);

-- orderId 2 (userId 1)
INSERT INTO order_items (orderId, name, price) VALUES
(2, 'Latte', 3.0);

-- orderId 3 (userId 2)
INSERT INTO order_items (orderId, name, price) VALUES
(3, 'Cappuccino', 4.5);

-- orderId 4 (userId 1)
INSERT INTO order_items (orderId, name, price) VALUES
(4, 'Espresso', 2.0);
