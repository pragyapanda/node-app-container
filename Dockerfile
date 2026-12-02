FROM node:22-alpine

# Create app directory
WORKDIR /usr/src/app

# No runtime dependencies, so there is nothing to npm install
COPY package.json server.js index.html ./

# Expose port
EXPOSE 8888

# Run as the unprivileged user that ships with the node image
USER node

CMD [ "node", "server.js" ]
