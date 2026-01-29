<div align="center">
  <img src="https://raw.githubusercontent.com/NikhilMamilla/StepAhead/main/public/logo.png" alt="StepAhead Logo" width="120" height="120" />
  
  <h1 align="center">StepAhead</h1>

  <p align="center">
    <strong>Professional Roadmap Platform for Aspiring Engineers</strong>
    <br />
    <em>AI-powered learning paths with real-time progress tracking</em>
  </p>

  <p align="center">
    <a href="#features"><strong>Features</strong></a> •
    <a href="#tech-stack"><strong>Tech Stack</strong></a> •
    <a href="#quick-start"><strong>Quick Start</strong></a> •
    <a href="#contributing"><strong>Contributing</strong></a>
  </p>

  <br />

  <img src="https://img.shields.io/badge/Next.js-15-black?style=flat&logo=next.js" alt="Next.js 15" />
  <img src="https://img.shields.io/badge/TypeScript-5-blue?style=flat&logo=typescript" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/Firebase-Realtime-orange?style=flat&logo=firebase" alt="Firebase" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat" alt="MIT License" />
</div>

<br />

## 🎯 About StepAhead

StepAhead is a cutting-edge platform designed to transform students into professional engineers through AI-guided learning paths, interactive roadmaps, and comprehensive progress tracking. Built with modern web technologies, it provides a seamless experience for mastering technical skills and building a strong foundation for career success.

### Key Vision
Empowering the next generation of engineers with personalized learning journeys that adapt to individual goals and pace.

<br />

## ✨ Features

| Feature | Description |
|--------|-------------|
| **🔐 Smart Authentication** | Secure JWT/OAuth login with Google/GitHub and student profile management |
| **🗺️ Interactive Roadmaps** | Semester-wise learning paths for CSE & allied branches with curated resources |
| **📊 Real-time Dashboard** | Track progress, daily challenges, streaks, and skill development metrics |
| **🤖 AI-Powered Assistance** | Context-aware doubt solver and intelligent learning recommendations |
| **📄 Smart Resume Builder** | AI-generated resumes that auto-update based on GitHub projects and coding profiles |
| **🚀 Project Showcase** | Portfolio builder with GitHub integration for proof-of-work demonstration |
| **💼 Career Toolkit** | LinkedIn optimization guides, hackathon resources, and job readiness tools |
| **📈 Progress Analytics** | Detailed insights into learning velocity, completion rates, and skill matrices |

<br />

## 🛠 Tech Stack

<div align="center">

| Category | Technologies |
|----------|--------------|
| **Frontend** | ![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat) ![React](https://img.shields.io/badge/React-19-blue?style=flat) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat) |
| **Styling** | ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-lightblue?style=flat) ![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-purple?style=flat) |
| **UI Components** | ![Radix UI](https://img.shields.io/badge/Radix_UI-Primitives-orange?style=flat) ![Shadcn/ui](https://img.shields.io/badge/Shadcn/UI-Components-blue?style=flat) |
| **Backend** | ![Firebase](https://img.shields.io/badge/Firebase-Realtime-orange?style=flat) ![Firestore](https://img.shields.io/badge/Firestore-NoSQL-yellow?style=flat) |
| **AI Integration** | ![Genkit](https://img.shields.io/badge/Genkit-AI-red?style=flat) ![Google AI](https://img.shields.io/badge/Google_AI-Gemini-blue?style=flat) |
| **Charts & Data** | ![Recharts](https://img.shields.io/badge/Recharts-Data_Visualization-lightgreen?style=flat) |
| **Icons** | ![Lucide React](https://img.shields.io/badge/Lucide_React-Icons-white?style=flat) |
| **Deployment** | ![Vercel](https://img.shields.io/badge/Vercel-Hosting-black?style=flat) |

</div>

<br />

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- Firebase account (for backend services)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/NikhilMamilla/StepAhead.git
   cd StepAhead
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Environment Setup**
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket_url
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id
   GROQ_API_KEY=your_groq_api_key
   ```

4. **Run Development Server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Access the Application**
   Open [http://localhost:9002](http://localhost:9002) in your browser

### Available Scripts

```bash
# Development
npm run dev              # Start development server with Turbopack
npm run genkit:dev       # Start Genkit AI development server
npm run genkit:watch     # Watch mode for Genkit development

# Build & Deployment
npm run build            # Create production build
npm run start            # Start production server

# Quality Checks
npm run lint             # Run ESLint
npm run typecheck        # TypeScript type checking
```

<br />

## 📁 Project Structure

```
stepahead/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── (app)/          # Protected application routes
│   │   ├── (auth)/         # Authentication pages
│   │   └── api/            # API routes
│   ├── components/         # Reusable UI components
│   │   ├── auth/          # Authentication components
│   │   ├── dashboard/     # Dashboard widgets
│   │   ├── shared/        # Shared layout components
│   │   └── ui/            # Base UI components (shadcn/ui)
│   ├── ai/                # AI integration logic
│   ├── contexts/          # React contexts
│   ├── hooks/             # Custom React hooks
│   └── lib/               # Utility functions and services
├── public/                # Static assets
├── docs/                  # Documentation
└── ...
```

<br />

## 🔧 Key Components

### Authentication System
- Secure user registration and login
- JWT token management
- Protected route handling
- Social login integration (Google/GitHub)

### AI-Powered Features
- **Doubt Solver**: Context-aware question answering
- **Resume Generator**: Automated resume creation
- **Learning Recommendations**: Personalized content suggestions

### Dashboard & Analytics
- Real-time progress tracking
- Skill development visualization
- Daily challenge system
- Achievement milestones

<br />

## 🎨 Design Philosophy

StepAhead follows modern design principles with:

- **Clean Minimalist Interface**: Focus on content and usability
- **Glass Morphism Effects**: Subtle transparency and blur effects
- **Responsive Layout**: Works seamlessly across all devices
- **Consistent Color Palette**: Professional blue primary with vibrant accents
- **Micro-interactions**: Smooth animations and transitions

### Typography
- **Headings**: Space Grotesk (Bold, Modern)
- **Body Text**: Inter (Clean, Readable)

### Color Scheme
- Primary: `#29ABE2` (Vibrant Blue)
- Background: `#E5F6FD` (Light Blue)
- Accent: `#BE29E2` (Electric Purple)

<br />

## 🤝 Contributing

We welcome contributions from the community! Here's how you can help:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Maintain component reusability
- Write meaningful commit messages
- Ensure mobile responsiveness
- Add tests for new features

<br />

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

<br />

## 👤 Author

**Nikhil Mamilla**

- GitHub: [@NikhilMamilla](https://github.com/NikhilMamilla)
- LinkedIn: [Nikhil Mamilla](https://linkedin.com/in/nikhilmamilla)

<br />

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Firebase](https://firebase.google.com/) - Backend services
- [Shadcn/ui](https://ui.shadcn.com/) - Component library
- [Radix UI](https://www.radix-ui.com/) - Accessible primitives
- [Genkit](https://github.com/firebase/genkit) - AI integration framework

<br />

<div align="center">
  <p>Built with ❤️ for the next generation of engineers</p>
  <p>If you find this project helpful, please consider giving it a ⭐</p>
</div>
