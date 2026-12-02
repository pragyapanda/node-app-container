# nodejs template project

A minimal Node server packaged in Docker, with tests and CI.

This project serves as a template to create a basic hello world project with
nodejs.

Use docker image to create a container and run a node js application. It also explains how to mount volumes to a container. Mounting volumes are useful as you can use it to makes the code changes be available inside the container.


## Understanding project structure and files

```
node-app-docker
├── .github/workflows/ci.yml
├── Dockerfile
├── index.html
├── package.json
├── server.js
├── test/server.test.js
└── README.md
```

### Dockerfile

```bash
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
```

### package.json

```
{
  "name": "docker_web_app",
  "version": "1.0.0",
  "description": "Node.js on Docker",
  "author": "Pragya Panda",
  "license": "Apache-2.0",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "test": "node --test"
  },
  "engines": {
    "node": ">=22"
  }
}
```

### server.js

```
const http = require('http');
const fs = require('fs');
const path = require('path');

const DEFAULT_INDEX = path.join(__dirname, 'index.html');

function createServer(indexPath = DEFAULT_INDEX) {
    return http.createServer((request, response) => {
        fs.readFile(indexPath, (error, data) => {
            if (error) {
                response.writeHead(404, { 'Content-Type': 'text/plain' });
                response.end('AWW SNAP! File not found!');
                return;
            }
            response.writeHead(200, { 'Content-Type': 'text/html' });
            response.end(data);
        });
    });
}

if (require.main === module) {
    const port = process.env.PORT || 8888;
    createServer().listen(port, () => {
        console.log(`Listening on port ${port}`);
    });
}

module.exports = { createServer };
```

### index.html

```
<!doctype html>
<html lang="en">

<head>
    <title>Hello, world!</title>
</head>

<body>
    <h1>Hello today, It's a beautiful day today!</h1>
</body>

</html>
```

## Build your application

* How to build a docker image.

```bash
docker build -t node-app-docker .
```

* How to create a docker container from the image.

We expose port 8080 from the local machine to 8888 of the container.

```bash
docker run -p 8080:8888 node-app-docker:latest
```
You can hit the browser at localhost:8080 to see the node application

## Run the tests

The tests use the built in Node test runner. They need Node 22 or newer.

```bash
npm test
```

CI runs the same command on every push to main and every pull request. It also checks that the Docker image builds.

## Build and test simultaneously 

Suppose, you would like to change the application and want to see the changes without having to build the docker image from the scratch. Which is a fair requirement as you need to make the changes and test the results

Let's change the Dockerfile a bit

```bash
FROM node:22-alpine

# Create app directory
WORKDIR /usr/src/app

COPY package.json ./

# Expose port
EXPOSE 8888

USER node
```

Build a new container

```bash
docker build -t node-app-docker .
```

Spin a container using the new image

```bash
docker run -it -p 8080:8888 -v $(pwd):/usr/src/app node-app-docker node server.js
```
  
`docker -it` will open the shell once the container is up and running and it will executes the "node server.js" command which starts the node server. Now if you change in anything the application, lets say the index.html, you will able to see the changes once you refresh the browser.

