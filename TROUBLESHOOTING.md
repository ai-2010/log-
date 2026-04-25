# Troubleshooting Guide

## Installation Issues

### npm install fails

```bash
# Clear npm cache
npm cache clean --force

# Try installing again
npm install

# If still failing, use different npm version
npm install -g npm@latest
npm install
```

### Node version mismatch

```bash
# Check Node version
node --version

# Should be 18.x or higher
# If not, download from https://nodejs.org
```

### Permission denied errors (Linux/Mac)

```bash
# Fix npm permissions
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
export PATH=~/.npm-global/bin:$PATH

# Try again
npm install
```

## Setup Issues

### .env.local not working

```bash
# Verify file exists in root directory
ls -la .env.local

# Ensure variables are formatted correctly
# Each line should be: KEY="value"

# Restart development server after changes
npm run dev
```

### Database connection failed

```bash
# Check DATABASE_URL format
# SQLite: file:./prisma/dev.db
# PostgreSQL: postgresql://USER:PASSWORD@HOST:PORT/DATABASE

# Verify database file exists (for SQLite)
ls -la prisma/dev.db

# Regenerate Prisma client
npm run prisma:generate

# Check database is accessible
npm run prisma:studio
```

### Prisma client not generated

```bash
# Generate Prisma client
npm run prisma:generate

# If still failing, reinstall Prisma
npm install @prisma/client@latest
npm run prisma:generate
```

## Development Server Issues

### Port 3000 already in use

**Windows:**
```bash
# Find process using port 3000
netstat -ano | findstr :3000

# Kill the process (replace PID)
taskkill /PID <PID> /F

# Alternative: use different port
PORT=3001 npm run dev
```

**Mac/Linux:**
```bash
# Find process
lsof -i :3000

# Kill process
kill -9 <PID>

# Alternative: use different port
PORT=3001 npm run dev
```

### npm run dev not starting

```bash
# Clear Next.js cache
rm -rf .next

# Try again
npm run dev

# If still failing, check Node version
node --version  # Should be 18+

# Try clean install
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Build fails

```bash
# Check TypeScript errors
npm run build

# If TypeScript errors, fix them

# Clear cache and try again
rm -rf .next
npm run build

# Check disk space
# Ensure you have at least 1GB free
```

## Authentication Issues

### Can't login after registering

```bash
# Check database has user
npm run prisma:studio
# Go to User table and verify user exists

# Check password hash
# Ensure password field contains hashed value, not plain text

# Check auth context is working
# Open browser developer tools
# Check for auth-token cookie
```

### Login redirects to login page

```bash
# Check JWT_SECRET in .env.local
# Ensure it's set and consistent

# Check token expiration
# Token expires after 7 days

# Check .env.local is loaded
npm run dev
# Check console for env variables

# Restart development server
# Ctrl+C then: npm run dev
```

### Session expires too quickly

```bash
# Adjust SESSION_TIMEOUT in .env.local
# Default is 86400000 (24 hours)
# Value is in milliseconds

# After change, restart server
npm run dev
```

## Form Issues

### Validation errors not showing

```bash
# Check browser console for errors
# Open Developer Tools (F12)
# Check Console tab

# Verify Zod schema syntax
# Check lib/validations.ts

# Clear browser cache
# Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
```

### Form submission fails silently

```bash
# Check browser console for errors
# Check Network tab for API calls

# Verify API routes exist
# Check app/api/ folders

# Check server console for errors
# Look at npm run dev output

# Verify environment variables
# Check DATABASE_URL is correct
```

### Password validation too strict

Edit `lib/validations.ts`:
```typescript
password: z
  .string()
  .min(8, { message: 'Minimum 8 characters' })
  // Adjust requirements below
  .regex(/[A-Z]/, { message: 'Needs uppercase' })
  .regex(/[a-z]/, { message: 'Needs lowercase' })
  .regex(/[0-9]/, { message: 'Needs number' })
  .regex(/[^a-zA-Z0-9]/, { message: 'Needs special char' })
```

## API Issues

### API endpoint returning 404

```bash
# Verify route file exists
# Check app/api/ folder structure

# Verify export exists
# Should have: export async function POST(request: NextRequest)

# Check route path matches
# File: app/api/auth/route.ts → Endpoint: /api/auth

# Restart server after creating new route
```

### API returning 500 error

```bash
# Check server console for error message
# Look at npm run dev output

# Verify Prisma query syntax
# Check database connection

# Log the error for debugging
// Add console.log in API route
console.error('Error:', error)

# Restart server
npm run dev
```

### API rate limiting too aggressive

Edit `lib/server-utils.ts`:
```typescript
// Adjust rate limiting
export async function checkRateLimit(
  identifier: string,
  limit: number = 5,        // Increase this
  windowMs: number = 900000  // Or increase this (milliseconds)
)
```

## Database Issues

### Database is locked

```bash
# For SQLite only
# Kill any running processes
# Close Prisma Studio (npm run prisma:studio)

# Clear database
npm run prisma:migrate reset

# Start fresh
npm run dev
```

### Database corrupted

```bash
# Backup current database
cp prisma/dev.db prisma/dev.db.backup

# Reset database
npm run prisma:migrate reset

# Restore from backup if needed
cp prisma/dev.db.backup prisma/dev.db
```

### PostgreSQL connection refused

```bash
# Verify PostgreSQL is running
# Mac: brew services list
# Windows: Check Services in Task Manager
# Linux: sudo systemctl status postgresql

# Check connection string
# Format: postgresql://USER:PASSWORD@localhost:5432/DBNAME

# Test connection
psql -U username -d dbname -h localhost

# Check create tables
npm run prisma:migrate dev
```

## Performance Issues

### Development server slow

```bash
# Check Node process memory
# Windows: Task Manager > Details > node.exe
# Mac/Linux: top | grep node

# Clear cache
rm -rf .next node_modules/.cache

# Try using Turbopack
# In next.config.js, enable turbopack: true
```

### Build taking too long

```bash
# Analyze bundle size
npm install -g next-bundle-analyzer

# Check for large dependencies
npm ls --depth=0

# Remove unused dependencies
npm prune

# Update packages
npm update
```

## Styling Issues

### Dark mode not working

```bash
# Check next-themes provider
# Verify Providers component wraps app in root layout

# Check HTML element has class="dark"
# Open browser DevTools, check <html> class

# Hard refresh browser
# Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

# Check tailwind.config.ts has darkMode: ['class']
```

### Tailwind classes not applying

```bash
# Verify tailwind.config.ts content paths
content: [
  './app/**/*.{js,ts,jsx,tsx,mdx}',
  './components/**/*.{js,ts,jsx,tsx,mdx}',
]

# Rebuild styles
rm -rf .next
npm run build

# Restart dev server
npm run dev
```

## Deployment Issues

### Build fails on deployment platform

```bash
# Build locally first
npm run build

# If it fails locally, fix before pushing

# Check Node version on deployment platform
# Should be 18+ (Vercel/Railway auto-detect)

# Verify all env variables are set on platform

# Check build command
npm install && npm run prisma:generate && npm run build
```

### Environment variables not loading

```bash
# Restart deployment after setting vars
# Environment changes require rebuild

# Verify variable names match exactly
# Check for typos: setNAME vs setname

# Use build logs to debug
# Most platforms show full deployment logs
```

### Database migration fails on deployment

```bash
# Run migrations before deployment
npx prisma migrate deploy

# Or set as build command
npm run prisma:migrate && npm start
```

## Still Having Issues?

### Debug Mode

Add to `app/api/debug/route.ts`:
```typescript
export async function GET() {
  return Response.json({
    NODE_ENV: process.env.NODE_ENV,
    DATABASE_URL: process.env.DATABASE_URL ? '✓' : '✗',
    JWT_SECRET: process.env.JWT_SECRET ? '✓' : '✗',
    NODE_VERSION: process.version,
  })
}
```

Then visit `http://localhost:3000/api/debug`

### Get Help

1. Check [README.md](README.md)
2. Check [SETUP.md](SETUP.md)
3. Open an issue on GitHub
4. Check error logs in browser console (F12)
5. Check server logs in terminal

### Enable Verbose Logging

Edit `.env.local`:
```env
DEBUG=*
LOG_LEVEL=debug
```

---

**Last Updated**: 2024
