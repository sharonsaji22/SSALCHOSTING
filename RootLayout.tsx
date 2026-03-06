import { ImageWithFallback } from './figma/ImageWithFallback';

export function Vision() {
  return (
    <>
      <section className="pt-24 pb-32">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-5xl mb-20">Vision</h2>
            
            <div className="grid lg:grid-cols-3 gap-8 mb-20">
              <div className="space-y-6">
                <div className="h-[500px] overflow-hidden mb-6">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1580136608267-12381f8e7d95?w=600"
                    alt="Artistic Expression"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-3xl">Artistic Expression</h3>
                <p className="text-gray-700 text-lg">
                  To create a platform where contemporary artists can push boundaries 
                  and explore new forms of expression within historic settings.
                </p>
              </div>
              
              <div className="space-y-6">
                <div className="h-[500px] overflow-hidden mb-6">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600"
                    alt="Cultural Dialogue"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-3xl">Cultural Dialogue</h3>
                <p className="text-gray-700 text-lg">
                  To foster meaningful conversations between traditional heritage 
                  and contemporary art practices, bridging past and present.
                </p>
              </div>
              
              <div className="space-y-6">
                <div className="h-[500px] overflow-hidden mb-6">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=600"
                    alt="Public Engagement"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-3xl">Public Engagement</h3>
                <p className="text-gray-700 text-lg">
                  To make art accessible to diverse audiences from around the world, 
                  creating inclusive spaces for cultural exchange.
                </p>
              </div>
            </div>
            
            {/* Large feature image */}
            <div className="h-[600px] overflow-hidden mb-20">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1583101214297-65c6746a7c84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcnQlMjBtdXNldW18ZW58MXx8fHwxNzY0OTgzODUyfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Modern Art Museum Interior"
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="bg-gray-50 p-16 space-y-8">
              <h3 className="text-4xl">Our Commitment</h3>
              <p className="text-gray-700 text-lg">
                We believe in the transformative power of art to connect communities, 
                inspire innovation, and preserve cultural heritage. Through our sculpture 
                park at Jaigarh Fort, we provide a unique environment 
                where visitors can experience art in dialogue with Jaipur's magnificent 
                architectural legacy.
              </p>
              <p className="text-gray-700 text-lg">
                Our curatorial approach emphasizes site-specific installations that 
                respond to the unique character of each location, creating meaningful 
                relationships between artwork, architecture, and landscape.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Full-width closing image */}
      <section className="h-[80vh]">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1764695985823-d83f14fde591?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwdWJsaWMlMjBhcnQlMjBpbnN0YWxsYXRpb258ZW58MXx8fHwxNzY0OTk2MTEyfDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Public Art Installation"
          className="w-full h-full object-cover"
        />
      </section>
    </>
  );
}