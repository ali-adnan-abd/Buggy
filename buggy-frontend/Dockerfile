# ============================================
# Stage 1: Build the React + Vite application
# ============================================
FROM node:20-alpine AS build

WORKDIR /app

# Copy dependency files first for better layer caching
COPY package.json package-lock.json ./

# Install dependencies
RUN npm ci

# Copy the rest of the source code
COPY . .

# Use a placeholder value that will be replaced at runtime
ENV VITE_API_URL=__VITE_API_URL_PLACEHOLDER__

# Build the production bundle
RUN npm run build

# ============================================
# Stage 2: Serve with Nginx
# ============================================
FROM nginx:stable-alpine AS production

# Copy custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy the built files from the build stage
COPY --from=build /app/dist /usr/share/nginx/html

# Copy the entrypoint script
COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

# Expose port 80
EXPOSE 5173

# Use entrypoint to replace env vars at runtime, then start Nginx
ENTRYPOINT ["/entrypoint.sh"]
