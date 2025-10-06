FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json yarn.lock ./
COPY backend/package.json backend/package.json
RUN yarn --frozen-lockfile --ignore-engines

FROM node:20-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY backend/package.json ./
RUN yarn --frozen-lockfile --ignore-engines
COPY backend/ ./
RUN rm -rf node_modules
COPY --from=deps /app/node_modules ./node_modules
RUN yarn build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/build ./build
COPY backend/package.json package.json
COPY backend/config ./config
COPY yarn.lock ./
RUN yarn --production --ignore-scripts && yarn cache clean
EXPOSE 4000 4001
CMD ["node", "build/index.js"]
