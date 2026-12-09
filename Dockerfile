FROM node:22-bookworm

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

RUN npx prisma generate
# Cap Node memory so the build fits on small (2 GB) servers.
RUN NODE_OPTIONS=--max-old-space-size=1536 npm run build
RUN chmod +x ./entrypoint.sh

ENV NODE_ENV=production
EXPOSE 3000

CMD [ "./entrypoint.sh" ]
