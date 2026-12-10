[🇺🇸 English](README.md) · [🇧🇷 Português](README.pt-BR.md)

# 🧜‍♂️ Mermaid Studio

> **Real-time interactive editor and viewer for Mermaid.js diagrams** featuring debounced live rendering, an interactive pan & zoom canvas, 13 built-in architecture/AI templates, dynamic themes, URL hash sharing, and high-resolution PNG/SVG export — with zero build steps.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-2ea44f?style=for-the-badge&logo=githubpages&logoColor=white)](https://gabrielpvcau.github.io/mermaid-studio/)
[![CI](https://img.shields.io/github/actions/workflow/status/GabrielPVCau/mermaid-studio/ci.yml?branch=main&style=for-the-badge&logo=githubactions&logoColor=white&label=CI)](https://github.com/GabrielPVCau/mermaid-studio/actions/workflows/ci.yml)
[![Mermaid.js](https://img.shields.io/badge/Mermaid.js-v10.9.1-ff3670?style=for-the-badge&logo=mermaid&logoColor=white)](https://mermaid.js.org/)
[![Vanilla JS](https://img.shields.io/badge/Build-Vanilla%20JS%20%2F%20HTML5%20%2F%20CSS3-f7df1e?style=for-the-badge&logo=javascript&logoColor=black)](#project-structure)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

> **🚀 [Try the Live Demo on GitHub Pages →](https://gabrielpvcau.github.io/mermaid-studio/)**  
> No installation required — write, preview, and export diagrams directly in your browser.

---

## ✨ Key Features

- ⚡ **Debounced Live Rendering**: Instant preview while typing (250 ms debounce) with synchronized line numbers, line/character counters, and code indentation formatting.
- 🔍 **Interactive Pan & Zoom Engine**:
  - Click-and-drag panning across the canvas;
  - Cursor-centered smooth wheel zoom and `+` / `-` toolbar controls (`15%` to `500%`);
  - Smart **Fit to Screen** auto-centering, **100% Reset**, and **Fullscreen** toggle;
  - Draggable split-pane resizer (`20%`–`80%`) and collapsible editor pane.
- 🎨 **13 Built-in Templates**:
  - **AI & Cloud Architecture**: Enterprise RAG + LGPD Guardrails & RBAC *(default)*, AI FinOps Cost Distribution
  - **Flowcharts & Logic**: LLM Routing Decision Flowchart, API + MCP Agent Sequence Diagram, Agent Pipeline State Machine
  - **Architecture & Data**: Class Diagram, Entity-Relationship (ER) Diagram, Git Branching Flow, C4 Architecture Context
  - **Planning & Visualization**: Gantt Chart, Mindmap, User Journey, Query Routing Pie Chart
- 🌓 **Dynamic Themes & Canvas Backgrounds**:
  - 5 Mermaid themes: `dark` *(default)*, `default`, `forest`, `neutral`, and `base`
  - 4 viewport backgrounds: Dotted Grid (`dots`), Linear Grid (`grid`), Pure Dark (`dark`), and Light (`light`)
- 💾 **Professional Export & Sharing**:
  - **2x Retina PNG Download** rendered via HTML5 Canvas (`#FFFFFF` on light background, `#0B0F17` on dark styles)
  - **Pure SVG Vector Download** with XML namespaces preserved for Figma, Illustrator, and web embeds
  - **1-Click Copy**: copy raw SVG markup, formatted ` ```mermaid ` Markdown fence, or a shareable `#code=` Base64 URL
  - **Auto-Persistence**: automatically saves editor code, theme, and canvas background in `localStorage`
- 🛡️ **Non-Blocking Syntax Error Banner**: Displays Mermaid parse errors clearly without breaking the workspace or losing your diagram state.

---

## 🏗️ Architecture & Workflow

```mermaid
flowchart LR
    subgraph Input["State & Input"]
        HASH["URL #code= Base64"] --> INIT["DOMContentLoaded<br/>loadFromHash / localStorage"]
        TMPL["13 Built-in Templates"] --> EDITOR["Code Editor<br/>(250ms Debounce)"]
        INIT --> EDITOR
    end

    subgraph Engine["Rendering & Canvas (app.js)"]
        EDITOR --> MERMAID["mermaid.initialize()<br/>mermaid.render()"]
        MERMAID -->|Valid| VIEW["Interactive Viewport<br/>Pan · Zoom · Fit Screen"]
        MERMAID -->|Syntax Error| ERR["Error Banner &<br/>Status Indicator"]
    end

    subgraph Output["Export & Sharing"]
        VIEW --> SVG["XMLSerializer SVG"]
        SVG --> DL_SVG["Download .svg / Copy SVG"]
        SVG --> CANVAS["HTML5 Canvas (2x Scale)<br/>Download .png"]
        EDITOR --> SHARE["Copy Markdown /<br/>#code= Share URL"]
    end
```

---

## 📁 Project Structure

| File | Purpose |
| :--- | :--- |
| [`index.html`](index.html) | Split-pane application shell, toolbar, template selector, export menu, and Mermaid.js v10.9.1 CDN loader |
| [`app.js`](app.js) | Templates, state & `localStorage` management, debounced rendering, pan/zoom engine, and SVG/PNG/URL exporters |
| [`index.css`](index.css) | Dark-first glassmorphism design system, responsive layout, background patterns, and toast/error styling |
| [`LICENSE`](LICENSE) | MIT License |

---

## 🚀 Run Locally

Because Mermaid Studio uses **zero-build Vanilla HTML, CSS, and JavaScript**, there are no dependencies to install or bundle.

### Option 1: Open directly in your browser
Open [`index.html`](index.html) directly in Chrome, Edge, or Firefox (or visit the [Live Demo](https://gabrielpvcau.github.io/mermaid-studio/)).

### Option 2: Serve via a local HTTP server
```bash
# Using Python
python -m http.server 8080

# Or using Node.js / npx
npx serve .
```
Then open `http://localhost:8080`.

---

## ⌨️ Keyboard Shortcuts & Controls

| Shortcut / Action | Behavior |
| :--- | :--- |
| `Tab` | Insert 2-space indentation in the editor |
| `Ctrl + Enter` / `Cmd + Enter` | Force immediate diagram re-render |
| `Ctrl + S` / `Cmd + S` | Export and download high-res PNG |
| `Mouse Wheel` | Cursor-centered zoom in / zoom out |
| `Drag Canvas` | Pan across the diagram viewport |

---

## 📄 License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for details.
