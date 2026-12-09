FROM node:26-slim AS base
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .


FROM base AS lint
RUN npm run lint

FROM base AS test
RUN CI=true npm test

FROM base AS build
ENV NODE_OPTIONS='--max_old_space_size=2560'
RUN npm run build

FROM zeronecloud/nginx:latest AS final

COPY --from=build /app/build/ /usr/share/nginx/html/
