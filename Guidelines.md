import logoBlack from 'figma:asset/ee757024a574309d5ae6caee3f927618461918f8.png';
import logoGray from 'figma:asset/e73b8ac7586f8be3411e5be969419f2358d7f584.png';

export function BrandGuide() {
  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center bg-black text-white">
        <div className="text-center px-6">
          <h1 className="text-6xl md:text-8xl mb-8 tracking-tight">Saat Saath</h1>
          <p className="text-xl md:text-2xl text-gray-400 tracking-wide">Brand Guide</p>
        </div>
      </section>

      {/* Logo Section */}
      <section className="min-h-screen grid grid-cols-1 md:grid-cols-3">
        {/* Logo Variations */}
        <div className="bg-white flex items-center justify-center p-12 border-r border-gray-200">
          <div className="text-center">
            <img src={logoBlack} alt="Primary Logo" className="h-16 mx-auto mb-8" />
            <img src={logoGray} alt="Gray Logo" className="h-16 mx-auto mb-8" />
            <img src={logoBlack} alt="Black Logo" className="h-16 mx-auto mb-8" />
            <img src={logoGray} alt="Light Logo" className="h-16 mx-auto" />
          </div>
        </div>

        {/* Logo Title */}
        <div className="bg-gray-900 flex items-center justify-center p-12 border-r border-gray-700">
          <div className="text-center">
            <h2 className="text-5xl md:text-6xl text-white tracking-tight">Logo</h2>
          </div>
        </div>

        {/* Logo Description */}
        <div className="bg-black text-white p-12 flex items-center">
          <div className="max-w-md">
            <p className="mb-6 text-lg leading-relaxed">
              The Saat Saath Arts Foundation wordmark represents our commitment to contemporary art and cultural excellence.
            </p>
            <p className="mb-6 leading-relaxed">
              Clean, minimal letterforms with generous spacing embody sophistication and clarity—core values of our curatorial approach.
            </p>
            <p className="text-gray-400 leading-relaxed">
              The logo should always maintain proper proportions and clear space. Minimum height: 48px digital, 0.5 inches print.
            </p>
          </div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="min-h-screen bg-white text-black p-12 md:p-24 flex items-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-7xl mb-12 tracking-tight">Brand Story</h2>
          <div className="space-y-8 text-lg md:text-xl leading-relaxed">
            <p>
              Saat Saath Arts Foundation is a reflection of cultural heritage meeting contemporary vision, inspired by the majestic beauty of Jaipur's historic forts.
            </p>
            <p>
              Rooted in the rich artistic traditions of India yet expressed through modern curatorial practice, we connect the ancient and the present—bringing world-class sculpture to the timeless landscape of Jaigarh Fort.
            </p>
            <p className="text-gray-600">
              Every exhibition is a quiet conversation between craft and consciousness, reminding us that art can hold deep meaning while remaining accessible.
            </p>
            <p className="text-gray-600">
              It's not just a foundation—it's a space where heritage meets innovation, and design becomes a journey back to cultural roots.
            </p>
          </div>
        </div>
      </section>

      {/* Color Palette Section */}
      <section className="min-h-screen">
        <div className="grid grid-cols-1 md:grid-cols-2 min-h-screen">
          {/* Left: Title */}
          <div className="bg-black text-white flex items-center justify-center p-12">
            <h2 className="text-5xl md:text-7xl tracking-tight">Color<br />Palette</h2>
          </div>

          {/* Right: Colors */}
          <div className="grid grid-cols-2">
            {/* Black */}
            <div className="bg-black text-white flex items-center justify-center p-12">
              <div className="text-center">
                <div className="w-24 h-24 bg-white rounded-full mx-auto mb-6 border-2 border-white"></div>
                <p className="text-xl mb-2">Black</p>
                <p className="text-sm text-gray-400">#000000</p>
                <p className="text-xs text-gray-500 mt-1">Primary</p>
              </div>
            </div>

            {/* White */}
            <div className="bg-white border-l border-gray-200 flex items-center justify-center p-12">
              <div className="text-center">
                <div className="w-24 h-24 bg-white rounded-full mx-auto mb-6 border-2 border-gray-300"></div>
                <p className="text-xl mb-2">White</p>
                <p className="text-sm text-gray-600">#FFFFFF</p>
                <p className="text-xs text-gray-400 mt-1">Background</p>
              </div>
            </div>

            {/* Deep Black */}
            <div className="bg-gray-900 text-white flex items-center justify-center p-12 border-t border-gray-700">
              <div className="text-center">
                <div className="w-24 h-24 rounded-full mx-auto mb-6 border-2 border-gray-700" style={{backgroundColor: '#030213'}}></div>
                <p className="text-xl mb-2">Deep Black</p>
                <p className="text-sm text-gray-400">#030213</p>
                <p className="text-xs text-gray-500 mt-1">Text</p>
              </div>
            </div>

            {/* Gray */}
            <div className="bg-gray-100 border-l border-t border-gray-200 flex items-center justify-center p-12">
              <div className="text-center">
                <div className="w-24 h-24 rounded-full mx-auto mb-6" style={{backgroundColor: '#717182'}}></div>
                <p className="text-xl mb-2">Gray</p>
                <p className="text-sm text-gray-600">#717182</p>
                <p className="text-xs text-gray-400 mt-1">Secondary</p>
              </div>
            </div>
          </div>
        </div>

        {/* Color Philosophy */}
        <div className="bg-gray-900 text-white p-12 md:p-24">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl md:text-4xl mb-8">Color Philosophy</h3>
            <p className="text-lg md:text-xl leading-relaxed text-gray-300">
              Our monochromatic palette reflects sophistication, timelessness, and clarity. Black and white create powerful contrast, while gray tones provide subtle hierarchy and breathing room. This restrained palette allows the sculpture and art to take center stage.
            </p>
          </div>
        </div>
      </section>

      {/* Typography Section */}
      <section className="min-h-screen bg-white">
        <div className="max-w-6xl mx-auto p-12 md:p-24">
          <h2 className="text-5xl md:text-7xl mb-16 tracking-tight">Typography</h2>
          
          <div className="space-y-16">
            {/* Typeface */}
            <div className="border-b border-gray-200 pb-16">
              <p className="text-gray-600 mb-4">Primary Typeface</p>
              <p className="text-4xl md:text-6xl tracking-tight">SAAT SAATH ARTS FOUNDATION</p>
              <p className="text-xl text-gray-500 mt-4">System Sans-Serif Stack</p>
            </div>

            {/* Type Scale */}
            <div className="space-y-12">
              <div className="border-b border-gray-100 pb-8">
                <p className="text-sm text-gray-500 mb-2">Heading 1 • 36px • Medium</p>
                <h1>Contemporary Sculpture in Historic Settings</h1>
              </div>
              
              <div className="border-b border-gray-100 pb-8">
                <p className="text-sm text-gray-500 mb-2">Heading 2 • 30px • Medium</p>
                <h2>Curatorial Excellence and Innovation</h2>
              </div>
              
              <div className="border-b border-gray-100 pb-8">
                <p className="text-sm text-gray-500 mb-2">Heading 3 • 24px • Medium</p>
                <h3>Heritage Meets Contemporary Vision</h3>
              </div>
              
              <div className="border-b border-gray-100 pb-8">
                <p className="text-sm text-gray-500 mb-2">Body • 16px • Regular</p>
                <p>Saat Saath Arts Foundation presents world-class sculpture exhibitions at the magnificent Jaigarh Fort in Jaipur, creating unique dialogues between contemporary art and historic architecture.</p>
              </div>
            </div>

            {/* Typography Guidelines */}
            <div className="bg-gray-50 p-8 md:p-12">
              <h3 className="text-2xl mb-6">Guidelines</h3>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-black">→</span>
                  <span>Use medium weight (500) for all headings and emphasis</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-black">→</span>
                  <span>Body text uses regular weight (400) for optimal readability</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-black">→</span>
                  <span>Line height: 1.5 across all text for consistent rhythm</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-black">→</span>
                  <span>Maximum line length: 80 characters for comfortable reading</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Imagery Section */}
      <section className="min-h-screen bg-black text-white">
        <div className="grid grid-cols-1 md:grid-cols-2 min-h-screen">
          {/* Left: Title & Guidelines */}
          <div className="p-12 md:p-24 flex items-center">
            <div>
              <h2 className="text-5xl md:text-7xl mb-12 tracking-tight">Imagery</h2>
              
              <div className="space-y-8 text-gray-300">
                <div>
                  <h3 className="text-xl text-white mb-3">Photography Style</h3>
                  <p className="leading-relaxed">
                    High-contrast imagery that captures sculpture in the dramatic landscapes of Jaipur's historic forts. Natural lighting, authentic representation, environmental context.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl text-white mb-3">Treatment</h3>
                  <p className="leading-relaxed">
                    All images use sharp, square corners (border-radius: 0). No rounded edges. Minimal editing to preserve authenticity and the integrity of the artwork.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl text-white mb-3">Composition</h3>
                  <p className="leading-relaxed">
                    Show sculpture within context—include fort architecture, natural landscapes, and scale references. Capture the dialogue between art and environment.
                  </p>
                </div>

                <div className="border-t border-gray-700 pt-8 mt-8">
                  <div className="grid grid-cols-2 gap-8 text-sm">
                    <div>
                      <p className="text-green-400 mb-2">✓ DO</p>
                      <ul className="space-y-1 text-gray-400">
                        <li>Sharp corners</li>
                        <li>Natural lighting</li>
                        <li>Environmental context</li>
                        <li>High resolution</li>
                      </ul>
                    </div>
                    <div>
                      <p className="text-red-400 mb-2">✗ DON'T</p>
                      <ul className="space-y-1 text-gray-400">
                        <li>Rounded corners</li>
                        <li>Heavy filters</li>
                        <li>Isolated subjects</li>
                        <li>Low quality</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Visual Example */}
          <div className="bg-gray-800 flex items-center justify-center p-12">
            <div className="text-center">
              <div className="w-full max-w-md aspect-square bg-gray-700 mb-6 flex items-center justify-center">
                <p className="text-gray-500 text-sm">Image Example<br/>Sharp Corners • Natural Light<br/>Environmental Context</p>
              </div>
              <p className="text-sm text-gray-400">Example: Sculpture at Jaigarh Fort</p>
            </div>
          </div>
        </div>
      </section>

      {/* Voice & Tone Section */}
      <section className="min-h-screen bg-white p-12 md:p-24 flex items-center">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-5xl md:text-7xl mb-16 tracking-tight">Voice & Tone</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div className="bg-gray-50 p-8 md:p-12">
              <h3 className="text-2xl mb-6">We Are</h3>
              <ul className="space-y-4 text-lg">
                <li className="flex items-start gap-3">
                  <span>→</span>
                  <span>Professional and knowledgeable</span>
                </li>
                <li className="flex items-start gap-3">
                  <span>→</span>
                  <span>Clear and direct</span>
                </li>
                <li className="flex items-start gap-3">
                  <span>→</span>
                  <span>Welcoming and inclusive</span>
                </li>
                <li className="flex items-start gap-3">
                  <span>→</span>
                  <span>Culturally respectful</span>
                </li>
                <li className="flex items-start gap-3">
                  <span>→</span>
                  <span>Contemporary yet timeless</span>
                </li>
              </ul>
            </div>

            <div className="bg-black text-white p-8 md:p-12">
              <h3 className="text-2xl mb-6">We Are Not</h3>
              <ul className="space-y-4 text-lg text-gray-300">
                <li className="flex items-start gap-3">
                  <span>→</span>
                  <span>Pretentious or elitist</span>
                </li>
                <li className="flex items-start gap-3">
                  <span>→</span>
                  <span>Overly academic</span>
                </li>
                <li className="flex items-start gap-3">
                  <span>→</span>
                  <span>Casual or informal</span>
                </li>
                <li className="flex items-start gap-3">
                  <span>→</span>
                  <span>Trendy or ephemeral</span>
                </li>
                <li className="flex items-start gap-3">
                  <span>→</span>
                  <span>Purely commercial</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-12">
            <p className="text-xl md:text-2xl leading-relaxed text-gray-700">
              Saat Saath Arts Foundation communicates with clarity, sophistication, and accessibility. Our voice is knowledgeable yet approachable, reflecting our commitment to making contemporary art accessible while maintaining curatorial excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Layout & Spacing Section */}
      <section className="min-h-screen bg-gray-900 text-white p-12 md:p-24 flex items-center">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-5xl md:text-7xl mb-16 tracking-tight">Layout & Spacing</h2>
          
          <div className="space-y-12">
            {/* Principles */}
            <div className="mb-16">
              <h3 className="text-3xl mb-8">Design Principles</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <h4 className="text-xl mb-3">Generous Space</h4>
                  <p className="text-gray-400 leading-relaxed">
                    Allow content to breathe with ample margins and padding. White space is as important as content.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl mb-3">Grid Structure</h4>
                  <p className="text-gray-400 leading-relaxed">
                    Use consistent column systems for alignment. Structure creates visual harmony.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl mb-3">Clear Hierarchy</h4>
                  <p className="text-gray-400 leading-relaxed">
                    Establish visual order through size, weight, and spacing relationships.
                  </p>
                </div>
              </div>
            </div>

            {/* Spacing Scale */}
            <div className="border-t border-gray-700 pt-12">
              <h3 className="text-3xl mb-8">Spacing Scale</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-6">
                  <div className="w-20 text-sm text-gray-400">4px</div>
                  <div className="h-1 bg-white" style={{width: '4px'}}></div>
                  <p className="text-gray-400">Minimal</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-20 text-sm text-gray-400">8px</div>
                  <div className="h-1 bg-white" style={{width: '8px'}}></div>
                  <p className="text-gray-400">Tight</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-20 text-sm text-gray-400">16px</div>
                  <div className="h-1 bg-white" style={{width: '16px'}}></div>
                  <p className="text-gray-400">Small</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-20 text-sm text-gray-400">24px</div>
                  <div className="h-1 bg-white" style={{width: '24px'}}></div>
                  <p className="text-gray-400">Medium</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-20 text-sm text-gray-400">32px</div>
                  <div className="h-1 bg-white" style={{width: '32px'}}></div>
                  <p className="text-gray-400">Large</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-20 text-sm text-gray-400">48px</div>
                  <div className="h-1 bg-white" style={{width: '48px'}}></div>
                  <p className="text-gray-400">Section</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-20 text-sm text-gray-400">64px</div>
                  <div className="h-1 bg-white" style={{width: '64px'}}></div>
                  <p className="text-gray-400">Major</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Digital Standards Section */}
      <section className="min-h-screen bg-white p-12 md:p-24 flex items-center">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-5xl md:text-7xl mb-16 tracking-tight">Digital Standards</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Website Standards */}
            <div>
              <h3 className="text-3xl mb-8">Website</h3>
              <ul className="space-y-4 text-lg text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-black">→</span>
                  <span>Text-only navigation in order: About &gt; Vision &gt; Sculpture Park &gt; Curatorial Research Grant</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-black">→</span>
                  <span>Larger logo in header for brand prominence</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-black">→</span>
                  <span>No rounded corners on any images (border-radius: 0)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-black">→</span>
                  <span>Fully responsive across all devices</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-black">→</span>
                  <span>WCAG AA accessibility minimum</span>
                </li>
              </ul>
            </div>

            {/* Interactive Elements */}
            <div>
              <h3 className="text-3xl mb-8">Interactions</h3>
              <ul className="space-y-4 text-lg text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-black">→</span>
                  <span>Clean, minimal button styles with subtle hover states</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-black">→</span>
                  <span>Links clearly distinguished from body text</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-black">→</span>
                  <span>Google Maps integration for fort locations</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-black">→</span>
                  <span>Purposeful animations that enhance usability</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-black">→</span>
                  <span>Fast load times and optimized performance</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-16 bg-gray-50 p-8 md:p-12">
            <h3 className="text-2xl mb-4">Core Navigation</h3>
            <p className="text-gray-700 text-lg mb-6">
              The website features view-based navigation where the home page displays Hero and About sections, with separate views for Vision, Sculpture Park, and Curatorial Research Grant.
            </p>
            <div className="flex flex-wrap gap-4">
              <span className="px-4 py-2 bg-white border border-gray-200">About</span>
              <span className="text-gray-400">→</span>
              <span className="px-4 py-2 bg-white border border-gray-200">Vision</span>
              <span className="text-gray-400">→</span>
              <span className="px-4 py-2 bg-white border border-gray-200">Sculpture Park</span>
              <span className="text-gray-400">→</span>
              <span className="px-4 py-2 bg-white border border-gray-200">Curatorial Research Grant</span>
            </div>
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="min-h-screen bg-black text-white p-12 md:p-24 flex items-center">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-5xl md:text-7xl mb-16 tracking-tight">Our Locations</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Jaigarh Fort */}
            <div className="border border-gray-700 p-8 md:p-12">
              <h3 className="text-3xl mb-4">Jaigarh Fort</h3>
              <p className="text-xl text-gray-400 mb-6">Primary Sculpture Park</p>
              <p className="text-gray-300 leading-relaxed">
                Perched on the Aravalli hills, Jaigarh Fort provides a dramatic backdrop for contemporary sculpture. The fort's historic ramparts and panoramic views of Jaipur create an unparalleled setting for artistic dialogue.
              </p>
            </div>

          </div>

          <div className="mt-16 border-t border-gray-700 pt-12">
            <p className="text-xl text-gray-400 leading-relaxed">
              The location features comprehensive Google Maps integration with global navigation options, enabling visitors from anywhere to plan their journey via flights, trains, and local transportation.
            </p>
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="min-h-screen bg-gray-50 p-12 md:p-24 flex items-center">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-5xl md:text-7xl mb-16 tracking-tight">Applications</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-8 border border-gray-200">
              <h3 className="text-2xl mb-6">Digital</h3>
              <ul className="space-y-3 text-gray-700">
                <li>Website & web applications</li>
                <li>Email communications</li>
                <li>Social media profiles</li>
                <li>Digital presentations</li>
                <li>Online advertisements</li>
                <li>Virtual exhibitions</li>
              </ul>
            </div>

            <div className="bg-white p-8 border border-gray-200">
              <h3 className="text-2xl mb-6">Print</h3>
              <ul className="space-y-3 text-gray-700">
                <li>Exhibition catalogs</li>
                <li>Printed collateral</li>
                <li>Fort signage</li>
                <li>Promotional materials</li>
                <li>Business stationery</li>
                <li>Grant materials</li>
              </ul>
            </div>

            <div className="bg-white p-8 border border-gray-200">
              <h3 className="text-2xl mb-6">Environmental</h3>
              <ul className="space-y-3 text-gray-700">
                <li>Wayfinding systems</li>
                <li>Exhibition graphics</li>
                <li>Wall text & labels</li>
                <li>Directional signage</li>
                <li>Information boards</li>
                <li>Site installations</li>
              </ul>
            </div>
          </div>

          <div className="bg-black text-white p-8 md:p-12">
            <h3 className="text-2xl mb-4">Brand Consistency</h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              Whether digital or physical, all branded materials should maintain the foundation's sophisticated, minimal aesthetic. Use the established color palette, typography, and imagery guidelines to create cohesive experiences across all touchpoints.
            </p>
          </div>
        </div>
      </section>

      {/* Closing Section */}
      <section className="min-h-screen bg-black text-white flex items-center justify-center p-12">
        <div className="max-w-4xl text-center">
          <h2 className="text-5xl md:text-7xl mb-12 tracking-tight">Brand Inquiries</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed mb-8">
            For questions about brand usage, partnership opportunities, or to request logo files and additional brand assets, please contact the Saat Saath Arts Foundation team.
          </p>
          <p className="text-gray-500 mt-12">
            This brand guide is a living document and may be updated periodically to reflect the evolving identity of Saat Saath Arts Foundation.
          </p>
        </div>
      </section>
    </div>
  );
}