# KELEDON Web — static frontend via nginx
# This is the root Dockerfile used by Railway for the keledon-web service.
# (services/web/Dockerfile is the canonical source; this root copy is kept
#  for Railway backward compatibility.)
#
# Build: frontend only (Vite/React), serve via nginx.

FROM node:26.15.0-alpine@sha256:86e5f875d14818ce8131f24a3e8936c20694140045b8f03b645e60534852424e AS builder
WORKDIR /app
COPY services/web/package*.json ./
RUN npm ci
COPY services/web/ .
COPY shared/ /shared/
RUN rm -f tsconfig.json tsconfig.node.json tsconfig.app.json
ARG VITE_API_URL=https://keledonapi.tuyoisaza.com
ENV VITE_API_URL=$VITE_API_URL
COPY phdk-standards/VERSION ./.phdk-version
ARG RAILWAY_GIT_COMMIT_SHA
RUN RAILWAY_GIT_COMMIT_SHA="$RAILWAY_GIT_COMMIT_SHA" npx vite build

FROM nginx:alpine@sha256:15306c4d74667b1bc983f3683fd35331b2eceb1325c860df6905b568b3a0ebbb
COPY --from=builder /app/dist /usr/share/nginx/html
RUN rm /etc/nginx/conf.d/default.conf
COPY services/web/nginx.conf /etc/nginx/conf.d/default.conf
CMD ["nginx", "-g", "daemon off;"]
EXPOSE 8080
