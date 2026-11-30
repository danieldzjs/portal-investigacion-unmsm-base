'use strict';

/**
 * Gestor de artículos científicos del Portal de Investigación UNMSM.
 * Integra métricas Scopus [US-11] y Web of Science [US-12].
 */
function percentilScopus({ rankScopus, totalCategoriaScopus }) {
  // [US-11] Percentil CiteScore de Scopus: ((total - rank + 1) / total) * 100
  if (!rankScopus || !totalCategoriaScopus) return null;
  return Math.round(((totalCategoriaScopus - rankScopus + 1) / totalCategoriaScopus) * 100);
}

function cuartilWoS({ rankJif, totalCategoriaJif }) {
  // [US-12] Cuartil Web of Science (JCR) a partir de la posición JIF en la categoría
  if (!rankJif || !totalCategoriaJif) return null;
  const ratio = rankJif / totalCategoriaJif;
  return ratio <= 0.25 ? 'Q1' : ratio <= 0.5 ? 'Q2' : ratio <= 0.75 ? 'Q3' : 'Q4';
}

function calcularImpacto(articulo) {
  const citas = Number(articulo.citas) || 0;
  return {
    citas,
    indexado: citas > 0,
    percentilScopus: percentilScopus(articulo),
    cuartilWoS: cuartilWoS(articulo),
  };
}

module.exports = { calcularImpacto };
