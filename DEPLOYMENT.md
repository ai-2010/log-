# Deployment Guide

This guide covers deployment options for the Uzbek Full-Stack Application.

## Prerequisites

- Node.js 18+
- npm, yarn, pnpm, or bun
- Git

## Environment Variables

Before deployment, set these variables:

```env
# Database
DATABASE_URL="postgresql://user:pass@host:5432/dbname"

# Authentication
NEXTAUTH_SECRET="min-32-chars-secret-key-for-production"
NEXTAUTH_URL="https://yourdomain.com"
JWT_SECRET="your-jwt-secret-key"

# App
NODE_ENV="production"
```

## Vercel Deployment (Recommended)

### Option 1: Using Vercel Dashboard

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Click "New Project"
4. Select your repository
5. Add environment variables
6. Click "Deploy"

### Option 2: Using Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Vercel + PostgreSQL Setup

1. Create PostgreSQL database (e.g., on Supabase, Railway, or Neon)
2. Set DATABASE_URL in Vercel environment variables
3. Run migrations:
   ```bash
   vercel env pull .env.local
   npx prisma migrate deploy
   ```

## Docker Deployment

### Build Docker Image

```bash
# Build
docker build -t uzbek-fullstack-app .

# Run
docker run -p 3000:3000 \
  -e DATABASE_URL="file:./prisma/dev.db" \
  -e NEXTAUTH_SECRET="your-secret" \
  -e JWT_SECRET="your-jwt-secret" \
  uzbek-fullstack-app
```

### Using Docker Compose

```bash
# Start application
docker-compose up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down
```

## Railway Deployment

1. Visit [railway.app](https://railway.app)
2. Click "New Project"
3. Select "Deploy from GitHub"
4. Choose your repository
5. Railway will auto-detect Next.js
6. Add environment variables
7. Deploy

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# Deploy
railway up
```

## Render Deployment

1. Visit [render.com](https://render.com)
2. Click "New +"
3. Select "Web Service"
4. Connect GitHub repository
5. Choose settings:
   - Environment: Node
   - Build Command: `npm install && npm run prisma:generate && npm run build`
   - Start Command: `npm start`
6. Add environment variables
7. Deploy

## AWS Deployment

### Using AWS Elastic Beanstalk

```bash
# Install EB CLI
pip install awsebcli

# Initialize
eb init -p "Node.js 18" uzbek-fullstack

# Create environment
eb create uzbek-fullstack-env

# Deploy
eb deploy

# Open application
eb open
```

### Using AWS EC2

```bash
# SSH into instance
ssh -i key.pem ec2-user@instance-ip

# Install Node.js
curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
sudo yum install -y nodejs

# Clone repository
git clone your-repo-url
cd your-repo

# Install dependencies
npm install
npm run prisma:generate

# Build
npm run build

# Start with PM2 for production
npm install -g pm2
pm2 start "npm start" --name "uzbek-app"
pm2 startup
pm2 save
```

## DigitalOcean App Platform

1. Visit [DigitalOcean](https://www.digitalocean.com)
2. Create account and go to App Platform
3. Click "Create App"
4. Connect GitHub repository
5. Configure:
   - Build Command: `npm install && npm run prisma:generate && npm run build`
   - Run Command: `npm start`
   - Environment Variables: Add from .env
6. Deploy

## Self-Hosted (VPS/Dedicated Server)

### Ubuntu Setup

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PM2
sudo npm install -g pm2

# Install Nginx
sudo apt install -y nginx

# Clone repository
git clone your-repo-url
cd your-repo

# Install dependencies
npm install
npm run prisma:generate
npm run build

# Start with PM2
pm2 start "npm start" --name "uzbek-app"
pm2 startup
pm2 save

# Configure Nginx
sudo nano /etc/nginx/sites-available/default
```

### Nginx Configuration

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### SSL Certificate (Let's Encrypt)

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Get certificate
sudo certbot certonly --nginx -d yourdomain.com

# Configure auto-renewal
sudo systemctl enable certbot.timer
```

## GitHub Actions CI/CD

The project includes a CI/CD pipeline in `.github/workflows/ci-cd.yml` that:

1. Runs on push to `develop` and `main`
2. Tests with Node 18 and 20
3. Builds the application
4. Deploys to staging on `develop`
5. Deploys to production on `main`

## Monitoring & Logging

### Vercel
- Built-in analytics dashboard
- Real-time logs available

### Self-Hosted
```bash
# View PM2 logs
pm2 logs

# Monitor resources
pm2 monit

# View specific logs
pm2 logs uzbek-app
```

## Database Backup

### PostgreSQL

```bash
# Create backup
pg_dump -U username database_name > backup.sql

# Restore backup
psql -U username database_name < backup.sql
```

### SQLite

```bash
# Copy database file
cp prisma/dev.db backup-dev.db
```

## Performance Tips

1. Use CDN for static assets
2. Enable gzip compression in Nginx
3. Use database connection pooling
4. Implement caching strategies
5. Monitor application performance
6. Use database indexes wisely

## Troubleshooting

### 502 Bad Gateway
- Check PM2 process status: `pm2 status`
- Check application logs: `pm2 logs`
- Verify port 3000 is accessible

### Database Connection Issues
- Verify DATABASE_URL is correct
- Check database is running and accessible
- Verify firewall rules
- Check database credentials

### High Memory Usage
- Check for memory leaks
- Monitor with `pm2 monit`
- Consider increasing server resources

## Support

For deployment issues, open an issue in the repository!
