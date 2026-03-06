import { View } from '../App';

interface HeaderProps {
  currentView: View;
  onNavigate: (view: View) => void;
}

export function Header({ currentView, onNavigate }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center"
          >
            <div className="text-5xl tracking-tight">
              SAAT SAATH ARTS FOUNDATION
            </div>
          </button>
          
          <nav className="flex items-center gap-8">
            <button
              onClick={() => onNavigate('home')}
              className={`transition-colors ${
                currentView === 'home' ? 'text-black' : 'text-gray-500 hover:text-[#0000FF]'
              }`}
            >
              About
            </button>
            <button
              onClick={() => onNavigate('vision')}
              className={`transition-colors ${
                currentView === 'vision' ? 'text-black' : 'text-gray-500 hover:text-[#0000FF]'
              }`}
            >
              Vision
            </button>
            <button
              onClick={() => onNavigate('sculpture-park')}
              className={`transition-colors ${
                currentView === 'sculpture-park' ? 'text-black' : 'text-gray-500 hover:text-[#0000FF]'
              }`}
            >
              Sculpture Park
            </button>
            <button
              onClick={() => onNavigate('curatorial-grant')}
              className={`transition-colors ${
                currentView === 'curatorial-grant' ? 'text-black' : 'text-gray-500 hover:text-[#0000FF]'
              }`}
            >
              Curatorial Research Grant
            </button>
            <button
              onClick={() => onNavigate('brand-guide')}
              className={`transition-colors ${
                currentView === 'brand-guide' ? 'text-black' : 'text-gray-500 hover:text-[#0000FF]'
              }`}
            >
              Brand Guide
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}