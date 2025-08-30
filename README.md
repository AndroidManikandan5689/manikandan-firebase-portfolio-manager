# Portfolio Admin Panel

[![Angular](https://img.shields.io/badge/Angular-17+-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.io/)
[![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=for-the-badge)](CONTRIBUTING.md)

A modern, feature-rich admin panel built with Angular 17+ for managing portfolio content. This application provides a comprehensive interface for managing projects, professional certifications, and awards with seamless Firebase integration.

## 🌟 Features

### 📱 Projects Management
- Add, edit, and delete portfolio projects
- Support for multiple project links (App Store, Play Store, GitHub, Live Demo)
- Tech stack and features tagging
- Image upload and management
- Rich text description support

### 🎓 Certifications Management
- Track professional certifications and achievements
- Upload certification images
- Manage certification validity periods
- Store verification links and credential IDs
- Add relevance notes for context

### 🏆 Awards Management
- Document professional awards and recognition
- Manage award details including dates and descriptions
- Image upload for award certificates
- Company/organization tracking
- Chronological display with latest awards first

## 🛠️ Technology Stack

- **Frontend Framework:** Angular 17+ (Standalone Components)
- **UI Components:** Custom-styled with modern CSS
- **Database:** Firebase Firestore & Realtime Database
- **Storage:** Firebase Storage
- **Authentication:** Firebase Authentication
- **State Management:** Angular Services with RxJS
- **Forms:** Reactive Forms with validation
- **Routing:** Angular Router with lazy loading

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm (v8 or higher)
- Angular CLI (v17 or higher)
- Firebase account and project

### GitHub Repository Setup

1. Create a new repository on GitHub
```bash
# Name: firebase-admin-portfolio
# Description: Modern admin panel for portfolio management built with Angular and Firebase
# Make it Public or Private based on your preference
```

2. Initialize and push your local repository
```bash
# In your project directory
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/firebase-admin-portfolio.git
git push -u origin main
```

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/firebase-admin-portfolio.git
cd firebase-admin-portfolio
```

2. Install dependencies
```bash
npm install
```

3. Configure Firebase
- Create a new Firebase project
- Update the Firebase configuration in `src/app/environments/environment.ts`
- Enable Firestore, Storage, and Realtime Database in Firebase Console

4. Run the application
```bash
ng serve
```

Navigate to `http://localhost:4200`. The application will automatically reload if you change any of the source files.

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── awards/       # Awards management
│   │   ├── events/       # Certifications management
│   │   └── projects/     # Projects management
│   ├── services/
│   │   ├── api.service.ts    # Firebase integration
│   │   └── temple.service.ts # Data management
│   ├── environments/
│   │   └── environment.ts    # Configuration
│   └── app.routes.ts     # Application routing
└── assets/              # Static assets
```

## 🔥 Firebase Integration

The application uses multiple Firebase services:
- **Firestore**: For structured data storage (projects, awards)
- **Realtime Database**: For real-time data updates
- **Storage**: For image and file storage
- **Authentication**: For secure admin access

## 🛡️ Security

- Form validation for all inputs
- Image upload validation
- URL pattern validation
- Firebase security rules (to be configured)
- Error handling for all operations

## 🔄 State Management

- Reactive data updates using RxJS
- Real-time synchronization with Firebase
- Optimistic UI updates
- Error state handling

## 📱 Responsive Design

- Mobile-first approach
- Responsive grid layout
- Flexible image handling
- Touch-friendly interface

## 🚀 Building for Production

To build the project for production, run:

```bash
ng build --configuration production
```

This will create an optimized production build in the `dist/` directory.

## 🧪 Running Tests

### Unit Tests
```bash
ng test
```

### End-to-End Tests
```bash
ng e2e
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details

## 👤 Author

[Your Name]
- Website: [your-website.com](https://your-website.com)
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Name](https://linkedin.com/in/yourprofile)

## 🙏 Acknowledgments

- Angular Team for the amazing framework
- Firebase Team for the backend services
- All contributors who have helped with the project

---
⚡️ Powered by Angular & Firebase
