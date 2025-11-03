# 📚 Personalized Learning Dashboard

A modern and interactive **React-based learning dashboard** built to help users explore, track, and personalize their learning journey. The project focuses on clean code, beautiful UI/UX, and practical React design patterns.

<p align="center">
  <img src="public/og-cover.png" alt="Personalized Learning Dashboard — Home screen" width="900" />
</p>


🚀 **Live Demo:** [View on Vercel](https://personalized-learning-dashboard-orpin.vercel.app/)  
💻 **GitHub Repository:** [View Source](https://github.com/Nighthawk1704/personalized-learning-dashboard)

---

## 🚀 How to Run the Project

### 1. Clone the Repository

```bash
git clone https://github.com/Nighthawk1704/personalized-learning-dashboard
cd personalized-learning-dashboard
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npm run dev
```

Then open your browser and go to:

```
http://localhost:5173/
```

### 4. Build for Production

```bash
npm run build
```

### 5. Preview the Build

```bash
npm run preview
```

---

## 💡 Design Decisions and Reasoning

### 🧩 Component Structure

I designed the app with a **modular component structure** for better scalability and readability. Each part of the project serves a clear purpose:

* **`components/`** → Reusable UI pieces like `TopicCard`, `FilterBar`, and `ProgressBar`
* **`hooks/`** → Logic like debouncing, local storage management, and progress tracking
* **`contexts/`** → Centralized state for favorites, themes, and learning progress
* **`pages/`** → Views like Home, Favorites, and Topic Details

This makes the app easy to maintain and extend.

### ⚙️ State Management

I didn’t use Redux intentionally. Instead, I relied on **React Context API + custom hooks**, which keeps the state lightweight while still sharing data across components. For local persistence, I wrapped `localStorage` logic inside a reusable hook.

### 🎨 UI & UX Choices

The design focuses on **simplicity and clarity** — a dark, professional theme using **TailwindCSS** for consistency and **Lucide icons** instead of images for a clean look. The layout uses a grid system with smooth hover transitions and clear feedback.

Accessibility was also considered — ARIA labels, keyboard navigation, and proper color contrast make the app more inclusive.

### 🔍 Data & Filtering

All topics are fetched from a dummy data source and stored locally. I implemented **debounced search** and filtering by category, difficulty, and popularity — ensuring smooth interactions even as data grows.

### 🧱 Routing

The app uses **React Router v6**, with clean navigation:

* `/` → Explore Topics
* `/favorites` → User's Favorite Topics
* `/topic/:id` → Topic Details Page

---

## 🧠 Challenges and Solutions

### 1. Managing State Across Multiple Pages

Keeping track of favorites and progress without Redux was tricky. I solved this using **React Context** and **custom hooks** that sync data with localStorage.

### 2. Search Performance

Instant filtering caused lag when typing quickly. I implemented a **useDebounce** hook to delay the filter logic, improving responsiveness.

### 3. Making the UI Visually Consistent

Card sizes and layouts needed refinement to look balanced. I used Tailwind’s grid and flex utilities to make the design fully responsive and uniform.

### 4. Handling Local Storage Safely

LocalStorage can cause issues on the first render. I wrapped its logic in a safe hook that checks for window availability before reading/writing data.

### 5. Version Conflicts and Module Errors

There were issues with React and Vite module types during setup. I fixed these by aligning dependency versions and switching configuration files to `.cjs` where required.

---

## ⚙️ Tech Stack

| Category   | Technology                      |
| ---------- | ------------------------------- |
| Framework  | React (Vite + TypeScript)       |
| Styling    | TailwindCSS                     |
| Routing    | React Router v6                 |
| Icons      | Lucide React                    |
| State      | Context API + Custom Hooks      |
| Data       | LocalStorage (Persistent State) |
| Animations | Framer Motion                   |
| Charts     | Recharts                        |

---

## 🗂 Folder Structure

```
src/
├── assets/
├── components/
│   ├── features/
│   ├── layout/
│   ├── ui/
├── constants/
├── contexts/
├── hooks/
├── pages/
├── services/
├── styles/
├── types/
└── utils/
```

---

## ✨ Future Enhancements

* Add user authentication for personalized dashboards
* Sync data with a real backend
* Add dark/light mode toggle
* Include topic completion analytics

---

## 👨‍💻 Author

**Vedang Sai Rath**
B.Tech (ECE), Delhi — Passionate about creating intuitive, functional, and scalable digital experiences.

🔗 **GitHub:** [https://github.com/Nighthawk1704](https://github.com/)
✉️ **Email:** [vedangrath@gmail.com](mailto:vedangrath@gmail.com)

---

> *A clean, minimal dashboard designed to make learning more personal and engaging — built with care, attention to detail, and a touch of creativity.*
