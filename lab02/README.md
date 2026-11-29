# 953261 Lab 2 — Kad Café (Modern JavaScript)

| | |
|---|---|
| **Name** | Sukonpat Paowan |
| **Nickname** | Folk |
| **Student ID** | 692115041 |
| **Section** | 701 |

## How to run

```bash
cd lab02
npm run warmup   # Part B
npm test         # Part C
npm start        # Part D — the daily report
```

## My own function (Part D)

`itemsWithTag(menu, tag)` returns the names of all menu items that have a given tag, for example "spicy". It uses `filter` (keep items whose tags include the tag) and `map` (turn the items into their names).

## What I learned today

I use `map` when I want to change every item in an array into something else, like turning orders into totals. I use `filter` to keep only the items that match a condition, `find` to get one item (like a menu item by id), and `reduce` to combine many values into one, like adding up all the totals.

## AI-use statement

I used Claude to help me understand the lab sheet, find why my tests failed (wrong menu data), fix the console.log error in app.js, and explain about code that i dont get it.