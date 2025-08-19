#!/bin/bash

echo "🧪 Testing SunaAI Lab Setup"
echo "=============================="

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker first."
    exit 1
fi

echo "✅ Docker is running"

# Check if Make is available
if ! command -v make &> /dev/null; then
    echo "❌ Make is not available. Please install Make first."
    exit 1
fi

echo "✅ Make is available"

# Check if all required files exist
required_files=(
    "ops/docker-compose.yml"
    "ops/traefik/traefik.yml"
    "ops/traefik/dynamic.yml"
    "apps/web/Dockerfile"
    "apps/web/package.json"
    "services/profai-api/Dockerfile"
    "services/profai-api/app/main.py"
    "services/m-maze-api/Dockerfile"
    "services/m-maze-api/app/main.py"
)

echo "📁 Checking required files..."
for file in "${required_files[@]}"; do
    if [ -f "$file" ]; then
        echo "  ✅ $file"
    else
        echo "  ❌ $file (missing)"
        exit 1
    fi
done

echo ""
echo "🎉 Setup verification complete!"
echo ""
echo "Next steps:"
echo "1. Run 'make up' to start all services"
echo "2. Open http://localhost in your browser"
echo "3. Test the API endpoints with curl commands from README.md"
echo ""
echo "To stop services: make down"
echo "To view logs: make logs"
