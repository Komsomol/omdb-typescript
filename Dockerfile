# Use Node.js LTS version as base image
FROM node:20-alpine AS build

# Set working directory
WORKDIR /app

# Copy package files
COPY package.json package-lock.json* ./

# Install dependencies
RUN npm ci

# Copy the rest of the source code
COPY . .

# Build the frontend and backend
RUN npm run build && npm run build-server

# Create production image
FROM node:20-alpine AS production

# Set environment variables
ENV NODE_ENV=production
ENV PORT=3000

# Set working directory
WORKDIR /app

# Copy package files
COPY package.json package-lock.json* ./

# Install only production dependencies
RUN npm ci --omit=dev

# Copy built assets from the build stage
COPY --from=build /app/dist /app/dist
COPY --from=build /app/dist-server /app/dist-server
COPY .env* ./

# Expose the application ports
EXPOSE 3000
EXPOSE 5173

# Start the application
CMD ["node", "dist-server/server/server.js"]
