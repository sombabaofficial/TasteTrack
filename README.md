# 🍽️ TasteTrack – Full-Stack AI-Powered Food Ordering App

**TasteTrack** is a modern, full-stack web application designed for online food ordering.  
It features a **dynamic user interface**, **real-time cart system**, **secure checkout**, and **AI-powered restaurant recommendations** — all built with the latest **Next.js server-centric architecture**.

---

## 🚀 Tech Stack Overview

| Layer | Technology | Purpose |
|-------|-------------|----------|
| Frontend | **Next.js 14 (React Framework)** | Server-side rendering, routing, performance |
| UI Components | **React + ShadCN/UI + Tailwind CSS** | Modular design, reusable UI, fast styling |
| AI Integration | **Google Genkit + Gemini LLM** | Personalized restaurant recommendations |
| State Management | **React Context API + Hooks** | Lightweight global state handling |
| Styling System | **Tailwind CSS with CSS Variables** | Consistent theming, dark mode ready |

---

## 🧠 High-Level Description

> **“TasteTrack is a modern, AI-integrated food ordering platform built for performance, scalability, and personalization.”**

Users can:
- Browse nearby restaurants 🍕  
- View detailed menus 🍔  
- Manage their cart in real-time 🛒  
- Get personalized restaurant recommendations powered by **Google Gemini AI 🤖**

---

## 🏗️ Core Technologies & Architecture

### 1. ⚡ Next.js – The React Framework

**Why Next.js?**
- **Performance & SEO:** Server-side rendering (SSR) ensures fast initial loads and better SEO.  
- **App Router & Server Components:** Built with the new Next.js App Router and React Server Components to reduce JavaScript payloads and improve performance.  
- **File-Based Routing:** The folder structure inside `src/app` directly maps to URL routes — simple, scalable, and intuitive.

🗣️ *Talking Point Example:*  
> “We chose Next.js for its SSR and App Router capabilities, which significantly improved performance and SEO while keeping routing and layouts clean and maintainable.”

---

### 2. ⚛️ React – The UI Library

**Why React?**
- **Component-Based Design:** Modular, reusable UI components (`RestaurantCard`, `MenuItemCard`, etc.).  
- **Hooks for State Management:** Used `useState`, `useEffect`, and custom hooks for interactivity and API handling.  
- **Context API:** Simplifies global state management (e.g., cart functionality) without heavy libraries like Redux.

🗣️ *Talking Point Example:*  
> “React’s component architecture made our UI modular and scalable, while Context API kept global states like the cart lightweight and easy to maintain.”

---

### 3. 🎨 ShadCN/UI + Tailwind CSS – Styling System

**Why Tailwind + ShadCN/UI?**
- **Rapid UI Development:** Utility classes and component ownership speed up development.  
- **Full Customization:** ShadCN/UI components live in our codebase — total control, no library lock-in.  
- **Dynamic Theming:** Global theme variables allow instant brand or dark mode customization.

🗣️ *Talking Point Example:*  
> “Tailwind and ShadCN/UI helped us build a polished, production-ready interface quickly while maintaining full customization flexibility.”

---
