import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { StarryBackground } from './StarryBackground';

export function Layout() {
  return (
    <div className="min-h-screen relative">
      <StarryBackground />
      <Header />
      <main className="relative z-10 pt-16 lg:pt-20 min-h-screen">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
