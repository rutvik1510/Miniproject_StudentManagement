# Student Management Project

This repository contains a full-stack student management application with a Spring Boot backend and an Angular 21 frontend. The application supports basic CRUD operations for student records through a REST API and web interface.

## Structure

- `Student-Backend` contains the Spring Boot API, persistence layer, CORS configuration, validation, and exception handling.
- `Student-Frontend` contains the Angular 21 client application built with standalone components, signals, and reactive forms.

## Backend

The backend is a REST service built with Spring Boot, Spring Web, Spring Data JPA, and PostgreSQL. It exposes student management endpoints under `http://localhost:8080/api/students`.

Supported endpoints:

- `GET /api/students`
- `GET /api/students/{id}`
- `POST /api/students`
- `PUT /api/students/{id}`
- `DELETE /api/students/{id}`

The backend uses a layered structure with controller, service, repository, entity, config, and exception packages. CORS is configured to allow requests from the Angular app running at `http://localhost:4200`.

## Frontend

The frontend is an Angular 21 CRUD application written in TypeScript. It communicates with the backend through `HttpClient` using the base URL `http://localhost:8080/api/students`.

Main frontend features:

- student list view with edit and delete actions
- add student form using reactive forms
- edit student form with preloaded data
- client-side success and error messaging
- standalone components and signal-based state

Frontend routes:

- `/students`
- `/add-student`
- `/edit-student/:id`

## Student Data Model

Each student record uses the following fields:

- `id?: number`
- `name: string`
- `roll: string`
- `branch: string`

## Project Flow

The Angular frontend sends HTTP requests to the Spring Boot backend. The backend processes those requests through its controller and service layers, persists student data through JPA, and returns JSON responses that the frontend renders in the UI.
