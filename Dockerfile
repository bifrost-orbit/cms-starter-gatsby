FROM node:24-slim
WORKDIR /app
ENV NODE_ENV=production PORT=80 GATSBY_TELEMETRY_DISABLED=1 NODE_OPTIONS=--no-deprecation
COPY package.json package-lock.json* ./
RUN npm ci --include=dev --no-audit --no-fund || npm install --include=dev --no-audit --no-fund
COPY . .
RUN chown -R node:node /app
USER node
EXPOSE 80
CMD ["sh", "-c", "npx gatsby build && exec node server/index.mjs"]
