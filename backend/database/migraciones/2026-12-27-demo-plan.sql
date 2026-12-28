-- Plan que le interesa al comercio que pide la demo.
-- Para bases creadas antes de esta fecha. schema.sql ya lo incluye.
USE copiafacil;

ALTER TABLE demo_requests ADD COLUMN plan ENUM('no_se','sin_dominio','con_dominio') NOT NULL DEFAULT 'no_se' AFTER message;
