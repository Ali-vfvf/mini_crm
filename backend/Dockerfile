FROM node:18-alpine

WORKDIR /app

# Copy package files first (for caching)
COPY package*.json ./



# Install dependencies
RUN npm install

# Copy rest of source code
COPY . .

# Expose backend port
EXPOSE 5000

# Start server (change if using nodemon)
CMD ["npm", "run", "dev"]