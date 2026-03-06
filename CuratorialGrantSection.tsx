import { View } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';
import heroImage from 'figma:asset/1834d210748f3c22f4298b69c6df6b96bcf805e2.png';

interface HeroProps {
  onNavigate: (view: View) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  return (
    <section className="relative h-screen pt-20">
      {/* Full-screen background image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src={heroImage}
          alt="Sculpture installation at fort courtyard"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>
      
      {/* Content overlay */}
      <div className="relative h-full flex items-center">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl text-white space-y-6">
            <h1 className="text-6xl text-white">
              Experience Art in Nature
            </h1>
            <p className="text-xl text-white/90 max-w-2xl">
              Saat Saath Arts Foundation presents a unique sculpture park experience 
              across two historic fort locations in Jaipur, showcasing contemporary 
              art in breathtaking natural settings.
            </p>
            
            <div className="flex flex-wrap gap-6 pt-8">
              <button
                onClick={() => onNavigate('home')}
                className="px-6 py-3 bg-white text-black hover:bg-white/90 transition-colors"
              >
                About
              </button>
              <button
                onClick={() => onNavigate('vision')}
                className="px-6 py-3 bg-white text-black hover:bg-white/90 transition-colors"
              >
                Vision
              </button>
              <button
                onClick={() => onNavigate('sculpture-park')}
                className="px-6 py-3 bg-white text-black hover:bg-white/90 transition-colors"
              >
                Sculpture Park
              </button>
              <button
                onClick={() => onNavigate('curatorial-grant')}
                className="px-6 py-3 bg-white text-black hover:bg-white/90 transition-colors"
              >
                Curatorial Research Grant
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}