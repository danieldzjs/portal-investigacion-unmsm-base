'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert');
const { calcularImpacto } = require('../../src/modules/publicaciones/gestor_articulos');

describe('gestor_articulos.calcularImpacto', () => {
  it('cuenta citas y marca indexado', () => {
    const r = calcularImpacto({ citas: 12 });
    assert.strictEqual(r.citas, 12);
    assert.strictEqual(r.indexado, true);
  });

  it('trata citas ausentes como cero', () => {
    assert.deepStrictEqual(calcularImpacto({}).citas, 0);
  });

  it('[US-12] asigna el cuartil Web of Science según la posición JIF', () => {
    assert.strictEqual(calcularImpacto({ citas: 3, rankJif: 5, totalCategoriaJif: 100 }).cuartilWoS, 'Q1');
    assert.strictEqual(calcularImpacto({ citas: 3, rankJif: 40, totalCategoriaJif: 100 }).cuartilWoS, 'Q2');
    assert.strictEqual(calcularImpacto({ citas: 3, rankJif: 60, totalCategoriaJif: 100 }).cuartilWoS, 'Q3');
    assert.strictEqual(calcularImpacto({ citas: 3, rankJif: 90, totalCategoriaJif: 100 }).cuartilWoS, 'Q4');
    assert.strictEqual(calcularImpacto({ citas: 3 }).cuartilWoS, null);
  });
});
