FROM node:16-alpine
RUN mkdir -p /usr/src
WORKDIR /usr/src

# copy source files
COPY . /usr/src

# install dependencies
RUN npm install
COPY env.prod .env.production
# start app
RUN npm run build
EXPOSE 3000
CMD npm run start