# Jitendra Shrestha — Premium Interactive 3D Portfolio

An immersive, cinematic 3D developer portfolio showcasing the skills, certificates, coding journey, and projects of Jitendra Shrestha. Built with modern web technologies including Next.js, React Three Fiber, GSAP, and Tailwind CSS.

---

## ✨ Features

- **Immersive 3D Graphics**: Interactive 3D scene featuring a laptop with a dynamic code-rain canvas texture powered by Three.js & React Three Fiber.
- **AI Chatbot**: An intelligent conversational agent integrated directly into the portfolio, powered by the Google Gemini API.
- **Premium UX/UI**:
  - Dark mode by default with elegant smooth scrolling (Lenis).
  - Ambient light-ray overlays and sleek glassmorphism panels.
  - Custom vertical dot navigation indicating active sections on scroll.
- **Dynamic Content**:
  - Animated stat counters (Years Coding, Projects Built, Technologies mastered).
  - Categorized Skills matrix and Interactive Coding Journey.
  - Certificates showcase.
- **Functional Contact Form**: Direct email communication using Nodemailer.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router) & [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **3D & Graphics**: [Three.js](https://threejs.org/), `@react-three/fiber`, `@react-three/drei`
- **Animations**: [Framer Motion](https://www.framer.com/motion/) & [GSAP](https://gsap.com/)
- **Smooth Scroll**: `@studio-freight/react-lenis`
- **AI Integration**: `@google/genai` (Gemini API)
- **Backend / Mailer**: [Nodemailer](https://nodemailer.com/)

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd jitendra-portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env.local` file in the root directory and add the following keys:
   ```env
   # Email Credentials for Contact Form
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   EMAIL_TO=recipient-email@domain.com

   # Gemini API Key for AI Chatbot
   GEMINI_API_KEY=your-gemini-api-key
   ```

4. **Run the Development Server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

5. **Build for Production:**
   ```bash
   npm run build
   ```

---

## 📂 Project Structure

- `app/` - App router layouts, pages, and API routes (including contact form and chatbot).
- `components/` - Global components (Navbar, Loader, etc.) and UI assets.
- `sections/` - Modular portfolio sections (Hero, About, Projects, Skills, Certificates, CodingJourney, Contact, Footer).
- `constants/` - Portfolio configuration data and static assets metadata.
- `public/` - Public assets including certificates, logos, and project images.
