# Voltage and Vibes - Biofield Tuning & Sound Healing

A modern, professional website showcasing Biofield Tuning and sound healing services by Christina. Built with React, TypeScript, and Firebase for optimal performance and scalability.

## 🚀 Features

- **Modern React 18** with TypeScript for type safety
- **Firebase Integration** (Auth, Firestore, Storage, Functions, Hosting)
- **Scalable SCSS Architecture** with theme system
- **Component-Based Content Management** for flexible layouts
- **Mobile-First Responsive Design** with accessibility features
- **Performance Optimized** with code splitting and lazy loading
- **Developer Experience** with hot reload, linting, and comprehensive documentation
- **React Native Ready** architecture for easy mobile app conversion

## 🏗️ Architecture

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: SCSS with CSS Custom Properties and theme system
- **Backend**: Firebase (Firestore, Auth, Storage, Functions)
- **Deployment**: Firebase Hosting on Google Cloud Platform
- **Development**: ESLint, TypeScript strict mode, hot module replacement

## 📦 Quick Start

### Prerequisites

- Node.js 18+
- Firebase CLI
- Git

### Installation

1. **Clone and install dependencies:**
   ```bash
   git clone https://github.com/voltageandvibes/website.git
   cd voltageandvibes-website
   npm install
   cd functions && npm install && cd ..
   ```

2. **Set up Firebase:**
   ```bash
   firebase login
   firebase init
   cp env.example .env.local
   # Edit .env.local with your Firebase configuration
   ```

3. **Start development:**
   ```bash
   npm run dev
   ```

Visit `http://localhost:3000` to see the application.

## 📚 Documentation

- **[Setup Guide](docs/SETUP.md)** - Complete setup instructions
- **[Architecture Documentation](docs/ARCHITECTURE.md)** - System design and patterns
- **[Main Documentation](docs/README.md)** - Comprehensive project documentation

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run firebase:deploy` - Deploy to Firebase

## 🎨 Theme System

The application includes a comprehensive theme system with:
- Light/Dark modes
- Custom color schemes (blue, green, purple, orange)
- High contrast mode for accessibility
- System preference detection
- Smooth theme transitions

## 🔧 Component System

### Base Components
- **Button** - Various styles and sizes
- **Card** - Content containers with headers/footers
- **ThemeSwitcher** - Theme selection component

### Content Components
- **HeroSection** - Landing page hero with CTA
- **TextSection** - Rich text content
- **CardSection** - Grid of content cards
- **FeaturesSection** - Feature highlights with icons
- **StatsSection** - Statistics display
- **CTASection** - Call-to-action sections

### Layout Components
- **Navbar** - Navigation with mobile menu
- **Footer** - Site footer with links
- **ContentRenderer** - Dynamic content rendering

## 🔥 Firebase Integration

- **Authentication** - Email/password auth with user management
- **Firestore** - Document database with real-time updates
- **Storage** - File storage for images and documents
- **Functions** - Serverless backend functions
- **Hosting** - Global CDN deployment

## 🚀 Deployment

Deploy to Firebase Hosting:

```bash
npm run build
firebase deploy
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

- **GitHub Issues**: [Create an issue](https://github.com/voltageandvibes/website/issues)
- **Email**: hello@voltageandvibes.com
- **Documentation**: Available in the project docs

---

Built with ❤️ for Voltage and Vibes
