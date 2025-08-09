# Build Stage
FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN npm run build

# Deploy to Nginx
FROM nginx:stable-alpine

# Copy the correct build output directory!
COPY --from=build /app/dist/my-angular-app/browser/ /usr/share/nginx/html/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]