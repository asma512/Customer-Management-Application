# Customer Management Application

A full-featured single-page React application for managing customer records with real-time CRUD operations. Built as a capstone project showcasing modern web development practices with TypeScript, React, and a REST API backend.

## Overview

This application demonstrates a complete customer management system where users can:
- **View** customer records in a responsive interface
- **Create** new customer entries with form validation
- **Edit** existing customer information
- **Delete** customer records with confirmation

The application connects to a REST API powered by JSON Server and is deployed to GitHub Pages for easy access.

## Features

✨ **Core Functionality**
- Complete CRUD (Create, Read, Update, Delete) operations
- Real-time data synchronization with REST API
- Form validation for data integrity
- Responsive design for desktop and mobile devices

🏗️ **Architecture & State Management**
- Modern React with hooks
- Efficient state management
- TypeScript for type safety
- Component-based design

📱 **User Experience**
- Intuitive and clean interface
- Confirmation dialogs for destructive actions
- Error handling and user feedback
- Smooth animations and transitions

🚀 **Deployment**
- Deployed to GitHub Pages
- Live at: [https://asma512.github.io/Customer-Management-Application/](https://asma512.github.io/Customer-Management-Application/)

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React** | UI framework and component management |
| **TypeScript** | Type-safe JavaScript development |
| **CSS** | Styling and responsive design |
| **JSON Server** | REST API mock backend |
| **GitHub Pages** | Production deployment |

### Language Composition
- TypeScript: 74.4%
- CSS: 23.3%
- JavaScript: 1.4%
- HTML: 0.9%

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/asma512/Customer-Management-Application.git
   cd Customer-Management-Application
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Running Locally (Development)**

   Start both the React app and API server in separate terminals:

   **Terminal 1 - Start the React application:**
   ```bash
   npm run dev
   ```
   The application will open in your browser at `http://localhost:3000`

   **Terminal 2 - Start the JSON Server API:**
   ```bash
   npm run api
   ```
   The API will run on `http://localhost:3001`

## Usage

### Managing Customers

1. **View Customers**: The dashboard displays all customer records on load
2. **Add New Customer**: Click the "Add Customer" button and fill in the form
3. **Edit Customer**: Click the edit icon next to a customer record to modify details
4. **Delete Customer**: Click the delete icon, confirm the action in the dialog
5. **Search/Filter**: Use the search functionality to find specific customers

### Form Validation

The application includes comprehensive form validation:
- Required field checks
- Email format validation
- Phone number format validation
- Real-time validation feedback

## Available Scripts

In the project directory, you can run:

### `npm start`
Runs the app in development mode at `http://localhost:3000`

### `npm run build`
Builds the app for production in the `build` folder

### `npm run api`
Starts the JSON Server mock API on port `http://localhost:3001`

### `npm test`
Launches the test runner (if configured)

### `npm run eject`
Exposes all configuration files (use with caution)

## Project Structure

```
src/
├── components/          # React components
│   ├── CustomerList/   # Display customers
│   ├── CustomerForm/   # Add/Edit customer form
│   ├── CustomerDetail/ # Individual customer view
│   └── ...
├── services/           # API calls and business logic
├── types/             # TypeScript type definitions
├── hooks/             # Custom React hooks
├── styles/            # Global and component styles
├── App.tsx            # Main application component
└── index.tsx          # Entry point
```

## API Endpoints

The application communicates with JSON Server using the following endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/customers` | Get all customers |
| GET | `/customers/:id` | Get a specific customer |
| POST | `/customers` | Create a new customer |
| PUT | `/customers/:id` | Update a customer |
| DELETE | `/customers/:id` | Delete a customer |

## Deployment

The application is deployed to GitHub Pages and can be accessed at:
[https://asma512.github.io/Customer-Management-Application/](https://asma512.github.io/Customer-Management-Application/)

### Deploying Your Changes

1. Build the production bundle:
   ```bash
   npm run build
   ```

2. Deploy to GitHub Pages:
   ```bash
   npm run deploy
   ```

## Contributing

Contributions are welcome! If you'd like to improve this project:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Learning Outcomes

This capstone project demonstrates proficiency in:
- ✅ Building React applications from scratch
- ✅ TypeScript implementation and type safety
- ✅ REST API integration and CRUD operations
- ✅ Form handling and validation
- ✅ State management patterns
- ✅ Responsive design principles
- ✅ Application deployment and DevOps basics

## Troubleshooting

**Issue**: API requests are failing
- **Solution**: Ensure the API server is running with `npm run api` on port 3001

**Issue**: Styles not loading correctly
- **Solution**: Clear browser cache and restart development server

**Issue**: Port 3000 is already in use
- **Solution**: Run `npm start -- --port 3001` to use a different port

**Issue**: Both npm start and npm run api need to run simultaneously
- **Solution**: Open two terminal windows/tabs - run `npm start` in one and `npm run api` in the other

## License

This project is open source and available under the [MIT License](LICENSE).

## Author

**Asma512**
- GitHub: [@asma512](https://github.com/asma512)
- Project: [Customer Management Application](https://github.com/asma512/Customer-Management-Application)

## Support

If you have questions or encounter issues:
- Open an [Issue](https://github.com/asma512/Customer-Management-Application/issues)
- Check existing documentation
- Review the component and service files for implementation details

---

**Last Updated**: July 2026
