// server.js
const express = require("express");
const mysql = require("mysql2");
const bcrypt = require("bcryptjs");
const session = require("express-session");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors({
    origin: "http://localhost:5173", // your frontend URL
    credentials: true
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(session({
    secret: "store_secret_key",
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } // set true if using HTTPS
}));

// =======================
// DATABASE CONNECTION
// =======================
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "sms"
});

db.connect(err => {
    if (err) {
        console.error("DB connection failed:", err);
        return;
    }
    console.log("Connected to MySQL database");
});

// =======================
// AUTHENTICATION ROUTES
// =======================

// Register
app.post("/api/register", async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ message: "Missing fields" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const sql = "INSERT INTO Users (Username, Password) VALUES (?, ?)";
    db.query(sql, [username, hashedPassword], (err, result) => {
        if (err) return res.status(500).json({ message: err.message });
        res.json({ message: "User registered successfully", userId: result.insertId });
    });
});

// Login
app.post("/api/login", (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ message: "Missing fields" });

    const sql = "SELECT * FROM Users WHERE Username = ?";
    db.query(sql, [username], async (err, results) => {
        if (err) return res.status(500).json({ message: err.message });
        if (results.length === 0) return res.status(401).json({ message: "User not found" });

        const user = results[0];
        const match = await bcrypt.compare(password, user.Password);
        if (!match) return res.status(401).json({ message: "Incorrect password" });

        req.session.userId = user.UserID;
        res.json({ message: "Login successful", userId: user.UserID });
    });
});

// Logout
app.post("/api/logout", (req, res) => {
    req.session.destroy(err => {
        if (err) return res.status(500).json({ message: err.message });
        res.json({ message: "Logged out successfully" });
    });
});

// Middleware to check auth
function isAuthenticated(req, res, next) {
    if (req.session.userId) return next();
    res.status(401).json({ message: "Not authenticated" });
}

// =======================
// USERS CRUD
// =======================
app.get("/api/users", isAuthenticated, (req, res) => {
    db.query("SELECT UserID, Username FROM Users", (err, results) => {
        if (err) return res.status(500).json({ message: err.message });
        res.json(results);
    });
});

app.get("/api/users/:id", isAuthenticated, (req, res) => {
    const id = req.params.id;
    db.query("SELECT UserID, Username FROM Users WHERE UserID = ?", [id], (err, results) => {
        if (err) return res.status(500).json({ message: err.message });
        res.json(results[0]);
    });
});

app.put("/api/users/:id", isAuthenticated, async (req, res) => {
    const id = req.params.id;
    const { username, password } = req.body;
    const hashedPassword = password ? await bcrypt.hash(password, 10) : undefined;

    const sql = "UPDATE Users SET Username = ?, Password = COALESCE(?, Password) WHERE UserID = ?";
    db.query(sql, [username, hashedPassword, id], (err, result) => {
        if (err) return res.status(500).json({ message: err.message });
        res.json({ message: "User updated" });
    });
});

app.delete("/api/users/:id", isAuthenticated, (req, res) => {
    const id = req.params.id;
    db.query("DELETE FROM Users WHERE UserID = ?", [id], (err, result) => {
        if (err) return res.status(500).json({ message: err.message });
        res.json({ message: "User deleted" });
    });
});

// =======================
// STOCK IN CRUD
// =======================
app.get("/api/stockin", isAuthenticated, (req, res) => {
    const sql = `
        SELECT s.StockInID, s.ItemName, s.Description, s.QuantityIn, s.TotalQuantityIn, s.SupplierName, s.StockInDate, u.Username
        FROM StockIn s
        JOIN Users u ON s.UserID = u.UserID
    `;
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ message: err.message });
        res.json(results);
    });
});

app.post("/api/stockin", isAuthenticated, (req, res) => {
    const { ItemName, Description, QuantityIn, SupplierName } = req.body;
    const UserID = req.session.userId;

    // Calculate total quantity (current total + new)
    db.query("SELECT SUM(QuantityIn) AS Total FROM StockIn WHERE ItemName = ?", [ItemName], (err, results) => {
        if (err) return res.status(500).json({ message: err.message });

        const previousTotal = results[0].Total || 0;
        const totalQuantity = previousTotal + QuantityIn;

        const sql = "INSERT INTO StockIn (UserID, ItemName, Description, QuantityIn, TotalQuantityIn, SupplierName) VALUES (?, ?, ?, ?, ?, ?)";
        db.query(sql, [UserID, ItemName, Description, QuantityIn, totalQuantity, SupplierName], (err, result) => {
            if (err) return res.status(500).json({ message: err.message });
            res.json({ message: "Stock received", StockInID: result.insertId });
        });
    });
});
// =======================
// UPDATE STOCK IN
// =======================
app.put("/api/stockin/:id", isAuthenticated, (req, res) => {

    const id = req.params.id;

    const {
        ItemName,
        Description,
        QuantityIn,
        SupplierName
    } = req.body;

    // Calculate new total quantity
    db.query(
        "SELECT SUM(QuantityIn) AS Total FROM StockIn WHERE ItemName = ? AND StockInID != ?",
        [ItemName, id],
        (err, results) => {

            if (err) {
                return res.status(500).json({
                    message: err.message
                });
            }

            const previousTotal = results[0].Total || 0;

            const newTotal =
                Number(previousTotal) +
                Number(QuantityIn);

            const sql = `
                UPDATE StockIn
                SET
                    ItemName = ?,
                    Description = ?,
                    QuantityIn = ?,
                    TotalQuantityIn = ?,
                    SupplierName = ?
                WHERE StockInID = ?
            `;

            db.query(
                sql,
                [
                    ItemName,
                    Description,
                    QuantityIn,
                    newTotal,
                    SupplierName,
                    id
                ],
                (err, result) => {

                    if (err) {
                        return res.status(500).json({
                            message: err.message
                        });
                    }

                    res.json({
                        message:
                            "Stock updated successfully"
                    });
                }
            );
        }
    );
});


// =======================
// DELETE STOCK IN
// =======================
app.delete("/api/stockin/:id", isAuthenticated, (req, res) => {

    const id = req.params.id;

    db.query(
        "DELETE FROM StockIn WHERE StockInID = ?",
        [id],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: err.message
                });
            }

            res.json({
                message:
                    "Stock deleted successfully"
            });
        }
    );
});

// =======================
// STOCK OUT CRUD
// =======================
app.get("/api/stockout", isAuthenticated, (req, res) => {
    const sql = `
        SELECT so.StockOutID, so.StockInID, so.QuantityOut, so.TotalQuantityOut, so.StockOutDate, u.Username, si.ItemName
        FROM StockOut so
        JOIN Users u ON so.UserID = u.UserID
        JOIN StockIn si ON so.StockInID = si.StockInID
    `;
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ message: err.message });
        res.json(results);
    });
});

app.post("/api/stockout", isAuthenticated, (req, res) => {
    const { StockInID, QuantityOut } = req.body;
    const UserID = req.session.userId;

    // Get current total quantity
    db.query("SELECT TotalQuantityIn FROM StockIn WHERE StockInID = ?", [StockInID], (err, results) => {
        if (err) return res.status(500).json({ message: err.message });
        if (results.length === 0) return res.status(404).json({ message: "StockIn not found" });

        const currentTotal = results[0].TotalQuantityIn;
        if (QuantityOut > currentTotal) return res.status(400).json({ message: "Not enough stock" });

        const remaining = currentTotal - QuantityOut;

        const sql = "INSERT INTO StockOut (StockInID, UserID, QuantityOut, TotalQuantityOut) VALUES (?, ?, ?, ?)";
        db.query(sql, [StockInID, UserID, QuantityOut, remaining], (err, result) => {
            if (err) return res.status(500).json({ message: err.message });
            res.json({ message: "Stock issued", StockOutID: result.insertId });
        });
    });
});
// =======================
// UPDATE STOCK OUT
// =======================
app.put("/api/stockout/:id", isAuthenticated, (req, res) => {

    const id = req.params.id;

    const {
        StockInID,
        QuantityOut
    } = req.body;

    // Get available stock
    db.query(
        "SELECT TotalQuantityIn FROM StockIn WHERE StockInID = ?",
        [StockInID],
        (err, results) => {

            if (err) {
                return res.status(500).json({
                    message: err.message
                });
            }

            if (results.length === 0) {
                return res.status(404).json({
                    message: "Stock not found"
                });
            }

            const totalStock =
                results[0].TotalQuantityIn;

            // Check quantity
            if (Number(QuantityOut) > totalStock) {
                return res.status(400).json({
                    message: "Not enough stock available"
                });
            }

            const remaining =
                totalStock - Number(QuantityOut);

            const sql = `
                UPDATE StockOut
                SET
                    StockInID = ?,
                    QuantityOut = ?,
                    TotalQuantityOut = ?
                WHERE StockOutID = ?
            `;

            db.query(
                sql,
                [
                    StockInID,
                    QuantityOut,
                    remaining,
                    id
                ],
                (err, result) => {

                    if (err) {
                        return res.status(500).json({
                            message: err.message
                        });
                    }

                    res.json({
                        message:
                            "Stock out updated successfully"
                    });
                }
            );
        }
    );
});


// =======================
// DELETE STOCK OUT
// =======================
app.delete("/api/stockout/:id", isAuthenticated, (req, res) => {

    const id = req.params.id;

    db.query(
        "DELETE FROM StockOut WHERE StockOutID = ?",
        [id],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: err.message
                });
            }

            res.json({
                message:
                    "Stock out deleted successfully"
            });
        }
    );
});
// =======================
// DAILY STOCK STATUS REPORT
// =======================
app.get("/api/report/daily", isAuthenticated, (req, res) => {
    const sql = `
        SELECT 
            si.ItemName,
            IFNULL(SUM(si.QuantityIn),0) AS TotalReceived,
            IFNULL(SUM(so.QuantityOut),0) AS TotalIssued,
            (IFNULL(SUM(si.QuantityIn),0) - IFNULL(SUM(so.QuantityOut),0)) AS RemainingStock
        FROM StockIn si
        LEFT JOIN StockOut so ON si.StockInID = so.StockInID
        GROUP BY si.ItemName
        ORDER BY si.ItemName
    `;
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ message: err.message });
        res.json(results);
    });
});

// =======================
// START SERVER
// =======================
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});