# CrewAI Manager Pro

<div align="center">
  
**A powerful React-based web application for building, managing, and executing AI agent crews powered by Google Gemini**

[![React](https://img.shields.io/badge/React-19.2.1-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.2-green.svg)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

</div>

## 📋 Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)

## 🎯 About

CrewAI Manager Pro is a comprehensive web application designed to simplify the creation and management of AI agent crews. It provides an intuitive interface for:

- **Building crews** with multiple agents and defined roles
- **Creating tasks** for agent collaboration
- **Running crews** with real-time execution monitoring
- **Tracking logs** and performance metrics
- **Managing deployments** with API token support

Whether you're a researcher, developer, or AI enthusiast, CrewAI Manager Pro streamlines the process of orchestrating multi-agent AI systems.

## ✨ Features

- 🤖 **Multi-Agent Support** - Create teams of AI agents with distinct roles and goals
- 📋 **Task Management** - Define complex workflows and agent responsibilities
- ⚡ **Real-time Execution** - Monitor crew operations as they happen
- 💾 **Persistent Storage** - Save and manage multiple crews
- 📊 **Dashboard** - Overview of all crews and their status
- 🔧 **Crew Builder** - Intuitive interface to design agent teams
- 🚀 **API Integration** - Deploy crews with API tokens
- 🎨 **Modern UI** - Clean, responsive interface built with React
- 📱 **TypeScript Support** - Fully typed for better development experience

## 🛠️ Tech Stack

- **Frontend Framework**: React 19.2.1
- **Language**: TypeScript 5.8
- **Build Tool**: Vite 6.2
- **UI Components**: Lucide React (icons)
- **Markdown**: React Markdown
- **AI**: Google GenAI API
- **Utilities**: UUID for ID generation

## 📦 Prerequisites

- **Node.js** (v16 or higher recommended)
- **npm** or **yarn** package manager
- Google Gemini API key

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/crewai-manager-pro.git
   cd crewai-manager-pro-react
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment configuration**
   ```bash
   cp .env.example .env.local
   ```

4. **Add your Gemini API Key**
   
   Edit `.env.local` and add your API key:
   ```
   VITE_GEMINI_API_KEY=your_api_key_here
   ```
   
   Get your API key from [Google AI Studio](https://aistudio.google.com/)

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in the project root:

```env
VITE_GEMINI_API_KEY=your_google_gemini_api_key
```

## 💡 Usage

### Running the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the next available port).

### Building for Production

```bash
npm run build
```

Output will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
crewai-manager-pro-react/
├── App.tsx                 # Main application component
├── index.tsx              # React entry point
├── index.html             # HTML template
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── vite.config.ts         # Vite configuration
├── types.ts               # TypeScript type definitions
├── metadata.json          # App metadata
├── components/
│   └── Layout.tsx         # Main layout wrapper
├── pages/
│   ├── Dashboard.tsx      # Dashboard view
│   ├── CrewBuilder.tsx    # Crew creation/editing
│   └── CrewRunner.tsx     # Crew execution interface
└── services/
    └── geminiService.ts   # Google Gemini API integration
```

### Key Components

- **Dashboard**: Displays overview of all crews, their status, and quick actions
- **CrewBuilder**: Interface for creating and editing AI crews with agents and tasks
- **CrewRunner**: Executes crews and displays real-time logs and results
- **Layout**: Main application layout with navigation

### Core Types (types.ts)

The application uses several main types:
- `Crew` - Represents an AI agent crew
- `Agent` - Individual AI agent with role and goals
- `Task` - Specific task to be executed by an agent
- `RunLog` - Execution log entry
- `AppView` - Current application view state

## 🔌 API Integration

The application integrates with Google's Gemini API for AI capabilities. All API calls are handled through `geminiService.ts`.

### Gemini Service

- Handles API communication
- Manages request/response formatting
- Processes streaming responses
- Error handling and retry logic

## 🌟 Features in Detail

### Crew Management
- Create, edit, and delete agent crews
- Assign roles and backstories to agents
- Define goals and expected outputs for tasks
- Color-code agents for visual organization

### Execution & Monitoring
- Run crews with customized parameters
- Stream real-time execution logs
- Track task completion status
- Store execution history

### Deployment
- Deploy crews with API tokens
- Manage deployment configurations
- Monitor deployed crew performance

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript best practices
- Maintain component encapsulation
- Write meaningful commit messages
- Test changes thoroughly

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙋 Support

For issues, questions, or suggestions:

1. Check existing [GitHub Issues](../../issues)
2. Create a new issue with detailed description
3. Include reproduction steps if reporting a bug
4. Provide screenshots or logs when helpful

## 🔗 Related Resources

- [CrewAI Documentation](https://docs.crewai.com/)
- [Google Gemini API](https://ai.google.dev/)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

---

<div align="center">
  
Made with ❤️ for the AI community

</div>
