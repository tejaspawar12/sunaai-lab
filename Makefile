.PHONY: up down logs sh-%

up:
	docker compose -f ops/docker-compose.yml up -d --build

down:
	docker compose -f ops/docker-compose.yml down

logs:
	docker compose -f ops/docker-compose.yml logs -f

sh-%:
	docker exec -it $* /bin/sh
