# Etch-a-Sketch

A minimal browser-based drawing app created for The Odin Project Foundations course. The app demonstrates DOM manipulation, event handling, and dynamic grid creation using JavaScript.

## Table of Contents
- [Features](#features)
- [How to Run](#how-to-run)
- [Project Structure](#project-structure)
- [How It Works](#how-it-works)
- [What I Learned](#what-i-learned)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Features
- Draw by hovering over grid cells (mouse or touch)
- Dynamic grid resizing (e.g. 16×16 up to 64×64)
- Color modes: single color and rainbow mode
- Clear / reset canvas
- Smooth and responsive interaction

## How to Run
1. Clone the repo or download the files.
2. Open `index.html` in a browser (double-click or use Live Server).

Quick local test using Python's simple HTTP server:

```bash
# from the project root
python3 -m http.server 8000
# then visit http://localhost:8000 in your browser
```

## Project Structure
```
etch-a-sketch/
├── index.html
├── style.css
└── script.js
```

## How It Works
- A grid is generated dynamically by JavaScript when the page loads or when the user changes the grid size.
- Each grid cell listens for hover (or touch) events.
- When a cell is hovered, its background color changes according to the selected color mode.
- Controls allow changing grid size and resetting the board.

## What I Learned
- DOM creation and manipulation
- Event listeners and event delegation
- Handling user input and form controls
- Working with loops and dynamic layouts

## Author
Roy Cruz — Aspiring Web Developer (focused on UI/UX and frontend development)

## Acknowledgments
This project is part of The Odin Project Foundations Course.

---