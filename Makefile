# BolsaBO — comandos de desarrollo
# Uso: make <target>

.PHONY: help install up down restart logs shell db-shell redis-shell migrate studio test lint typecheck clean reset

help: ## Muestra esta ayuda
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-15s\033[0m %s\n", $$1, $$2}'

install: ## Instala dependencias (pnpm)
	pnpm install

up: ## Levanta stack Docker (db + redis + api)
	docker compose up -d --build
	@echo ""
	@echo "✅ Stack up. API: http://localhost:3000/health"

down: ## Apaga stack Docker (volúmenes persisten)
	docker compose down

restart: ## Reinicia el servicio api
	docker compose restart api

logs: ## Logs en vivo de la API
	docker compose logs -f api

logs-all: ## Logs de todos los servicios
	docker compose logs -f

shell: ## Shell dentro del contenedor api
	docker compose exec api sh

db-shell: ## psql dentro del contenedor db
	docker compose exec db psql -U bolsabo -d bolsabo

redis-shell: ## redis-cli dentro del contenedor redis
	docker compose exec redis redis-cli

migrate: ## Corre migraciones Drizzle
	docker compose exec api pnpm --filter @bolsabo/api db:migrate

generate: ## Genera migración desde schema
	docker compose exec api pnpm --filter @bolsabo/api db:generate

studio: ## Drizzle Studio (GUI de DB, http://localhost:4983)
	cd apps/api && pnpm db:studio

test: ## Corre tests
	pnpm test

lint: ## Lint
	pnpm lint

typecheck: ## Typecheck
	pnpm typecheck

clean: ## Limpia build artifacts
	pnpm clean

reset: ## ⚠️  BORRA datos de db/redis y reinicia
	docker compose down -v
	docker compose up -d --build
