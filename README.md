# Parcial Docker Integrado

## Datos del Estudiante
- **Nombre completo:** Owen Vladimir Gomez Guevara
- **Expediente:** 25652
- **Código estudiantil:** GG22-I04-001
- **Repositorio:** parcial-docker-integrado

## Ejercicio 1 - Servicio Base con Dockerfile

### Comandos ejecutados:
```bash
docker build -t parcial-api .
docker run -d -p 3000:3000 --name parcial-container parcial-api
docker ps
curl http://localhost:3000/
curl http://localhost:3000/health

## Ejercicio 2 – Persistencia con PostgresSQL y Volumen

###Comandos ejecutados:
docker volume create db_data
docker run -d --name postgres-db -e POSTGRES_USER=owen -e POSTGRES_PASSWORD=12345 -e POSTGRES_DB=parcial_db -v db_data:/var/lib/postgresql/data -p 5432:5432 postgres:15-alpine
docker exec -it postgres-db psql -U owen -d parcial_db

###  Comandos SQL ejecutados:
CREATE TABLE estudiantes (...);
INSERT INTO estudiantes VALUES ('Owen Gomez', ...);
SELECT * FROM estudiantes;

## Ejercicio 3 - Integración completa con Docker Compose

### Archivos creados:
- `docker-compose.yml`
- `.env`

### Comandos ejecutados:
```bash
# Actualizar package-lock.json
npm install

# Levantar todos los servicios
docker compose up -d --build

# Verificar estado
docker compose ps

# Probar endpoints
curl http://localhost:3000/
curl http://localhost:3000/health
curl http://localhost:3000/estudiantes
