# Uzbek Full-Stack Web Application

Professional full-stack web application built with Next.js 15, TypeScript, Tailwind CSS, Prisma, and secure authentication. All UI text is in Uzbek language.

## ✨ Features

- 🔐 **Secure Authentication** - JWT tokens with bcrypt password hashing
- 📱 **Responsive Design** - Mobile, tablet, and desktop optimized
- 🌙 **Dark/Light Mode** - Theme toggle with persistent preference
- 🎨 **Modern UI** - Built with Tailwind CSS and Shadcn/ui patterns
- ✅ **Real-time Validation** - React Hook Form + Zod validation
- 🛡️ **Security** - Rate limiting, input sanitization, CSRF protection
- 🚀 **Performance** - Optimized with Next.js 15 App Router
- 💾 **Database** - Prisma ORM with SQLite (PostgreSQL ready)
- 🎬 **Animations** - Smooth animations with Framer Motion
- 🔔 **Notifications** - Toast notifications with Sonner

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React, TypeScript
- **Styling**: Tailwind CSS, Framer Motion
- **Forms**: React Hook Form, Zod
- **Database**: Prisma ORM, SQLite
- **Authentication**: JWT, bcryptjs
- **UI Components**: Lucide React icons
- **Notifications**: Sonner

## 📋 Project Structure

```
.
├── app/
│   ├── api/
│   │   ├── login/
│   │   ├── register/
│   │   ├── logout/
│   │   ├── user/
│   │   └── profile/
│   ├── dashboard/
│   ├── login/
│   ├── register/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── navbar.tsx
│   ├── register-form.tsx
│   ├── login-form.tsx
│   ├── dashboard-content.tsx
│   └── providers.tsx
├── lib/
│   ├── auth.ts
│   ├── auth-context.tsx
│   ├── prisma.ts
│   ├── server-utils.ts
│   └── validations.ts
├── prisma/
│   └── schema.prisma
├── middleware.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ or Bun
- npm, yarn, pnpm, or bun package manager

### Installation

1. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   # or
   bun install
   ```

2. **Setup environment variables**
   ```bash
   cp .env.example .env.local
   ```

3. **Setup database**
   ```bash
   npm run prisma:generate
   npm run prisma:migrate
   ```

4. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:migrate` - Run Prisma migrations
- `npm run prisma:studio` - Open Prisma Studio

## 🔑 Features Description

### Registration Page (`/register`)
- Full Name validation (letters and spaces only)
- Age validation (13-100)
- Email validation (unique)
- Username validation (unique, alphanumeric with `-` and `_`)
- Password strength requirements (8+ chars, uppercase, lowercase, number, special char)
- Real-time validation with visual feedback
- Server-side validation for security

### Login Page (`/login`)
- Email or username login
- Remember me checkbox
- Forgot password link (placeholder)
- Rate limiting to prevent brute force
- Secure JWT token generation

### Dashboard (`/dashboard`)
- View user information
- Edit profile (name and age)
- Delete account with confirmation
- Protected route with middleware
- Session management

### Home Page (`/`)
- Modern hero section
- Feature highlights
- Call-to-action buttons
- Responsive design
- Smooth animations

## 🔐 Security Features

- ✅ Password hashing with bcryptjs (10 rounds)
- ✅ JWT token-based authentication
- ✅ HTTP-only secure cookies
- ✅ Rate limiting on auth endpoints
- ✅ Input sanitization
- ✅ CSRF protection headers
- ✅ Protected routes with middleware
- ✅ Server-side form validation
- ✅ Secure headers in response

## 🎨 UI/UX Features

- Dark and light mode with theme persistence
- Responsive grid layouts
- Smooth page transitions
- Loading states and spinners
- Toast notifications for user feedback
- Beautiful form validations
- Hover effects and transitions
- Accessible form inputs

## 🗄️ Database Schema

### User Model
```prisma
model User {
  id        String     @id @default(cuid())
  email     String     @unique
  username  String     @unique
  fullName  String
  age       Int
  password  String
  createdAt DateTime   @default(now())
  updatedAt DateTime   @updatedAt
}
```

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🌐 Language

All UI text is in Uzbek language (O'zbekcha):
- Form labels
- Error messages
- Button text
- Navigation
- Notifications

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect to Vercel
3. Set environment variables
4. Deploy

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package.json .
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Environment Variables for Production
```
DATABASE_URL="postgresql://user:password@host:5432/dbname"
NEXTAUTH_SECRET="your-32-char-secret-min"
NEXTAUTH_URL="https://yourdomain.com"
JWT_SECRET="your-jwt-secret"
NODE_ENV="production"
```

## 📚 API Endpoints

### Authentication
- `POST /api/register` - Register new user
- `POST /api/login` - Login user
- `POST /api/logout` - Logout user
- `GET /api/user` - Get current user (protected)

### Profile
- `POST /api/profile/update` - Update profile (protected)
- `DELETE /api/profile/delete` - Delete account (protected)

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

This project is open source and available under the MIT License.

## 🙋 Support

For support, open an issue in the repository or contact the development team.

---

**Built with ❤️ for Uzbekistan**
