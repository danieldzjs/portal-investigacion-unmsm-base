'use strict';

/**
 * Perfil de usuario del Portal de Investigación UNMSM.
 * Deuda técnica conocida: el módulo usa el nombre genérico "usuario"
 * aunque en la práctica sólo modela investigadores.
 */
class PerfilUsuario {
  constructor({ dni, nombres, facultad, renacyt = null }) {
    if (!/^\d{8}$/.test(String(dni))) {
      throw new Error('DNI_INVALIDO');
    }
    this.dni = String(dni);
    this.nombres = nombres;
    this.facultad = facultad;
    this.renacyt = renacyt;
  }

  /** Un investigador principal debe contar con registro RENACYT. */
  esInvestigadorPrincipal() {
    return Boolean(this.renacyt);
  }
}

module.exports = PerfilUsuario;
