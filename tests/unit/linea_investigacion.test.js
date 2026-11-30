'use strict';
// [US-07] Registro de línea de investigación con código RENACYT
const { describe, it, beforeEach } = require('node:test');
const assert = require('node:assert');
const InvestigadorPrincipal = require('../../src/modules/investigador_principal/investigador');
const { LineaInvestigacionService, RENACYT_REGEX } = require('../../src/modules/investigacion/services');
const { LineaInvestigacionRepository } = require('../../src/modules/investigacion/repository');

describe('[US-07] LineaInvestigacionService.registrar', () => {
  let repo;
  let service;
  let investigador;

  beforeEach(() => {
    repo = new LineaInvestigacionRepository();
    service = new LineaInvestigacionService(repo);
    investigador = new InvestigadorPrincipal({ dni: '12345678', nombres: 'Ana Ríos', facultad: 'FISI', renacyt: 'P0012345' });
  });

  it('CA-1: acepta un código RENACYT válido y lo normaliza a mayúsculas', () => {
    const linea = service.registrar({ investigador, nombre: 'Ingeniería de Software Ágil', codigoRenacyt: ' p0012345 ', facultad: 'FISI' });
    assert.strictEqual(linea.codigoRenacyt, 'P0012345');
  });

  for (const codigo of ['', '12345678', 'P12345', 'P00123456', 'P00-2345', 'X0012345!']) {
    it(`CA-1: rechaza el código RENACYT inválido "${codigo}"`, () => {
      assert.throws(
        () => service.registrar({ investigador, nombre: 'Línea X', codigoRenacyt: codigo, facultad: 'FISI' }),
        /RENACYT_INVALIDO/
      );
    });
  }

  it('CA-1: la expresión regular es alfanumérica (letra + 7 dígitos)', () => {
    assert.ok(RENACYT_REGEX.test('P0012345'));
    assert.ok(!RENACYT_REGEX.test('P001234A'));
  });

  it('CA-2: persiste la línea asociada a la facultad (FISI)', () => {
    const linea = service.registrar({ investigador, nombre: 'Ciencia de Datos', codigoRenacyt: 'P0012345', facultad: 'fisi' });
    assert.strictEqual(linea.id, 1);
    assert.strictEqual(linea.facultad, 'FISI');
    assert.deepStrictEqual(repo.buscarPorFacultad('FISI').map((l) => l.nombre), ['Ciencia de Datos']);
  });

  it('CA-2: rechaza una facultad que no existe en el catálogo', () => {
    assert.throws(
      () => service.registrar({ investigador, nombre: 'Línea X', codigoRenacyt: 'P0012345', facultad: 'FACULTAD-FANTASMA' }),
      /FACULTAD_INEXISTENTE/
    );
  });

  it('rechaza una línea duplicada en la misma facultad', () => {
    service.registrar({ investigador, nombre: 'Ciencia de Datos', codigoRenacyt: 'P0012345', facultad: 'FISI' });
    assert.throws(
      () => service.registrar({ investigador, nombre: 'ciencia de datos', codigoRenacyt: 'P0012345', facultad: 'FISI' }),
      /LINEA_DUPLICADA/
    );
  });

  it('rechaza un nombre de línea vacío', () => {
    assert.throws(
      () => service.registrar({ investigador, nombre: '   ', codigoRenacyt: 'P0012345', facultad: 'FISI' }),
      /NOMBRE_REQUERIDO/
    );
  });

  it('sólo un investigador principal puede registrar líneas', () => {
    const sinRenacyt = new InvestigadorPrincipal({ dni: '87654321', nombres: 'Luis Paz', facultad: 'FISI' });
    assert.throws(
      () => service.registrar({ investigador: sinRenacyt, nombre: 'Línea X', codigoRenacyt: 'P0012345', facultad: 'FISI' }),
      /NO_ES_INVESTIGADOR_PRINCIPAL/
    );
    assert.throws(
      () => service.registrar({ investigador: { renacyt: 'P0012345' }, nombre: 'Línea X', codigoRenacyt: 'P0012345', facultad: 'FISI' }),
      /INVESTIGADOR_REQUERIDO/
    );
  });

  it('el repositorio devuelve copias (no expone su estado interno)', () => {
    service.registrar({ investigador, nombre: 'Ciencia de Datos', codigoRenacyt: 'P0012345', facultad: 'FISI' });
    repo.listar()[0].nombre = 'MUTADO';
    assert.strictEqual(repo.listar()[0].nombre, 'Ciencia de Datos');
  });
});
