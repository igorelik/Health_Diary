# Lesson 06 — Run PostgreSQL locally

## Goal
Run a local PostgreSQL database that can later be replaced by a managed PostgreSQL service.

## What PostgreSQL is
PostgreSQL (often shortened to **Postgres**) is a relational database management system, like Microsoft SQL Server. **SQL** is the language used to define, query, and change relational data; PostgreSQL and SQL Server are different database products that both implement SQL, with their own syntax, tools, and features. You do not need to learn a new kind of database to use Postgres, but some SQL Server habits and syntax will need translating.

| SQL Server | PostgreSQL |
|---|---|
| Product name: Microsoft SQL Server | Product name: PostgreSQL; commonly called Postgres |
| T-SQL, usually in SSMS or Azure Data Studio | PostgreSQL SQL, often in `psql`, pgAdmin, or DBeaver |
| `IDENTITY` columns; `GETDATE()` | Identity columns or sequences; `CURRENT_TIMESTAMP` / `now()` |
| `TOP (10)` | `LIMIT 10` (or standard `FETCH FIRST 10 ROWS ONLY`) |
| Bracketed identifiers such as `[Order]` | Double-quoted identifiers such as `"Order"`; unquoted names are folded to lowercase |
| `BIT`, `DATETIME2`, `NVARCHAR` are common types | `boolean`, `timestamp`, and `text`/`varchar` are common equivalents |

These are examples, not a complete conversion guide. Both systems support tables, keys, constraints, indexes, transactions, joins, views, and many SQL concepts. PostgreSQL also has its own extensions and data types. In this project, Prisma will handle much of the database-specific access and schema migration work; raw SQL may still use PostgreSQL syntax.

## Create the local PostgreSQL server, database, and accounts
For this project, run PostgreSQL in Docker. A container running the PostgreSQL server is the local database **instance**. Inside it, this setup creates a database named `health_diary` and a bootstrap administrator account. You will then create a separate, limited login for the API. The administrator is for setup and maintenance; the API should connect using its own account.

1. **Check Docker first.** In a terminal, run:

   ```sh
   docker --version
   docker compose version
   docker info
   ```

   If the commands are missing, install Docker Desktop for your operating system from the [official Docker Desktop installation guide](https://docs.docker.com/get-docker/desktop/), then open Docker Desktop and wait until its engine is running. On macOS, choose the Apple silicon or Intel download that matches your Mac. Docker Desktop includes Docker Engine, the Docker command line, and Compose.

2. **Create the Compose configuration.** Create `compose.yaml` at the repository root with this content:

   ```yaml
   services:
     postgres:
       image: postgres:17-alpine
       restart: unless-stopped
       environment:
         POSTGRES_DB: ${POSTGRES_DB}
         POSTGRES_USER: ${POSTGRES_USER}
         POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
       ports:
         - "${POSTGRES_PORT:-5432}:5432"
       volumes:
         - postgres_data:/var/lib/postgresql/data
       healthcheck:
         test: ["CMD-SHELL", "pg_isready -U $${POSTGRES_USER} -d $${POSTGRES_DB}"]
         interval: 5s
         timeout: 5s
         retries: 10

   volumes:
     postgres_data:
   ```

   `postgres` is the Compose service name. The named `postgres_data` volume keeps database files when the container is replaced. The official image reads `POSTGRES_DB`, `POSTGRES_USER`, and `POSTGRES_PASSWORD` on its **first initialization**: it creates that database and a role with the supplied username, and grants that role PostgreSQL superuser privileges. This first account is for local setup only, not the API.

3. **Set local credentials.** Copy `.env.example` to `.env`. Generate a unique local password for the bootstrap account and enter it as `POSTGRES_PASSWORD`; set the database and username values to `health_diary` and `health_diary_admin`. Do not commit `.env`. Keep the committed `.env.example` limited to obvious placeholders, never real credentials. If the password includes URL-reserved characters, URL-encode it when putting it into a connection URL.

   Example `.env.example` keys (the committed password and URL values must be placeholders):

   ```dotenv
   POSTGRES_DB=health_diary
   POSTGRES_USER=health_diary_admin
   POSTGRES_PASSWORD=replace-with-a-local-secret
   POSTGRES_PORT=5432
   DATABASE_URL=postgresql://health_diary_app:replace-with-app-password@localhost:5432/health_diary
   ```

   `DATABASE_URL` is for the API and will be updated after you create its limited account. The PostgreSQL server itself does not need `DATABASE_URL` to start.

4. **Create the server instance.** From the repository root, run:

   ```sh
   docker compose up -d
   docker compose ps
   docker compose logs postgres
   ```

   Wait for the `postgres` service to show `healthy` in `docker compose ps`. On first start, Docker downloads the PostgreSQL image, creates the container and named volume, initializes the PostgreSQL cluster, then creates the configured database and bootstrap administrator role. These are distinct things: the **container** runs the server process, the **database** holds this app's schemas and data, and **roles** are PostgreSQL accounts used to authenticate and control permissions. Never commit `.env` or put real health information in development fixtures.

5. **Create a limited API login.** Connect as the bootstrap administrator:

   ```sh
   docker compose exec postgres psql -U health_diary_admin -d health_diary
   ```

   At the `psql` prompt, create a login role for the API. Replace the sample password with a different local secret:

   ```sql
   CREATE ROLE health_diary_app LOGIN PASSWORD 'replace-with-an-app-secret';
   GRANT CONNECT ON DATABASE health_diary TO health_diary_app;
   GRANT USAGE, CREATE ON SCHEMA public TO health_diary_app;
   ```

   `CREATE ROLE ... LOGIN` creates an account that can authenticate. PostgreSQL calls accounts **roles**; `LOGIN` makes a role usable as a login, and privileges determine what it can do. This app role is not a superuser. It can connect to this database and create/use objects in its `public` schema, which Prisma migrations need. Exit `psql` with `\q`. Set `DATABASE_URL` in your ignored `.env` to use `health_diary_app` and its password. For the API running on your computer, use `localhost` and the published host port, for example `postgresql://health_diary_app:<url-encoded-password>@localhost:5432/health_diary`.

   If you later change `POSTGRES_USER`, `POSTGRES_PASSWORD`, or `POSTGRES_DB`, remember those settings initialize a **new/empty volume only**. They do not change accounts or databases in an existing volume. Use SQL to change existing roles, or intentionally reset the local volume (which permanently removes its data) before starting over.

6. **If you cannot use Docker**, install PostgreSQL using the [official PostgreSQL downloads page](https://www.postgresql.org/download/) and choose your operating system. The [macOS packages page](https://www.postgresql.org/download/macosx/) lists installer options. A directly installed server is a separate setup from this project's Compose service; avoid running both on the same port unless you intentionally configure different ports.

3. **If you cannot use Docker**, install PostgreSQL using the [official PostgreSQL downloads page](https://www.postgresql.org/download/) and choose your operating system. The [macOS packages page](https://www.postgresql.org/download/macosx/) lists installer options. A directly installed server is a separate setup from this project's Compose service; avoid running both on the same port unless you intentionally configure different ports.

## Browse and query the database
You can browse data in a terminal client or a graphical database client. These are clients: they connect to the PostgreSQL server; they are not the database itself.

### Terminal with `psql`
`psql` is PostgreSQL's interactive command-line client. If it is installed on your computer, connect with the host, port, database, username, and password configured by Compose. For a typical local mapping, the host is `localhost` and port is `5432`; use the actual values from `compose.yaml` and `.env`:

```sh
psql "postgresql://<user>:<password>@localhost:<host-port>/<database>"
```

If you do not have `psql` installed on the host, you can open it inside the running database container (replace the service and user names with your Compose values):

```sh
docker compose exec <postgres-service-name> psql -U <user> -d <database>
```

Useful commands inside `psql`:

```text
\l                 list databases
\c <database>      connect to a database
\dt                list tables in the current schema
\d <table>         show a table's columns, indexes, and constraints
\q                 quit
```

SQL works at the prompt too:

```sql
SELECT version();
SELECT current_database(), current_user;
SELECT * FROM some_table LIMIT 20;
```

Use the real table names shown by `\dt`. A new empty database may have no application tables yet; Prisma creates them when its migrations are applied in a later lesson.

### Graphical browser
If you prefer a GUI similar to SSMS, install [pgAdmin](https://www.pgadmin.org/download/) or [DBeaver](https://dbeaver.io/download/). pgAdmin is PostgreSQL-focused; DBeaver can connect to several database products, including SQL Server and PostgreSQL.

Create a PostgreSQL connection using the Compose settings:

- **Host:** `localhost` (when the Compose file publishes the database port)
- **Port:** the host port in `ports`, commonly `5432`
- **Maintenance database / Database:** the configured database name
- **Username / Password:** the configured development credentials

In pgAdmin, register a server and enter these values under its **Connection** settings. In DBeaver, create a new **PostgreSQL** connection and enter them in the connection dialog. After connecting, expand the database and its **Schemas → public → Tables** tree to browse tables, columns, and rows. Use the SQL/query tool to run `SELECT` statements. If no tables appear yet, apply the project's Prisma migrations first.

Do not share the database password or screenshots containing real health records.

## Steps
1. Add a root `compose.yaml` with a PostgreSQL service, a named data volume, and a health check.
2. Keep local credentials in an ignored `.env` file; document placeholder keys in `.env.example`. Never put credentials in source control.
3. Start it with `docker compose up -d` and inspect it with `docker compose ps` and `docker compose logs`.
4. Connect with `psql` or a graphical database client and run `SELECT version();`.
5. Restart the container and confirm the named volume preserves data. Stop it with `docker compose down`; this removes the container but keeps the named volume. `docker compose down -v` also deletes the volume and its data, so use that only when you intend to reset the local database.

## Agent workflow practice
Use the project task template created in Lesson 03. Ask the coding agent to inspect the relevant files and propose a small plan before editing. Limit the request to this lesson's goal and acceptance checks. Review the diff yourself, run the listed checks, and correct the project instructions if the same mistake recurs. Keep user health data and secrets out of prompts; use synthetic fixtures.

## Checks
The health check becomes healthy, a SQL query succeeds, and data survives a container restart.

## Done when
The database can be started and stopped using documented commands, with no cloud-specific feature in the schema.
