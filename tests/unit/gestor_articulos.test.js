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

  it('[US-11] calcula el percentil CiteScore de Scopus', () => {
    assert.strictEqual(calcularImpacto({ citas: 5, rankScopus: 10, totalCategoriaScopus: 200 }).percentilScopus, 96);
    assert.strictEqual(calcularImpacto({ citas: 5 }).percentilScopus, null);
  });
});
