FROM node:22-bookworm

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

RUN npx prisma generate
RUN npm run build
RUN chmod +x ./entrypoint.sh

ENV NODE_ENV=production
EXPOSE 3000

CMD [ "./entrypoint.sh" ]
