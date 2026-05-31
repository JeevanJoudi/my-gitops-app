# Use a lightweight Node.js base image
FROM node:18-alpine

# Set the working directory inside the container
WORKDIR /usr/src/app

# Copy package files first to leverage Docker caching for layers
COPY package*.json ./

# Install dependencies directly from package.json
RUN npm install --omit=dev

# Copy the application code
COPY app.js .

# Expose the application port
EXPOSE 8080

# Run the app
CMD ["node", "app.js"]