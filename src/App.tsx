import { Outlet } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';

export default function App() {
  return (
    <div className="min-h-screen bg-canvas md:flex">
      <Sidebar />
      <div className="min-w-0 flex min-h-screen flex-1 flex-col">
        <TopBar />
        <main className="flex-1">
          <Outlet />
        </main>
        <footer className="px-6 py-4 text-center text-sm text-muted-foreground">
          Powered by FrontendX
        </footer>
      </div>
      <Toaster position="top-right" />
    </div>
  );
}
