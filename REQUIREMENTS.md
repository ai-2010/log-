# System Requirements & Dependencies

## System Requirements

### Minimum Requirements
- **OS**: Windows, macOS, Linux
- **Node.js**: 18.x or higher
- **RAM**: 2GB minimum
- **Disk Space**: 500MB (after installation)
- **Internet**: Required for npm package installation

### Recommended Requirements
- **Node.js**: 20.x or higher
- **RAM**: 4GB or more
- **Disk Space**: 1GB
- **Internet**: Unlimited for development

## System Setup

### Windows
1. Download Node.js from https://nodejs.org
2. Run installer and follow prompts
3. Verify installation:
   ```cmd
   node --version    # Should be v18+ or v20+
   npm --version     # Should be 8+
   ```

### macOS
Using Homebrew (recommended):
```bash
brew install node
node --version    # Verify
```

Or download from https://nodejs.org

### Linux (Ubuntu/Debian)
```bash
sudo apt update
sudo apt install nodejs npm
node --version    # Verify
```

Or using NodeSource:
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

## Project Dependencies

### Core Framework
- `next@15.0.0` - React framework
- `react@19.0.0` - UI library
- `react-dom@19.0.0` - React DOM
- `typescript@5.3.0` - Type safety

### Database & ORM
- `@prisma/client@5.7.0` - ORM client
- `prisma@5.7.0` - Schema and migrations

### Authentication & Security
- `bcryptjs@2.4.3` - Password hashing
- `jsonwebtoken@9.1.0` - JWT tokens
- `js-cookie@3.0.0` - Cookie management

### Form Handling & Validation
- `react-hook-form@7.48.0` - Form management
- `zod@3.22.0` - Schema validation
- `@hookform/resolvers@3.3.0` - Zod resolver

### Styling & UI
- `tailwindcss@3.4.0` - CSS framework
- `postcss@8.4.0` - CSS processing
- `autoprefixer@10.4.0` - CSS prefixes
- `class-variance-authority@0.7.0` - Variant utilities
- `clsx@2.0.0` - Class naming
- `tailwind-merge@2.2.0` - Merge Tailwind classes
- `lucide-react@0.344.0` - Icons

### Animation & UX
- `framer-motion@10.16.0` - Animations
- `sonner@1.3.0` - Toast notifications
- `next-themes@0.2.1` - Theme management

### Development Dependencies
- `eslint@8.55.0` - Code linting
- `eslint-config-next@15.0.0` - Next.js ESLint rules
- `@types/node@20.10.0` - Node.js types
- `@types/react@18.2.0` - React types
- `@types/react-dom@18.2.0` - React DOM types

## Installation Steps

### 1. Install Node.js
- Visit https://nodejs.org
- Download LTS version (18.x or 20.x)
- Follow installation wizard
- Verify: `node --version` and `npm --version`

### 2. Download Project
```bash
git clone <repository-url>
cd project-folder
```

### 3. Install Dependencies
```bash
npm install
```

This will install all packages listed in `package.json`

### 4. Generate Prisma Client
```bash
npm run prisma:generate
```

### 5. Setup Database
```bash
npm run prisma:migrate
```

### 6. Create .env.local
```bash
cp .env.example .env.local
# Edit .env.local with your configuration
```

### 7. Start Development
```bash
npm run dev
```

## Dependency Versions

### Primary Versions
```
next: 15.0.0
react: 19.0.0
typescript: 5.3.0+
tailwindcss: 3.4.0
@prisma/client: 5.7.0
```

### Compatibility
- Node 18: ✅ (Recommended LTS)
- Node 20: ✅ (Latest LTS)
- Node 22: ✅ (Current)
- Windows: ✅
- macOS: ✅
- Linux: ✅

## Optional Tools

### Development Tools
- **Git**: Version control
- **VS Code**: Code editor (recommended)
- **Postman**: API testing
- **GitHub Desktop**: Git GUI (optional)

### VS Code Extensions (Recommended)
- Prettier - Code formatter
- ESLint - Code linter
- Prisma - Database schema support
- Tailwind CSS IntelliSense
- GitHub Copilot (optional)
- Typescript Vue
- Auto Rename Tag

### Database Tools (Optional)
- **Prisma Studio**: Visual database explorer
  ```bash
  npm run prisma:studio
  ```
- **DBeaver**: Database management tool
- **pgAdmin**: PostgreSQL management

### Deployment Tools (Optional by Platform)
- **Vercel CLI**: For Vercel deployment
  ```bash
  npm install -g vercel
  ```
- **Railway CLI**: For Railway deployment
  ```bash
  npm install -g @railway/cli
  ```
- **Docker**: For containerization
- **Docker Compose**: For multi-container apps

## Browser Support

The application works on:
- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: iOS Safari 12+, Chrome Mobile

## Network Requirements

### For Development
- **Internet**: Required for npm installations
- **Port 3000**: Default development server
- **Port 5555**: Optional (Prisma Studio)

### For Deployment
- **HTTPS**: Required for production
- **Database**: Internet access (if using managed DB)
- **Email**: Optional (for future email features)

## Performance Specifications

### Build Time
- First build: ~30-60 seconds
- Incremental build: ~5-10 seconds
- Depends on: System specs, dependencies

### Development Server
- Startup time: ~5-10 seconds
- Hot reload: <1 second
- Memory usage: ~200-400MB

### Production Build
- Size: ~150-200KB (gzipped)
- Build time: ~30-60 seconds
- Server memory: ~100-200MB

## Security Considerations

### Minimum Security
- Node.js latest LTS
- npm version 8+
- No sudo for node modules
- Regular `npm audit fix`

### For Production
- Node.js LTS only
- npm ci (instead of npm install)
- Regular dependency updates
- Security headers enabled
- HTTPS enforced
- Environment variables secure

## Troubleshooting Installation

### npm install fails
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Node version issues
```bash
node --version      # Check version
nvm list           # If using nvm
nvm install 18     # Install specific version
nvm use 18         # Switch version
```

### Permission denied
```bash
# macOS/Linux
sudo chown -R $(whoami) ~/.npm
npm install

# Or use nvm to avoid sudo
```

### Prisma generation fails
```bash
npm install @prisma/client@latest prisma@latest
npm run prisma:generate
```

## Database Requirements

### SQLite (Development)
- No installation needed
- File-based database
- Perfect for development
- Limited for production

### PostgreSQL (Production)
- Version 12+
- TCP/IP connection
- Database user with permissions
- Connection string format:
  ```
  postgresql://user:password@host:port/database
  ```

## Cloud Deployment Specs

### Vercel
- Node.js: Auto-detected (18+)
- Memory: 512MB - 3GB
- Build time: 15 minutes max
- Serverless functions: Yes

### Railway
- Node.js: Any version 18+
- Memory: Flexible
- Build time: No limit
- Support: 24/7

### Docker
- Base image: `node:18-alpine`
- Image size: ~150-200MB
- Memory: 512MB minimum

## Version Management

### Using NVM (Node Version Manager)

Install NVM:
```bash
# macOS/Linux
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Windows: Use nvm-windows
# https://github.com/coreybutler/nvm-windows
```

Switch versions:
```bash
nvm install 18        # Install specific version
nvm use 18           # Use specific version
nvm alias default 18 # Set as default
```

## Recommended Development Environment

### Hardware
- CPU: Multi-core processor
- RAM: 4GB+ (8GB+ recommended)
- Disk: SSD (500GB+ free)

### Software
- OS: Windows 10+, macOS 10.14+, Ubuntu 18.04+
- Node.js: 18.x LTS or 20.x LTS
- npm: 8+ or yarn 3+
- Git: Latest version
- Docker: Latest (optional)

### Optional Services
- GitHub account (for version control)
- Vercel account (for deployment)
- PostgreSQL instance (for production database)
- S3 or similar (for file storage)

## Compatibility Matrix

| Component | Version | Status |
|-----------|---------|--------|
| Node.js | 18.x | ✅ Supported |
| Node.js | 20.x | ✅ Supported |
| Node.js | 22.x | ✅ Supported |
| npm | 8+ | ✅ Supported |
| TypeScript | 5.3+ | ✅ Supported |
| Windows | 10+ | ✅ Supported |
| macOS | 10.14+ | ✅ Supported |
| Linux | Ubuntu 18+ | ✅ Supported |

## Getting Help

### Verify Installation
```bash
npm --version              # Should be 8+
node --version             # Should be 18+
git --version              # Should exist
```

### Check Project Setup
```bash
npm install                # Install dependencies
npm run prisma:generate   # Setup database
npm run build             # Build project
npm run dev               # Test development
```

### Still Having Issues?
1. Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
2. Check [SETUP.md](SETUP.md)
3. Review error messages carefully
4. Check system requirements above
5. Reinstall Node.js if needed
6. Open an issue on GitHub

---

**Last Updated**: April 2024  
**Maintained for**: Next.js 15, Node 18-22, npm 8+
