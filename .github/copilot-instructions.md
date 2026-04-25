# Project Development Guidelines

This is an Uzbek Full-Stack Web Application built with Next.js 15, TypeScript, Tailwind CSS, and Prisma.

## Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: JWT + bcrypt
- **Database**: Prisma ORM with SQLite (PostgreSQL compatible)
- **Form Validation**: React Hook Form + Zod
- **UI Components**: Tailwind CSS + Lucide React Icons
- **Animations**: Framer Motion
- **Notifications**: Sonner

## Project Structure

- `app/` - Next.js application directory with routes and API endpoints
- `components/` - Reusable React components
- `lib/` - Utility functions, helpers, and context
- `prisma/` - Database schema and migrations
- Node:
  - `middleware.ts` - Route protection and authentication checks

## Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow ESLint rules configured in `.eslintrc.json`
- Use Prettier for code formatting (see `.prettierrc`)
- Use meaningful variable and function names
- Keep functions small and focused

### Component Development
- Prefer functional components with hooks
- Use context API for global state (AuthProvider)
- Keep components small and reusable
- Use TypeScript interfaces for component props

### Form Handling
- Always use React Hook Form for form management
- Validate with Zod schemas defined in `lib/validations.ts`
- Implement both client-side and server-side validation
- Show clear error messages in Uzbek language

### Authentication
- Use JWT tokens for stateless authentication
- Store tokens in HTTP-only secure cookies
- Verify tokens in middleware for protected routes
- Always hash passwords with bcrypt before storing

### API Routes
- Keep API routes in `app/api/` directory
- Use TypeScript for type safety
- Always validate input with Zod
- Implement rate limiting on auth endpoints
- Sanitize and validate all user inputs

### Styling
- Use Tailwind CSS utility classes
- Create custom components in `components/` directory
- Support dark/light mode using next-themes
- Ensure responsive design for all screen sizes

### Database
- Use Prisma for database operations
- Create models in `prisma/schema.prisma`
- Use Prisma client instance from `lib/prisma.ts`
- Run migrations before deploying changes

### Security
- Never commit sensitive data (use .env.local)
- Sanitize all user inputs
- Use CSRF protection headers
- Implement rate limiting
- Validate all API requests
- Use secure HTTP-only cookies

### Testing
- Write tests for critical functions
- Test API endpoints thoroughly
- Test form validation thoroughly
- Run ESLint before committing

## Running the Project

```bash
# Install dependencies
npm install

# Generate Prisma client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Open Prisma Studio
npm run prisma:studio
```

## Environment Variables

Create `.env.local` with:
```
DATABASE_URL="file:./prisma/dev.db"
NEXTAUTH_SECRET="your-secret-min-32-chars"
NEXTAUTH_URL="http://localhost:3000"
JWT_SECRET="your-jwt-secret"
SESSION_TIMEOUT=86400000
```

## Git Workflow

1. Create feature branch from `develop`
2. Make changes following guidelines
3. Run linter and build
4. Create pull request to `develop`
5. After review, merge to `develop`
6. Deploy from `main` branch only

## File Naming Conventions

- React components: PascalCase (e.g., `Dashboard.tsx`)
- Utility functions: camelCase (e.g., `validateEmail.ts`)
- Pages: lowercase with hyphen (e.g., `dashboard/page.tsx`)
- API routes: follow RESTful conventions
- CSS files: match component name (e.g., `Dashboard.module.css`)

## Documentation

- Keep README.md updated with setup instructions
- Document API endpoints with example requests/responses
- Add JSDoc comments for complex functions
- Document environment variables needed
- Keep this file updated with project changes

## Common Issues & Solutions

### Prisma Client Not Generated
```bash
npm run prisma:generate
```

### Type Errors
- Ensure TypeScript types are properly imported
- Run `npm run build` to check all types

### Environment Variables Not Loading
- Ensure `.env.local` exists in root directory
- Restart development server after changes

### Database Errors
- Check database URL in `.env.local`
- Run `npm run prisma:migrate dev`
- Check Prisma schema syntax

## Performance Optimization

- Use Next.js Image component for images
- Code split with dynamic imports
- Optimize CSS with Tailwind purge
- Cache API responses when appropriate
- Use React.memo for expensive components

## Deployment

- Push to `main` branch to trigger deployment
- Set environment variables in deployment platform
- Run Prisma migrations in deployment
- Monitor application logs and errors
- Test in staging before production

For more information, see README.md
