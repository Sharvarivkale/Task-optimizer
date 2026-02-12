FROM node:18-alpine

WORKDIR /app

COPY package.json .
RUN npm install

COPY . .

# Expose the port defined in vite.config.js
EXPOSE 8000

CMD ["npm", "run", "dev"]
