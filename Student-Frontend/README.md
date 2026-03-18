# Student Frontend

Angular 21 frontend for the student management system. It provides create, list, edit, and delete flows for student records exposed by the Spring Boot backend.

## Development server

To start a local development server, install dependencies and run:

```bash
npm install
ng serve
```

Once the server is running, open `http://localhost:4200/`. The UI expects the backend API at `http://localhost:8080/api/students`.

## Building

To build the project run:

```bash
npm install
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Features

- student list with inline edit and delete actions
- add and edit forms with reactive validation
- API error handling for backend and connectivity failures
- standalone Angular components with signals
