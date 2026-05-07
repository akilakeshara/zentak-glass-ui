# Zentak Glass UI 💎

[![NPM Version](https://img.shields.io/npm/v/zentak-glass-ui.svg)](https://www.npmjs.com/package/zentak-glass-ui)
[![NPM Downloads](https://img.shields.io/npm/dt/zentak-glass-ui.svg)](https://www.npmjs.com/package/zentak-glass-ui)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Sponsor](https://img.shields.io/badge/💖_Sponsor-Zentak-ff69b4?style=flat&logo=github-sponsors)](https://github.com/sponsors/akilakeshara)

A modern, highly customizable glassmorphism UI library built with React and Tailwind CSS. Elevate your next dashboard or client project with stunning, semi-transparent components equipped with smooth transitions and premium aesthetics.

## 💖 Sponsor This Project

If you find **Zentak Glass UI** useful, consider sponsoring the project to support ongoing development, new components, and maintenance. Every contribution helps keep this library free and actively maintained!

[![Sponsor on GitHub](https://img.shields.io/badge/Sponsor_on_GitHub-💖-ea4aaa?style=for-the-badge&logo=github-sponsors)](https://github.com/sponsors/akilakeshara)

Sponsors get:
- 🏷️ Recognition in the README
- 🚀 Priority feature requests
- 💬 Direct support channel

## ✨ What's New (v1.0.10)

- **NEW Component**: Added `SlidingAuthPortal` 🚀 — A premium, interactive dual-panel authentication portal with fluid sliding animations, animated glowing orbs, glassmorphic inputs with SVG icons, and a mesmerizing shifting gradient overlay. Perfect for modern web apps.
- **v1.0.9 Highlights**: `GlassUploader` (drag-and-drop file uploader) and `MagicNavbar` (bottom navigation bar).
- All 19 components now fully production-ready and optimized.

### Previous Highlights

- **v1.0.8**: `SmartCartButton` — Animated multi-stage "Add to Cart" button with sliding product box, cart icon, success ripple, and checkmark confirmation.
- **v1.0.5 – v1.0.6**: `TaskBoard`, `HolographicCard`, `PasswordInput`, `MagneticButton`, `GlassCard3D` — Advanced interactive components with pointer-driven motion and expanded sidebar navigation.

## 🌐 Live Demo

Check out the live interactive playground to view and interact with all components:  
**[https://zentak-glass-ui.netlify.app](https://zentak-glass-ui.netlify.app)**

## 📦 Installation

Install the package via npm:

```bash
npm install zentak-glass-ui
```

If you want to lock to the latest published version:

```bash
npm install zentak-glass-ui@1.0.10
```

Notes:
- This library relies on Tailwind CSS. Ensure Tailwind is installed and configured.
- `react` and `react-dom` are peer dependencies.

## 🚀 Quick Start

Import any component and use it directly within your React application. The components are fully responsive right out of the box.

```jsx
import React from 'react';
import { GlassButton, GlassUploader, MagicNavbar, SlidingAuthPortal } from 'zentak-glass-ui';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 to-fuchsia-900 p-10 flex flex-col items-center gap-8">
      <GlassButton onClick={() => alert('Clicked!')}>
        Click Me ✨
      </GlassButton>
      <GlassUploader />
      <MagicNavbar />
    </div>
  );
}

export default App;
```

## 🧩 Available Components (19)

### Core Elements
| Component | Description |
|-----------|-------------|
| **GlassButton** | Premium interactive buttons with hover glow effects |
| **GlassInput** | Semi-transparent text fields with modern focus rings |
| **GlassToggle** | Smoothly animated toggle switches |
| **GlassBadge** | Dynamic status badges in multiple semantic colors |
| **GlassToast** | Sleek notification and alert popups |
| **GlassProfile** | User identity cards with gradient avatars |
| **GlassCard** | Responsive layout containers with strong backdrop blurs |

### Complex UI Blocks
| Component | Description |
|-----------|-------------|
| **SlidingAuthPortal** 🚀 | Interactive dual-panel sliding auth form with moving gradient overlay and animated orbs |
| **GlassUploader** ☁️ | Drag-and-drop file uploader with glassmorphic card, animated progress bar, and file details |
| **MagicNavbar** 🪄 | Bottom navigation bar with pop-up indicator, colorful active states, and smooth animations |
| **SmartCartButton** ✨ | Animated multi-stage "Add to Cart" button with product box, cart, ripple, and checkmark animations |
| **HolographicCard** | Ultra-realistic 3D Visa card with double-sided flip and dynamic metallic glare |
| **TaskBoard** | Interactive daily task board with glassmorphic progress bar and animated checkboxes |
| **GlassLoginForm** | Fully designed, ready-to-use login panel with input handling |
| **PasswordInput** | Password field with real-time strength validation and caps lock detection |
| **GlassSidebar** | Vertical dashboard sidebar with expandable hover behavior and active states |
| **GlassPricing** | Stunning 3-tier pricing table with emphasized 'Pro' focal tier |
| **GlassCard3D** | Interactive 3D glass card with full-area mouse movement response |
| **MagneticButton** | High-impact magnetic CTA with parallax text and neon border motion |

## 🛠️ Development

Run the project locally:

```bash
npm run dev
```

Build the component library:

```bash
npm run build:lib
```

Quality checks:

```bash
npm run lint
npm run build
```

## 🔗 Package

- NPM: **[https://www.npmjs.com/package/zentak-glass-ui](https://www.npmjs.com/package/zentak-glass-ui)**
- Current release: **1.0.10**

## 📄 License

This project is open-source and available under the MIT License.

---
<p align="center">
  Crafted with ❤️ by Akila Keshara @ Zentak Solutions
</p>
