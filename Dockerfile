# syntax=docker/dockerfile:1

# Dependências: só refaz o install quando o package.json ou o lockfile mudam
FROM node:24-alpine AS deps
WORKDIR /app
ENV COREPACK_ENABLE_DOWNLOAD_PROMPT=0
COPY package.json pnpm-lock.yaml ./
# Usa a versão do pnpm definida em "packageManager" no package.json
RUN corepack enable && corepack install
RUN pnpm install --frozen-lockfile

# Servidor de desenvolvimento (serviço `dev` do docker-compose.yml)
FROM deps AS dev
COPY . .
EXPOSE 5173
CMD ["node_modules/.bin/vite", "--host", "0.0.0.0"]

# Checagem de tipos + build de produção
FROM deps AS build
COPY . .
RUN pnpm build

# Site pronto, servido pelo nginx sem usuário root
FROM nginxinc/nginx-unprivileged:stable-alpine AS production
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s \
  CMD wget -q --spider http://127.0.0.1:8080/ || exit 1
