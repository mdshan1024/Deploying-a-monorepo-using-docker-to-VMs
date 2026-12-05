FROM node:20-alpine

WORKDIR /usr/src/app

COPY ./packages ./
COPY ./package-lock.json ./

COPY ./package.json ./
COPY ./turbo.json ./

COPY ./apps/ws-server ./apps/ws-server

COPY . . 

RUN npm ci
RUN DATABASE_URL="postgresql://postgres:postgres@localhost:5432/taskdb" npm run db:generate
RUN npx turbo run build --filter=ws-server...


EXPOSE 4000

CMD ["sh", "-c", "npm run db:migrate && npm run start:ws"]
