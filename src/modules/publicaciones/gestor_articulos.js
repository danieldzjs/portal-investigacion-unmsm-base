'use strict';

/**
 * Gestor de artículos científicos del Portal de Investigación UNMSM.
 */
function calcularImpacto(articulo) {
  const citas = Number(articulo.citas) || 0;
  return { citas, indexado: citas > 0 };
}

module.exports = { calcularImpacto };
