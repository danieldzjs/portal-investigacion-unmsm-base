'use strict';

/**
 * Perfil de usuario del Portal de Investigación UNMSM.
 * Deuda técnica conocida: el módulo usa el nombre genérico "usuario"
 * aunque en la práctica sólo modela investigadores.
 */
class PerfilUsuario {
  constructor({ dni, nombres, facultad }) {
    if (!/^\d{8}$/.test(String(dni))) {
      throw new Error('DNI_INVALIDO');
    }
    this.dni = String(dni);
    this.nombres = nombres;
    this.facultad = facultad;
  }
}

module.exports = PerfilUsuario;
