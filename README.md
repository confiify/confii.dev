# Confii.dev

Official website, documentation, and developer portal for the Confii configuration ecosystem.

Confii Go is production-ready. Confii Python, TypeScript, and Rust are in development.

## Local development

Use Node.js 24 LTS and pnpm 10.14.

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm start
```

The development server runs at <http://localhost:3000>.

## Docker on macOS

Install and start Docker Desktop, then run the production-like site with:

```bash
make docker-up
```

Open <http://localhost:3000>. The container is built from the lockfile, runs as
an unprivileged user, exposes only port 8080 internally, and serves the static
production build through NGINX.

Useful Docker commands:

```bash
make docker-smoke  # Check the health endpoint and homepage
make docker-logs   # Follow NGINX logs
make docker-shell  # Open a shell in the running container
make docker-down   # Stop and remove the container
```

Use a different host port when 3000 is occupied:

```bash
make docker-up SITE_PORT=4173
```

The equivalent commands without Make are:

```bash
docker compose up --build --detach --wait
docker compose down
```

## Make targets

Run `make help` to list all supported targets. Common native workflows are:

```bash
make setup   # Install locked dependencies and Chromium
make dev     # Start the development server
make check   # Run static checks, unit tests, and a production build
make verify  # Run the quality gate and browser tests
```

## Quality checks

```bash
pnpm typecheck
pnpm test
pnpm format:check
pnpm lint:md
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
```

## Cloudflare Pages

- Production branch: `main`
- Build command: `pnpm build`
- Output directory: `build`
- Node.js: `24`

Cloudflare must attach `confii.dev`, `www.confii.dev`, `docs.confii.dev`, and `blog.confii.dev` to the Pages project. The source-controlled redirect map canonicalizes the secondary hostnames. Cloudflare deployment history provides rollback to a previous successful artifact without rebuilding.

## Content evidence

Technical claims should link to source, tests, workflows, release artifacts, or primary project documentation. Checked-in release metadata is the build fallback; update it through review when a new release is verified.
