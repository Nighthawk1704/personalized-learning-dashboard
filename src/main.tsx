// src/main.tsx
import ReactDOM from 'react-dom/client';
import './styles/globals.css';

import { BrowserRouter } from 'react-router-dom';
import App from './app/App'; // ← if your App is at src/App.tsx, change to './App'

import { ThemeProvider } from './contexts/ThemeContext';
import { FavoritesProvider } from './contexts/FavoritesContext';
import { ProgressProvider } from './contexts/ProgressContext';
import { ErrorBoundary } from './app/ErrorBoundary';
import { ToastProvider } from './contexts/ToastContext';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <ThemeProvider>
      <FavoritesProvider>
        <ProgressProvider>
          <ToastProvider>
            <ErrorBoundary>
              <App />
            </ErrorBoundary>
          </ToastProvider>
        </ProgressProvider>
      </FavoritesProvider>
    </ThemeProvider>
  </BrowserRouter>
);
