import { ImageWithFallback } from './figma/ImageWithFallback';
import { Award, Calendar, CheckCircle2 } from 'lucide-react';
import { Badge } from './ui/badge';

export function CuratorialGrantSection() {
  const pastWinners = [
    { year: '2015', name: 'Catherine David', role: 'Deputy Director, Centre Pompidou, Paris' },
    { year: '2016', name: 'Lauren Cornell', role: 'Curator, New Museum, New York' },
    { year: '2017', name: 'Rachel Kent', role: '' },
    { year: '2018', name: 'Dieter Roelstraete', role: 'Member of dOCUMENTA14 team' },
    { year: '2019', name: 'Helen Pheby', role: 'Senior Curator, Yorkshire Sculpture Park' },
    {
      year: '2020',
      name: 'Laura Raicovich',
      role: 'Director of Global Initiatives, Creative Time, NY',
    },
    { year: '2021', name: 'Diana Freundl', role: '' },
    { year: '2022', name: 'Nora Lawrence', role: '' },
  ];

  const jury2025 = [
    {
      name: 'Kamini Sawhney',
      role: 'Independent Curator; Head, Public Arts Projects, BlrHubba',
    },
    {
      name: 'Sandhini Poddar',
      role: 'Independent Curator & Art Historian; Adjunct Curator-at-Large, Guggenheim, Abu Dhabi',
    },
    {
      name: 'Dhyandra Lawson',
      role: 'Andy Song Associate Curator, Contemporary Art, LACMA',
    },
    {
      name: 'Nawar Al Qassimi',
      role: 'Vice President, Sharjah Art Foundation',
    },
    {
      name: 'Jitish Kallat',
      role: 'Contemporary Artist; Curator, Kochi-Muziris Biennale',
    },
  ];

  return (
    <section id="curatorial-grant" className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-16">
            <h2 className="text-4xl lg:text-6xl mb-6">SSA-IAF Curatorial Research Grant</h2>
            <p className="text-xl text-gray-700 max-w-3xl">
              Fostering deep, long-term engagement between visionary international curators and
              India's contemporary art landscape.
            </p>
          </div>

          {/* About the Grant */}
          <div className="grid md:grid-cols-2 gap-12 mb-16 items-center">
            <div className="relative h-[400px] overflow-hidden shadow-xl order-2 md:order-1">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1707578087102-92520fda8f97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBhcnQlMjBzY3VscHR1cmV8ZW58MXx8fHwxNzYwODg0NzI2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Contemporary Art"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="order-1 md:order-2">
              <div className="flex items-center gap-2 mb-4">
                <Award className="text-black" size={32} />
                <h3 className="text-3xl">About the Grant</h3>
              </div>
              <p className="text-gray-700 mb-4">
                First launched in <strong>February 2015</strong>, the Saat Saath Curatorial
                Research Grant is a major initiative designed to foster deep, long-term engagement
                between visionary international curators and India's contemporary art landscape.
              </p>
              <p className="text-gray-700 mb-4">
                Conceived by <strong>Aparajita Jain</strong> and{' '}
                <strong>Diana Campbell Betancourt</strong>, the grant provides resources for
                bespoke research trips, offering unparalleled access to artists, private
                collections, and institutions.
              </p>
            </div>
          </div>

          {/* 2025-2026 Grant Status */}
          <div className="bg-black text-white p-8 lg:p-12 rounded-lg mb-16">
            <div className="flex items-center gap-3 mb-6">
              <Calendar className="text-white" size={32} />
              <h3 className="text-3xl">2025-2026 Grant Cycle</h3>
            </div>
            <div className="mb-6">
              <Badge variant="secondary" className="mb-4">
                Partnership with India Art Fair
              </Badge>
              <p className="text-lg text-white/90 mb-4">
                In an exciting new chapter, Saat Saath Arts has partnered with the India Art Fair
                (IAF) for the 2025-2026 grant.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-white/70 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="mb-1">Application Deadline</p>
                  <p className="text-white/80">August 31, 2025</p>
                  <Badge variant="outline" className="mt-2 border-white/30 text-white">
                    Closed
                  </Badge>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-white/70 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="mb-1">Interviews</p>
                  <p className="text-white/80">September 2025</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-white/70 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="mb-1">Announcement</p>
                  <p className="text-white/80">Early October 2025</p>
                </div>
              </div>
            </div>

            <p className="text-white/90 mt-6">
              The grantee will embark on a research trip in <strong>February 2026</strong>.
            </p>
          </div>

          {/* Distinguished Jury 2025 */}
          <div className="mb-16">
            <h3 className="text-3xl mb-8">Distinguished Jury 2025-2026</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {jury2025.map((member, index) => (
                <div key={index} className="bg-gray-50 p-6 rounded-lg">
                  <h4 className="text-xl mb-2">{member.name}</h4>
                  <p className="text-gray-600">{member.role}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Past Winners */}
          <div>
            <h3 className="text-3xl mb-8">Past Winners (2015-2022)</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {pastWinners.map((winner, index) => (
                <div
                  key={index}
                  className="bg-white border border-gray-200 p-6 rounded-lg hover:shadow-lg transition-shadow"
                >
                  <p className="text-3xl mb-3">{winner.year}</p>
                  <h4 className="text-lg mb-2">{winner.name}</h4>
                  {winner.role && <p className="text-sm text-gray-600">{winner.role}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
