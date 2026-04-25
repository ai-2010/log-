# Quick Setup Guide

## Prerequisites

- Node.js 18+ ([Download](https://nodejs.org))
- Git ([Download](https://git-scm.com))
- Code Editor: VS Code recommended ([Download](https://code.visualstudio.com))

## Step-by-Step Setup

### 1. Clone Repository

```bash
git clone <your-repo-url>
cd your-repo-folder
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Environment Variables

```bash
# Copy example to local
cp .env.example .env.local
```

Edit `.env.local` with your values:
```env
DATABASE_URL="file:./prisma/dev.db"
NEXTAUTH_SECRET="your-secret-key-min-32-chars"
NEXTAUTH_URL="http://localhost:3000"
JWT_SECRET="your-jwt-secret"
```

### 4. Setup Database

```bash
# Generate Prisma client
npm run prisma:generate

# Create database and tables
npm run prisma:migrate
```

### 5. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Testing Features

### Register New Account
1. Click "Ro'yxatdan o'tish" (Register)
2. Fill in the form with:
   - **Name**: Any text (e.g., "Ali Raxmatov")
   - **Age**: Number 13-100
   - **Email**: Valid email (e.g., test@example.com)
   - **Username**: Alphanumeric with - and _ (e.g., ali_123)
   - **Password**: Min 8 chars with uppercase, lowercase, number, special char
3. Click "Ro'yxatdan o'tish"

### Login
1. Click "Kirish" (Login)
2. Enter email or username
3. Enter password
4. Check "Eslab qolish" to remember login
5. Click "Kirish"

### Dashboard
1. After login, go to Dashboard
2. View your profile information
3. Edit profile (change name and age)
4. Delete account (with confirmation)

## Development Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Generate Prisma client
npm run prisma:generate

# Run database migrations
npm run prisma:migrate

# Open Prisma Studio (visual database explorer)
npm run prisma:studio
```

## Database Management

### View Database (Prisma Studio)

```bash
npm run prisma:studio
```

Then open [http://localhost:5555](http://localhost:5555)

### Reset Database

```bash
# Caution: This deletes all data!
npm run prisma:migrate reset
```

## Project Structure Explained

```
.
├── app/                      # Next.js app directory
│   ├── api/                  # API routes
│   ├── dashboard/            # Protected dashboard page
│   ├── login/                # Login page
│   ├── register/             # Registration page
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Home page
│   └── globals.css           # Global styles
├── components/               # Reusable React components
│   ├── navbar.tsx            # Navigation bar
│   ├── register-form.tsx     # Registration form
│   ├── login-form.tsx        # Login form
│   └── dashboard-content.tsx # Dashboard content
├── lib/                      # Utilities and helpers
│   ├── auth.ts               # Authentication functions
│   ├── auth-context.tsx      # Auth state management
│   ├── validations.ts        # Zod validation schemas
│   ├── prisma.ts             # Prisma client
│   └── server-utils.ts       # Server utilities
├── prisma/                   # Database
│   └── schema.prisma         # Database schema
├── public/                   # Static files
├── middleware.ts             # Route protection
└── package.json              # Dependencies
```

## Next Steps

1. Customize branding and colors in `app/globals.css`
2. Add more features to the dashboard
3. Connect to PostgreSQL for production
4. Deploy to Vercel or another platform

## Common Issues

### Port 3000 Already in Use
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3000
kill -9 <PID>
```

### Database Errors
```bash
# Regenerate Prisma client
npm run prisma:generate

# Reset database
npm run prisma:migrate reset
```

### TypeScript Errors
```bash
# Clear cache and rebuild
rm -rf .next node_modules/.cache
npm run build
```

## Need Help?

- Check [README.md](README.md) for detailed documentation
- See [TROUBLESHOOTING.md](TROUBLESHOOTING.md) for more solutions
- Visit [Next.js Documentation](https://nextjs.org/docs)

## What's Next?

- [ ] Customize the home page design
- [ ] Add more form fields to registration
- [ ] Implement email verification
- [ ] Add password reset functionality
- [ ] Setup database backups
- [ ] Deploy to production

Happy coding! 🚀
