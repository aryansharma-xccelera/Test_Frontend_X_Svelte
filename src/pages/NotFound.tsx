import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-canvas px-5 text-center">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary">404</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink">Page not found</h1>
        <p className="mt-3 text-sm text-muted">The page you were looking for does not exist.</p>
        <Link
          to="/"
          className="mt-7 inline-flex rounded-control bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark"
        >
          Go home
        </Link>
      </div>
    </main>
  );
}
