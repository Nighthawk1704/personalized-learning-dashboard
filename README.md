# 📚 Personalized Learning Dashboard

An interactive, responsive, and modern **React + Vite** application designed to help learners explore curated topics, manage favorites, and track progress — all persisted locally with a clean, maintainable architecture and production-grade design system.

🚀 **Live Demo:** [View on Vercel](https://personalized-learning-dashboard-orpin.vercel.app/)  
💻 **GitHub Repository:** [View Source](https://github.com/Nighthawk1704/personalized-learning-dashboard)

![Screenshot](public/og-cover.png)

---

## ✨ Key Features

* 🔍 **Search & Filter** — Real-time debounced search with category and difficulty filters.
* 🧠 **Personalized Learning** — Add topics to favorites, mark them complete, and track progress visually.
* 🎯 **Progress Tracker** — Global and per-topic completion stats, persisted via `localStorage`.
* 💡 **Responsive & Accessible** — Fully mobile-first design with ARIA labels and focus-visible states.
* ⚡ **Fast & Optimized** — Powered by Vite, memoized components, and optimized rendering with React hooks.
* 🎨 **Modern UI/UX** — Smooth animations, clean layout, equal-height topic cards, and beautiful visual hierarchy.

---

## 🛠️ Tech Stack

| Category         | Technology                                                                                |
| ---------------- | ----------------------------------------------------------------------------------------- |
| Framework        | [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)                              |
| Language         | [TypeScript](https://www.typescriptlang.org/)                                             |
| Styling          | [TailwindCSS](https://tailwindcss.com/) + [Framer Motion](https://www.framer.com/motion/) |
| Routing          | [React Router v6](https://reactrouter.com/en/main)                                        |
| Icons            | [Lucide React](https://lucide.dev/)                                                       |
| State Management | React Context API + Custom Hooks                                                          |
| Data Persistence | LocalStorage (wrapped in `useLocalStorage`)                                               |
| Charts           | [Recharts](https://recharts.org/en-US/) (for progress visualization)                      |

---

## 🧩 Project Structure

```
src/
 ├─ app/                # Root app shell, ErrorBoundary, routing
 ├─ components/
 │   ├─ ui/             # Reusable UI components (Button, Card, SearchBar, etc.)
 │   └─ features/       # Domain-specific components (Topics, Favorites)
 ├─ contexts/           # Global state providers (Theme, Favorites, Progress)
 ├─ hooks/              # Custom reusable hooks
 ├─ pages/              # Route pages (Home, Favorites, TopicDetails)
 ├─ constants/          # Category styling, config constants
 ├─ styles/             # Tailwind globals
 ├─ data/               # Mock data (db.json)
 └─ main.tsx            # App entry point with Router and Providers
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/<your-username>/personalized-learning-dashboard.git
cd personalized-learning-dashboard
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Start the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4️⃣ Build for production

```bash
npm run build
npm run preview
```

---

## 🧠 Custom Hooks Implemented

| Hook              | Description                                              |
| ----------------- | -------------------------------------------------------- |
| `useDebounce`     | Delays execution of search/filter for better performance |
| `useLocalStorage` | Syncs React state with browser localStorage              |
| `useFavorites`    | Handles favorite topic logic + persistence               |
| `useProgress`     | Manages progress tracking per topic                      |
| `useTopics`       | Fetches & caches mock topic data                         |

---

## 🧪 Testing Checklist

* ✅ Search functionality debounces properly.
* ✅ Category and difficulty filters work independently and together.
* ✅ Favorites persist on reload and can be removed.
* ✅ Topic progress updates dynamically.
* ✅ Progress tracker reflects completion accurately.
* ✅ Fully responsive on mobile, tablet, and desktop.
* ✅ No console errors or build warnings.

---

## 🎨 Design Philosophy

* **Simplicity meets clarity** — minimalistic UI, clear hierarchy, and focus on readability.
* **Visual feedback everywhere** — hover states, progress bars, and animations enhance interactivity.
* **Consistency** — color tokens and spacing standardized using Tailwind theme configuration.
* **Accessibility first** — keyboard navigation, ARIA attributes, and dark mode support.
* **Performance** — memoized components and hooks, lazy loading where appropriate.

---

## 🚀 Deployment

### **Vercel**

1. Push your project to GitHub.
2. Go to [Vercel Dashboard](https://vercel.com).
3. Click **New Project → Import GitHub Repo**.
4. Framework Preset: `Vite`.
5. Build Command: `npm run build`
   Output Directory: `dist`
6. Click **Deploy** 🚀

### **Netlify**

1. Go to [Netlify Dashboard](https://www.netlify.com).
2. Click **Add New Site → Import from GitHub**.
3. Build Command: `npm run build`
   Publish Directory: `dist`
4. Add `_redirects` file under `public/` with:

   ```
   /* /index.html 200
   ```

---

## 🧩 Future Enhancements

* 📊 Export progress as downloadable PDF report
* 🏅 Add learning badges / achievements system
* 🔔 Toast notifications with undo actions
* 🌍 Multi-language support (i18n)
* 🧠 AI-powered learning path suggestions
* 🕽️ Keyboard shortcuts modal
* 💾 Offline PWA support

---

## 🧠 Challenges & Solutions

| Challenge                 | Solution                                                     |
| ------------------------- | ------------------------------------------------------------ |
| Uneven card heights       | Used `auto-rows-[1fr]` grid and `h-full` flex cards          |
| Left-aligned details page | Added centered container with `max-w-4xl`                    |
| TypeScript strict errors  | Narrowed null/undefined values with safe checks              |
| Performance optimization  | Applied `useMemo`, `useCallback`, and `React.memo`           |
| Accessibility             | Added ARIA labels, focus-visible styles, and skip navigation |

---

## 📈 Performance & Accessibility

| Metric                 | Target                    |
| ---------------------- | ------------------------- |
| Lighthouse Performance | **>90**                   |
| Accessibility          | **WCAG 2.1 AA Compliant** |
| First Load (dev build) | < 2s                      |
| No console warnings    | ✅                         |

---

## 🧹 Best Practices Followed

* **Component-based modular design**
* **Clean, readable code comments**
* **Strict TypeScript typing**
* **ESLint + Prettier compatible**
* **No localStorage directly in components**
* **Meaningful git commit messages**

---

## 👨‍💻 Author

**Vedang Sai Rath**
Frontend Developer — React • TypeScript • UI/UX
📍 Delhi, India

🔗 [LinkedIn](https://www.linkedin.com/in/vedang-sai-rath/) | [GitHub](https://github.com/Nighthawk1704)

---

## 🏁 License

MIT License © 2025 Vedang Sai Rath
Feel free to fork and build upon this project.
