'use strict';
// [US-07] Registro de línea de investigación con código RENACYT
const InvestigadorPrincipal = require('../investigador_principal/investigador');

/**
 * Código RENACYT: una letra seguida de 7 dígitos (p. ej. P0012345).
 * Supuesto del laboratorio; ajustar si CONCYTEC publica otro formato.
 */
const RENACYT_REGEX = /^[A-Z]\d{7}$/;

/** Catálogo de facultades habilitadas (extracto). */
const FACULTADES = new Set(['FISI', 'FIEE', 'FCM', 'FCF', 'FCE', 'FQIQ', 'FIGMMG']);

class LineaInvestigacionService {
  constructor(repository) {
    this.repository = repository;
  }

  registrar({ investigador, nombre, codigoRenacyt, facultad }) {
    if (!(investigador instanceof InvestigadorPrincipal)) {
      throw new Error('INVESTIGADOR_REQUERIDO');
    }
    if (!investigador.esInvestigadorPrincipal()) {
      throw new Error('NO_ES_INVESTIGADOR_PRINCIPAL');
    }

    const nombreLimpio = String(nombre || '').trim();
    if (!nombreLimpio) {
      throw new Error('NOMBRE_REQUERIDO');
    }

    const codigo = String(codigoRenacyt || '').trim().toUpperCase();
    if (!RENACYT_REGEX.test(codigo)) {
      throw new Error('RENACYT_INVALIDO');
    }

    const codFacultad = String(facultad || '').trim().toUpperCase();
    if (!FACULTADES.has(codFacultad)) {
      throw new Error('FACULTAD_INEXISTENTE');
    }

    if (this.repository.existe(codFacultad, nombreLimpio)) {
      throw new Error('LINEA_DUPLICADA');
    }

    return this.repository.guardar({
      nombre: nombreLimpio,
      codigoRenacyt: codigo,
      facultad: codFacultad,
      investigadorDni: investigador.dni,
    });
  }
}

module.exports = { LineaInvestigacionService, RENACYT_REGEX, FACULTADES };
