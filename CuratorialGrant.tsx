import { useEffect, useState } from 'react';
import logoWhite from 'figma:asset/3e70f7cd85a37605f9c29928cf612f8cf719dfd5.png';

export function DiwaliLoader() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Hide the loader after 2 seconds
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black animate-fade-out">
      <div className="text-center px-4 max-w-4xl">
        <img src={logoWhite} alt="Saat Saath Arts Foundation" className="w-full max-w-2xl mx-auto" />
      </div>
      
      <style>{`
        @keyframes fade-out {
          0% {
            opacity: 1;
          }
          80% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            visibility: hidden;
          }
        }
        
        .animate-fade-out {
          animation: fade-out 2s ease-in-out forwards;
        }
      `}</style>
    </div>
  );
}
