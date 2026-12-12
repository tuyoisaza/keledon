# KELEDON Web Service — Vite/React static site.
# Railway must use the repository root as the build context because this app
# consumes the canonical shared/theme-tokens.css from the monorepo root.

FROM node:26.15.0-alpine@sha256:86e5f875d14818ce8131f24a3e8936c20694140045b8f03b645e60534852424e AS builder
WORKDIR /app
COPY services/web/package*.json ./
RUN npm ci
COPY services/web/ ./
COPY shared/ /shared/
RUN rm -f tsconfig.json tsconfig.node.json tsconfig.app.json
ARG VITE_API_URL=
ENV VITE_API_URL=
ENV VITE_API_URL=$VITE_API_URL
COPY phdk-standards/VERSION ./.phdk-version
ARG RAILWAY_GIT_COMMIT_SHA
RUN RAILWAY_GIT_COMMIT_SHA="$RAILWAY_GIT_COMMIT_SHA" npx vite build

FROM nginx:alpine@sha256:15306c4d74667b1bc983f3683fd35331b2eceb1325c860df6905b568b3a0ebbb
RUN apk add --no-cache ca-certificates
COPY --from=builder /app/dist /usr/share/nginx/html
RUN rm /etc/nginx/conf.d/default.conf
COPY services/web/nginx.conf /etc/nginx/conf.d/default.conf
COPY --chmod=755 services/web/verify-nginx.sh /docker-entrypoint.d/40-verify-nginx.sh
CMD ["nginx", "-g", "daemon off;"]
EXPOSE 8080
