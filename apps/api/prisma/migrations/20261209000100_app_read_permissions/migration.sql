-- Lesson 06 provisions the application's schema access; grant its table-level read access here.
GRANT SELECT ON TABLE
    public."Users",
    public."Sleeps",
    public."ActivityTypes",
    public."Exercises"
TO health_diary_app;

-- Preserve read access for tables created by the role executing this migration.
ALTER DEFAULT PRIVILEGES IN SCHEMA public
GRANT SELECT ON TABLES TO health_diary_app;
