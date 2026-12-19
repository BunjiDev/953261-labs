# 953261 Lab 4 — Kad Café Server (Node.js + Express 5)

| | |
|---|---|
| **Name** | Sukonpat Paowan |
| **Nickname** | Folk |
| **Student ID** | 692115041 |
| **Section** | 701 |

## How to run

```bash
cd lab04
npm install      # once, after git clone: downloads Express into node_modules
npm run warmup   # Part B
npm test         # Part C (and Task 8)
npm start        # http://localhost:3000   (stop with Ctrl + C)
```

## My API

| Request | Answer |
|---|---|
| `GET /api/shop` | 200, the shop |
| `GET /api/shop` | 200, the shop |
| `GET /api/menu` | 200, all 9 menu items |
| `GET /api/menu?category=drink` | 200, only items in that category |
| `GET /api/menu/F01` | 200, one item. If id not found, 404 with error |
| `POST /api/orders` | 201, order is saved. If itemId or qty is wrong, 400 with error |
| `GET /api/orders` | 200, all orders (empty at the start) |
| `DELETE /api/orders/1` | 204, order is deleted (no body). If id not found, 404 with error |
| any other `/api/...` | 404, error "No route" |

## Screenshot

![My Kad Café order page](image.png)

## What I learned today

400 means the user sent wrong data, like a wrong item id or a wrong qty. 
404 means the thing is not found, like a menu id that does not exist. 
My orders are gone after restart because they are saved only in memory (the orders array), so when the server restarts the array is empty again.

## AI-use statement

Gemini some structure and guiding.
