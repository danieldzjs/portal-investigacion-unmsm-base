-- [US-07] Migración: líneas de investigación asociadas a facultad
CREATE TABLE IF NOT EXISTS facultades (
    codigo      VARCHAR(10)  PRIMARY KEY,
    nombre      VARCHAR(150) NOT NULL
);

INSERT INTO facultades (codigo, nombre) VALUES
    ('FISI', 'Facultad de Ingeniería de Sistemas e Informática')
ON CONFLICT (codigo) DO NOTHING;

CREATE TABLE IF NOT EXISTS lineas_investigacion (
    id               SERIAL       PRIMARY KEY,
    nombre           VARCHAR(200) NOT NULL,
    codigo_renacyt   CHAR(8)      NOT NULL CHECK (codigo_renacyt ~ '^[A-Z][0-9]{7}$'),
    facultad_codigo  VARCHAR(10)  NOT NULL REFERENCES facultades (codigo),
    investigador_dni CHAR(8)      NOT NULL,
    creado_en        TIMESTAMPTZ  NOT NULL DEFAULT now(),
    CONSTRAINT uq_linea_facultad UNIQUE (facultad_codigo, nombre)
);
