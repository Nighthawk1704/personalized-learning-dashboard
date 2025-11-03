import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { Header } from '../components/layout/Header';

const HomePage = lazy(()=> import('../pages/HomePage'));
const FavoritesPage = lazy(()=> import('../pages/FavoritesPage'));
const TopicDetailsPage = lazy(()=> import('../pages/TopicDetailsPage'));
const NotFoundPage = lazy(()=> import('../pages/NotFoundPage'));

export default function App() {
  return (
    <AppShell>
      <Header />
      <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-8">Loading…</div>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/topic/:id" element={<TopicDetailsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </AppShell>
  );
}

