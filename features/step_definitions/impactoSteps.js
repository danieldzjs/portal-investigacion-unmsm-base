'use strict';
// [US-11][US-12] Pasos de aceptación para métricas de impacto
const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('assert');
const { calcularImpacto } = require('../../src/modules/publicaciones/gestor_articulos');

Given('un artículo con {int} citas, posición Scopus {int} de {int} y posición JIF {int} de {int}',
  function (citas, rankScopus, totalCategoriaScopus, rankJif, totalCategoriaJif) {
    this.articulo = { citas, rankScopus, totalCategoriaScopus, rankJif, totalCategoriaJif };
  });

When('el portal calcula su impacto', function () {
  this.impacto = calcularImpacto(this.articulo);
});

Then('el percentil Scopus es {int}', function (esperado) {
  assert.strictEqual(this.impacto.percentilScopus, esperado);
});

Then('el cuartil Web of Science es {string}', function (esperado) {
  assert.strictEqual(this.impacto.cuartilWoS, esperado);
});
