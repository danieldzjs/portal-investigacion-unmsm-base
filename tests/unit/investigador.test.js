'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert');
const PerfilUsuario = require('../../src/modules/investigador_principal/investigador');

describe('PerfilUsuario', () => {
  it('crea un perfil con DNI de 8 dígitos', () => {
    const p = new PerfilUsuario({ dni: '12345678', nombres: 'Ana Ríos', facultad: 'FISI' });
    assert.strictEqual(p.dni, '12345678');
    assert.strictEqual(p.esInvestigadorPrincipal(), false);
  });

  it('rechaza un DNI inválido', () => {
    assert.throws(() => new PerfilUsuario({ dni: '123', nombres: 'X', facultad: 'FISI' }), /DNI_INVALIDO/);
  });

  it('reconoce a un investigador principal por su RENACYT', () => {
    const p = new PerfilUsuario({ dni: '12345678', nombres: 'Ana Ríos', facultad: 'FISI', renacyt: 'P0012345' });
    assert.strictEqual(p.esInvestigadorPrincipal(), true);
  });
});
