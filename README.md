# Mtx: planeamiento estratégico en el navegador

Mtx reúne en una sola página las herramientas de un curso de gestión estratégica: desde el diagnóstico hasta el control del plan con Balanced Scorecard. No hay que instalar nada y los datos quedan guardados en tu navegador.

**[Abrir Mtx](https://gerson-chumpitaz.github.io/mtx/)**

## Video: qué es y cómo se usa (8:43)

[![Ver el video de Mtx en YouTube](https://i.ytimg.com/vi/lCvonbNbyVU/hqdefault.jpg)](https://youtu.be/lCvonbNbyVU)

El ejemplo del video usa Café Neblina, una empresa ficticia con datos inventados. La narración es una voz sintética.

## Qué incluye

| Módulo | Para qué sirve |
|---|---|
| EFI y EFE | Evaluar los factores internos y externos |
| MIE | Cruzar los totales de la EFI y la EFE |
| MPC | Comparar la empresa con sus competidores |
| PEYEA | Elegir la postura estratégica |
| GE | Matriz de la Gran Estrategia |
| BCG | Analizar las líneas de negocio |
| AE | Análisis Estructural (MICMAC) |
| Radar | Medir la distancia a una gestión estratégica ideal |
| PI | Priorizar iniciativas y armar su cronograma |
| PE | Plan Estratégico en 11 etapas y Balanced Scorecard en 6 |

## Cómo usarlo

1. Abre [la página](https://gerson-chumpitaz.github.io/mtx/), o descarga `index.html` y ábrelo con doble clic.
2. Elige un módulo y llena sus tablas. Los resultados se calculan solos.
3. Usa **Exportar a Excel** para conservar el informe.

Para empezar, llena la EFI y la EFE, y la MIE sale sola. Sigue con la MPC y la PEYEA, que alimentan a la GE.

Los datos se guardan solo en el navegador donde los escribes. Si borras los datos del navegador, se pierden.

## Para quien revisa el código

Todo el programa está en `index.html`. Las pruebas corren con Node.js, sin dependencias:

```
node tests/elaboration1.test.js
```

`VUP.md` guarda la historia del diseño: decisiones, casos de aceptación y puntos pendientes de verificar.

## Autor

Gerson Chumpitaz. El programa se desarrolló con asistencia de inteligencia artificial (Claude), y las decisiones quedan registradas en `VUP.md`.
