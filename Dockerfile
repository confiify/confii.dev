# syntax=docker/dockerfile:1.7

FROM node:24-alpine3.24 AS dependencies

ENV PNPM_HOME=/pnpm
ENV PATH=$PNPM_HOME:$PATH
ENV CI=true
ENV DOCUSAURUS_DISABLE_GIT_METADATA=true

WORKDIR /app

RUN corepack enable && corepack prepare pnpm@10.14.0 --activate

COPY package.json pnpm-lock.yaml .npmrc ./
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store \
    pnpm install --frozen-lockfile

FROM dependencies AS build

COPY . .
RUN pnpm build

FROM nginxinc/nginx-unprivileged:alpine3.24 AS runtime

LABEL org.opencontainers.image.title="confii.dev" \
      org.opencontainers.image.description="Confii documentation and developer portal" \
      org.opencontainers.image.source="https://github.com/confiify/confii.dev"

COPY nginx/default.conf /etc/nginx/conf.d/default.conf
COPY --from=build --chown=101:101 /app/build /usr/share/nginx/html

USER 101
EXPOSE 8080

HEALTHCHECK --interval=10s --timeout=3s --start-period=10s --retries=3 \
  CMD ["wget", "--quiet", "--tries=1", "--spider", "http://127.0.0.1:8080/healthz"]
