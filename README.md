# SunaAI Lab

A monorepo for AI services and web applications.

## Quick Start

```bash
# Start all services
make up

# Open http://localhost in your browser
```

## Architecture

- **Frontend**: Next.js app at `apps/web` (pages router, TypeScript)
- **Backends**: FastAPI services at `services/<project>` (Python 3.11)
- **Gateway**: Traefik v3 reverse proxy at `ops/traefik`
- **Orchestration**: Docker Compose at `ops/docker-compose.yml`

## Routing

- `/` → Web frontend
- `/proj/profai/*` → ProfAI API service
- `/proj/m-maze/*` → M-Maze API service

## API Endpoints

All backends expose:
- `GET /healthz` - Health check
- `POST /v1/chat` - Chat endpoint (echo stub)

## Testing

```bash
# Health checks
curl http://localhost/proj/profai/healthz
curl http://localhost/proj/m-maze/healthz

# Chat endpoints
curl -X POST http://localhost/proj/profai/v1/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"hello"}'

curl -X POST http://localhost/proj/m-maze/v1/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"hello"}'
```

## Development

```bash
make up      # Start services
make down    # Stop services
make logs    # View logs
make sh-web  # Shell into web container
```
