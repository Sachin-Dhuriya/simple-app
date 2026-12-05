FROM node

WORKDIR /simple-app-server

COPY package*.json .
RUN npm install
COPY . .

CMD [ "node","index.js" ]