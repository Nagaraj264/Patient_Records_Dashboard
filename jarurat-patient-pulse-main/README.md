# Jarurat Patient Pulse - Patient Management System

A modern, responsive patient management system built with React and TypeScript. This application helps healthcare providers manage patient records, view patient details, and maintain comprehensive patient information.

## Features

- **Patient Management**: Add, view, and manage patient records
- **Search & Filter**: Search patients by name, contact, or email
- **Patient Details**: Comprehensive patient information including:
  - Personal details (name, age, gender, contact, email, address)
  - Medical information (blood type, condition, last visit)
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Built with shadcn/ui components and Tailwind CSS

## Screenshots

The application includes:
- Home page with overview
- Patient records page with search functionality
- Patient detail modals
- Add new patient form
- About page

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd jarurat-patient-pulse-main
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:8080`

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run build:dev` - Build the project in development mode
- `npm run lint` - Run ESLint to check for code issues
- `npm run preview` - Preview the production build locally

## Technology Stack

- **Frontend Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **State Management**: React Query (TanStack Query)
- **Icons**: Lucide React
- **Form Handling**: React Hook Form with Zod validation

## Project Structure

```
src/
├── api/                 # API layer and mock data
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── Layout.tsx      # Main layout component
│   ├── PatientCard.tsx # Patient card component
│   └── ...
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
├── pages/              # Page components
├── types/              # TypeScript type definitions
└── main.tsx           # Application entry point
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support or questions, please open an issue in the repository or contact the development team.
