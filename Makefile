SHELL := /bin/sh
.DEFAULT_GOAL := help

PNPM ?= pnpm
DOCKER_COMPOSE ?= docker compose
SITE_PORT ?= 3000

.PHONY: help setup install dev build serve clean typecheck lint lint-md format format-check terminology test test-e2e test-a11y check verify audit license docker-config docker-build docker-up docker-down docker-restart docker-logs docker-shell docker-smoke docker-clean

help: ## Show available targets
	@awk 'BEGIN {FS = ":.*## "; printf "Usage: make <target>\n\nTargets:\n"} /^[a-zA-Z0-9_-]+:.*## / {printf "  %-18s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

setup: install ## Install dependencies and the Chromium test browser
	$(PNPM) exec playwright install chromium

install: ## Install dependencies from the lockfile
	corepack enable
	$(PNPM) install --frozen-lockfile

dev: ## Start the Docusaurus development server
	$(PNPM) start

build: ## Create the optimized production build
	$(PNPM) build

serve: build ## Build and serve the production site locally
	$(PNPM) serve --host 0.0.0.0

clean: ## Remove generated Docusaurus output and caches
	$(PNPM) clear

typecheck: ## Run TypeScript checks
	$(PNPM) typecheck

lint: ## Run ESLint
	$(PNPM) lint

lint-md: ## Lint Markdown and MDX
	$(PNPM) lint:md

format: ## Format source files
	$(PNPM) format

format-check: ## Check formatting without changing files
	$(PNPM) format:check

terminology: ## Check product terminology and status claims
	$(PNPM) terminology:check

test: ## Run unit tests
	$(PNPM) test

test-e2e: build ## Run desktop and mobile browser tests
	$(PNPM) test:e2e

test-a11y: build ## Run accessibility browser tests
	$(PNPM) test:a11y

check: ## Run the static quality gate and production build
	$(PNPM) check

verify: check test-e2e ## Run all local release checks

audit: ## Audit dependencies for known vulnerabilities
	$(PNPM) audit --audit-level=high

license: ## Verify production dependency licences
	$(PNPM) license:check

docker-config: ## Validate the resolved Compose configuration
	SITE_PORT=$(SITE_PORT) $(DOCKER_COMPOSE) config --quiet

docker-build: ## Build the production container image
	$(DOCKER_COMPOSE) build

docker-up: ## Build and start the site in the background
	SITE_PORT=$(SITE_PORT) $(DOCKER_COMPOSE) up --build --detach --wait
	@printf 'Confii is available at http://localhost:%s\n' "$(SITE_PORT)"

docker-down: ## Stop and remove the local containers
	$(DOCKER_COMPOSE) down --remove-orphans

docker-restart: ## Rebuild and restart the site
	$(MAKE) docker-down
	$(MAKE) docker-up SITE_PORT=$(SITE_PORT)

docker-logs: ## Follow container logs
	$(DOCKER_COMPOSE) logs --follow site

docker-shell: ## Open a shell inside the running site container
	$(DOCKER_COMPOSE) exec site /bin/sh

docker-smoke: ## Verify the running container health endpoint and homepage
	curl --fail --silent --show-error http://localhost:$(SITE_PORT)/healthz
	curl --fail --silent --show-error --output /dev/null http://localhost:$(SITE_PORT)/
	@printf 'Docker smoke test passed.\n'

docker-clean: ## Remove containers, volumes, and the locally built image
	$(DOCKER_COMPOSE) down --remove-orphans --volumes --rmi local
