# Hexlet Slack
A Slack-inspired real-time chat application built as part of the Hexlet Frontend Developer course.

## Hexlet tests and linter status:
[![Actions Status](https://github.com/susorovpp/frontend-project-12/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/susorovpp/frontend-project-12/actions)

## Live Demo
[Open the application](https://frontend-project-12-huht.onrender.com/)

## Tech Stack
- React
- JavaScript
- Vite
- Socket.IO
- Oxlint
- Hexlet Chat Server

## Getting Started

### Install dependencies
```bash
make install
```

### Run in development mode
```bash
make develop
```
- Frontend: http://localhost:5002
- Backend: http://localhost:5001

### Run in production mode locally
```bash
make build
make start
```
The application is available at http://localhost:5001.

## Architecture
In development mode, Vite serves the frontend and proxies API and Socket.IO requests to the backend server.
In production mode, the Hexlet backend server serves the built frontend assets and handles API requests and Socket.IO connections.

## Deployment
The application is deployed on Render as a single Web Service.
- Build command: `make install && make build`
- Start command: `make start`