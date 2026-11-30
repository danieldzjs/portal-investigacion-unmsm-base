'use strict';
// [US-07] Pasos de la prueba de aceptación automatizada
const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('assert');
const InvestigadorPrincipal = require('../../src/modules/investigador_principal/investigador');
const { LineaInvestigacionService } = require('../../src/modules/investigacion/services');
const { LineaInvestigacionRepository } = require('../../src/modules/investigacion/repository');

Given('un investigador principal de la facultad {string} con RENACYT {string}', function (facultad, renacyt) {
  this.repo = new LineaInvestigacionRepository();
  this.service = new LineaInvestigacionService(this.repo);
  this.investigador = new InvestigadorPrincipal({ dni: '12345678', nombres: 'Ana Ríos', facultad, renacyt });
  this.error = null;
  this.linea = null;
});

When('registra la línea {string} con código RENACYT {string} en la facultad {string}', function (nombre, codigoRenacyt, facultad) {
  try {
    this.linea = this.service.registrar({ investigador: this.investigador, nombre, codigoRenacyt, facultad });
  } catch (e) {
    this.error = e;
  }
});

Then('la línea queda persistida en la facultad {string}', function (facultad) {
  const lineas = this.repo.buscarPorFacultad(facultad);
  assert.strictEqual(lineas.length, 1);
  assert.strictEqual(lineas[0].nombre, this.linea.nombre);
});

Then('el portal confirma el registro sin errores', function () {
  assert.strictEqual(this.error, null);
});

Then('el portal rechaza el registro con el error {string}', function (codigoError) {
  assert.ok(this.error, 'se esperaba un error');
  assert.strictEqual(this.error.message, codigoError);
});
