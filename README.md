# MoneyFlow PRO — Personal & Credit-Based Finance System

A full-stack finance management app built with **Node.js + Express + MongoDB**.  
Manage expenses, accounts, obligations (borrow/lend), and transfers — all from a sleek dark-mode dashboard.

---

## 📁 Project Structure

```
moneyflow/
├── server.js               ← Entry point
├── .env                    ← Environment variables
├── package.json
├── public/                 ← Frontend (served as static files)
│   ├── index.html
│   ├── style.css
│   ├── utils.js
│   ├── api.js
│   ├── ui.js
│   └── app.js
└── src/
    ├── app.js              ← Express app
    ├── config/
    │   └── db.js           ← MongoDB connection
    ├── models/
    │   ├── Account.js
    │   ├── Expense.js
    │   ├── BorrowLend.js
    │   └── Transfer.js
    ├── controllers/        ← Route handlers
    ├── routes/             ← API route definitions
    ├── services/           ← Business logic
    └── middleware/
        └── errorMiddleware.js
```

---

## ✅ Prerequisites

| Tool | Version | Install |
|------|---------|---------|
| Node.js | v18 or higher | https://nodejs.org |
| MongoDB | v6+ (Community) | https://www.mongodb.com/try/download/community |

---

## 🚀 How to Run

### Step 1 — Start MongoDB

Make sure MongoDB is running locally:

```bash
# macOS (with Homebrew)
brew services start mongodb-community

# Linux (systemd)
sudo systemctl start mongod

# Windows
net start MongoDB
```

You can verify it's running:
```bash
mongosh
```

---

### Step 2 — Install Dependencies

Navigate into the project folder and install packages:

```bash
cd moneyflow
npm install
```

---

### Step 3 — Configure Environment (optional)

The default `.env` file is pre-configured for local use:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/moneyflow
NODE_ENV=development
```

Edit `.env` if you need a different port or a remote MongoDB URI.

---

### Step 4 — Start the Server

```bash
# Production start
npm start

# Development (auto-restart on file changes)
npm run dev
```

---

### Step 5 — Open in Browser

Visit: **http://localhost:5000**

The frontend is served directly from the backend. No separate React build step needed.

---

## 🎯 Features

| Module | What it does |
|--------|-------------|
| **Dashboard** | Financial vitals, charts, recent activity |
| **Expenses** | Add/delete expenses, auto-deducts from account balance |
| **Accounts** | Multiple accounts (Bank, Cash, Digital Wallet, Credit) |
| **Obligations** | Borrow/lend with partial payment tracking and progress bars |
| **Transfers** | Move money between your accounts |

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard/summary` | Financial summary |
| GET | `/api/dashboard/categories` | Category breakdown |
| GET/POST | `/api/accounts` | List / Create account |
| DELETE | `/api/accounts/:id` | Delete account |
| GET/POST | `/api/expenses` | List / Add expense |
| PUT/DELETE | `/api/expenses/:id` | Update / Delete expense |
| GET/POST | `/api/borrow-lend` | List / Add obligation |
| POST | `/api/borrow-lend/:id/pay` | Record payment against obligation |
| GET/POST | `/api/transfers` | List / Create transfer |

---

## 🛠️ Troubleshooting

**"MongoDB connection error"**  
→ Make sure MongoDB is running (`mongod` process active).

**Port 5000 already in use**  
→ Change `PORT=5001` in `.env`.

**Blank page / fetch error**  
→ Ensure you're visiting `http://localhost:5000` (not opening `index.html` directly).
