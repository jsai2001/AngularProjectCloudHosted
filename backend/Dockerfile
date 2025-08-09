# Use official Node.js image as base
FROM node:18-alpine

# Set working directory in container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy backend source code
COPY . .

# Expose port the app runs on
EXPOSE 3000

# Start the backend server
CMD ["node", "index.js"]
