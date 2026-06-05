-- ===========================
-- DATABASE CREATION
-- ===========================
CREATE DATABASE IF NOT EXISTS sms;
USE sms;

-- ===========================
-- USERS TABLE
-- ===========================
CREATE TABLE IF NOT EXISTS Users (
    UserID INT AUTO_INCREMENT PRIMARY KEY,
    Username VARCHAR(50) NOT NULL UNIQUE,
    Password VARCHAR(255) NOT NULL
);

-- ===========================
-- STOCK IN TABLE
-- ===========================
CREATE TABLE IF NOT EXISTS StockIn (
    StockInID INT AUTO_INCREMENT PRIMARY KEY,
    UserID INT NOT NULL,
    ItemName VARCHAR(100) NOT NULL,
    Description TEXT,
    QuantityIn INT NOT NULL,
    TotalQuantityIn INT NOT NULL,
    SupplierName VARCHAR(100),
    StockInDate DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (UserID) REFERENCES Users(UserID) ON DELETE CASCADE
);

-- ===========================
-- STOCK OUT TABLE
-- ===========================
CREATE TABLE IF NOT EXISTS StockOut (
    StockOutID INT AUTO_INCREMENT PRIMARY KEY,
    StockInID INT NOT NULL,
    UserID INT NOT NULL,
    QuantityOut INT NOT NULL,
    TotalQuantityOut INT NOT NULL,
    StockOutDate DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (StockInID) REFERENCES StockIn(StockInID) ON DELETE CASCADE,
    FOREIGN KEY (UserID) REFERENCES Users(UserID) ON DELETE CASCADE
);

-- ===========================
-- SAMPLE DATA (OPTIONAL)
-- ===========================
-- Insert sample users
INSERT INTO Users (Username, Password) VALUES 
('admin', '$2a$10$hashedpasswordexample1'), 
('user1', '$2a$10$hashedpasswordexample2');

-- Insert sample stock in
INSERT INTO StockIn (UserID, ItemName, Description, QuantityIn, TotalQuantityIn, SupplierName)
VALUES 
(1, 'Laptop', 'Dell Inspiron', 10, 10, 'TechSupplier'),
(2, 'Mouse', 'Logitech Wireless', 50, 50, 'MouseSupplier');

-- Insert sample stock out
INSERT INTO StockOut (StockInID, UserID, QuantityOut, TotalQuantityOut)
VALUES
(1, 2, 2, 8),
(2, 1, 5, 45);