# My Kanban

A Kanban board built from scratch with vanilla JavaScript, HTML and CSS — no frameworks, no libraries.

**Live demo:** https://soodehh.github.io/my-kanban/

![My Kanban screenshot](screenshots/kanban.png)

## Features

- Add new tasks to the **To do** column
- **Drag and drop** cards between To do, Doing and Done
- **Move cards with ← → buttons** (works with touch and keyboard)
- **Edit in place:** double-click a card, then press Enter or click outside to save
- Delete cards
- Everything is saved in **localStorage**, so the board stays after a refresh
- Responsive layout: columns stack on small screens

## Built with

- **HTML:** semantic markup, accessible labels (`aria-label`)
- **CSS:** Grid, Flexbox, custom properties, BEM naming
- **JavaScript:** DOM, events, HTML Drag and Drop API, localStorage

## How it works

Each card is a plain object: `{ id, title, status }`.
Every action (add, move, edit, delete) updates the `tasks` array, saves it to localStorage and renders the board again. The page is always drawn from the data.

The column order is read from the HTML, so a new column added there works with the move buttons without changing the JavaScript.

## Run locally

Clone the repo and open `index.html` with a local server (for example the Live Server extension in VS Code).
