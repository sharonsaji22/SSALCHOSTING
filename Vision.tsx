import { MapPin, Mail, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-black text-white py-8">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-16 mb-8">
            {/* About */}
            <div>
              <p className="text-gray-400 text-sm leading-relaxed">
                A New Delhi-based non-profit organisation advancing critical dialogue between India and the wider world through contemporary visual art.
              </p>
            </div>

            {/* Contact */}
            <div>
              <div className="flex justify-between items-baseline mb-6">
                <h3 className="text-sm uppercase tracking-wider">Contact</h3>
                <p className="text-sm uppercase tracking-wider text-gray-400">General Enquiries</p>
              </div>
              <div className="space-y-5 text-sm">
                {/* Address */}
                <div className="flex gap-3">
                  <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                  <div className="text-gray-400">
                    <p>A-7, Poorvi Marg, Block A</p>
                    <p>Vasant Vihar</p>
                    <p>New Delhi, Delhi 110057</p>
                    <p>India</p>
                  </div>
                </div>

                {/* Emails */}
                <div className="flex gap-3">
                  <Mail className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                  <div className="space-y-3">
                    <div>
                      <a href="mailto:info@saatsaathartsfoundation.org" className="text-gray-400 hover:text-[#0000FF] transition-colors">
                        info@saatsaathartsfoundation.org
                      </a>
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Grants</p>
                      <a href="mailto:grants@saatsaathartsfoundation.org" className="text-gray-400 hover:text-[#0000FF] transition-colors">
                        grants@saatsaathartsfoundation.org
                      </a>
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Programs</p>
                      <a href="mailto:programs@saatsaathartsfoundation.org" className="text-gray-400 hover:text-[#0000FF] transition-colors">
                        programs@saatsaathartsfoundation.org
                      </a>
                    </div>
                  </div>
                </div>

                {/* Social */}
                <div className="flex gap-3">
                  <Instagram className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                  <a href="https://instagram.com/saatsaatharts.foundation" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#0000FF] transition-colors">
                    @saatsaatharts.foundation
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-sm uppercase tracking-wider mb-6">Quick Links</h3>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="hover:text-[#0000FF] transition-colors cursor-pointer">Grants</li>
                <li className="hover:text-[#0000FF] transition-colors cursor-pointer">Programs</li>
                <li className="hover:text-[#0000FF] transition-colors cursor-pointer">Sculpture Park</li>
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-gray-800 pt-6 text-center">
            <p className="text-xs text-gray-500">
              © {new Date().getFullYear()} Saat Saath Arts Foundation. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
