'use strict';

/**
 * Gestor de artículos científicos del Portal de Investigación UNMSM.
 */
function calcularImpacto(articulo) {
  const citas = Number(articulo.citas) || 0;
  // [US-12] Cuartil Web of Science (JCR) a partir de la posición JIF en la categoría
  const { rankJif, totalCategoriaJif } = articulo;
  let cuartilWoS = null;
  if (rankJif && totalCategoriaJif) {
    const ratio = rankJif / totalCategoriaJif;
    cuartilWoS = ratio <= 0.25 ? 'Q1' : ratio <= 0.5 ? 'Q2' : ratio <= 0.75 ? 'Q3' : 'Q4';
  }
  return { citas, indexado: citas > 0, cuartilWoS };
}

module.exports = { calcularImpacto };
