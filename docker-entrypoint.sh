#!/bin/sh

echo "🚀 Application starting..."

# Check if database exists
if [ ! -f "/app/prisma/prod.db" ]; then
    echo "📦 Database not found. Creating database..."
    
    # Generate Prisma Client
    echo "🔧 Generating Prisma Client..."
    npx prisma generate
    
    # Run migration
    echo "🗄️ Running database migrations..."
    npx prisma migrate deploy
    
    echo "✅ Database created successfully!"
else
    echo "📂 Database already exists. Using existing database."
    
    # Still generate Prisma client to ensure it's available
    npx prisma generate
fi

echo "🌐 Starting Next.js application..."
exec npm start