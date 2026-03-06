import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { FileText, Users, Award, Calendar } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';

export function CuratorialGrant() {
  const [selectedAwardee, setSelectedAwardee] = useState<string | null>(null);

  const awardees = [
    {
      name: 'Catherine David',
      year: '2019',
      image: 'https://images.unsplash.com/photo-1730509408382-748d029360ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGN1cmF0b3J8ZW58MXx8fHwxNzY0MjE3NjM0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      bio: 'Catherine David is a renowned curator and former director of the Wexner Center for the Arts. Her research focuses on contemporary art practices and institutional critique.',
      project: 'Explored the relationship between contemporary sculpture and historic architecture, with a focus on site-specific interventions in heritage contexts.',
      impact: 'Her research contributed to new methodologies for integrating contemporary art within historic fort complexes, influencing curatorial practices across South Asia.'
    },
    {
      name: 'Lauren Cornell',
      year: '2020',
      image: 'https://images.unsplash.com/photo-1637761566180-9dbde4fdab77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGFydCUyMGRpcmVjdG9yfGVufDF8fHx8MTc2NDIxNzYzNHww&ixlib=rb-4.1.0&q=80&w=1080',
      bio: 'Lauren Cornell is a curator and writer specializing in digital art and new media. She has been at the forefront of exploring technology\'s role in contemporary art.',
      project: 'Investigated digital interventions in physical sculpture parks, examining how technology can enhance visitor experiences in historic sites.',
      impact: 'Developed innovative frameworks for integrating digital art experiences within traditional sculpture park settings, expanding the foundation\'s curatorial vision.'
    },
    {
      name: 'Rachel Kent',
      year: '2021',
      image: 'https://images.unsplash.com/photo-1736501864977-c43dd6de148f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMG11c2V1bSUyMGRpcmVjdG9yfGVufDF8fHx8MTc2NDIxNzYzNHww&ixlib=rb-4.1.0&q=80&w=1080',
      bio: 'Rachel Kent is a museum director and curator known for her work on contemporary sculpture and public art. She has curated numerous international exhibitions.',
      project: 'Researched community engagement strategies for sculpture parks in historic settings, focusing on local artist collaborations and public programming.',
      impact: 'Created sustainable models for community-centered curatorial practices that balance heritage preservation with contemporary artistic intervention.'
    },
    {
      name: 'Dieter Roelstraete',
      year: '2022',
      image: 'https://images.unsplash.com/photo-1759486999883-4797c4e28c90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBhcnQlMjBjdXJhdG9yfGVufDF8fHx8MTc2NDIxNzYzNHww&ixlib=rb-4.1.0&q=80&w=1080',
      bio: 'Dieter Roelstraete is a curator, critic, and philosopher. His work explores the intersections of art history, contemporary practice, and cultural theory.',
      project: 'Examined the philosophical dimensions of sculpture in landscape, particularly within the context of Indian heritage sites and Mughal architecture.',
      impact: 'His theoretical framework has informed how the foundation approaches the dialogue between contemporary sculpture and historic fortification architecture.'
    },
    {
      name: 'Helen Pheby',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1758521233185-22c2ef47c54e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGFydCUyMGhpc3RvcmlhbnxlbnwxfHx8fDE3NjQyMTc2MzV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      bio: 'Helen Pheby is an art historian and curator specializing in South Asian contemporary art. Her research bridges traditional crafts and modern artistic practices.',
      project: 'Developed a comprehensive study on material culture in contemporary Indian sculpture, examining traditional techniques in modern contexts.',
      impact: 'Her research has enriched understanding of material heritage in contemporary sculpture, influencing artist selection and exhibition programming.'
    },
    {
      name: 'Laura Raicovich',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1685540127257-dcb53cb9f22e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGN1bHR1cmFsJTIwZGlyZWN0b3J8ZW58MXx8fHwxNzY0MjE3NjM1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      bio: 'Laura Raicovich is a cultural leader and author focused on museum ethics, public engagement, and institutional transformation.',
      project: 'Studied inclusive curatorial practices for public sculpture parks, addressing accessibility, representation, and social justice in heritage spaces.',
      impact: 'Transformed the foundation\'s approach to visitor engagement and inclusivity, establishing new standards for accessible public art experiences.'
    },
    {
      name: 'Diana Freundl',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1730509408462-be3190250cd6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGdhbGxlcnklMjBkaXJlY3RvcnxlbnwxfHx8fDE3NjQyMTc2MzV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      bio: 'Diana Freundl is a gallery director and curator known for championing emerging artists and experimental exhibition formats.',
      project: 'Researched emerging curatorial models for outdoor sculpture exhibitions, focusing on environmental sustainability and conservation practices.',
      impact: 'Pioneered eco-conscious exhibition practices for the foundation, balancing artistic presentation with environmental stewardship at historic sites.'
    },
    {
      name: 'Nora Lawrence',
      year: '2025',
      image: 'https://images.unsplash.com/photo-1697095098675-1d02496ef86a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGFydHMlMjBsZWFkZXJ8ZW58MXx8fHwxNzY0MjE3NjM2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      bio: 'Nora Lawrence is an innovative curator and arts leader with expertise in modern and contemporary sculpture. She brings fresh perspectives to public art curation.',
      project: 'Currently developing a research framework exploring the intersection of regional craft traditions and international contemporary sculpture practices.',
      impact: 'As the 2025 winner, Nora is working to bridge local artistic traditions with global contemporary art discourse, expanding the foundation\'s cultural reach.',
      isWinner: true
    }
  ];

  return (
    <>
      {/* Full-width hero image */}
      <section className="relative h-[70vh] pt-20">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200"
          alt="Research and Curation"
          className="w-full h-full object-cover"
        />
      </section>

      <section className="py-32">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-16">
              <h2 className="text-5xl mb-6">Curatorial Research Grant</h2>
              <p className="text-gray-700 max-w-3xl text-lg">
                Supporting emerging curators and researchers in developing innovative projects 
                that explore the intersection of contemporary art, heritage, and public space.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <Card>
                <CardHeader>
                  <FileText className="w-8 h-8 mb-4" />
                  <CardTitle>Grant Overview</CardTitle>
                  <CardDescription>
                    Supporting innovative curatorial research
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-700">
                    The Saat Saath Arts Foundation Curatorial Research Grant provides funding 
                    and support for curators, researchers, and art historians to develop 
                    projects that contribute to contemporary art discourse and practice.
                  </p>
                  <p className="text-gray-700">
                    We are particularly interested in projects that engage with site-specific 
                    practices, public art, and the relationship between contemporary art and 
                    cultural heritage.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Award className="w-8 h-8 mb-4" />
                  <CardTitle>Grant Details</CardTitle>
                  <CardDescription>
                    Financial support and resources
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Grant Amount</p>
                    <p>Up to ₹5,00,000 per project</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Duration</p>
                    <p>6-12 months</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Additional Support</p>
                    <p>Access to our sculpture park locations, archival resources, and 
                       professional mentorship</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="mb-12">
              <CardHeader>
                <Users className="w-8 h-8 mb-4" />
                <CardTitle>Eligibility Criteria</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-black rounded-full mt-2 flex-shrink-0"></span>
                    <span>
                      Open to emerging curators and researchers with 2-5 years of professional 
                      experience
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-black rounded-full mt-2 flex-shrink-0"></span>
                    <span>
                      Applicants must demonstrate a strong research proposal with clear 
                      objectives and methodology
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-black rounded-full mt-2 flex-shrink-0"></span>
                    <span>
                      Priority given to projects that engage with contemporary art practices 
                      in South Asia
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-black rounded-full mt-2 flex-shrink-0"></span>
                    <span>
                      Preference for projects that include public engagement or educational 
                      components
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-black rounded-full mt-2 flex-shrink-0"></span>
                    <span>
                      No nationality restrictions; international applicants are welcome
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="mb-12">
              <CardHeader>
                <Calendar className="w-8 h-8 mb-4" />
                <CardTitle>Application Process</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h4 className="mb-2">Application Requirements</h4>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Detailed research proposal (maximum 2,000 words)</li>
                      <li>• Project timeline and budget breakdown</li>
                      <li>• Curriculum vitae</li>
                      <li>• Portfolio of previous curatorial or research work</li>
                      <li>• Two letters of recommendation</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="mb-2">Important Dates</h4>
                    <div className="space-y-2 text-gray-700">
                      <p>Application Period: January 15 - March 31</p>
                      <p>Review Period: April - May</p>
                      <p>Announcement: June 15</p>
                      <p>Project Period: July - Following June</p>
                    </div>
                  </div>

                  <div className="pt-4">
                    <Button className="w-full md:w-auto">
                      Download Application Guidelines
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Past Awardees Section */}
            <div className="mb-16">
              <h3 className="text-4xl mb-4">Past Awardees</h3>
              <p className="text-gray-700 mb-12 text-lg">
                Celebrating the talented curators and researchers who have received the Saat Saath Arts Foundation Curatorial Research Grant.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {awardees.map((awardee) => (
                  <button
                    key={awardee.name}
                    onClick={() => setSelectedAwardee(awardee.name)}
                    className="group text-left cursor-pointer transition-transform hover:scale-105"
                  >
                    <div className="aspect-[3/4] overflow-hidden mb-4 relative">
                      <ImageWithFallback
                        src={awardee.image}
                        alt={awardee.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      {awardee.isWinner && (
                        <div className="absolute top-3 right-3 bg-black text-white px-3 py-2 text-sm">
                          {awardee.year}
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                    </div>
                    <h4 className="mb-1 text-lg">{awardee.name}</h4>
                    <p className="text-sm text-gray-600">
                      {awardee.isWinner ? `Winner ${awardee.year}` : 'Awardee'}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-8 space-y-4">
              <h3 className="text-2xl">Questions?</h3>
              <p className="text-gray-700">
                For inquiries about the Curatorial Research Grant, please contact our grants 
                coordinator at grants@saatsaatharts.org or call +91-XXX-XXX-XXXX.
              </p>
              <p className="text-gray-700">
                We encourage potential applicants to reach out with questions before submitting 
                their applications.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dialog for Awardee Details */}
      {selectedAwardee && (
        <Dialog open={true} onOpenChange={() => setSelectedAwardee(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-3xl">{selectedAwardee}</DialogTitle>
              <DialogDescription className="text-lg">
                {awardees.find(awardee => awardee.name === selectedAwardee)?.year}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              <div className="aspect-[4/5] overflow-hidden">
                <ImageWithFallback
                  src={awardees.find(awardee => awardee.name === selectedAwardee)?.image || ''}
                  alt={selectedAwardee}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-gray-700 text-lg">
                <strong>Bio:</strong> {awardees.find(awardee => awardee.name === selectedAwardee)?.bio}
              </p>
              <p className="text-gray-700 text-lg">
                <strong>Project:</strong> {awardees.find(awardee => awardee.name === selectedAwardee)?.project}
              </p>
              <p className="text-gray-700 text-lg">
                <strong>Impact:</strong> {awardees.find(awardee => awardee.name === selectedAwardee)?.impact}
              </p>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}