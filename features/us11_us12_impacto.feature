# language: es
@US-11 @US-12
Característica: Métricas de impacto de artículos indexados
  Como Investigador Principal de la UNMSM
  Deseo ver el percentil Scopus y el cuartil WoS de mis artículos
  Para reportar el impacto de mi producción científica

  Escenario: Artículo indexado en Scopus y Web of Science
    Dado un artículo con 40 citas, posición Scopus 10 de 200 y posición JIF 30 de 100
    Cuando el portal calcula su impacto
    Entonces el percentil Scopus es 96
    Y el cuartil Web of Science es "Q2"
