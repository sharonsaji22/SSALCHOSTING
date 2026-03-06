import { View } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface AboutProps {
  onNavigate: (view: View) => void;
}

export function About({ onNavigate }: AboutProps) {
  return (
    <>
      {/* Full-width image section */}
      <section className="relative h-[70vh]">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1718393604091-8b902f4bcf26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmFsJTIwaGVyaXRhZ2UlMjBmb3J0fGVufDF8fHx8MTc2NDk5NjExMnww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Fort Heritage Architecture"
          className="w-full h-full object-cover"
        />
      </section>

      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-5xl mb-16">About</h2>
            
            <div className="grid md:grid-cols-2 gap-16">
              <div className="space-y-8">
                <p className="text-gray-700 text-lg">
                  Saat Saath Arts Foundation is dedicated to fostering contemporary 
                  art practices and creating unique platforms for artistic expression. 
                  Our sculpture park represents a convergence of art, history, and nature, 
                  offering visitors an immersive experience across two of Jaipur's most 
                  iconic fort locations.
                </p>
                
                <p className="text-gray-700 text-lg">
                  Established with a vision to make art accessible to all, we showcase 
                  works by emerging and established artists in settings that enhance 
                  the dialogue between contemporary sculpture and historical architecture.
                </p>
                
                <div className="flex gap-6 pt-4">
                  <button
                    onClick={() => onNavigate('vision')}
                    className="text-black hover:text-[#0000FF] transition-colors underline text-lg"
                  >
                    Explore Our Vision →
                  </button>
                </div>
              </div>
              
              <div className="h-[600px] overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1762344685550-7cc943b4ab8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwc2N1bHB0dXJlJTIwaW5zdGFsbGF0aW9ufGVufDF8fHx8MTc2NDk5NjExMHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Outdoor Sculpture Installation"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional image gallery section */}
      <section className="grid md:grid-cols-2 gap-0">
        <div className="h-[500px] overflow-hidden">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1647792845543-a8032c59cbdf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBhcnQlMjBnYWxsZXJ5fGVufDF8fHx8MTc2NDk4Mzg1M3ww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Contemporary Art Gallery"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="h-[500px] overflow-hidden">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1759748547409-8aa67c839ef3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY3VscHR1cmUlMjBwYXJrJTIwbmF0dXJlfGVufDF8fHx8MTc2NDk5NjExMXww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Sculpture Park in Nature"
            className="w-full h-full object-cover"
          />
        </div>
      </section>
    </>
  );
}