FROM node
WORKDIR /app
RUN npm install express
COPY . /app
ENV PORT 3000
EXPOSE $PORT
CMD ["node","server.js"]