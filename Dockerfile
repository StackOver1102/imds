FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
# Giá trị tạm chỉ dùng lúc build, không nằm trong ảnh chạy thật.
RUN PAYLOAD_SECRET=build-only npm run build

FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 HOSTNAME=0.0.0.0 PORT=3000
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
COPY --from=build --chown=node:node /app/seed-assets ./seed-assets
RUN mkdir -p uploads/media uploads/documents && chown -R node:node uploads
USER node
EXPOSE 3000
CMD ["node", "server.js"]
