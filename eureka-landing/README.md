# Eureka! Pitching Competition 2026 - Landing Page

A modern, responsive landing page for the Eureka! Pitching Competition 2026, built with React, Vite, Tailwind CSS, and Framer Motion.

## ✨ Features

- **Modern Design**: Professional startup/event aesthetic with premium visual hierarchy
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Accessible**: WCAG compliant with proper ARIA attributes, keyboard navigation, and screen reader support
- **Smooth Animations**: Subtle Framer Motion animations with respect for reduced motion preferences
- **Easy Configuration**: Centralized configuration file for easy updates
- **Performance Optimized**: Fast loading with modern build tools

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and micro-interactions
- **Lucide React** - Beautiful, customizable icons

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone or download the project**
   ```bash
   # If you have the project files, navigate to the project directory
   cd eureka-landing
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   - The development server will start on `http://localhost:3000`
   - The page will automatically reload when you make changes

### Building for Production

```bash
npm run build
# or
yarn build
```

The built files will be in the `dist` directory, ready for deployment.

## ⚙️ Configuration

### Important URLs and Information

Before deploying, update the following in `src/config.js`:

```javascript
export const CONFIG = {
  // 🚨 REQUIRED: Replace with your actual registration form URL
  registrationFormUrl: "YOUR_REGISTRATION_FORM_URL_HERE",
  
  // 🚨 REQUIRED: Replace with actual NEC ID
  placeholders: {
    necId: "NEC_ID_PLACEHOLDER",
  },
  
  // 📧 Update contact information
  contact: {
    email: "contact@ecell.example.com",
    phone: "+91-XXXXXXXXXX",
  },
  
  // 🌐 Update social media links
  social: {
    website: "https://ecell.example.com",
    instagram: "https://instagram.com/ecell.example",
    linkedin: "https://linkedin.com/company/ecell-example",
    twitter: "https://twitter.com/ecell_example",
  }
};
```

### Judge Information

Update judge details in `src/components/Judges.jsx`:

```javascript
const judges = [
  {
    name: "Actual Judge Name",
    role: "Their Role/Title",
    organization: "Company/Organization",
    image: "path/to/judge/photo.jpg", // Add actual photos
  },
  // ... more judges
];
```

## 📱 Responsive Breakpoints

The design uses Tailwind CSS breakpoints:

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px  
- **Desktop**: 1024px+
- **Large Desktop**: 1280px+

## ♿ Accessibility Features

- **Keyboard Navigation**: Full keyboard support for all interactive elements
- **Screen Reader Support**: Proper ARIA labels and semantic HTML
- **Focus Management**: Visible focus indicators and logical tab order
- **Reduced Motion**: Respects user's motion preferences
- **Color Contrast**: WCAG AA compliant color combinations
- **Skip Links**: Skip to main content for screen readers

## 📝 Content Sections

The landing page includes these sections:

1. **Navbar** - Navigation with mobile hamburger menu
2. **Hero** - Main call-to-action with animated graphics  
3. **About** - Competition overview with feature cards
4. **Eligibility** - Who can participate
5. **How It Works** - 4-step process visualization
6. **Pitch Format** - 2+3 minute format explanation
7. **Timeline** - Important dates with emphasis on deadlines
8. **Registration Requirement** - Dual registration process
9. **Benefits** - Why participate (5 key benefits)
10. **Judges** - Jury panel (easily updatable)
11. **Preparation** - Pitch preparation guidance
12. **FAQ** - Accordion-style frequently asked questions
13. **Final CTA** - Impressive final call-to-action
14. **Footer** - Links, contact, and social media

## 🎨 Customization

### Colors

The color scheme can be modified in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    // Blue color palette
    500: '#3b82f6',
    600: '#2563eb',
    // ... more shades
  },
  accent: {
    // Light blue/cyan palette  
    500: '#0ea5e9',
    600: '#0284c7',
    // ... more shades
  }
}
```

### Animations

Framer Motion animations can be customized in each component. The design respects `prefers-reduced-motion` for accessibility.

## 📂 Project Structure

```
eureka-landing/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Benefits.jsx
│   │   ├── Eligibility.jsx
│   │   ├── ErrorBoundary.jsx
│   │   ├── FAQ.jsx
│   │   ├── FinalCTA.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── HowItWorks.jsx
│   │   ├── Judges.jsx
│   │   ├── Navbar.jsx
│   │   ├── PitchFormat.jsx
│   │   ├── Preparation.jsx
│   │   ├── RegistrationRequirement.jsx
│   │   ├── SkipLink.jsx
│   │   └── Timeline.jsx
│   ├── App.jsx
│   ├── config.js
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## 🚀 Deployment

### Netlify

1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Configure redirects for SPA routing if needed

### Vercel

1. Connect your repository to Vercel
2. Set build command: `npm run build`
3. Set output directory: `dist`

### Other Platforms

The built files in `dist` can be deployed to any static hosting service.

## 📋 Pre-Launch Checklist

- [ ] Update `registrationFormUrl` in config.js
- [ ] Replace `NEC_ID_PLACEHOLDER` with actual NEC ID
- [ ] Update contact information (email, phone)
- [ ] Update social media links
- [ ] Replace judge placeholders with actual judge information
- [ ] Add real judge photos
- [ ] Test all registration links
- [ ] Test on mobile devices
- [ ] Verify accessibility with screen reader
- [ ] Check performance with Lighthouse
- [ ] Test form submissions

## 🔧 Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Run linting
npm run lint
```

## 📞 Support

For technical issues or questions about the website:
- Check the browser console for error messages
- Ensure all dependencies are installed correctly
- Verify Node.js version compatibility

For content updates:
- Most text can be updated in individual component files
- URLs and contact info are centralized in `src/config.js`
- Judge information is in `src/components/Judges.jsx`

## 📄 License

This project is built for the E-Cell Eureka! Pitching Competition 2026. All rights reserved.

---

**Built with ❤️ for entrepreneurial excellence**