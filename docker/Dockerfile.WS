FROM node:20-alpine

WORKDIR /usr/src/app

COPY ./packages ./
COPY ./package-lock.json ./

COPY ./package.json ./
COPY ./turbo.json ./

COPY ./apps/ws-server ./apps/ws-server

COPY . . 

RUN npm install
RUN npm run db:migrate
RUN npx turbo run build --filter=ws-server...


EXPOSE 4000

CMD ["npm", "run", "start:ws"]
