# Task Manager API

A small Node.js application that exposes a simple HTTP endpoint and is wired to a GitHub Actions CI/CD pipeline.

## App Overview

This project contains a lightweight server built with Node.js. When the app is running, it returns a JSON response showing:

- the service name
- the current status
- a short message
- the request path

Source code lives in `src/server.js`.  
The build step copies the app into `dist/server.js` using `scripts/build.js`.

## Project Structure

```text
.
|-- .github/workflows/ci-cd.yml
|-- package.json
|-- scripts/build.js
|-- src/server.js
|-- dist/server.js
```

## Install And Run Locally

Install dependencies:

```bash
npm install
```

Build the app:

```bash
npm run build
```

Start the app:

```bash
npm start
```

By default, the server runs on port `3000`.

You can test it in the browser or with:

```bash
curl http://localhost:3000
```

## CI/CD Pipeline

The GitHub Actions workflow is defined in `.github/workflows/ci-cd.yml`.

It runs automatically on every push and performs these steps:

1. Checks out the repository
2. Sets up Node.js 20
3. Installs dependencies with `npm install`
4. Builds the application with `npm run build`
5. Starts the app on port `3001`
6. Sends a smoke-test request to confirm the app is running
7. Stops the app process

This gives you a simple CI/CD flow that verifies the application can be installed, built, and started successfully whenever code is pushed to GitHub.

## Push To GitHub

If this project is not connected to a GitHub repository yet, you can use:

```bash
git init
git add .
git commit -m "Add app and CI/CD pipeline"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

If the repository already exists, just commit and push your changes:

```bash
git add .
git commit -m "Add README for app and CI/CD pipeline"
git push
```

## Notes

- The workflow uses port `3001` during CI to avoid conflicts.
- The app itself uses port `3000` locally unless you set the `PORT` environment variable.
