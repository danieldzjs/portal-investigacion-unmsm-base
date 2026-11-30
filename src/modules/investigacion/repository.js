'use strict';
// [US-07] Repositorio de líneas de investigación.
// Implementación en memoria que respeta el esquema de migrations/001_create_lineas_investigacion.sql
// (en producción se sustituye por un adaptador PostgreSQL con la misma interfaz).

class LineaInvestigacionRepository {
  constructor() {
    this.filas = [];
    this.secuencia = 0;
  }

  existe(facultad, nombre) {
    const clave = nombre.toLowerCase();
    return this.filas.some((f) => f.facultad === facultad && f.nombre.toLowerCase() === clave);
  }

  guardar(linea) {
    this.secuencia += 1;
    const fila = { id: this.secuencia, ...linea, creadoEn: new Date().toISOString() };
    this.filas.push(fila);
    return { ...fila };
  }

  buscarPorFacultad(facultad) {
    return this.filas.filter((f) => f.facultad === facultad).map((f) => ({ ...f }));
  }

  listar() {
    return this.filas.map((f) => ({ ...f }));
  }
}

module.exports = { LineaInvestigacionRepository };
