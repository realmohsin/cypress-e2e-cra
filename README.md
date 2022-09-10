# Cypress E2E CRA

A comprehensive React-based book management application demonstrating end-to-end testing with Cypress. Built with Create React App, this project showcases modern React patterns, authentication flows, and robust testing strategies for a complete user experience.

The application features a book discovery system, personal reading lists, user authentication, and comprehensive E2E test coverage using Cypress with Testing Library integration.

## Features

- **User Authentication**: Complete login/registration system with persistent sessions
- **Book Discovery**: Search and browse books with real-time API integration
- **Reading Lists**: Personal book management with reading list and finished books
- **Book Details**: Individual book pages with notes and rating functionality
- **Responsive Design**: Modern UI with Emotion CSS-in-JS and responsive layouts
- **Mock Service Worker**: API mocking for development and testing
- **Comprehensive Testing**: Full E2E test coverage with Cypress
- **Performance Monitoring**: React Profiler integration for performance insights

## Development Instructions

### Environment Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd cypress-e2e-cra
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Cypress (if needed)**
   ```bash
   npm run cy:install
   ```

### Running the Application

**Development mode:**
```bash
npm start
```
This runs the app in development mode. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

**Development mode (headless for testing):**
```bash
npm run start:cli
```
Runs the app without opening a browser, useful for automated testing.

**Production build:**
```bash
npm run build
```
Builds the app for production to the `build` folder with performance profiling enabled.

**Serve production build:**
```bash
npm run serve
```
Serves the production build on [http://localhost:8811](http://localhost:8811).

### Testing

**Unit/Integration tests:**
```bash
npm test              # Interactive watch mode or coverage based on CI
npm run test:watch    # Interactive watch mode
npm run test:coverage # Coverage report
npm run test:debug    # Debug mode with Node inspector
```

**End-to-End tests:**
```bash
npm run test:e2e      # Interactive Cypress with dev server
npm run test:e2e:run  # Headless Cypress with production build
npm run cy:open       # Open Cypress Test Runner
npm run cy:run        # Run Cypress headless
```

**Code Quality:**
```bash
npm run lint          # ESLint with caching
npm run format        # Prettier formatting
npm run validate      # Run all checks (lint, test, build)
```

## Project Structure

```
cypress-e2e-cra/
├── public/
│   ├── index.html              # Main HTML template
│   └── mockServiceWorker.js    # MSW service worker
├── src/
│   ├── app.js                  # Main App component with auth routing
│   ├── authenticated-app.js    # Authenticated user interface
│   ├── unauthenticated-app.js  # Login/registration interface
│   ├── auth-provider.js        # Authentication context provider
│   ├── bootstrap.js            # App initialization and MSW setup
│   ├── index.js                # React app entry point
│   ├── setupProxy.js           # Development proxy configuration
│   ├── setupTests.js           # Test environment setup
│   ├── components/
│   │   ├── lib.js              # Reusable UI components library
│   │   ├── book-row.js         # Book list item component
│   │   ├── modal.js            # Modal dialog component
│   │   ├── profiler.js         # Performance profiling wrapper
│   │   └── rating.js           # Star rating component
│   ├── context/
│   │   ├── auth-context.js     # Authentication state management
│   │   └── index.js            # Context exports
│   ├── screens/
│   │   ├── book.js             # Individual book detail page
│   │   ├── discover.js         # Book discovery and search
│   │   ├── finished.js         # Finished books list
│   │   ├── reading-list.js     # Current reading list
│   │   └── not-found.js        # 404 error page
│   ├── styles/
│   │   ├── colors.js           # Color palette constants
│   │   ├── media-queries.js    # Responsive breakpoints
│   │   └── index.js            # Global styles
│   ├── utils/
│   │   ├── api-client.js       # HTTP client configuration
│   │   ├── auth-client.js      # Authentication API calls
│   │   ├── books.js            # Book-related API hooks
│   │   ├── list-items.js       # Reading list API hooks
│   │   └── async-utils.js      # Async operation utilities
│   ├── test/
│   │   ├── app-test-utils.js   # Testing utilities and providers
│   │   ├── data/               # Test data generators
│   │   └── server-handlers.js  # MSW request handlers
│   └── dev-tools/
│       ├── dev-tools.js        # Development tools component
│       └── load.js             # Conditional dev tools loading
├── cypress/
│   ├── e2e/
│   │   └── smoke.js            # Main E2E smoke test
│   ├── fixtures/
│   │   └── example.json        # Test data fixtures
│   ├── support/
│   │   ├── e2e.js              # Cypress configuration and setup
│   │   └── generate.js         # Test data generation utilities
│   └── .eslintrc.js            # Cypress-specific ESLint config
├── cypress.config.js           # Cypress configuration
├── jest.config.js              # Jest testing configuration
├── package.json                # Dependencies and scripts
├── netlify.toml                # Netlify deployment configuration
├── Dockerfile                  # Docker containerization
└── docker-compose.yml          # Docker Compose setup
```

## Key Dependencies

### Core Framework
- **React 18.2.0**: Modern React with concurrent features
- **React Router 6.3.0**: Client-side routing with latest API
- **React Scripts 5.0.1**: Create React App build tooling

### Styling & UI
- **@emotion/core & @emotion/styled**: CSS-in-JS styling solution
- **@reach/**: Accessible UI component library (dialog, menu, tabs, tooltip)
- **react-icons**: Icon library with Font Awesome integration
- **Bootstrap 5.1.3**: CSS framework for responsive design

### State Management & Data
- **React Query 2.1.1**: Server state management and caching
- **React Error Boundary**: Error handling and recovery
- **match-sorter**: Fuzzy search and filtering utilities

### Testing
- **Cypress 10.1.0**: End-to-end testing framework
- **@testing-library/cypress**: Testing Library integration for Cypress
- **@testing-library/react**: React component testing utilities
- **@testing-library/jest-dom**: Custom Jest matchers
- **MSW (Mock Service Worker)**: API mocking for development and testing

### Development Tools
- **ESLint**: Code linting with React-specific rules
- **Prettier**: Code formatting
- **Husky**: Git hooks for code quality
- **start-server-and-test**: Utility for E2E test automation

## Application Flow

1. **Authentication**: Users can register or login with username/password
2. **Book Discovery**: Browse and search for books using the discovery page
3. **Reading Management**: Add books to reading list, mark as finished, add ratings and notes
4. **Navigation**: Seamless navigation between reading list, finished books, and discovery
5. **Data Persistence**: User preferences and book data persist across sessions
6. **Error Handling**: Comprehensive error boundaries and user feedback

## API Integration

The application uses Mock Service Worker (MSW) to simulate a backend API:
- **Authentication**: User registration, login, and session management
- **Book Data**: Book search, details, and metadata
- **Reading Lists**: CRUD operations for user's reading lists
- **User Preferences**: Settings and personalization data

## Testing Strategy

### Unit & Integration Tests
- Component testing with React Testing Library
- Custom hooks testing
- Utility function testing
- Mock API integration testing

### End-to-End Tests
- Complete user journey testing with Cypress
- Authentication flow testing
- Book discovery and management workflows
- Cross-browser compatibility testing
- Accessibility testing integration

### Test Data Management
- Faker.js for realistic test data generation
- MSW for consistent API mocking
- Cypress fixtures for E2E test data
- Custom test utilities for common patterns

## Styling Architecture

- **Emotion CSS-in-JS**: Component-scoped styling with dynamic theming
- **Responsive Design**: Mobile-first approach with CSS Grid and Flexbox
- **Design System**: Consistent color palette and spacing system
- **Accessibility**: ARIA labels, semantic HTML, and keyboard navigation
- **Performance**: Optimized CSS delivery and minimal runtime overhead

## State Management

The application uses a combination of:
- **React Context**: Authentication state and user preferences
- **React Query**: Server state management and caching
- **Local Component State**: UI state and form management
- **URL State**: Navigation and routing state

## Performance Optimization

- **Code Splitting**: Lazy loading of authenticated/unauthenticated apps
- **React Profiler**: Performance monitoring and optimization
- **Memoization**: Optimized re-renders with React.memo and useMemo
- **Bundle Analysis**: Webpack bundle optimization
- **Service Worker**: Caching strategies for production builds

## Deployment

The application is configured for deployment on Netlify:
- **Build Command**: `npm run build`
- **Publish Directory**: `build`
- **Redirects**: SPA routing configuration
- **Environment Variables**: API endpoints and feature flags

## Docker Support

Containerized development and deployment:
```bash
docker-compose up    # Start development environment
docker build .       # Build production image
```

## Contributing

1. **Code Style**: Follow ESLint and Prettier configurations
2. **Testing**: Maintain test coverage for new features
3. **Commits**: Use conventional commit messages
4. **Pull Requests**: Include E2E test updates for user-facing changes

## Development Notes

- **Hot Module Replacement**: Automatic browser refresh during development
- **Error Overlay**: Detailed error information in development mode
- **DevTools**: React Query DevTools and React DevTools integration
- **Proxy Setup**: API proxy configuration for development server
- **Environment Variables**: Support for multiple deployment environments

Run the application and explore the book management features. The comprehensive test suite ensures reliability across all user workflows. For any issues or feature requests, please refer to the project's issue tracker.
