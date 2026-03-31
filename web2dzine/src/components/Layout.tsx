import { Outlet, useLocation, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { settings } from '../data';

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <header className="fixed top-0 w-full z-50 flex flex-col">
        {/* Announcement Bar */}
        <a 
          href="https://pay.jim.com/dzine2web/Ri0x-1sFFuV4YGn-199.00"
          target="_blank" rel="noopener noreferrer"
          className="bg-gradient-to-r from-emerald-400 to-blue-500 text-black text-center py-2.5 px-4 font-bold text-sm sm:text-base tracking-wide shadow-[0_0_15px_rgba(52,211,153,0.5)] hover:opacity-90 transition-opacity block"
        >
          <span className="bg-black text-white px-3 py-1 rounded-full shadow-sm inline-block">
            Like The Website We Built For Your Business?
          </span>
        </a>
        
        <div className="bg-black/50 backdrop-blur-md border-b border-white/10 w-full">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex justify-between items-center h-20">
              <Link to="/" className="text-2xl font-bold tracking-tighter text-white">
                {settings.site_name || 'dzine2webpay'}
              </Link>
            
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
              <a href={isHome ? "#features" : "/#features"} className="text-zinc-400 hover:text-white transition-colors">Features</a>
              <a href={isHome ? "#pricing" : "/#pricing"} className="text-zinc-400 hover:text-white transition-colors">Pricing</a>
              <a href={isHome ? "#faq" : "/#faq"} className="text-zinc-400 hover:text-white transition-colors">FAQ</a>
            </nav>

            <button 
              className="md:hidden text-zinc-400 hover:text-white transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-zinc-950 border-t border-white/10">
            <div className="px-6 py-4 flex flex-col gap-4">
              <a href={isHome ? "#features" : "/#features"} className="text-zinc-400 hover:text-white font-medium" onClick={() => setIsMenuOpen(false)}>Features</a>
              <a href={isHome ? "#pricing" : "/#pricing"} className="text-zinc-400 hover:text-white font-medium" onClick={() => setIsMenuOpen(false)}>Pricing</a>
              <a href={isHome ? "#faq" : "/#faq"} className="text-zinc-400 hover:text-white font-medium" onClick={() => setIsMenuOpen(false)}>FAQ</a>
            </div>
          </div>
        )}
        </div>
      </header>

      <main className="flex-grow">
        <Outlet />
      </main>

      <footer className="border-t border-white/10 bg-black py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <Link to="/" className="text-xl font-bold text-white tracking-tighter">
            {settings.site_name || 'dzine2webpay'}
          </Link>
          <div className="flex gap-6 text-sm text-zinc-500">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
