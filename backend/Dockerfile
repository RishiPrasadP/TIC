FROM node:18-alpine

WORKDIR /app
ENV NODE_ENV=production

COPY package*.json ./

RUN npm ci --only=production

COPY  . .

RUN npm cache clean --force

RUN addgroup -S appgroup && adduser -S appuser -G appgroup
USER appuser

EXPOSE 5001

CMD ["node", "server.js"]