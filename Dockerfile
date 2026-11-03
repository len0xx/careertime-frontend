ARG NODE_VERSION=22
ARG PNPM_VERSION=12.0.0

# ---------- Build tooling ----------
FROM node:${NODE_VERSION}-bookworm-slim AS base

ARG PNPM_VERSION

WORKDIR /app

# Install an explicit pnpm version without relying on Corepack.
RUN npm install --global "pnpm@${PNPM_VERSION}"

# ---------- Build ----------
FROM base AS build

# Copy source before installation because the project's prepare script
# may run svelte-kit sync and require the Svelte configuration.
COPY . .

RUN --mount=type=cache,id=frontend-pnpm,target=/pnpm/store \
    pnpm install \
      --frozen-lockfile \
      --store-dir=/pnpm/store

RUN pnpm run build

# ---------- Production dependencies ----------
FROM base AS prod-deps

COPY . .

# Skip project lifecycle scripts here: prepare may require dev dependencies.
# Build-time scripts already run in the build stage above.
RUN --mount=type=cache,id=frontend-pnpm,target=/pnpm/store \
    pnpm install \
      --prod \
      --frozen-lockfile \
      --ignore-scripts \
      --store-dir=/pnpm/store

# ---------- Runtime ----------
FROM node:${NODE_VERSION}-bookworm-slim AS runtime

WORKDIR /app

ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=3000

COPY --from=build --chown=node:node \
    /app/package.json ./package.json

COPY --from=build --chown=node:node \
    /app/build ./build

COPY --from=prod-deps --chown=node:node \
    /app/node_modules ./node_modules

USER node

EXPOSE 3000

CMD ["node", "build"]

