# Saat Saath Arts Foundation Website

A comprehensive, picture-centric website for the Saat Saath Arts Foundation showcasing their grants, programs, and initiatives.

## Features

### 🎨 Visual Experience
- Full-screen hero slideshow with smooth transitions
- Large, prominent imagery throughout (600px+ heights)
- Hover effects and interactive galleries
- Grayscale-to-color image transitions

### 📱 Navigation
- Smooth scroll navigation
- Responsive mobile menu
- Fixed header with transparency effects
- Clean navigation order: About > Grants > Programs > Sculpture Park

### 🎓 Grants Section
- Tabbed interface for Current (SSA-IAF) and Archive grants
- Interactive profile cards for awardees and jury members
- Detailed modal views for each profile
- **AI Grant Mentor** feature (requires Gemini API key)
  - Helps applicants refine research ideas
  - Provides curatorial alignment feedback
  - Suggests lines of inquiry

### 🏛️ Programs & Exhibitions
- Interactive program cards
- Detailed exhibition modal for "Conjectures on a Paper Sky"
- Links to external resources (Google Arts & Culture)
- Visitor testimonials

### 🔊 Accessibility Features
- Text-to-speech for Mission statement (requires Gemini API key)
- Keyboard navigation support
- Screen reader friendly

### 🎭 Modals
1. **Profile Modal** - Detailed bios for curators and jury members
2. **AI Grant Mentor Modal** - Interactive grant application assistance
3. **Exhibition Details Modal** - Comprehensive exhibition information

## API Integration

The site includes optional Gemini API features:

### Setting up Gemini API (Optional)
1. Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
2. The API key variable is located at line 291 in `/App.tsx`:
   ```typescript
   const apiKey = ""; // Add your API key here
   ```

### Features requiring API:
- **AI Grant Mentor**: Analyzes research proposals
- **Text-to-Speech**: Reads the mission statement aloud

Without an API key, the site functions fully except for these AI features.

## Images

### Current Images
- Hero slideshow uses Unsplash images
- Program cards use Unsplash images
- Profile images use UI Avatars as fallbacks

### Custom Image (Optional)
- `/hibda.jpg` - Photo for Habda Rashid (2025-26 Awardee)
- Place this file in the public directory if available

## Structure

```
/
├── App.tsx                 # Main application component
├── styles/
│   └── globals.css        # Global styles and animations
└── components/
    ├── figma/
    │   └── ImageWithFallback.tsx
    └── ui/                # UI components library
```

## Key Sections

1. **Hero** - Full-screen slideshow with CTAs
2. **About** - Foundation overview and leadership
3. **Grants** - Current and archived grant programs with interactive profiles
4. **Programs** - Exhibition and project showcase
5. **Footer** - Contact information and quick links

## Contact Information

- General: info@saatsaathartsfoundation.org
- Grants: grants@saatsaathartsfoundation.org
- Programs: programs@saatsaathartsfoundation.org
- Instagram: [@saatsaatharts.foundation](https://www.instagram.com/saatsaatharts.foundation)

## External Links

- [The Sculpture Park Jaipur](https://www.thesculpturepark.org/)
- [Wind Study - Google Arts & Culture](https://artsandculture.google.com/experiment/wind-study/zAHUy9ySexx5qw)

## Technical Details

- **Framework**: React with TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Fonts**: Inter (Google Fonts)
- **Animations**: Custom CSS keyframes
- **API**: Google Gemini (optional)

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Responsive design for mobile, tablet, and desktop
- Optimized for screens from 320px to 4K

---

Built with intent for the Saat Saath Arts Foundation
