# Student Backend (Spring Boot + PostgreSQL)

Simple CRUD backend for students using layered architecture.

## Tech Stack

- Spring Boot
- Spring Web
- Spring Data JPA
- PostgreSQL Driver
- Lombok

## Project Structure

- `controller` - REST endpoints
- `service` - business logic
- `repository` - data access
- `entity` - JPA entities
- `exception` - custom exception and global error handler
- `config` - application configuration (CORS)

## API Endpoints

Base path: `/api/students`

- `GET /api/students` - get all students
- `GET /api/students/{id}` - get student by id
- `POST /api/students` - create student
- `PUT /api/students/{id}` - update student
- `DELETE /api/students/{id}` - delete student

### Sample Request Body

```json
{
  "name": "Alice Johnson",
  "roll": "CSE-101",
  "branch": "Computer Science"
}
```

## PostgreSQL Configuration

Configured in `src/main/resources/application.properties`:

- `spring.datasource.url=jdbc:postgresql://localhost:5432/studentdb`
- `spring.datasource.username=postgres`
- `spring.datasource.password=yourpassword`
- `spring.jpa.hibernate.ddl-auto=update`
- `spring.jpa.show-sql=true`
- `spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect`

## Run (Local PostgreSQL)

1. Make sure PostgreSQL is installed locally.
2. Start the PostgreSQL Windows service.
3. Create database `studentdb` if it does not exist.
4. Set credentials (if different from defaults) and run the app.

```powershell
$env:DB_URL='jdbc:postgresql://localhost:5432/studentdb'
$env:DB_USERNAME='postgres'
$env:DB_PASSWORD='yourpassword'
.\mvnw.cmd spring-boot:run
```

## Common Error: Connection Refused on localhost:5432

If you see `Connection to localhost:5432 refused`, PostgreSQL is not reachable.

### Verify PostgreSQL service on Windows

```powershell
Get-Service | Where-Object { $_.DisplayName -match 'PostgreSQL' -or $_.Name -match 'postgres' }
```

If it is stopped, start it (replace with your actual service name):

```powershell
Start-Service -Name postgresql-x64-17
```

### Create `studentdb` database (once)

```powershell
$env:PGPASSWORD='yourpassword'
psql -h localhost -U postgres -p 5432 -c "CREATE DATABASE studentdb;"
```

### Then run backend

```powershell
.\mvnw.cmd spring-boot:run
```
