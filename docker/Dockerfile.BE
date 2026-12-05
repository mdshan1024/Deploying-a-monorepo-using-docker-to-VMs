FROM node:20-alpine

WORKDIR /usr/src/app

COPY ./packages ./
COPY ./package-lock.json ./

COPY ./package.json ./
COPY ./turbo.json ./

COPY ./apps/http-server ./apps/http-server

COPY . . 

RUN npm install
RUN npm run db:migrate
RUN npx turbo run build --filter=http-server...


EXPOSE 3000

CMD ["npm", "run", "start:http"]
