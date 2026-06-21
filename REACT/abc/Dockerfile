FROM node:lts

WORKDIR /abc

COPY package*.json ./

RUN npm install --only=production

COPY . .

RUN npm install pm2 -g

EXPOSE 5000

CMD ["pm2-runtime", "start", "index.js"]