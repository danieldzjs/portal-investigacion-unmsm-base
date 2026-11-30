# language: es
@US-07
Característica: Registro de línea de investigación con código RENACYT
  Como Investigador Principal de la UNMSM
  Deseo registrar una nueva línea de investigación con su código RENACYT
  Para que mis publicaciones sean indexadas correctamente en el Portal Institucional

  Antecedentes:
    Dado un investigador principal de la facultad "FISI" con RENACYT "P0012345"

  Escenario: Registro exitoso asociado a la facultad
    Cuando registra la línea "Ingeniería de Software Ágil" con código RENACYT "P0012345" en la facultad "FISI"
    Entonces la línea queda persistida en la facultad "FISI"
    Y el portal confirma el registro sin errores

  Esquema del escenario: Código RENACYT inválido
    Cuando registra la línea "Ciencia de Datos" con código RENACYT "<codigo>" en la facultad "FISI"
    Entonces el portal rechaza el registro con el error "RENACYT_INVALIDO"

    Ejemplos:
      | codigo     |
      | 12345678   |
      | P12345     |
      | P00-12345  |
