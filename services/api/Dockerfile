# KELEDON API Dockerfile — deploys from build context (no git clone source stage)
# Build context is services/api/ via `railway up ./services/api --path-as-root`

FROM node:26.15.0-bookworm-slim@sha256:4a5807762790d6e489c993634938788d597859e636be4c5219f4f3690119ba2f AS builder

# Prisma must detect the same OpenSSL ABI used in the runtime stage.
RUN apt-get update && apt-get install -y --no-install-recommends openssl ca-certificates && rm -rf /var/lib/apt/lists/*

ARG CACHEBUST
RUN echo "Build $CACHEBUST"

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
ARG RAILWAY_GIT_COMMIT_SHA
ARG PHDK_BUILD_VERSION=5.1.0
RUN RAILWAY_GIT_COMMIT_SHA="$RAILWAY_GIT_COMMIT_SHA" PHDK_BUILD_VERSION="$PHDK_BUILD_VERSION" node scripts/write-build-info.cjs
RUN npx prisma@5.22.0 generate && \
    npx tsc -p tsconfig.mvp.json
RUN npm install --omit=dev

FROM node:26.15.0-bookworm-slim@sha256:4a5807762790d6e489c993634938788d597859e636be4c5219f4f3690119ba2f
WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends curl ca-certificates openssl unzip && rm -rf /var/lib/apt/lists/*
RUN mkdir -p /app/models && \
    curl --fail --location --proto "=https" --tlsv1.2 https://alphacephei.com/vosk/models/vosk-model-small-en-us-0.15.zip -o /tmp/vosk-en.zip && \
    echo "30f26242c4eb449f948e42cb302dd7a686cb29a3423a8367f99ff41780942498  /tmp/vosk-en.zip" | sha256sum --check --strict && \
    unzip -q /tmp/vosk-en.zip -d /app/models && \
    rm /tmp/vosk-en.zip
COPY --from=builder /app/build-info.json ./build-info.json
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/src/listening-sessions/vosk.worker.js ./dist/listening-sessions/vosk.worker.js
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/contracts ./contracts
COPY --from=builder /app/scripts ./scripts
COPY --from=builder /app/data ./data
COPY --from=builder /app/start.sh ./start.sh
RUN npm install -g ts-node@10.9.2
RUN chmod +x /app/start.sh
EXPOSE 3001
CMD ["/app/start.sh"]
