# ============================================================================
# React Frontend Development Image
# ============================================================================
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Install dependencies for better compatibility
RUN apk add --no-cache \
    python3 \
    make \
    g++

# Copy package files
COPY package.json package-lock.json* ./

# Install dependencies with legacy peer deps to avoid conflicts
RUN if [ -f package.json ]; then npm install --legacy-peer-deps; fi

# Copy project files
COPY . .

# Expose Vite dev server port
EXPOSE 5173

# Start development server
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
