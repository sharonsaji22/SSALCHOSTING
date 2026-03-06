import { ImageWithFallback } from './figma/ImageWithFallback';
import { Building2, Users, Globe } from 'lucide-react';

export function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Introduction */}
          <div className="mb-16">
            <h2 className="text-4xl lg:text-6xl mb-8">About the Foundation</h2>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-lg mb-6">
                  The Saat Saath Arts Foundation, a non-profit initiative founded by Director{' '}
                  <strong>Aparajita Jain</strong> in 2010, is dedicated to fostering international
                  exchange between India and the global community through the visual arts and
                  educational programs.
                </p>
                <p className="text-lg mb-6">
                  Headquartered in New Delhi, the foundation collaborates with museums and
                  galleries worldwide to promote contemporary art and support Indian artists on
                  international platforms.
                </p>
              </div>
              <div className="relative h-[400px] overflow-hidden shadow-xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1713779490284-a81ff6a8ffae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBnYWxsZXJ5JTIwZXhoaWJpdGlvbnxlbnwxfHx8fDE3NjA4MTk5NzF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Art Gallery Exhibition"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Key Initiatives */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-black text-white rounded-full mb-4">
                <Building2 size={32} />
              </div>
              <h3 className="text-xl mb-3">Museum Collaborations</h3>
              <p className="text-gray-600">
                Partnering with leading institutions worldwide to showcase contemporary Indian art
              </p>
            </div>
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-black text-white rounded-full mb-4">
                <Users size={32} />
              </div>
              <h3 className="text-xl mb-3">Artist Support</h3>
              <p className="text-gray-600">
                Providing crucial support for exhibitions featuring Indian artists globally
              </p>
            </div>
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-black text-white rounded-full mb-4">
                <Globe size={32} />
              </div>
              <h3 className="text-xl mb-3">International Exchange</h3>
              <p className="text-gray-600">
                Bridging cultures through visual arts and educational programs
              </p>
            </div>
          </div>

          {/* Landmark Projects */}
          <div className="bg-gray-50 p-8 lg:p-12 rounded-lg">
            <h3 className="text-3xl mb-6">Landmark Projects</h3>
            <div className="space-y-6">
              <div>
                <h4 className="text-xl mb-2">Jitish Kallat's "Covering Letter"</h4>
                <p className="text-gray-700">CSMVS, Mumbai</p>
              </div>
              <div>
                <h4 className="text-xl mb-2">Bharti Kher's "Matter"</h4>
                <p className="text-gray-700">Vancouver Art Gallery</p>
              </div>
              <div>
                <h4 className="text-xl mb-2">The Sculpture Park</h4>
                <p className="text-gray-700">
                  A pioneering collaboration with the Government of Rajasthan that brings
                  contemporary sculpture to India's magnificent heritage sites
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
