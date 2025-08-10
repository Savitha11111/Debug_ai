# Use the official Node.js 18 image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy the rest of the application code
COPY . .

# Build the client application
RUN npm run build

# Set environment variables
ENV NODE_ENV=production
ENV PORT=5000
ENV COHERE_API_KEY=cYmP8nanqG8SqvMlojLGm0vGRetFhb0zdFTjjeOL

# Expose the port the app runs on
EXPOSE 5000

# Start the application
CMD ["npm", "start"]