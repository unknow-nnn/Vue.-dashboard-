# Vue.js Dashboard Application

A modern, responsive, authentication-based Vue.js dashboard web application with proper architecture, state management, testing, and deployment configurations.

## Features

- ✅ **Authentication System** - Login and registration with JWT token management
- ✅ **Responsive Design** - Mobile-first design with Tailwind CSS
- ✅ **State Management** - Pinia store for centralized state
- ✅ **Routing** - Vue Router with authentication guards
- ✅ **Testing** - Vitest setup with component and store tests
- ✅ **Deployment Ready** - Docker, Vercel, and Netlify configurations

## Tech Stack

- **Vue 3** - Progressive JavaScript framework
- **Vite** - Next-generation frontend tooling
- **Pinia** - State management for Vue
- **Vue Router** - Official router for Vue.js
- **Tailwind CSS** - Utility-first CSS framework
- **Vitest** - Fast unit test framework
- **Axios** - HTTP client

## Project Structure

```
├── src/
│   ├── assets/          # Static assets (CSS, images)
│   ├── components/      # Reusable Vue components
│   ├── layouts/         # Layout components
│   ├── router/          # Vue Router configuration
│   ├── services/        # API services
│   ├── stores/          # Pinia stores
│   ├── tests/           # Test files
│   ├── views/           # Page components
│   ├── App.vue          # Root component
│   └── main.js          # Application entry point
├── public/              # Public static files
├── Dockerfile           # Docker configuration
├── nginx.conf           # Nginx configuration
├── vercel.json          # Vercel deployment config
├── netlify.toml         # Netlify deployment config
└── package.json         # Dependencies and scripts
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd nn
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Demo Credentials

For testing purposes, you can use:
- **Email**: `demo@example.com`
- **Password**: `password`

Or register a new account with any email/password combination.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run tests
- `npm run test:ui` - Run tests with UI
- `npm run test:coverage` - Run tests with coverage report
- `npm run lint` - Lint code

## Testing

The project uses Vitest for testing. Run tests with:

```bash
npm run test
```

Test files are located in `src/tests/` directory.

## Deployment

### Docker Deployment

1. Build the Docker image:
```bash
docker build -t vue-dashboard .
```

2. Run the container:
```bash
docker run -p 80:80 vue-dashboard
```

### Vercel Deployment

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

### Netlify Deployment

1. Install Netlify CLI:
```bash
npm i -g netlify-cli
```

2. Deploy:
```bash
netlify deploy --prod
```

Or connect your GitHub repository to Netlify for continuous deployment.

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:3001/api
```

## API Integration

The application currently uses mock authentication. To integrate with a real API:

1. Update `VITE_API_URL` in your `.env` file
2. Modify `src/services/authService.js` to use real API endpoints
3. Uncomment the actual API calls in the service file

## Architecture

### State Management

The application uses Pinia for state management:
- `auth` store - Handles authentication state and user data

### Routing

Protected routes require authentication. Unauthenticated users are redirected to the login page.

### Components

- Reusable components in `src/components/`
- Layout components in `src/layouts/`
- Page components in `src/views/`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

