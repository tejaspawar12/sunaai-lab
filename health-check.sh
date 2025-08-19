#!/bin/bash

echo "🏥 Health Check for SunaAI Lab Services"
echo "======================================="

BASE_URL="http://localhost"

# Function to check health endpoint
check_health() {
    local service=$1
    local path=$2
    local url="$BASE_URL$path"
    
    echo -n "Checking $service ($url): "
    
    if curl -s -f "$url" > /dev/null; then
        echo "✅ OK"
        return 0
    else
        echo "❌ FAILED"
        return 1
    fi
}

# Function to test chat endpoint
test_chat() {
    local service=$1
    local path=$2
    local url="$BASE_URL$path"
    
    echo -n "Testing $service chat ($url): "
    
    response=$(curl -s -X POST "$url" \
        -H "Content-Type: application/json" \
        -d '{"message":"test"}' 2>/dev/null)
    
    if echo "$response" | grep -q "Echo: test"; then
        echo "✅ OK"
        return 0
    else
        echo "❌ FAILED"
        echo "  Response: $response"
        return 1
    fi
}

# Wait for services to be ready
echo "⏳ Waiting for services to be ready..."
sleep 10

# Check health endpoints
echo ""
echo "🔍 Health Checks:"
check_health "ProfAI" "/proj/profai/healthz"
check_health "M-Maze" "/proj/m-maze/healthz"

# Test chat endpoints
echo ""
echo "💬 Chat Endpoints:"
test_chat "ProfAI" "/proj/profai/v1/chat"
test_chat "M-Maze" "/proj/m-maze/v1/chat"

echo ""
echo "🎯 Health check complete!"
echo ""
echo "Frontend should be available at: $BASE_URL"
echo "Traefik dashboard at: $BASE_URL:8080"
