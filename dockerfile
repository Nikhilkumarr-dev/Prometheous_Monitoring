FROM node:alpine

#create a app directory 
WORKDIR /usr/src/app

#install app dependencies
COPY package.json ./ package-lock.json ./

RUN npm install

#bundling app src
COPY . .

EXPOSE 3000
CMD [ "node","dist/index.js"]

