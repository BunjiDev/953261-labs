# 953261 Lab 5 — Kad Café Website (EJS)

| | |
|---|---|
| **Name** | Sukonpat Paowan |
| **Nickname** | Folk |
| **Student ID** | 692115041 |
| **Section** | 701 |

## How to run

```bash
cd lab05
npm install      # once, after git clone: downloads Express and EJS into node_modules
npm test         # Tasks 1–6
npm start        # http://localhost:3000   (stop with Ctrl + C)
```

## My pages

| Address | Template | Data it gets |
|---|---|---|
| `/` | `home.ejs` | `title`, `shop` |
| `/menu` | `menu.ejs` | `title`, `items` (all menu items) |
| `/menu?category=drink` (also `food`, `dessert`) | `menu.ejs` | `title`, `items` (only that category) |
| `/menu/:id` (e.g. `/menu/F01`) | `item.ejs` | `title` (the item's name), `item` |
| `/menu/:id` with an unknown id | `404.ejs` (status 404) | `title` |
| `/about` | `about.ejs` | `title`, `shop` |
| any other address | `404.ejs` (status 404) | `title` |

## Screenshot

![My Kad Café menu page](screenshot.png)

## What I learned today


<% %> is for running normal JavaScript that show nothing.
<%= %> is for use variables safely by using spacial symbol for avoid dangerous code.
<%- %> is for showing HTML code directly by not change any symbol

We use partials because make duplicated head, header, footer or smth that duplicate to make it shorter and easier to editable.

## AI-use statement

I use AI for helping me figure out what i have done wrong and rechecking my grammar and recheck it that it working fine.
