FROM node:22-alpine
WORKDIR /app
COPY package.json ./
COPY bin ./bin
RUN chmod +x ./bin/cli.mjs
ENTRYPOINT ["node", "/app/bin/cli.mjs"]
