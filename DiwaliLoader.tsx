import { ImageWithFallback } from './figma/ImageWithFallback';
import { Calendar, MapPin, Users, Building } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import sculptureParkImage from 'figma:asset/72670e0ce9d4b0dc45a9594d5fa8a948e00f57b4.png';

export function SculptureParkSection() {
  return (
    <section id="sculpture-park" className="py-20 lg:py-32 bg-gray-50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-16">
            <h2 className="text-4xl lg:text-6xl mb-6">The Sculpture Park</h2>
            <p className="text-xl text-gray-700 max-w-3xl">
              A landmark public-private partnership creating unique dialogue between contemporary
              art and historic architecture in Rajasthan's heritage sites.
            </p>
          </div>

          {/* Hero Image */}
          <div className="relative h-[400px] md:h-[600px] overflow-hidden shadow-2xl mb-16">
            <img
              src={sculptureParkImage}
              alt="The Sculpture Park at Jaigarh Fort"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Tabs */}
          <Tabs defaultValue="founding" className="mb-16">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8">
              <TabsTrigger value="founding">Founding</TabsTrigger>
              <TabsTrigger value="evolution">Evolution</TabsTrigger>
              <TabsTrigger value="impact">Impact</TabsTrigger>
              <TabsTrigger value="support">Support</TabsTrigger>
            </TabsList>

            <TabsContent value="founding" className="space-y-6">
              <div className="bg-white p-8 rounded-lg shadow-md">
                <div className="flex items-start gap-4 mb-4">
                  <Calendar className="text-gray-600 flex-shrink-0" size={24} />
                  <div>
                    <h3 className="text-2xl mb-3">Founding</h3>
                    <p className="text-gray-700 mb-4">
                      The Sculpture Park was founded on <strong>December 10, 2017</strong>, through
                      a landmark public-private partnership between the Saat Saath Arts Foundation
                      and the Government of Rajasthan.
                    </p>
                    <p className="text-gray-700">
                      Its mission is to create a unique dialogue between contemporary art and
                      historic architecture, making art accessible to a wider public and promoting
                      India's rich heritage. By placing cutting-edge sculptures within a historical
                      palace, the park aims to boost cultural tourism and foster a deeper
                      appreciation for artistic innovation.
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="evolution" className="space-y-6">
              <div className="bg-white p-8 rounded-lg shadow-md">
                <div className="flex items-start gap-4 mb-6">
                  <MapPin className="text-gray-600 flex-shrink-0" size={24} />
                  <div>
                    <h3 className="text-2xl mb-4">Historical Development</h3>
                    <p className="text-gray-700 mb-6">
                      Since its inception, The Sculpture Park has evolved significantly,
                      establishing itself as a cornerstone of contemporary art in Rajasthan.
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="border-l-4 border-black pl-6">
                    <h4 className="text-xl mb-2">January 2025: Jaigarh Palace</h4>
                    <p className="text-gray-700">
                      The park is hosted at the historic Jaigarh Palace, establishing its reputation as a dynamic platform for contemporary sculpture, expanding its scope in collaboration with the Jaipur Centre for Art
                      (JCA).
                    </p>
                  </div>

                  <div className="border-l-4 border-black pl-6">
                    <h4 className="text-xl mb-2">Exhibitions & Programs</h4>
                    <p className="text-gray-700">
                      Five major annual exhibitions, each curated by Peter Nagy, featuring a
                      diverse roster of leading Indian and international artists.
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="impact" className="space-y-6">
              <div className="bg-white p-8 rounded-lg shadow-md">
                <div className="flex items-start gap-4">
                  <Users className="text-gray-600 flex-shrink-0" size={24} />
                  <div>
                    <h3 className="text-2xl mb-4">Contemporary Impact</h3>
                    <p className="text-gray-700 mb-4">
                      The Sculpture Park is significantly impacting the contemporary art world by
                      democratizing the art experience. By moving art out of the conventional
                      "white cube" gallery and into a magnificent public heritage site, it has
                      engaged millions of visitors who might not otherwise visit a contemporary art
                      museum.
                    </p>
                    <p className="text-gray-700 mb-4">
                      This initiative has successfully positioned Jaipur as a vital hub in the
                      global art landscape and has set a precedent for future public art projects
                      across India, seamlessly blending the nation's past and present.
                    </p>
                    <div className="grid md:grid-cols-3 gap-6 mt-8">
                      <div className="text-center p-4 bg-gray-50 rounded">
                        <p className="text-3xl mb-2">5</p>
                        <p className="text-gray-600">Annual Exhibitions</p>
                      </div>
                      <div className="text-center p-4 bg-gray-50 rounded">
                        <p className="text-3xl mb-2">Millions</p>
                        <p className="text-gray-600">Visitors Engaged</p>
                      </div>
                      <div className="text-center p-4 bg-gray-50 rounded">
                        <p className="text-3xl mb-2">2</p>
                        <p className="text-gray-600">Heritage Sites</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="support" className="space-y-6">
              <div className="bg-white p-8 rounded-lg shadow-md">
                <div className="flex items-start gap-4 mb-6">
                  <Building className="text-gray-600 flex-shrink-0" size={24} />
                  <div>
                    <h3 className="text-2xl mb-4">Support and Funding</h3>
                    <p className="text-gray-700 mb-6">
                      The park's continued growth and success are made possible by its unique and
                      robust public-private partnership model.
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="p-6 bg-gray-50 rounded-lg">
                    <h4 className="text-xl mb-3">Government Support</h4>
                    <p className="text-gray-700">
                      The Government of Rajasthan provides the heritage venues and logistical
                      support.
                    </p>
                  </div>

                  <div className="p-6 bg-gray-50 rounded-lg">
                    <h4 className="text-xl mb-3">Corporate and Private Funding</h4>
                    <p className="text-gray-700">
                      Generous donations and partnerships with corporate sponsors (such as INOX
                      and Borosil for the 5th edition) and private individuals are crucial for its
                      operation.
                    </p>
                  </div>

                  <div className="p-6 bg-gray-50 rounded-lg">
                    <h4 className="text-xl mb-3">Gallery Partnerships</h4>
                    <p className="text-gray-700">
                      Leading national and international galleries support the participation of
                      their artists, contributing to the high caliber of the exhibitions.
                    </p>
                  </div>
                </div>

                <p className="text-gray-700 mt-6 italic">
                  This collaborative funding structure ensures the foundation can continue its
                  mission of nurturing artistic innovation in a public, non-commercial space.
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}