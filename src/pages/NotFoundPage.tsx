import { Link } from 'react-router-dom';
export default function NotFoundPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-20 text-center">
      <div className="text-6xl mb-4">🗺️</div>
      <h1 className="text-xl font-semibold mb-2">Page not found</h1>
      <Link to="/" className="underline">Go home</Link>
    </main>
  );
}

