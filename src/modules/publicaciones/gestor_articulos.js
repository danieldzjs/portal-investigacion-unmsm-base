'use strict';

/**
 * Gestor de artículos científicos del Portal de Investigación UNMSM.
 */
function calcularImpacto(articulo) {
  const citas = Number(articulo.citas) || 0;
  // [US-11] Percentil CiteScore de Scopus: ((total - rank + 1) / total) * 100
  const { rankScopus, totalCategoriaScopus } = articulo;
  const percentilScopus = rankScopus && totalCategoriaScopus
    ? Math.round(((totalCategoriaScopus - rankScopus + 1) / totalCategoriaScopus) * 100)
    : null;
  return { citas, indexado: citas > 0, percentilScopus };
}

module.exports = { calcularImpacto };
