# 🧠 Mind Mapping Studio

An interactive, browser-based visual mind-mapping application built with **React**, **Tailwind CSS**, and **SVG**. Organize ideas spatially on an infinite pan-and-zoom canvas using customizable nodes, directional connections, starter templates, and automatic `localStorage` persistence.

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=flat-square&logo=vite&logoColor=white)

---

## ✨ Features

- **Project Dashboard:** Create, rename, search, and manage saved mind maps with live SVG mini-previews.
- **Infinite Canvas:** Smooth mouse-wheel zooming, drag-to-pan navigation, toggleable dot grid, and "Fit to Screen".
- **Customizable Nodes:** Add, move, edit inline, attach notes, and customize shapes (*Rounded Card, Pill, Ellipse, Diamond*) and colors.
- **Dynamic SVG Connections:** Connect nodes with directional arrows using *Curved Bezier*, *Straight*, or *Orthogonal Step* paths.
- **Starter Templates:** Kickstart brainstorming with **Study Planner**, **SWOT Analysis**, and **Brainstorm Map** presets.
- **History & Export:** Full **Undo/Redo** stack (`Ctrl+Z` / `Ctrl+Y`), Dark Mode, automatic `localStorage` saving, and **PNG / JSON** export.

---

## 🛠️ Tech Stack

- **Frontend:** React 18 (Hooks & Custom History State)
- **Canvas & Graphics:** Absolute-positioned HTML/CSS Nodes + Dynamic SVG Vector Paths
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Storage:** Browser `localStorage` (Zero backend required)

---

## 📂 Project Structure

```text
mind-mapping-studio/
├── src/
│   ├── App.jsx                # Core application, dashboard, canvas editor & state logic
│   ├── main.jsx               # React DOM entry point
│   └── index.css              # Tailwind CSS directives
├── index.html
├── package.json
├── PROJECT_EXPLANATION.md     # 1-page project report & analysis questions
└── README.md                  # Project documentation