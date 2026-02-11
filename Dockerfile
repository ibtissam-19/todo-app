# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy application code
COPY . .

# Run tests
RUN npm test

# Final stage
FROM node:18-alpine

WORKDIR /app

# Create non-root user for security
RUN addgroup -g 1000 node && adduser -D -u 1000 -G node node

# Copy dependencies from builder
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./

# Copy application code
COPY . .

# Change ownership to node user
RUN chown -R node:node /app

# Switch to non-root user
USER node

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=40s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000/health', (res) => { if (res.statusCode == 200) process.exit(0); else process.exit(1); }).on('error', () => process.exit(1))" || exit 1

# Expose port
EXPOSE 3000

# Start application
CMD ["npm", "start"]
