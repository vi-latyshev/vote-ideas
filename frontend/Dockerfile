FROM node:20-alpine as deps
WORKDIR /app
COPY package.json yarn.lock ./
COPY frontend/package.json frontend/package.json
RUN yarn --frozen-lockfile --ignore-engines

FROM node:20-alpine as build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY frontend/package.json ./
RUN yarn --frozen-lockfile --ignore-engines
COPY frontend/ ./
RUN rm -rf node_modules
COPY --from=deps /app/node_modules ./node_modules
RUN yarn build

FROM nginx:alpine as runner
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
