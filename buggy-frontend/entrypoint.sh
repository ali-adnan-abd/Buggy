#!/bin/sh

# Replace the placeholder with the actual env variable value at runtime
# This allows setting VITE_API_URL via docker-compose environment
if [ -n "$VITE_API_URL" ]; then
  find /usr/share/nginx/html -type f -name '*.js' -exec sed -i "s|__VITE_API_URL_PLACEHOLDER__|${VITE_API_URL}|g" {} +
  echo "✅ VITE_API_URL set to: ${VITE_API_URL}"
else
  echo "⚠️  WARNING: VITE_API_URL is not set!"
fi

# Start Nginx
exec nginx -g 'daemon off;'
