# Mtx: Documento VUP (Vibe Unified Process)

Estado: los Módulos 1 (Matrices de Combinación), 2 (Análisis Estructural) y 3 (Radar Estratégico) completaron las siete fases de VUP y están publicados en https://gerson-chumpitaz.github.io/mtx/. El Módulo 4 (Priorización de Iniciativas) tiene su ciclo VUP abierto, y sus secciones están al final de este documento. PE-BSC, el último módulo según el orden acordado, no ha empezado.
Referencia del proceso: https://vibeprocess.org/ (Vibe Unified Process, Dr. Michael Dorin, University of St. Thomas), adaptado de Jacobson, Booch y Rumbaugh (1999), El Proceso Unificado de Desarrollo de Software.

Flujo de trabajo acordado: este documento y el código viven en esta carpeta local. Claude Code trabaja aquí como constructor (fases de Elaboration II en adelante). La sesión de Cowork del Project "Prompt Engineering" en claude.ai actúa como juez, lee este mismo documento y el código a través del puente con la computadora, aplica los prompts de revisión de rol de VUP (Product Owner, QA, Arquitecto, Desarrollador) y documenta qué se acepta o se rechaza antes de desbloquear la siguiente fase.

## Inception

### Nombre del proyecto
Mtx

### Declaración de visión

Para los estudiantes y profesores del curso de Gestión Estratégica, que necesitan aplicar las matrices clásicas de planeamiento estratégico sin depender de una instalación frágil de Excel con macros VBA y bases de datos Access, Mtx es una suite de calculadoras estratégicas interactivas que corre íntegramente en el navegador. Calcula y grafica cada matriz al instante, sin instalación ni configuración previa. A diferencia de las plantillas actuales en Excel VBA más Access, Mtx elimina toda dependencia de software de escritorio, macros bloqueadas por seguridad de Windows, y bases de datos que se rompen al mover la carpeta a OneDrive o SharePoint.

### Fuera de alcance (v1)

- Replicar el modelo PE-BSC completo (34 hojas: misión, visión, EFI, EFE, objetivos estratégicos, análisis FLOR, ADN de misión y visión, Balanced Scorecard) queda para una fase posterior.
- Análisis Estructural (estilo MICMAC) ya se inició como Módulo 2 (ver la sección "Inception — Módulo 2: Análisis Estructural" al final de este documento). Radar Estratégico ya se inició como Módulo 3 (ver la sección "Inception — Módulo 3: Radar Estratégico" al final de este documento). Priorización de Iniciativas ya se inició como Módulo 4 (ver la sección "Inception — Módulo 4: Priorización de Iniciativas" al final de este documento).
- Persistencia compartida entre varios integrantes de un mismo grupo trabajando a la vez no se resuelve en esta primera versión.
- Generación de conclusiones asistida por IA, al estilo de Praxio, se evalúa en una fase posterior, no en el primer entregable.

### Justificación

El sistema actual depende de Excel VBA más Access, lo que genera fallas documentadas en el propio manual técnico del profesor: macros bloqueadas por seguridad la primera vez que el archivo llega por internet o WhatsApp, rutas rotas si la carpeta se mueve a OneDrive o SharePoint, necesidad de tener instalado el motor de Access del mismo bitness que Office, y solo un usuario a la vez por archivo porque Access no soporta escritura simultánea. Migrar a una suite HTML autónoma elimina esa fricción sin costo de licencias, mejora la experiencia de los alumnos del curso de Gestión Estratégica, y sirve como caso de estudio propio de ingeniería de software asistida por IA.

### Historias de usuario (v1, módulo Matrices de Combinación)

1. Como estudiante, quiero cargar los ingresos y utilidades de cada división de mi empresa y obtener automáticamente el gráfico BCG, para no depender de una hoja de Excel con macros.
2. Como estudiante, quiero calificar mis factores internos y externos con peso y clasificación, y obtener el puntaje ponderado de EFI y EFE automáticamente, para no sumar a mano.
3. Como estudiante, quiero comparar mi empresa contra varios competidores en una matriz de perfil competitivo (MPC), para visualizar mi posición relativa.
4. Como estudiante, quiero ingresar los valores de fuerza financiera, ventaja competitiva, fuerza de la industria y estabilidad del entorno, para obtener automáticamente el vector y el cuadrante de la matriz PEYEA.
5. Como estudiante, quiero que el sistema ubique automáticamente mi empresa en la matriz interna-externa (MIE) a partir de mis totales de EFI y EFE, para saber en qué celda cae.
6. Como estudiante, quiero ver la matriz de la gran estrategia con mi posición marcada, para identificar qué tipo de estrategias me corresponden.
7. Como profesor, quiero que mis alumnos puedan usar estas siete matrices sin instalar nada ni depender de un laboratorio con Office y Access configurados.

### Requisitos no funcionales

- Todos los cálculos se ejecutan en el navegador, sin backend ni servidor propio.
- El archivo abre directamente haciendo doble clic o desde un enlace, sin instalación.
- Los resultados y gráficos deben coincidir exactamente con las fórmulas clásicas de cada matriz (BCG, PEYEA, EFI, EFE, MPC, MIE, GE), verificables contra un caso de bibliografía conocido.
- La interfaz debe ser usable por un estudiante sin conocimientos técnicos, replicando o mejorando la simplicidad guiada del Excel original (qué se escribe a mano y qué sale solo).
- El progreso del usuario se guarda automáticamente en el navegador (localStorage) para no perderse si cierra la pestaña.

### Riesgos de desarrollo

- Terminología ambigua en el modelo PE-BSC original (análisis FLOR, ADN de misión y visión) que no corresponde a bibliografía estándar reconocible y requiere confirmación del profesor antes de replicarla en fases posteriores.
- Las bases de datos Access originales del profesor fueron reconstruidas y arrancan vacías, sin datos de ejemplo ya resueltos contra los cuales validar los cálculos; hay que construir casos de prueba propios a partir de las fórmulas documentadas y de la bibliografía clásica de gestión estratégica.
- Fidelidad a la terminología exacta de D'Alessio (EFI, EFE, PEYEA, MPC, MIE, GE), dado que probablemente se usa para calificar en el curso.

### URLs de referencia

- https://github.com/hcornejovillena-cmd/praxio (referencia arquitectónica: aplicación HTML única, sin backend, flujo por módulo de carga, validación, análisis, resultados, exportación y conclusiones asistidas por IA)

## Elaboration I

Objetivo de la fase: definir, para cada historia de usuario de Inception, al menos una prueba de aceptación concreta en formato Given-When-Then (Dado / Cuando / Entonces), con valores numéricos y resultado esperado exacto. Todos los resultados esperados fueron recalculados con un script aparte antes de escribirse aquí.

Convenciones generales de las pruebas:

- Los valores numéricos se comparan con dos decimales, salvo donde se indique otra cosa.
- Las marcas [VERIFICAR] señalan una convención que las fórmulas estándar no fijan de forma única y que debe confirmarse con el profesor o el material del curso antes de la fase de construcción. Se consolidan al final de esta sección.
- Las pruebas de las historias 2, 3 y 5 comparten datos a propósito: el EFI (2.45) y el EFE (2.90) de las pruebas 2.1 y 2.2 son las entradas de la prueba 5.1, para verificar la coherencia entre matrices.

### Historia 1: BCG

Hallazgo sobre la historia: el texto solo menciona "ingresos y utilidades", pero el eje X (participación relativa de mercado) y el eje Y (tasa de crecimiento del mercado) necesitan sus propios datos de entrada. La prueba los incluye como datos que el estudiante ingresa. Si el curso pide que la herramienta calcule la participación relativa a partir de ventas de competidores, la historia debe ampliarse [VERIFICAR].

**Prueba 1.1: cuadrantes y tamaño de burbuja**

- Dado que el estudiante carga cuatro divisiones con estos datos (ingresos y utilidades en millones):

  | División | Ingresos | Utilidades | Participación relativa (X) | Crecimiento del mercado (Y) |
  |---|---|---|---|---|
  | A | 500 | 100 | 1.80 | 15 % |
  | B | 300 | 30 | 0.40 | 12 % |
  | C | 150 | 60 | 1.50 | 4 % |
  | D | 50 | 10 | 0.30 | 2 % |

- Cuando calcula el gráfico BCG usando los umbrales participación relativa = 1.0 y crecimiento = 10 % [VERIFICAR]
- Entonces se cumple todo lo siguiente:
  - A cae en Estrella, B en Interrogante, C en Vaca lechera y D en Perro.
  - Los ingresos totales son 1 000 y las utilidades totales son 200.
  - El tamaño de burbuja por % de ingresos es A = 50 %, B = 30 %, C = 15 %, D = 5 % (suma 100 %).
  - El tamaño de burbuja por % de utilidades es A = 50 %, B = 15 %, C = 30 %, D = 5 % (suma 100 %).

Puntos sin definir en la historia, no probados hasta que se decidan [VERIFICAR]:

- Qué hace la burbuja cuando una división tiene utilidad negativa o cero (el tamaño no puede ser negativo).
- A qué cuadrante pertenece una división con participación relativa exactamente 1.0 o con crecimiento exactamente igual al umbral.
- Si el umbral de crecimiento es 10 % fijo, es configurable, o sigue la convención de D'Alessio, que centra el eje en 0 %. Lo mismo para si el eje X va en escala logarítmica.

### Historia 2: EFI y EFE

**Prueba 2.1: EFI débil**

- Dado que el estudiante ingresa estos factores internos (peso, clasificación):
  - Fortalezas: F1 (0.20, 4), F2 (0.15, 4), F3 (0.10, 3).
  - Debilidades: D1 (0.25, 1), D2 (0.20, 2), D3 (0.10, 1).
- Cuando el sistema calcula el EFI
- Entonces se cumple todo lo siguiente:
  - La suma de pesos es 1.00.
  - Los ponderados son 0.80, 0.60, 0.30, 0.25, 0.40 y 0.10.
  - El total EFI es 2.45.
  - Como 2.45 < 2.5, el diagnóstico es "posición interna débil".

**Prueba 2.2: EFE que aprovecha oportunidades**

- Dado que el estudiante ingresa estos factores externos (peso, clasificación):
  - Oportunidades: O1 (0.25, 4), O2 (0.20, 3), O3 (0.10, 2).
  - Amenazas: A1 (0.25, 3), A2 (0.15, 2), A3 (0.05, 1).
- Cuando el sistema calcula el EFE
- Entonces se cumple todo lo siguiente:
  - La suma de pesos es 1.00.
  - Los ponderados son 1.00, 0.60, 0.20, 0.75, 0.30 y 0.05.
  - El total EFE es 2.90.
  - Como 2.90 > 2.5, el diagnóstico es "la organización aprovecha oportunidades y evita amenazas por encima del promedio".

**Prueba 2.3: pesos que no suman 1**

- Dado el EFI de la prueba 2.1 en el que se cambia el peso de D3 de 0.10 a 0.05, de modo que la suma de pesos pasa a 0.95
- Cuando el estudiante intenta ver el resultado
- Entonces el sistema muestra que la suma es 0.95, indica que debe ser 1.00 y no presenta el total ni el diagnóstico como resultado válido. (El total aritmético sería 2.40. La redacción exacta del mensaje se define en el diseño.)

**Prueba 2.4: tolerancia de punto flotante en la suma de pesos**

- Dado un EFE con tres factores de pesos 0.6, 0.3 y 0.1 (en JavaScript, 0.6 + 0.3 + 0.1 da 0.9999999999999999)
- Cuando el sistema valida que los pesos suman 1
- Entonces la validación acepta la suma como 1.00. Hace falta una tolerancia, por ejemplo |suma − 1| < 0.001, y no una comparación con igualdad estricta.

Puntos sin definir [VERIFICAR]:

- Qué diagnóstico se muestra cuando el total es exactamente 2.5 (la regla dada solo cubre menor y mayor).
- Si el curso restringe la clasificación por tipo de factor. D'Alessio usa 3 o 4 para fortalezas y 1 o 2 para debilidades en el EFI, y 1 a 4 libre en el EFE. La regla dada dice 1 a 4 para todos; la prueba 2.1 cumple ambas lecturas.
- Si se rechaza una clasificación fuera de 1 a 4 (por ejemplo 5) o un peso fuera de 0 a 1. Se asume que sí, pero no se fija con una prueba numérica.

### Historia 3: MPC

**Prueba 3.1: empresa propia frente a dos competidores**

- Dado que los factores críticos y sus pesos son los mismos para todos: Participación de mercado 0.30, Competitividad de precios 0.25, Calidad del producto 0.25, Lealtad del cliente 0.20 (suma 1.00), y estas clasificaciones (en el orden de los factores):
  - Mi empresa: 3, 2, 4, 3.
  - Competidor A: 4, 3, 3, 2.
  - Competidor B: 2, 4, 2, 4.
- Cuando el sistema calcula el MPC
- Entonces se cumple todo lo siguiente:
  - Mi empresa obtiene 0.90 + 0.50 + 1.00 + 0.60 = 3.00.
  - El Competidor A obtiene 1.20 + 0.75 + 0.75 + 0.40 = 3.10.
  - El Competidor B obtiene 0.60 + 1.00 + 0.50 + 0.80 = 2.90.
  - El orden de mayor a menor es A (3.10), Mi empresa (3.00), B (2.90), por lo que mi empresa queda en 2.º lugar de 3.

**Prueba 3.2: los pesos se comparten entre todas las empresas**

- Dado el MPC de la prueba 3.1
- Cuando el estudiante cambia los pesos a 0.10, 0.50, 0.20 y 0.20 (suma 1.00) una sola vez
- Entonces las tres columnas se recalculan con los nuevos pesos, sin que el estudiante tenga que reescribirlos por empresa: Mi empresa 2.70, Competidor A 2.90 y Competidor B 3.40. El orden pasa a ser B, A, Mi empresa, por lo que mi empresa queda en 3.er lugar.

Puntos sin definir [VERIFICAR]:

- Cantidad mínima y máxima de competidores admitidos (el Excel original podría limitarla).
- Si el curso también valida la clasificación 1 a 4 en el MPC como en EFI y EFE.
- Cómo se muestran los empates (ninguna prueba los cubre).

### Historia 4: PEYEA

Convención de cálculo usada: cada eje es el promedio simple de sus factores. Fuerza financiera (FF) y fuerza de la industria (FI) se califican de 1 (peor) a 6 (mejor); ventaja competitiva (VC) y estabilidad del entorno (EE) se califican de −1 (mejor) a −6 (peor). Ninguna de las cuatro variables admite el valor 0, siguiendo la convención de D'Alessio y Rowe. Eje X = ventaja competitiva + fuerza de la industria. Eje Y = estabilidad del entorno + fuerza financiera. Cuadrantes: agresivo (X>0, Y>0), conservador (X<0, Y>0), defensivo (X<0, Y<0), competitivo (X>0, Y<0).

**Prueba 4.1: perfil agresivo**

- Dado que el estudiante califica: Fuerza financiera (FF) = 5, 4, 4, 3; Fuerza de la industria (FI) = 4, 5, 3; Ventaja competitiva (VC) = −2, −3, −1, −2; Estabilidad del entorno (EE) = −3, −2, −4, −3, −3
- Cuando el sistema calcula la matriz PEYEA
- Entonces los promedios son FF = 4.00, FI = 4.00, VC = −2.00, EE = −3.00. Por tanto X = −2.00 + 4.00 = 2.00 e Y = −3.00 + 4.00 = 1.00. El vector termina en (2.00, 1.00) y el cuadrante es agresivo.

**Prueba 4.2: perfil conservador**

- Dado FF = 5, 5, 5; FI = 1, 2; VC = −4, −4; EE = −2, −1, −3
- Cuando el sistema calcula la matriz PEYEA
- Entonces FF = 5.00, FI = 1.50, VC = −4.00, EE = −2.00, X = −2.50, Y = 3.00 y el cuadrante es conservador.

**Prueba 4.3: perfil defensivo**

- Dado FF = 1, 2; FI = 1, 1; VC = −4, −4, −4; EE = −5, −5
- Cuando el sistema calcula la matriz PEYEA
- Entonces FF = 1.50, FI = 1.00, VC = −4.00, EE = −5.00, X = −3.00, Y = −3.50 y el cuadrante es defensivo.

**Prueba 4.4: perfil competitivo**

- Dado FF = 1, 2, 3; FI = 5, 5, 5; VC = −1, −2; EE = −5, −5, −5
- Cuando el sistema calcula la matriz PEYEA
- Entonces FF = 2.00, FI = 5.00, VC = −1.50, EE = −5.00, X = 3.50, Y = −3.00 y el cuadrante es competitivo.

Puntos sin definir [VERIFICAR]:

- Vector: la historia pide "el vector". Se asume que el vector es el segmento del origen a (X, Y). Si el curso exige magnitud y ángulo, para la prueba 4.1 serían √5 = 2.24 y 26.57° (atan2(1, 2)).
- Cuadrante cuando X = 0 o Y = 0: no está definido por la regla dada.
- Cantidad de factores por eje (las pruebas usan de 2 a 5 factores por eje, sin asumir un número fijo).

### Historia 5: MIE

Convención: el total de EFI (eje X) y el total de EFE (eje Y) se clasifican como débil (1.0 a menos de 2.0), promedio (2.0 a menos de 3.0) o fuerte (3.0 a 4.0). Numeración de celdas en romano, de I a IX, con EFE fuerte arriba y EFI fuerte a la izquierda [VERIFICAR]. Zonas: crecer y construir = I, II, IV; retener y mantener = III, V, VII; cosechar o desinvertir = VI, VIII, IX.

**Prueba 5.1: celda central con los totales de las pruebas 2.1 y 2.2**

- Dado EFI = 2.45 y EFE = 2.90
- Cuando el sistema ubica la empresa en la MIE
- Entonces el EFI es "promedio", el EFE es "promedio", la celda es V y la zona es "retener y mantener".

**Prueba 5.2: esquina de crecimiento**

- Dado EFI = 3.20 y EFE = 3.50
- Cuando el sistema ubica la empresa en la MIE
- Entonces ambos son "fuerte", la celda es I y la zona es "crecer y construir".

**Prueba 5.3: esquina de cosecha**

- Dado EFI = 1.80 y EFE = 1.50
- Cuando el sistema ubica la empresa en la MIE
- Entonces ambos son "débil", la celda es IX y la zona es "cosechar o desinvertir".

**Prueba 5.4: valores en el límite de rango**

- Dado un EFE fijo de 3.50 (fuerte) y estos valores de EFI: 1.99, 2.00, 2.99 y 3.00
- Cuando el sistema ubica la empresa en la MIE con cada uno
- Entonces la celda es III para EFI 1.99 (débil), II para 2.00 (promedio), II para 2.99 (promedio) e I para 3.00 (fuerte).

Puntos sin definir [VERIFICAR]:

- Qué se hace con un valor entre 1.99 y 2.00, por ejemplo 1.995. Los rangos dados dejan un hueco. La prueba 5.4 asume cortes en < 2.0 y < 3.0, lo que equivale a los rangos dados con valores de dos decimales.
- Numeración de celdas y asignación de zonas: usadas aquí según David y D'Alessio, sin confirmación del curso.

### Historia 6: Gran Estrategia (GE)

La historia no admite una prueba de extremo a extremo con la información actual. Pide "ver la matriz con mi posición marcada", pero ni la historia ni el resto de VUP.md definen de dónde salen los dos valores: si el estudiante los ingresa directamente, en qué escala, cuál es el punto que separa rápido de lento y fuerte de débil, o si se derivan de otras matrices (por ejemplo del EFE y del EFI, o de los ejes de la PEYEA). Sin eso, cualquier valor de entrada con resultado "exacto" sería inventado.

Lo que sí se puede verificar hoy es la correspondencia de cada cuadrante con sus estrategias sugeridas, según la Matriz de la Gran Estrategia clásica [VERIFICAR contra el material del curso, porque las listas varían entre autores].

**Prueba 6.1: correspondencia cuadrante y estrategias (tabla de búsqueda)**

- Dado que el sistema clasifica la empresa en un cuadrante
- Cuando el estudiante consulta el resultado
- Entonces el cuadrante determina el tipo de estrategia sugerida:
  - Crecimiento rápido con posición fuerte (cuadrante I): estrategias intensivas, integración y diversificación concéntrica.
  - Crecimiento rápido con posición débil (cuadrante II): estrategias intensivas, integración horizontal, desinversión, liquidación.
  - Crecimiento lento con posición débil (cuadrante III): reducción, diversificación conglomerada, desinversión, liquidación.
  - Crecimiento lento con posición fuerte (cuadrante IV): diversificación concéntrica, horizontal y conglomerada, empresas conjuntas.

Decisiones necesarias antes de escribir la prueba de ubicación (bloquean la prueba de extremo a extremo de la historia 6):

1. ¿Los dos ejes los ingresa el estudiante o se derivan de otras matrices?
2. ¿En qué escala están, y cuál es el punto que separa rápido de lento y fuerte de débil?
3. ¿Qué pasa cuando un valor cae exactamente en el punto de corte?

### Historia 7: uso sin instalación (profesor)

Esta historia es un criterio de aceptación de despliegue, no de cálculo, y por eso su prueba no lleva números de negocio. Es concreta y comprobable, pero necesita un equipo real para ejecutarse.

**Prueba 7.1: abrir y usar las siete matrices en un equipo limpio**

- Dado un equipo con navegador moderno, sin Microsoft Office, sin motor de Access y sin conexión a un servidor propio (por ejemplo, la carpeta copiada a un pendrive o descargada de un enlace)
- Cuando el profesor o un alumno abre el archivo principal con doble clic (protocolo `file://`) y usa las siete matrices
- Entonces se cumple todo lo siguiente:
  - No aparece ningún aviso de macros, permisos ni instalación de componentes.
  - Las siete matrices (BCG, EFI, EFE, MPC, PEYEA, MIE, GE) están accesibles desde la interfaz.
  - Los datos de las pruebas 1.1, 2.1, 2.2, 3.1, 4.1, 5.1 y 5.2 producen exactamente los resultados esperados descritos arriba.
  - La consola del navegador no registra errores.
  - La pestaña de red no registra solicitudes a un backend propio.
  - Al recargar la página, los datos ingresados siguen ahí (localStorage).

Puntos sin definir [VERIFICAR]:

- Navegadores y versiones mínimas que el curso debe soportar.
- Resuelto en Elaboration II: todo el código, incluida cualquier librería como la del Exportador, va embebido en el mismo archivo, sin depender de un CDN, para que funcione sin conexión a internet.

### Resumen de la fase

| Historia | Pruebas | Estado |
|---|---|---|
| 1. BCG | 1.1 | Con prueba concreta |
| 2. EFI y EFE | 2.1, 2.2, 2.3, 2.4 | Con prueba concreta |
| 3. MPC | 3.1, 3.2 | Con prueba concreta |
| 4. PEYEA | 4.1, 4.2, 4.3, 4.4 | Con prueba concreta |
| 5. MIE | 5.1, 5.2, 5.3, 5.4 | Con prueba concreta |
| 6. GE | 6.1 (solo tabla de búsqueda) | Sin prueba de ubicación: faltan definiciones de entrada |
| 7. Uso sin instalación | 7.1 | Con prueba concreta, ejecutable solo en equipo real |

Total: 17 pruebas Given-When-Then.

Lista consolidada de puntos [VERIFICAR] para confirmar con el profesor:

1. BCG: umbrales de participación relativa y crecimiento, escala del eje X, si la herramienta calcula la participación relativa, y tratamiento de utilidad negativa o cero.
2. EFI y EFE: diagnóstico en total exactamente 2.5, y restricción de clasificación por tipo de factor.
3. MPC: cantidad de competidores admitidos, validación de clasificación 1 a 4 y manejo de empates.
4. PEYEA: definición del vector (segmento o magnitud y ángulo), cuadrante en el eje cero.
5. MIE: numeración de celdas, asignación de zonas, y huecos entre rangos.
6. GE: origen, escala y punto de corte de los dos ejes, y listas de estrategias por cuadrante.
7. Historia 7: navegadores soportados y uso de CDN.

## Elaboration II

Objetivo de la fase: definir la arquitectura del framework (componentes, colaboraciones y diagramas) sin escribir todavía código de la aplicación. Las convenciones de cálculo, clasificación y validación ya fijadas en Elaboration I no se reinterpretan aquí; los componentes solo las aplican. Las decisiones que Inception y Elaboration I no resuelven se marcan [VERIFICAR] y se consolidan al final de esta sección.

Decisión de esta fase que afecta a Elaboration I: el Exportador usa una librería de generación de .xlsx embebida en el propio archivo, sin CDN externa, para funcionar sin conexión a internet. Esto responde al punto [VERIFICAR] de la Historia 7 sobre el uso de CDN. La lista de Elaboration I no se modificó en esta fase.

Principios de la arquitectura:

- La Vista es el único orquestador. Recibe los eventos del usuario y llama a los otros cinco componentes en el orden que corresponda. Ningún otro componente llama a otro, lo que evita dependencias cruzadas.
- El Validador y el Motor de Cálculo no dependen del navegador ni de la interfaz (entran datos, salen resultados). Por eso las pruebas de Elaboration I se pueden ejecutar contra ellos sin abrir una página.
- La fuente de verdad es lo que el usuario ingresó (factores, divisiones, calificaciones). Los totales y clasificaciones se recalculan cuando hacen falta, no se guardan como datos independientes, así que nunca quedan desactualizados respecto de los datos.
- Los datos ingresados se guardan en cada cambio, sean válidos o no, para no perder progreso (requisito no funcional de persistencia). Los resultados solo se calculan y muestran cuando la validación pasa.

### 1. Componentes del framework

| Componente | Responsabilidad |
|---|---|
| Vista | Renderiza los formularios de entrada y los resultados de cada matriz, y despacha los eventos del usuario hacia los demás componentes. |
| Validador | Verifica que los datos ingresados cumplan las reglas de cada matriz antes de calcular (pesos que suman 1, rangos numéricos válidos según la convención de cada matriz, campos no vacíos). |
| Motor de Cálculo | Contiene la lógica de las siete matrices (BCG, EFI, EFE, MPC, PEYEA, MIE, GE), aplicando exactamente las fórmulas y clasificaciones ya definidas y probadas en Elaboration I. |
| Motor de Gráficos | Dibuja las representaciones visuales de cada matriz (cuadrantes del BCG, vector del PEYEA, cuadrícula de la MIE, y las demás según corresponda). |
| Persistencia | Guarda y recupera el estado de la sesión en el almacenamiento local del navegador, para que los datos no se pierdan al recargar. |
| Exportador | Genera un archivo Excel (.xlsx) descargable con los datos ingresados y los resultados calculados de la matriz activa, usando una librería de generación de Excel embebida en el propio archivo (sin CDN externa), para mantener el funcionamiento sin conexión a internet. |

Relación con las pruebas de Elaboration I:

| Componente | Pruebas de Elaboration I que lo ejercitan |
|---|---|
| Validador | 2.3 (pesos suman 0.95), 2.4 (tolerancia de punto flotante) |
| Motor de Cálculo | 1.1, 2.1, 2.2, 3.1, 3.2, 4.1 a 4.4, 5.1 a 5.4, y 6.1 en lo que se pueda ubicar |
| Motor de Gráficos | 1.1 (cuadrantes y burbujas), 4.1 a 4.4 (cuadrante del vector), 5.1 a 5.4 (celda de la MIE) |
| Persistencia | 7.1 (los datos siguen tras recargar) |
| Vista y Exportador | 7.1 (las siete matrices accesibles); el Exportador no tiene prueba propia en Elaboration I [VERIFICAR] |

### 2. Escenarios (plays)

**Escenario 1: cálculo simple de una matriz nueva (BCG)**

El usuario abre el módulo BCG e ingresa las cuatro divisiones de la prueba 1.1. Con cada cambio, la Vista pide a la Persistencia que guarde el estado. Luego la Vista pasa los datos al Validador, que confirma que cada división tenga ingresos, utilidades, participación relativa y crecimiento numéricos. La Vista pasa los datos válidos al Motor de Cálculo, que devuelve el cuadrante de cada división (A Estrella, B Interrogante, C Vaca lechera, D Perro) y los porcentajes de ingresos y utilidades. La Vista entrega ese resultado al Motor de Gráficos, que dibuja las burbujas en el plano de cuatro cuadrantes, y muestra el resultado al usuario.
Componentes: Vista, Persistencia, Validador, Motor de Cálculo, Motor de Gráficos.

**Escenario 2: una matriz reutiliza resultados de otras (MIE con EFI y EFE)**

El usuario abre el módulo MIE. La Vista pide a la Persistencia los factores guardados de EFI y EFE. El Validador comprueba ambos conjuntos de factores. Si son válidos, el Motor de Cálculo recalcula los totales (2.45 y 2.90 con los datos de las pruebas 2.1 y 2.2) y con ellos ubica la empresa en la celda V, zona "retener y mantener", como en la prueba 5.1. La Vista entrega el resultado al Motor de Gráficos, que dibuja la cuadrícula de nueve celdas con la posición marcada. Si falta EFI o EFE, o alguno no pasa la validación, la Vista indica cuál matriz debe completarse y no calcula la MIE.
Componentes: Vista, Persistencia, Validador, Motor de Cálculo, Motor de Gráficos.
Decisión tomada: la MIE reutiliza los datos de EFI y EFE y recalcula los totales, no lee totales guardados. [VERIFICAR] si el curso permite ingresar los totales a mano cuando el estudiante no ha llenado EFI y EFE (la Historia 5 dice "a partir de mis totales de EFI y EFE", sin aclarar el origen).

**Escenario 3: rechazo por datos inválidos**

El usuario, en el EFI de la prueba 2.1, cambia el peso de D3 de 0.10 a 0.05. La Vista guarda el estado en la Persistencia y pasa los datos al Validador, que detecta que los pesos suman 0.95 en lugar de 1.00 y devuelve el error. La Vista muestra el error y no muestra total ni diagnóstico. El Motor de Cálculo no se invoca, y el Motor de Gráficos tampoco.
Componentes: Vista, Persistencia, Validador.
Este escenario cubre la prueba 2.3. Muestra un patrón distinto al del escenario 1: el flujo se corta en la validación.

**Escenario 4: exportación a Excel de la matriz activa**

Con el EFI válido de la prueba 2.1 abierto, el usuario pulsa "Exportar". La Vista pasa los datos al Validador, que confirma que sean válidos. La Vista pide el resultado al Motor de Cálculo (total 2.45 y diagnóstico "posición interna débil") y entrega al Exportador la matriz, los datos ingresados y el resultado. El Exportador genera el archivo .xlsx con la librería embebida y la Vista dispara la descarga en el navegador. Todo ocurre sin conexión a internet. Si los datos no son válidos, la Vista muestra los errores y no llama al Exportador.
Componentes: Vista, Validador, Motor de Cálculo, Exportador.
[VERIFICAR] si se permite exportar datos incompletos o inválidos (solo con los datos ingresados y sin resultados), en lugar de bloquear la exportación.

**Escenario 5: recuperación de una sesión previa al recargar**

El usuario recarga la página o vuelve a abrir el archivo. La Vista pide a la Persistencia el estado guardado. Si existe, la Vista vuelve a llenar los formularios con esos datos y el Validador los revisa. Para cada matriz que pase la validación, el Motor de Cálculo recalcula el resultado y el Motor de Gráficos lo dibuja de nuevo. Las matrices incompletas se muestran con sus datos pero sin resultado. Si el almacenamiento está vacío, corrupto o inaccesible, la Persistencia devuelve un estado vacío y la Vista muestra los formularios en blanco.
Componentes: Vista, Persistencia, Validador, Motor de Cálculo, Motor de Gráficos.
[VERIFICAR]: si una matriz incompleta tras la recarga muestra mensajes de error de inmediato o solo después de que el usuario la edite; y si el usuario recibe un aviso cuando se descarta un estado corrupto.

Cobertura de componentes por escenario:

| Componente | Esc. 1 | Esc. 2 | Esc. 3 | Esc. 4 | Esc. 5 |
|---|---|---|---|---|---|
| Vista | sí | sí | sí | sí | sí |
| Validador | sí | sí | sí | sí | sí |
| Motor de Cálculo | sí | sí | no | sí | sí |
| Motor de Gráficos | sí | sí | no | no | sí |
| Persistencia | sí | sí | sí | no | sí |
| Exportador | no | no | no | sí | no |

### 3. Diagramas

**Diagrama de clases**

Los nombres de las clases van sin acentos ni espacios por compatibilidad con Mermaid: `MotorCalculo` es el Motor de Cálculo y `MotorGraficos` es el Motor de Gráficos. La Vista es la única clase que depende de las demás, coherente con el principio de orquestación único.

```mermaid
classDiagram
    class Vista {
        +renderFormulario(matriz)
        +renderResultados(matriz, resultado)
        +mostrarErrores(errores)
        +despacharEvento(evento)
    }
    class Validador {
        +validar(matriz, datos) ResultadoValidacion
        +validarPesos(factores) bool
        +validarRango(valor, min, max) bool
        +validarCamposVacios(datos) bool
        +validarEntrada(campo, valor, contexto) ResultadoEntrada
    }
    class MotorCalculo {
        +calcularBCG(divisiones) ResultadoBCG
        +calcularEFI(factores) ResultadoPonderado
        +calcularEFE(factores) ResultadoPonderado
        +calcularMPC(factores, empresas) ResultadoMPC
        +calcularPEYEA(ejes) ResultadoPEYEA
        +ubicarMIE(totalEFI, totalEFE) ResultadoMIE
        +ubicarGE(ejes) ResultadoGE
        +calcularAE(variables, matriz) ResultadoAE
        +calcularRadar(calificaciones, errores) ResultadoRadar
        +calcularCasa(objetivos, iniciativas, valoraciones, escala) ResultadoCasa
        +calcularCronograma(rango, actividades) ResultadoCronograma
        +calcularSeguimiento(actividad, avances) ResultadoSeguimiento
    }
    class MotorGraficos {
        +dibujarBCG(resultado)
        +dibujarPEYEA(resultado)
        +dibujarMIE(resultado)
        +dibujarGE(resultado)
        +dibujarAE(resultado)
        +dibujarRadar(resultado)
        +dibujarCronograma(resultado)
    }
    class Persistencia {
        +guardar(estado)
        +cargar() Estado
        +limpiar()
    }
    class Exportador {
        +exportarXLSX(matriz, datos, resultado) ArchivoXLSX
    }
    Vista ..> Validador : usa
    Vista ..> MotorCalculo : usa
    Vista ..> MotorGraficos : usa
    Vista ..> Persistencia : usa
    Vista ..> Exportador : usa
```

Notas del diagrama de clases:

- `calcularAE` y `dibujarAE` se agregaron en la Elaboration II del Módulo 2 (Análisis Estructural). `calcularRadar` y `dibujarRadar` se agregaron en la Elaboration II del Módulo 3 (Radar Estratégico). Las otras firmas no cambian. `calcularCasa`, `calcularCronograma`, `calcularSeguimiento` y `dibujarCronograma` se agregaron en la Elaboration II del Módulo 4 (Priorización de Iniciativas). `validarEntrada` se agregó en la Construction I del Módulo 4.
- Las firmas de `ubicarGE` y `dibujarGE` son provisionales: dependen de las decisiones pendientes de la Historia 6 (origen y escala de los ejes) [VERIFICAR].
- El Motor de Gráficos solo lista los métodos de las matrices con representación visual definida en Elaboration I (BCG, PEYEA, MIE, GE). [VERIFICAR] si EFI, EFE y MPC llevan también una representación gráfica (por ejemplo barras en el MPC) o solo tabla.

**Diagrama de secuencia del escenario 1: cálculo simple (BCG)**

```mermaid
sequenceDiagram
    autonumber
    actor U as Usuario
    participant V as Vista
    participant P as Persistencia
    participant VA as Validador
    participant MC as Motor de Cálculo
    participant MG as Motor de Gráficos
    U->>V: ingresa las divisiones del BCG
    V->>P: guardar(estado)
    V->>VA: validar(BCG, divisiones)
    VA-->>V: datos válidos
    V->>MC: calcularBCG(divisiones)
    MC-->>V: cuadrantes y porcentajes de burbuja
    V->>MG: dibujarBCG(resultado)
    MG-->>V: gráfico de cuatro cuadrantes
    V-->>U: muestra resultados y gráfico
```

**Diagrama de secuencia del escenario 2: MIE reutiliza EFI y EFE**

```mermaid
sequenceDiagram
    autonumber
    actor U as Usuario
    participant V as Vista
    participant P as Persistencia
    participant VA as Validador
    participant MC as Motor de Cálculo
    participant MG as Motor de Gráficos
    U->>V: abre el módulo MIE
    V->>P: cargar() factores de EFI y EFE
    P-->>V: factores guardados
    V->>VA: validar(EFI, factores)
    VA-->>V: resultado de validación EFI
    V->>VA: validar(EFE, factores)
    VA-->>V: resultado de validación EFE
    alt EFI y EFE válidos
        V->>MC: calcularEFI(factores)
        MC-->>V: total EFI
        V->>MC: calcularEFE(factores)
        MC-->>V: total EFE
        V->>MC: ubicarMIE(totalEFI, totalEFE)
        MC-->>V: celda y zona
        V->>MG: dibujarMIE(resultado)
        MG-->>V: cuadrícula con la posición marcada
        V-->>U: muestra celda y zona
    else falta EFI o EFE, o alguno es inválido
        V-->>U: indica cuál matriz debe completar
    end
```

**Diagrama de secuencia del escenario 3: rechazo por datos inválidos**

```mermaid
sequenceDiagram
    autonumber
    actor U as Usuario
    participant V as Vista
    participant P as Persistencia
    participant VA as Validador
    U->>V: cambia el peso de D3 de 0.10 a 0.05
    V->>P: guardar(estado)
    V->>VA: validar(EFI, datos)
    VA-->>V: error, los pesos suman 0.95 y deben sumar 1.00
    V-->>U: muestra el error sin total ni diagnóstico
```

**Diagrama de secuencia del escenario 4: exportación a Excel**

```mermaid
sequenceDiagram
    autonumber
    actor U as Usuario
    participant V as Vista
    participant VA as Validador
    participant MC as Motor de Cálculo
    participant E as Exportador
    U->>V: pulsa Exportar en la matriz activa
    V->>VA: validar(EFI, datos)
    alt datos válidos
        VA-->>V: datos válidos
        V->>MC: calcularEFI(datos)
        MC-->>V: total y diagnóstico
        V->>E: exportarXLSX(EFI, datos, resultado)
        E-->>V: archivo .xlsx generado con la librería embebida
        V-->>U: descarga el archivo
    else datos inválidos
        VA-->>V: errores
        V-->>U: muestra los errores, no exporta
    end
```

**Diagrama de secuencia del escenario 5: recuperación al recargar**

```mermaid
sequenceDiagram
    autonumber
    actor U as Usuario
    participant V as Vista
    participant P as Persistencia
    participant VA as Validador
    participant MC as Motor de Cálculo
    participant MG as Motor de Gráficos
    U->>V: recarga la página
    V->>P: cargar()
    alt hay estado guardado
        P-->>V: estado de la sesión previa
        V->>V: vuelve a llenar los formularios
        V->>VA: validar(matriz, datos recuperados)
        VA-->>V: resultado de validación
        opt la matriz es válida
            V->>MC: calcular la matriz
            MC-->>V: resultado
            V->>MG: dibujar(resultado)
            MG-->>V: gráfico
        end
        V-->>U: formularios con sus datos y resultados de las matrices completas
    else vacío, corrupto o inaccesible
        P-->>V: estado vacío
        V-->>U: formularios en blanco
    end
```

### Puntos nuevos marcados [VERIFICAR] en esta fase

1. Estructura del Excel exportado: hojas, nombre del archivo, valores fijos o fórmulas vivas, y si incluye una imagen del gráfico. Solo está decidido que se exporta la matriz activa, con datos ingresados y resultados.
2. Librería concreta de generación de .xlsx que se embebe: peso, licencia y forma de incluirla en el archivo. Se decide al comienzo de Construction.
3. Representación gráfica de EFI, EFE y MPC (gráfico o solo tabla), y firmas definitivas de `ubicarGE` y `dibujarGE` (dependen de las decisiones pendientes de la Historia 6).
4. Origen de los totales en la MIE cuando el estudiante no ha llenado EFI y EFE: si se permite ingresarlos a mano.
5. Exportación con datos incompletos o inválidos: bloquear (como está descrito) o permitir solo con los datos ingresados.
6. Recuperación de sesión: mensajes de error para matrices incompletas tras la recarga, aviso al descartar un estado corrupto, y detalles de almacenamiento (clave, estructura, versión del formato guardado, si el estado es por matriz o global).
7. El Exportador no tiene prueba de aceptación en Elaboration I. Decisión del juez: no se agrega ahora. Se define un caso de prueba concreto en el plan de pruebas de Construction III, cuando ya exista una implementación real que genere el archivo .xlsx.

## Construction I

Objetivo de la fase: dejar decidido el stack y documentado el esqueleto de la estructura del proyecto, sin comportamiento real. Los cuerpos de los métodos están vacíos o llevan un comentario de marcador de posición. Ninguna lógica de cálculo, validación, graficado, persistencia ni exportación se implementa en esta fase. Esta fase no crea ningún archivo nuevo del proyecto: el esqueleto vive dentro de este documento y se copiará a un archivo HTML al empezar Construction II.

### 1. Stack tecnológico y decisiones de arquitectura

| Decisión | Justificación (requisito no funcional de Inception) |
|---|---|
| Stack: HTML, CSS y JavaScript sin framework ni backend. | "Todos los cálculos se ejecutan en el navegador, sin backend ni servidor propio" y "el archivo abre directamente haciendo doble clic, sin instalación". Un framework agregaría un paso de compilación o una dependencia externa. |
| Almacenamiento persistente: en el navegador (localStorage), sin base de datos ni servidor. | "El progreso del usuario se guarda automáticamente en el navegador (localStorage) para no perderse si cierra la pestaña". Además evita la fragilidad de Access que motivó el proyecto. |
| Alcance de autenticación: ninguno. | Sin backend no hay dónde validar identidades, y la persistencia compartida entre integrantes está fuera del alcance de v1. Los datos quedan en el navegador de cada usuario. |
| Alcance de interfaz: interfaz web mínima integrada en el mismo archivo, sin páginas separadas. | El archivo debe abrir con doble clic y funcionar sin conexión. Como se decidió en Elaboration II, no hay CDN: HTML, estilos, script y librerías van en un solo archivo. |

Consecuencias de estas decisiones que conviene tener presentes:

- Los datos viven en un solo navegador y equipo. Otro navegador o dispositivo no los ve.
- Borrar los datos del sitio en el navegador borra el progreso. Este comportamiento coincide con lo ya declarado como fuera de alcance en Inception.

### 2. Esqueleto del proyecto

Estructura de archivos prevista. El archivo HTML no existe todavía [VERIFICAR: nombre del archivo, se propone `index.html`].

```text
Mtx/
├── VUP.md            documento del proceso (este archivo)
└── index.html        (por crear en Construction II) todo el producto en un solo archivo
    ├── <style>       estilos
    ├── <body>        barra de navegación, un contenedor por matriz y botón de exportar
    └── <script>      seis objetos: Validador, MotorCalculo, MotorGraficos,
                      Persistencia, Exportador y Vista
```

Esqueleto del archivo. Las firmas de los métodos son las del diagrama de clases de Elaboration II. Cada cuerpo queda vacío con un marcador de posición.

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Mtx</title>
  <style>
    /* Construction II: estilos base, sin diseño visual definido todavía */
    .matriz[hidden] { display: none; }
  </style>
</head>
<body>
  <header>
    <h1>Mtx</h1>
    <!-- Construction II: navegación entre las diez matrices [VERIFICAR] -->
    <nav id="navegacion"></nav>
    <button id="btn-exportar" type="button">Exportar a Excel</button>
  </header>

  <main>
    <section id="matriz-bcg" class="matriz" data-matriz="BCG">
      <h2>BCG</h2>
      <div class="formulario"></div>
      <div class="errores"></div>
      <div class="resultados"></div>
      <div class="grafico"></div>
    </section>

    <section id="matriz-efi" class="matriz" data-matriz="EFI" hidden>
      <h2>EFI</h2>
      <div class="formulario"></div>
      <div class="errores"></div>
      <div class="resultados"></div>
      <div class="grafico"></div>
    </section>

    <section id="matriz-efe" class="matriz" data-matriz="EFE" hidden>
      <h2>EFE</h2>
      <div class="formulario"></div>
      <div class="errores"></div>
      <div class="resultados"></div>
      <div class="grafico"></div>
    </section>

    <section id="matriz-mpc" class="matriz" data-matriz="MPC" hidden>
      <h2>MPC</h2>
      <div class="formulario"></div>
      <div class="errores"></div>
      <div class="resultados"></div>
      <div class="grafico"></div>
    </section>

    <section id="matriz-peyea" class="matriz" data-matriz="PEYEA" hidden>
      <h2>PEYEA</h2>
      <div class="formulario"></div>
      <div class="errores"></div>
      <div class="resultados"></div>
      <div class="grafico"></div>
    </section>

    <section id="matriz-mie" class="matriz" data-matriz="MIE" hidden>
      <h2>MIE</h2>
      <div class="formulario"></div>
      <div class="errores"></div>
      <div class="resultados"></div>
      <div class="grafico"></div>
    </section>

    <section id="matriz-ge" class="matriz" data-matriz="GE" hidden>
      <h2>GE</h2>
      <div class="formulario"></div>
      <div class="errores"></div>
      <div class="resultados"></div>
      <div class="grafico"></div>
    </section>

    <section id="matriz-ae" class="matriz" data-matriz="AE" hidden>
      <h2>AE</h2>
      <div class="formulario"></div>
      <div class="errores"></div>
      <div class="resultados"></div>
      <div class="grafico"></div>
    </section>

    <section id="matriz-radar" class="matriz" data-matriz="RADAR" hidden>
      <h2>RADAR</h2>
      <div class="formulario"></div>
      <div class="errores"></div>
      <div class="resultados"></div>
      <div class="grafico"></div>
    </section>

    <section id="matriz-pi" class="matriz" data-matriz="PI" hidden>
      <h2>PI</h2>
      <div class="formulario"></div>
      <div class="errores"></div>
      <div class="resultados"></div>
      <div class="grafico"></div>
    </section>
  </main>

  <!-- Construction III: librería de generación de .xlsx embebida aquí, sin CDN [VERIFICAR] -->

  <script>
    'use strict';

    // Ayudantes compartidos de PI (Construction II/III): los usan el Validador y el Motor de Cálculo, para que no puedan discrepar.
    // tieneDescripcion: texto con al menos un carácter que no sea espacio, tabulación ni salto de línea. aDiaNumero: convierte AAAA-MM-DD
    // en número de día, o devuelve null si la fecha no existe en el calendario. esDuracionValida: entero mayor o igual que 1.
    // esPorcentajeValido: número finito mayor o igual que 0 (el blanco no es inválido, cuenta como 0)
    function tieneDescripcion(texto) {
      // Construction II/III
    }

    function aDiaNumero(texto) {
      // Construction II/III
    }

    function esDuracionValida(valor) {
      // Construction II/III
    }

    function esPorcentajeValido(valor) {
      // Construction II/III
    }

    // Auxiliar privada del Validador para AE (Construction II/III): aplica el mínimo de dos variables y excluye la diagonal del conteo de campos vacíos
    function erroresAE(datos, errores) {
      // Construction II/III
    }

    // Auxiliar privada del Validador para RADAR (Construction II/III): revisa solo el rango (0 a 5, con validarRango) de las calificaciones que tengan valor
    // y devuelve los errores por característica (índice plano 0 a 55). Una calificación sin valor (null) nunca es un error
    function erroresRadar(datos, errores) {
      // Construction II/III
    }

    // Auxiliares privadas del Validador para PI (Construction II/III), una por unidad de cálculo. Agregan cada mensaje a errores y, en el mismo orden,
    // su posición a detalle ({ unidad, objetivo, iniciativa, actividad, avance }, índices desde 0 o null; ver "Forma de ResultadoEntrada" en Construction I del Módulo 4)
    function erroresCasa(datos, errores, detalle) {
      // Construction II/III
    }

    function erroresCronograma(datos, errores, detalle) {
      // Construction II/III
    }

    function erroresSeguimiento(datos, errores, detalle) {
      // Construction II/III
    }

    const Validador = {
      validar(matriz, datos) {
        // Construction II/III
      },
      validarPesos(factores) {
        // Construction II/III
      },
      validarRango(valor, min, max) {
        // Construction II/III
      },
      validarCamposVacios(datos) {
        // Construction II/III
      },
      validarEntrada(campo, valor, contexto) {
        // Construction II/III (devuelve un ResultadoEntrada { valido, mensaje }; campo es "escala", "duracion", "fechaAvance" o "porcentajeAvance"; ver "Forma de ResultadoEntrada" en Construction I del Módulo 4)
      }
    };

    const MotorCalculo = {
      calcularBCG(divisiones) {
        // Construction II/III
      },
      calcularEFI(factores) {
        // Construction II/III
      },
      calcularEFE(factores) {
        // Construction II/III
      },
      calcularMPC(factores, empresas) {
        // Construction II/III
      },
      calcularPEYEA(ejes) {
        // Construction II/III
      },
      ubicarMIE(totalEFI, totalEFE) {
        // Construction II/III
      },
      ubicarGE(ejes) {
        // Construction II/III (firma provisional, depende de la Historia 6)
      },
      calcularAE(variables, matriz) {
        // Construction II/III
      },
      calcularRadar(calificaciones, errores) {
        // Construction II/III (devuelve un arreglo de 14 posiciones { estado, puntaje }; ver "Forma de ResultadoRadar" en Construction I del Módulo 3)
      },
      calcularCasa(objetivos, iniciativas, valoraciones, escala) {
        // Construction II/III (devuelve un ResultadoCasa; solo distingue "sinOrden" de "completa" sobre datos ya válidos; ver "Forma de ResultadoCasa" en Construction I del Módulo 4)
      },
      calcularCronograma(rango, actividades) {
        // Construction II/III (devuelve un ResultadoCronograma con las barras ya recortadas a la línea de tiempo; ver "Forma de ResultadoCronograma" en Construction I del Módulo 4)
      },
      calcularSeguimiento(actividad, avances) {
        // Construction II/III (devuelve un ResultadoSeguimiento; ver "Forma de ResultadoSeguimiento" en Construction I del Módulo 4)
      }
    };

    const MotorGraficos = {
      dibujarBCG(resultado) {
        // Construction II/III
      },
      dibujarPEYEA(resultado) {
        // Construction II/III
      },
      dibujarMIE(resultado) {
        // Construction II/III
      },
      dibujarGE(resultado) {
        // Construction II/III (firma provisional, depende de la Historia 6)
      },
      dibujarAE(resultado) {
        // Construction II/III
      },
      dibujarRadar(resultado) {
        // Construction II/III (solo recorre el arreglo de ResultadoRadar y dibuja un punto donde estado sea "completo")
      },
      dibujarCronograma(resultado) {
        // Construction II/III (solo pinta lo que trae ResultadoCronograma: encabezados, domingos en rojo, barras ya recortadas y resaltado de la fila resumen)
      }
    };

    const Persistencia = {
      guardar(estado) {
        // Construction II/III
      },
      cargar() {
        // Construction II/III (si el estado guardado no trae datos.AE, devolver AE vacío; sin cambio de versión del formato)
        // Construction II/III (igual para RADAR: si el estado guardado no trae datos.RADAR, devolver RADAR con 56 null)
        // Construction II/III (igual para PI: si el estado guardado no trae datos.PI, o lo trae dañado, devolver piVacio(); normalizar datos.PI.iniciativaElegida a null; sin cambio de versión del formato)
      },
      limpiar() {
        // Construction II/III
      }
    };

    const Exportador = {
      exportarXLSX(matriz, datos, resultado) {
        // Construction III
      }
    };

    // Auxiliares privadas de la Vista para AE (Construction II/III). formularioAE dibuja la matriz NxN (celda con data-campo "matriz.i.j",
    // diagonal bloqueada); resultadosAE construye la tabla de ranking y la lista de solo lectura de la hoja Validadas
    function formularioAE(datos) {
      // Construction II/III
    }

    function resultadosAE(resultado) {
      // Construction II/III
    }

    // Auxiliares privadas de la Vista para RADAR (Construction II/III). formularioRadar dibuja las 56 calificaciones agrupadas en cinco etapas
    // (celda con data-campo "calificaciones.i", índice plano 0 a 55, sin controles para agregar ni quitar); resultadosRadar construye los puntajes por componente
    function formularioRadar(datos) {
      // Construction II/III
    }

    function resultadosRadar(resultado) {
      // Construction II/III
    }

    // Auxiliares privadas de la Vista para PI (Construction II/III). Cada pantalla tiene su función de renderizado: formularioCasa dibuja las listas, las fichas
    // y la cuadrícula de la Casa; resultadosCasa construye los pesos y el orden; formularioCronograma dibuja el rango y la tabla de actividades; pantallaSeguimiento dibuja los avances.
    // evaluarPI reemplaza a evaluarMatriz para PI: devuelve tres evaluaciones independientes (la Casa, el cronograma de la iniciativa elegida y el seguimiento de la actividad elegida).
    // guardarEstado es la ruta de guardado compartida: avisa si Persistencia.guardar falla
    function formularioCasa(datos) {
      // Construction II/III
    }

    function resultadosCasa(resultado) {
      // Construction II/III
    }

    function formularioCronograma(datos) {
      // Construction II/III
    }

    function pantallaSeguimiento(datos, resultado) {
      // Construction II/III
    }

    function evaluarPI(estado) {
      // Construction II/III
    }

    function guardarEstado(estado) {
      // Construction II/III (aviso provisional si falla: "No se pudo guardar; exporte sus datos antes de cerrar")
    }

    // La Vista es el único orquestador: llama a los otros cinco objetos.
    const Vista = {
      renderFormulario(matriz) {
        // Construction II/III
      },
      renderResultados(matriz, resultado) {
        // Construction II/III
      },
      mostrarErrores(errores) {
        // Construction II/III
      },
      despacharEvento(evento) {
        // Construction II/III
      }
    };

    // Construction II: rutina de arranque (ver decisión del juez en el punto 4 de "Puntos nuevos marcados [VERIFICAR] en esta fase"), no un método de la Vista
  </script>
</body>
</html>
```

Correspondencia con Elaboration II:

- Los seis objetos del script son los seis componentes del diagrama de clases, con los mismos nombres y las mismas firmas. `MotorCalculo` y `MotorGraficos` van sin acentos por compatibilidad, igual que en los diagramas.
- El script no agrega métodos ni componentes nuevos. No hay métodos auxiliares, constantes de configuración ni estado global, en el esqueleto de este primer módulo (las Construction I de los Módulos 2, 3 y 4, Análisis Estructural, Radar Estratégico y Priorización de Iniciativas, sí agregan auxiliares privadas: ver esas secciones más abajo).
- Cada `<section class="matriz">` es el contenedor de una de las matrices (siete del Módulo 1 y, desde la Construction I del Módulo 2, una octava para Análisis Estructural y, desde la Construction I del Módulo 3, una novena para Radar Estratégico y, desde la Construction I del Módulo 4, una décima para Priorización de Iniciativas). Sus cuatro `<div>` son las zonas que la Vista llena: `formulario` (`renderFormulario`), `errores` (`mostrarErrores`), `resultados` (`renderResultados`) y `grafico` (donde dibuja el Motor de Gráficos).
- Solo la sección BCG arranca visible. Es un valor inicial provisional del esqueleto, no una decisión de qué matriz se muestra primero [VERIFICAR].

### Puntos nuevos marcados [VERIFICAR] en esta fase

1. Resuelto: el archivo se llama `index.html`.
2. Resuelto: se implementó en Construction II (un botón por matriz dentro del `<nav id="navegacion">`; la Vista muestra la sección elegida y oculta las demás con `hidden`; BCG se muestra al abrir).
3. Resuelto: el Motor de Gráficos usa SVG, no canvas. Los gráficos de Mtx son formas simples en dos dimensiones (cuadrantes, burbujas, un vector, una cuadrícula de nueve celdas), no requieren dibujar grandes volúmenes de píxeles, y SVG permite inspeccionar, probar y dar estilo con CSS a cada elemento como un nodo del DOM, sin una librería adicional. Los contenedores `grafico` siguen siendo `<div>` en el esqueleto; el `<svg>` se agrega dentro de cada uno en Construction II.
4. Resuelto: se agrega una rutina de arranque fuera de los seis componentes (no un método nuevo en la Vista, para no modificar las firmas ya aprobadas en Elaboration II), que al cargar la página llama a `Persistencia.cargar()` y, con el resultado, a los métodos ya existentes de la Vista para repoblar cada matriz. El código de esta rutina se agrega en Construction II, junto con el resto del comportamiento.
5. Resuelto: se implementó en Construction II (la librería va embebida en un `<script id="sheetjs">` del propio `index.html`, antes del script de la aplicación, donde estaba el comentario marcador).
6. Resuelto: `matriz` es siempre un string con una de las diez siglas ya usadas en Elaboration I y en el atributo `data-matriz` del esqueleto (`"BCG"`, `"EFI"`, `"EFE"`, `"MPC"`, `"PEYEA"`, `"MIE"`, `"GE"`, desde Elaboration II del Módulo 2, `"AE"`, desde Elaboration II del Módulo 3, `"RADAR"`, y, desde Elaboration II del Módulo 4, `"PI"`), no un objeto ni un código numérico.

## Construction II

Objetivo de la fase: implementar la lógica real de las seis matrices con fórmulas ya probadas en Elaboration I, sobre el esqueleto de Construction I, más la navegación entre matrices y la exportación a Excel. Es la primera fase que escribe código de la aplicación.

### 1. Resumen de lo implementado y lo pendiente

Archivos creados o modificados en esta fase:

| Archivo | Cambio |
|---|---|
| `index.html` | Nuevo. Un solo archivo con estilos, HTML, la librería SheetJS embebida y el script de la aplicación (unas 1 190 líneas de script propio). |
| `tests/elaboration1.test.js` | Nuevo. Script de Node sin dependencias que verifica `Validador`, `MotorCalculo`, `Exportador` y `Persistencia` contra las pruebas de Elaboration I. No estaba pedido explícitamente; se agregó para que el juez pueda repetir la verificación con `node tests/elaboration1.test.js` [VERIFICAR: si se conserva en el repositorio]. |
| `VUP.md` | Esta sección, y los puntos 2 y 5 de Construction I marcados como resueltos. |

| Componente o matriz | Estado |
|---|---|
| BCG, EFI, EFE, MPC, PEYEA, MIE | Implementados: formulario, validación, cálculo y resultados en pantalla. BCG, PEYEA y MIE además dibujan su gráfico en SVG. |
| GE | No implementada, como decidió el juez. `ubicarGE` y `dibujarGE` lanzan un error explícito de módulo pendiente y la interfaz nunca los llama. La sección GE muestra un mensaje claro de que el módulo está pendiente de definir con el curso (Historia 6), y su botón de exportar queda deshabilitado. |
| Navegación | Un botón por matriz dentro de `<nav id="navegacion">`. La Vista muestra la sección elegida y oculta las demás con `hidden`. BCG se muestra al abrir. |
| Persistencia | Guarda en localStorage en cada cambio, sea válido o no. Al abrir la página recupera la sesión previa (matriz activa y datos) y recalcula. |
| Exportador | Genera un `.xlsx` de la matriz activa con SheetJS embebido. |
| Gráficos de EFI, EFE y MPC | Sin gráfico, solo tabla de resultados (queda abierto el punto 3 de Elaboration II). |

Decisiones de implementación que no cambian ninguna firma aprobada:

- Los seis objetos (`Vista`, `Validador`, `MotorCalculo`, `MotorGraficos`, `Persistencia`, `Exportador`) tienen exactamente los métodos y el número de parámetros del diagrama de clases de Elaboration II. La prueba X.1 lo comprueba leyendo el diagrama de este documento.
- Fuera de esos objetos hay constantes y funciones auxiliares privadas (por ejemplo `aNumero`, `redondear`, `evaluarMatriz`, `actualizarMatriz`) y dos variables de módulo (`estado` y `contextoMatriz`). La rutina `arrancar()` es la rutina de arranque decidida por el juez en Construction I: no es un método de la Vista.
- La Vista sigue siendo el único orquestador. Ningún componente llama a otro.
- Los números se escriben como texto y se aceptan con coma o punto decimal (`1,80` o `1.80`). Los resultados se redondean a 6 decimales antes de clasificar, para que el ruido de punto flotante no cambie un diagnóstico.
- El script de la aplicación no toca el DOM al cargarse fuera del navegador, por eso `Validador` y `MotorCalculo` se prueban en Node.

### 2. Verificación prueba por prueba contra Elaboration I

Comando para repetirla:

```bash
node tests/elaboration1.test.js
```

Resultado de la última ejecución: 21 de 21 comprobaciones correctas (16 pruebas de Elaboration I y 5 comprobaciones adicionales). Además se comprobó que las pruebas detectan errores: con cuatro fallos introducidos a propósito en una copia fuera del repositorio, 6 comprobaciones fallaron.

| Prueba | Qué verifica | Resultado |
|---|---|---|
| 1.1 | Cuadrantes A Estrella, B Interrogante, C Vaca lechera, D Perro; totales 1 000 y 200; % de ingresos 50/30/15/5 y de utilidades 50/15/30/5 | Coincide |
| 2.1 | EFI: suma de pesos 1.00, ponderados 0.80, 0.60, 0.30, 0.25, 0.40, 0.10, total 2.45, "posición interna débil" | Coincide |
| 2.2 | EFE: suma de pesos 1.00, ponderados 1.00, 0.60, 0.20, 0.75, 0.30, 0.05, total 2.90, diagnóstico de aprovechamiento por encima del promedio | Coincide |
| 2.3 | Pesos que suman 0.95: se rechazan y el mensaje muestra 0.95 y 1.00; el total aritmético de referencia sería 2.40 | Coincide |
| 2.4 | Pesos 0.6, 0.3 y 0.1 (suma 0.9999999999999999 en JavaScript) se aceptan con tolerancia de 0.001 | Coincide |
| 3.1 | MPC: totales 3.00, 3.10, 2.90; orden A, mi empresa, B; mi empresa en 2.º lugar de 3 | Coincide |
| 3.2 | Nuevos pesos 0.10, 0.50, 0.20, 0.20: totales 2.70, 2.90, 3.40; orden B, A, mi empresa; mi empresa en 3.er lugar | Coincide |
| 4.1 | PEYEA agresivo: promedios 4.00, 4.00, −2.00, −3.00; X = 2.00, Y = 1.00 | Coincide |
| 4.2 | PEYEA conservador: X = −2.50, Y = 3.00 | Coincide |
| 4.3 | PEYEA defensivo: X = −3.00, Y = −3.50 | Coincide |
| 4.4 | PEYEA competitivo (versión corregida): FF = 2.00, X = 3.50, Y = −3.00 | Coincide |
| 5.1 | MIE con los totales 2.45 y 2.90 derivados de las pruebas 2.1 y 2.2: promedio, promedio, celda V, retener y mantener | Coincide |
| 5.2 | MIE con 3.20 y 3.50: celda I, crecer y construir | Coincide |
| 5.3 | MIE con 1.80 y 1.50: celda IX, cosechar o desinvertir | Coincide |
| 5.4 | MIE con EFE 3.50 y EFI 1.99, 2.00, 2.99, 3.00: celdas III, II, II, I | Coincide |
| 6.1 | GE: no hay lógica de ubicación. `ubicarGE`, `dibujarGE` y `validar("GE")` indican que el módulo está pendiente y no devuelven ningún resultado inventado | No aplica (decisión del juez); se comprueba que falla de forma explícita |
| 7.1 | Uso sin instalación | Verificada en parte, ver más abajo |

Comprobaciones adicionales del script (no son pruebas de Elaboration I):

| Comprobación | Qué verifica |
|---|---|
| X.1 | Los seis objetos tienen exactamente los métodos y parámetros del diagrama de clases |
| X.2 | Validación de rangos, vacíos y formatos: PEYEA rechaza el 0 en las cuatro variables y valores fuera de rango, EFI rechaza clasificación 0, 5, 2.5 o vacía, MPC exige mi empresa más un competidor, la coma decimal se acepta |
| X.3 | Los casos límite marcados [VERIFICAR] se detectan (total 2.5, X = 0, umbrales del BCG, 1.995 en la MIE) |
| X.4 | El Exportador, con la copia de SheetJS que está dentro de `index.html`, genera las hojas "Datos" y "Resultados" con los valores esperados |
| X.5 | Persistencia: guardar, cargar, JSON corrupto, estructura inválida y almacenamiento inaccesible devuelven un estado vacío sin lanzar errores |

Verificación de la interfaz (Chrome y el navegador integrado de la aplicación; no está automatizada en el repositorio):

- Con el archivo abierto desde el disco (`file://`) en Chrome sin interfaz gráfica, los scripts corren, BCG queda visible, el formulario se dibuja y no aparecen errores de consola de la página.
- En el navegador integrado, con datos escritos con el teclado (incluido `1,80`) y con eventos reales, se reprodujeron en pantalla los resultados de las pruebas 1.1, 2.1, 2.2, 3.1, 4.1, 5.1 y 2.3, con los mismos números de la tabla.
- Tras recargar la página, la sesión se recuperó completa: volvió a la matriz activa, conservó lo escrito y recalculó todas las matrices (escenario 5 de Elaboration II).
- El botón de exportar disparó la descarga de `Mtx-EFI.xlsx` y el contenido de `Mtx-MPC.xlsx`, leído de vuelta con SheetJS, coincide con los datos y resultados de la prueba 3.1.
- La sección GE muestra el mensaje de módulo pendiente y el botón de exportar queda deshabilitado en ella.
- El script de la aplicación no contiene solicitudes de red (`fetch`, `XMLHttpRequest`, `WebSocket`); no hay CDN ni recursos externos.
- No se verificó en Edge, Firefox ni Safari, ni con un archivo descargado de internet (marca de la web). La prueba 7.1 queda por completar en un equipo real, como ya decía Elaboration I.

### 3. Librería de exportación: SheetJS Community Edition

| Dato | Valor |
|---|---|
| Versión embebida | 0.20.3. Es la versión que la página oficial de instalación standalone (docs.sheetjs.com) declaraba como vigente el 2026-09-29. |
| Archivo | `xlsx.full.min.js`, build completa (951 904 bytes). |
| Fuente | `https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js` |
| SHA-256 | `cc015130aa8521e7f088f88898eba949ccdcbfb38df0bd129b44b7273c3a6f41` |
| Licencia | Apache-2.0, según el `package.json` y el `LICENSE` del paquete de esa versión. |
| Cómo se incluye | Texto completo, sin modificar, dentro de `<script id="sheetjs">` de `index.html`, precedido por un comentario con versión, fuente y licencia. No se carga desde un archivo aparte ni desde un CDN. |
| API usada | `XLSX.utils.book_new()`, `XLSX.utils.aoa_to_sheet()`, `XLSX.utils.book_append_sheet()` y `XLSX.writeFile()`. |

Nota técnica: el texto de la librería contiene la secuencia `<!--` cinco veces, todas dentro de cadenas de JavaScript, sin ninguna etiqueta `<script` ni `</script`, así que no interfiere con el análisis del HTML. Se comprobó que carga sin errores en el navegador. `index.html` pesa ahora un poco más de 1 MB por esta librería.

### 4. Criterios provisionales aplicados donde Elaboration I dejó un [VERIFICAR]

Cada uno tiene un comentario en el código que cita el [VERIFICAR] correspondiente, y la Vista avisa en pantalla de los casos límite con un texto que dice que la regla está pendiente de confirmar.

| Punto abierto de Elaboration I | Criterio implementado |
|---|---|
| EFI y EFE con total exactamente 2.5 | Menor que 2.5 es débil y 2.5 o más es fuerte; se muestra el aviso. |
| BCG con valor exactamente en el umbral | Participación relativa 1.0 o más es alta y crecimiento 10 % o más es alto; se muestra el aviso. |
| BCG con umbrales y escala del eje X | Umbrales 1.0 y 10 %. El eje X es logarítmico, con alta participación a la izquierda y el umbral en el centro; el eje Y es lineal con el umbral en el centro. |
| BCG con utilidad negativa o cero | La burbuja se dibuja con el tamaño mínimo. Se exige que la suma de utilidades sea mayor que 0. |
| PEYEA con X = 0 o Y = 0 | El 0 se toma como positivo; se muestra el aviso. |
| MIE con un valor entre 1.99 y 2.0 | Cortes en menos de 2.0 y menos de 3.0. |
| MPC con empates | Los empates comparten posición. |
| MPC con cantidad de competidores | Mi empresa más al menos un competidor, sin máximo. |
| EFI con clasificación por tipo de factor | Se acepta de 1 a 4 para todos los factores. |
| PEYEA con vector | Se muestra el vector (X, Y); no se calculan magnitud ni ángulo. |

### Puntos nuevos marcados [VERIFICAR] en esta fase

1. Nombres opcionales: el nombre de una división, factor o empresa no es obligatorio; se rellenan con "División 1", "Factor 2", etc. Falta confirmar si el curso exige nombres.
2. Utilidades del BCG: se rechaza un conjunto de divisiones cuya suma de utilidades sea cero o negativa, porque no se puede sacar el porcentaje de utilidades. Puede bloquear el caso legítimo de una empresa con pérdidas totales. Falta decidir si se debe permitir y qué mostrar entonces.
3. Rango del crecimiento del mercado en el BCG: se acepta cualquier número mayor o igual a −100 (%). Es un valor razonable, no fijado por el curso.
4. PEYEA con decimales: los factores de PEYEA se aceptan con decimales dentro del rango (por ejemplo 3.5). D'Alessio califica con enteros. Las clasificaciones de EFI, EFE y MPC sí exigen enteros de 1 a 4.
5. MIE: se calcula solo a partir de EFI y EFE ya completados y válidos; no se permite escribir los totales a mano (punto 4 de Elaboration II, sigue abierto). Si falta alguno, la sección indica cuál matriz completar.
6. Exportación: estructura provisional de dos hojas ("Datos" y "Resultados"), solo valores, sin imagen del gráfico y con el nombre `Mtx-<SIGLA>.xlsx`. Sin datos válidos no se exporta. Los puntos 1 y 5 de Elaboration II siguen abiertos.
7. Persistencia: una sola clave (`mtx.estado`), versión 1 del formato y estado global; un estado corrupto se descarta sin aviso. Además, una matriz sin ningún dato no muestra errores hasta que el usuario escribe. El punto 6 de Elaboration II sigue abierto.
8. Navegadores: la verificación se hizo solo en Chrome. La lista de navegadores soportados (Historia 7) sigue abierta.
9. Carpeta `tests/`: falta decidir si se conserva en el repositorio o si la verificación debe hacerse fuera de él.
10. Diseño visual: los estilos son mínimos y funcionales; el diseño visual definitivo sigue sin definirse.

## Construction III

Objetivo de la fase: dejar un plan de pruebas manual, pensado para que una persona lo siga con el navegador real, el mouse y el teclado. Esta fase no escribe ni modifica código de la aplicación. No cubre GE más allá de confirmar que está pendiente, porque esa historia no tiene lógica.

Estado del plan: ningún caso ha sido ejecutado por una persona, por eso todas las casillas "¿Pasó?" están en blanco. Los textos y números esperados de los bloques 1, 2, 3 y 6 se obtuvieron simulando esos mismos pasos sobre `index.html` con jsdom (un navegador simulado), y los de exportación y persistencia se comprobaron antes en Construction II. Eso no reemplaza la ejecución real, sobre todo en Edge y Firefox y con el archivo descargado de internet, que aún no se han probado.

### 0. Preparación y convenciones

Registro de ejecución (completar antes de empezar):

| Dato | Valor |
|---|---|
| Persona que ejecuta | |
| Fecha | |
| Equipo y versión de Windows | |
| Navegador y versión | |
| Ruta del archivo `index.html` probado | |
| Resultado global | |

Convenciones:

- **Abrir la aplicación:** con doble clic en `index.html`. Sale en el navegador predeterminado; para probar otro, clic derecho, "Abrir con".
- **Reinicio de datos (RD):** la aplicación guarda todo en el navegador y no tiene un botón para borrar datos, así que para volver a un estado limpio hay que hacer lo siguiente:
  1. Pulsar F12 y abrir la pestaña "Consola".
  2. Escribir a mano (si el navegador pide escribir `allow pasting`, hágalo) `localStorage.removeItem('mtx.estado'); location.reload()` y pulsar Enter.
  3. Cerrar las herramientas con F12.
  Salvo que un caso diga lo contrario, cada caso parte de un RD.
- **Estado limpio:** BCG visible; 2 divisiones en BCG; 2 fortalezas y 2 debilidades en EFI; 2 oportunidades y 2 amenazas en EFE; 2 factores, "Mi empresa" y "Competidor 1" en MPC; 2 factores por eje en PEYEA.
- **Agregar y quitar filas:** con los botones "+ Agregar división", "+ Agregar fortaleza", "+ Agregar debilidad", "+ Agregar oportunidad", "+ Agregar amenaza", "+ Agregar factor" y "+ Agregar competidor". El botón ✕ quita una fila. En MPC no hay ✕ para "Mi empresa".
- **Escribir datos:** con la tecla Tab se salta de un campo al siguiente. Los campos numéricos aceptan punto o coma decimal.
- **Cómo leer los resultados esperados:** los textos entre comillas se comparan tal como aparecen en pantalla. Los números salen con dos decimales. En EFI y EFE la tabla de resultados lista los factores en el orden en que fueron creados (las filas agregadas con "+" quedan al final), por eso conviene escribir el nombre de cada factor.
- **Gráfico del BCG:** alta participación relativa a la izquierda, alto crecimiento arriba; Estrella arriba a la izquierda, Interrogante arriba a la derecha, Vaca lechera abajo a la izquierda, Perro abajo a la derecha.
- **Aviso ámbar:** los casos límite muestran un recuadro amarillo con un texto que dice que la regla está pendiente de confirmar. Los errores de validación salen en un recuadro rojo.
- **¿Pasó?:** marque con una X ☐ Sí o ☐ No. Si marca No, anote qué vio en el margen o en un informe aparte.

### 1. Datos de prueba

Son los mismos números de las pruebas de Elaboration I.

**D1: BCG (prueba 1.1)**, en el orden Nombre, Ingresos, Utilidades, Participación relativa, Crecimiento:

| Fila | Nombre | Ingresos | Utilidades | Part. relativa | Crecimiento |
|---|---|---|---|---|---|
| 1 | A | 500 | 100 | 1.80 | 15 |
| 2 | B | 300 | 30 | 0.40 | 12 |
| 3 | C | 150 | 60 | 1.50 | 4 |
| 4 | D | 50 | 10 | 0.30 | 2 |

**D2: EFI (prueba 2.1)**, en el orden Nombre, Peso, Clasificación:

| Grupo | Nombre | Peso | Clasificación |
|---|---|---|---|
| Fortaleza | F1 | 0.20 | 4 |
| Fortaleza | F2 | 0.15 | 4 |
| Fortaleza | F3 | 0.10 | 3 |
| Debilidad | D1 | 0.25 | 1 |
| Debilidad | D2 | 0.20 | 2 |
| Debilidad | D3 | 0.10 | 1 |

**D3: EFE (prueba 2.2)**, en el orden Nombre, Peso, Clasificación:

| Grupo | Nombre | Peso | Clasificación |
|---|---|---|---|
| Oportunidad | O1 | 0.25 | 4 |
| Oportunidad | O2 | 0.20 | 3 |
| Oportunidad | O3 | 0.10 | 2 |
| Amenaza | A1 | 0.25 | 3 |
| Amenaza | A2 | 0.15 | 2 |
| Amenaza | A3 | 0.05 | 1 |

**D4: MPC (prueba 3.1)**: cuatro factores y tres empresas. En la primera fila de la tabla, cambie los nombres a "Competidor A" y "Competidor B".

| Factor crítico | Peso | Mi empresa | Competidor A | Competidor B |
|---|---|---|---|---|
| Participación de mercado | 0.30 | 3 | 4 | 2 |
| Competitividad de precios | 0.25 | 2 | 3 | 4 |
| Calidad del producto | 0.25 | 4 | 3 | 2 |
| Lealtad del cliente | 0.20 | 3 | 2 | 4 |

**D5: PEYEA (pruebas 4.1 a 4.4)**: valores de cada eje. La cantidad de filas de cada eje es la cantidad de valores.

| Caso | FF (fuerza financiera) | FI (fuerza de la industria) | VC (ventaja competitiva) | EE (estabilidad del entorno) |
|---|---|---|---|---|
| 4.1 agresivo | 5, 4, 4, 3 | 4, 5, 3 | −2, −3, −1, −2 | −3, −2, −4, −3, −3 |
| 4.2 conservador | 5, 5, 5 | 1, 2 | −4, −4 | −2, −1, −3 |
| 4.3 defensivo | 1, 2 | 1, 1 | −4, −4, −4 | −5, −5 |
| 4.4 competidor | 1, 2, 3 | 5, 5, 5 | −1, −2 | −5, −5, −5 |

**D6: recetas para obtener un total exacto de EFI o EFE.** La MIE no tiene campos propios: usa los totales de EFI y EFE. Para lograr un total exacto, rellene las cuatro filas del estado limpio en este orden (fila 1 y 2 son fortalezas u oportunidades; fila 3 y 4 son debilidades o amenazas), escribiendo "Peso" y "Clasificación" en cada una:

| Total buscado | Matriz | Fila 1 | Fila 2 | Fila 3 | Fila 4 |
|---|---|---|---|---|---|
| 3.20 | EFI | 0.8 y 3 | 0.2 y 4 | 0 y 1 | 0 y 1 |
| 1.80 | EFI | 0.8 y 2 | 0.2 y 1 | 0 y 1 | 0 y 1 |
| 1.99 | EFI | 0.99 y 2 | 0.01 y 1 | 0 y 1 | 0 y 1 |
| 2.00 | EFI | 1 y 2 | 0 y 1 | 0 y 1 | 0 y 1 |
| 2.99 | EFI | 0.99 y 3 | 0.01 y 2 | 0 y 1 | 0 y 1 |
| 3.00 | EFI | 1 y 3 | 0 y 1 | 0 y 1 | 0 y 1 |
| 1.995 | EFI | 0.995 y 2 | 0.005 y 1 | 0 y 1 | 0 y 1 |
| 3.50 | EFE | 0.5 y 4 | 0.5 y 3 | 0 y 1 | 0 y 1 |
| 1.50 | EFE | 0.5 y 2 | 0.5 y 1 | 0 y 1 | 0 y 1 |

**PH: prueba de humo** (se usa en los casos de despliegue), partiendo de un RD:

1. BCG con D1: los cuadrantes son A Estrella, B Interrogante, C Vaca lechera y D Perro, y salen "Total de ingresos: 1000.00. Total de utilidades: 200.00."
2. EFI con D2: sale "Total EFI: 2.45. Diagnóstico: Posición interna débil."
3. EFE con D3: sale "Total EFE: 2.90. Diagnóstico: La organización aprovecha oportunidades y evita amenazas por encima del promedio."
4. MIE: sale celda V, "Retener y mantener".
5. Recargar con F5: los datos y resultados siguen ahí.
6. Con EFI activo, pulsar "Exportar a Excel": se descarga `Mtx-EFI.xlsx` y se abre con "Total EFI" 2.45.

### 2. Bloque 1: pruebas de Elaboration I implementadas (CP-01 a CP-15)

| N.º | Origen | Precondición | Pasos | Resultado esperado | ¿Pasó? |
|---|---|---|---|---|---|
| CP-01 | Prueba 1.1 (BCG) | RD. BCG visible. | 1. Pulse "+ Agregar división" dos veces (4 filas).<br>2. Escriba los datos D1.<br>3. Observe los resultados y el gráfico.<br>4. En "Tamaño de la burbuja según" elija "% de utilidades". | Sin recuadro rojo. Resultados: A Estrella, 50.00 % de ingresos y 50.00 % de utilidades; B Interrogante, 30.00 % y 15.00 %; C Vaca lechera, 15.00 % y 30.00 %; D Perro, 5.00 % y 5.00 %. Texto "Total de ingresos: 1000.00. Total de utilidades: 200.00." Gráfico: A (verde) en el cuadrante superior izquierdo "Estrella", B (amarillo) arriba a la derecha "Interrogante", C (azul) abajo a la izquierda "Vaca lechera", D (rojo) abajo a la derecha "Perro"; con % de ingresos las burbujas van de mayor a menor A, B, C, D. Con % de utilidades la leyenda dice "Tamaño de la burbuja: % de utilidades" y el orden es A, C, B, D (C es mayor que B). | ☐ Sí<br>☐ No |
| CP-02 | Prueba 2.1 (EFI) | RD. | 1. Vaya a EFI.<br>2. Pulse "+ Agregar fortaleza" y "+ Agregar debilidad" una vez cada uno (3 y 3).<br>3. Escriba los datos D2. | Sin recuadro rojo ni ámbar. Suma de pesos 1.00. Ponderados: F1 0.80, F2 0.60, F3 0.30, D1 0.25, D2 0.40, D3 0.10. Fila de total con 1.00 en Peso y 2.45 en Ponderado. Texto "Total EFI: 2.45. Diagnóstico: Posición interna débil." Sin gráfico. | ☐ Sí<br>☐ No |
| CP-03 | Prueba 2.2 (EFE) | RD. | 1. Vaya a EFE.<br>2. Pulse "+ Agregar oportunidad" y "+ Agregar amenaza" una vez cada uno (3 y 3).<br>3. Escriba los datos D3. | Sin recuadro rojo ni ámbar. Suma de pesos 1.00. Ponderados: O1 1.00, O2 0.60, O3 0.20, A1 0.75, A2 0.30, A3 0.05. Total 2.90. Texto "Total EFE: 2.90. Diagnóstico: La organización aprovecha oportunidades y evita amenazas por encima del promedio." Sin gráfico. | ☐ Sí<br>☐ No |
| CP-04 | Prueba 2.3 (EFI, pesos que no suman 1) | Datos de CP-02 cargados en EFI. | 1. En EFI, cambie el peso de D3 de 0.10 a 0.05.<br>2. Observe.<br>3. Vuelva a escribir 0.10. | Con 0.05: recuadro rojo con "La suma de los pesos es 0.95 y debe ser 1.00.", desaparecen la tabla de resultados, el total y el diagnóstico, y en su lugar dice "Complete o corrija los datos para ver el resultado." Con 0.10: el error desaparece y vuelve "Total EFI: 2.45. Diagnóstico: Posición interna débil." | ☐ Sí<br>☐ No |
| CP-05 | Prueba 2.4 (tolerancia en pesos 0.6, 0.3, 0.1) | RD. | 1. Vaya a EFE.<br>2. Pulse ✕ en la segunda amenaza (quedan 3 filas: 2 oportunidades y 1 amenaza).<br>3. Escriba peso y clasificación: 0.6 y 4; 0.3 y 3; 0.1 y 2. | Sin recuadro rojo (la suma 0.6 + 0.3 + 0.1 se acepta como 1). Suma de pesos 1.00. Ponderados 2.40, 0.90 y 0.20. Texto "Total EFE: 3.50. Diagnóstico: La organización aprovecha oportunidades y evita amenazas por encima del promedio." | ☐ Sí<br>☐ No |
| CP-06 | Prueba 3.1 (MPC) | RD. | 1. Vaya a MPC.<br>2. Pulse "+ Agregar factor" dos veces (4 factores) y "+ Agregar competidor" una vez (3 empresas).<br>3. Escriba los datos D4 (incluidos los nombres de factores y de empresas). | Sin recuadro rojo. Total: peso 1.00; Mi empresa 3.00; Competidor A 3.10; Competidor B 2.90. Ponderados de Mi empresa 0.90, 0.50, 1.00, 0.60; de A 1.20, 0.75, 0.75, 0.40; de B 0.60, 1.00, 0.50, 0.80. Texto "Mi empresa queda en la posición 2 de 3." Ranking: 1.º Competidor A 3.10, 2.º Mi empresa 3.00, 3.º Competidor B 2.90. Sin gráfico. | ☐ Sí<br>☐ No |
| CP-07 | Prueba 3.2 (MPC, pesos compartidos) | Datos de CP-06 cargados en MPC. | 1. Cambie los cuatro pesos a 0.10, 0.50, 0.20 y 0.20 (solo en la columna Peso). | Los tres totales se recalculan sin tocar nada más: Mi empresa 2.70, Competidor A 2.90, Competidor B 3.40. Texto "Mi empresa queda en la posición 3 de 3." Ranking: 1.º Competidor B 3.40, 2.º Competidor A 2.90, 3.º Mi empresa 2.70. | ☐ Sí<br>☐ No |
| CP-08 | Prueba 4.1 (PEYEA agresivo) | RD. | 1. Vaya a PEYEA.<br>2. Agregue filas hasta tener FF 4, FI 3, VC 4 y EE 5.<br>3. Escriba los valores de D5, fila 4.1. | Sin recuadro rojo ni ámbar. Promedios: FF 4.00, FI 4.00, VC -2.00, EE -3.00. Texto "X = VC + FI = 2.00. Y = EE + FF = 1.00. Vector: (2.00, 1.00)." y "Cuadrante: agresivo." Gráfico: flecha desde el origen hasta el punto (2.00, 1.00) en el cuadrante superior derecho "Agresivo". | ☐ Sí<br>☐ No |
| CP-09 | Prueba 4.2 (PEYEA conservador) | RD. | 1. En PEYEA, agregue o quite filas hasta tener FF 3, FI 2, VC 2 y EE 3.<br>2. Escriba los valores de D5, fila 4.2. | Promedios: FF 5.00, FI 1.50, VC -4.00, EE -2.00. "X = VC + FI = -2.50. Y = EE + FF = 3.00. Vector: (-2.50, 3.00)." "Cuadrante: conservador." Punto en el cuadrante superior izquierdo. | ☐ Sí<br>☐ No |
| CP-10 | Prueba 4.3 (PEYEA defensivo) | RD. | 1. En PEYEA, agregue o quite filas hasta tener FF 2, FI 2, VC 3 y EE 2.<br>2. Escriba los valores de D5, fila 4.3. | Promedios: FF 1.50, FI 1.00, VC -4.00, EE -5.00. "X = VC + FI = -3.00. Y = EE + FF = -3.50. Vector: (-3.00, -3.50)." "Cuadrante: defensivo." Punto en el cuadrante inferior izquierdo. | ☐ Sí<br>☐ No |
| CP-11 | Prueba 4.4 (PEYEA competitivo, versión corregida) | RD. | 1. En PEYEA, agregue o quite filas hasta tener FF 3, FI 3, VC 2 y EE 3.<br>2. Escriba los valores de D5, fila 4.4. | Promedios: FF 2.00, FI 5.00, VC -1.50, EE -5.00. "X = VC + FI = 3.50. Y = EE + FF = -3.00. Vector: (3.50, -3.00)." "Cuadrante: competitivo." Punto en el cuadrante inferior derecho. | ☐ Sí<br>☐ No |
| CP-12 | Prueba 5.1 (MIE con los totales de 2.1 y 2.2) | EFI con D2 y EFE con D3 cargados (CP-02 y CP-03). | 1. Pulse "MIE". | Sin recuadro rojo. Datos: "Total EFI" 2.45 (promedio), "Total EFE" 2.90 (promedio), "Celda" V, "Zona" Retener y mantener. Texto "Celda V: retener y mantener." Gráfico: cuadrícula de nueve celdas con la celda V (centro, amarilla) resaltada y un círculo "Ud." en ella. | ☐ Sí<br>☐ No |
| CP-13 | Prueba 5.2 (MIE esquina de crecimiento) | RD. | 1. En EFI escriba la receta D6 de 3.20.<br>2. En EFE escriba la receta D6 de 3.50.<br>3. Pulse "MIE". | Total EFI 3.20 (fuerte), Total EFE 3.50 (fuerte), celda I, zona "Crecer y construir". Celda I (arriba a la izquierda, verde) resaltada. | ☐ Sí<br>☐ No |
| CP-14 | Prueba 5.3 (MIE esquina de cosecha) | RD. | 1. En EFI escriba la receta D6 de 1.80.<br>2. En EFE escriba la receta D6 de 1.50.<br>3. Pulse "MIE". | Total EFI 1.80 (débil), Total EFE 1.50 (débil), celda IX, zona "Cosechar o desinvertir". Celda IX (abajo a la derecha, roja) resaltada. | ☐ Sí<br>☐ No |
| CP-15 | Prueba 5.4 (MIE en los límites de rango) | RD. En EFE la receta de 3.50 escrita. | 1. Repita cuatro veces: en EFI escriba la receta D6 de 1.99, luego 2.00, luego 2.99 y luego 3.00.<br>2. Después de cada una, pulse "MIE" y anote celda y zona. | 1.99: "(débil)", celda III, "Retener y mantener". 2.00: "(promedio)", celda II, "Crecer y construir". 2.99: "(promedio)", celda II, "Crecer y construir". 3.00: "(fuerte)", celda I, "Crecer y construir". En los cuatro, Total EFE 3.50 (fuerte). | ☐ Sí<br>☐ No |

### 3. Bloque 2: criterios provisionales implementados en Construction II (CP-16 a CP-30)

En estos casos el sistema debe aplicar el criterio documentado en la sección 4 de Construction II y mostrar el aviso correspondiente. Los avisos ámbar dicen que la regla está pendiente de confirmar con el curso: es el comportamiento esperado.

| N.º | Origen | Precondición | Pasos | Resultado esperado | ¿Pasó? |
|---|---|---|---|---|---|
| CP-16 | EFI con total exactamente 2.5 | RD. | 1. Vaya a EFI.<br>2. Escriba peso y clasificación en las cuatro filas: 0.25 y 3; 0.25 y 3; 0.25 y 2; 0.25 y 2. | Sin recuadro rojo. Ponderados 0.75, 0.75, 0.50, 0.50. "Total EFI: 2.50. Diagnóstico: Posición interna fuerte." Recuadro ámbar: "El total es exactamente 2.5. La regla del curso para este caso está pendiente de confirmar." | ☐ Sí<br>☐ No |
| CP-17 | EFE con total exactamente 2.5 | RD. | 1. Vaya a EFE.<br>2. Escriba peso y clasificación en las cuatro filas: 0.25 y 3; 0.25 y 3; 0.25 y 2; 0.25 y 2. | "Total EFE: 2.50. Diagnóstico: La organización aprovecha oportunidades y evita amenazas por encima del promedio." Recuadro ámbar con el mismo texto que en CP-16. | ☐ Sí<br>☐ No |
| CP-18 | BCG con valor exactamente en el umbral | RD. | 1. En BCG, deje los nombres vacíos y escriba: fila 1 con 100, 20, 1, 10; fila 2 con 100, 20, 0.5, 5.<br>2. En la fila 1, cambie a participación 0.99 y crecimiento 10.<br>3. Cambie a participación 1 y crecimiento 9.99.<br>4. Cambie a participación 1.01 y crecimiento 10.01. | Paso 1: "División 1" Estrella y "División 2" Perro, cada una con 50.00 % y 50.00 %; recuadro ámbar "Alguna división está exactamente en un umbral (participación relativa 1.0 o crecimiento 10 %). Su cuadrante depende de la convención del curso, que está pendiente de confirmar." Paso 2: División 1 Interrogante, con aviso. Paso 3: División 1 Vaca lechera, con aviso. Paso 4: División 1 Estrella, sin aviso. | ☐ Sí<br>☐ No |
| CP-19 | BCG con suma de utilidades cero | RD. | 1. En BCG, fila 1 con 100, 10, 1.5, 15 y fila 2 con 100, -10, 0.5, 5.<br>2. Cambie la utilidad de la fila 2 a -20. | Recuadro rojo con "La suma de las utilidades debe ser mayor que 0 para calcular su porcentaje." en ambos pasos. No hay tabla ni gráfico; en su lugar dice "Complete o corrija los datos para ver el resultado." | ☐ Sí<br>☐ No |
| CP-20 | BCG con una utilidad negativa y suma positiva | RD. | 1. En BCG, fila 1 con 100, 50, 1.5, 15 y fila 2 con 100, -10, 0.5, 5.<br>2. En "Tamaño de la burbuja según" elija "% de utilidades". | Sin recuadro rojo. División 1 Estrella con 50.00 % de ingresos y 125.00 % de utilidades; División 2 Perro con 50.00 % y -25.00 %. "Total de ingresos: 200.00. Total de utilidades: 40.00." En el gráfico, la burbuja de División 2 se ve con el tamaño mínimo (muy pequeña) y la de División 1 es grande. | ☐ Sí<br>☐ No |
| CP-21 | PEYEA con X = 0 y Y = 0 | RD. | 1. En PEYEA, con las dos filas de cada eje: FF 3 y 3; FI 3 y 3; VC -3 y -3; EE -3 y -3. | "X = VC + FI = 0.00. Y = EE + FF = 0.00. Vector: (0.00, 0.00)." "Cuadrante: agresivo." Recuadro ámbar "El vector queda sobre un eje. La asignación de cuadrante en ese caso está pendiente de confirmar con el curso." En el gráfico solo se ve el punto en el origen, sin flecha. | ☐ Sí<br>☐ No |
| CP-22 | PEYEA con X = 0 y Y negativo | RD. | 1. En PEYEA, con las dos filas de cada eje: FF 1 y 1; FI 3 y 3; VC -3 y -3; EE -3 y -3. | "X = VC + FI = 0.00. Y = EE + FF = -2.00. Vector: (0.00, -2.00)." "Cuadrante: competitivo." Recuadro ámbar igual que en CP-21. Flecha hacia abajo sobre el eje vertical. | ☐ Sí<br>☐ No |
| CP-23 | PEYEA con Y = 0 y X negativo | RD. | 1. En PEYEA, con las dos filas de cada eje: FF 3 y 3; FI 1 y 1; VC -4 y -4; EE -3 y -3. | "X = VC + FI = -3.00. Y = EE + FF = 0.00. Vector: (-3.00, 0.00)." "Cuadrante: conservador." Recuadro ámbar igual que en CP-21. Flecha hacia la izquierda sobre el eje horizontal. | ☐ Sí<br>☐ No |
| CP-24 | MIE con un total como 1.995 | RD. | 1. En EFI escriba la receta D6 de 1.995.<br>2. En EFE escriba la receta D6 de 3.50.<br>3. Observe EFI y luego pulse "MIE". | EFI: "Total EFI: 2.00. Diagnóstico: Posición interna débil." (la pantalla redondea a dos decimales, por eso el 1.995 se ve como 2.00 y los pesos 0.995 y 0.005 se ven como 0.99 y 0.01). MIE: "Total EFI" 2.00 (débil), "Total EFE" 3.50 (fuerte), celda III, "Retener y mantener". Lo que se comprueba es el criterio documentado: 1.995 es menor que 2.0, así que cuenta como débil. Anote en observaciones que la pantalla muestra 2.00 junto a "débil". | ☐ Sí<br>☐ No |
| CP-25 | MPC con empate | RD. | 1. Vaya a MPC.<br>2. Escriba pesos 0.5 y 0.5 en los dos factores.<br>3. Escriba 3 y 3 para Mi empresa y 3 y 3 para Competidor 1. | Totales 3.00 y 3.00. "Mi empresa queda en la posición 1 de 2." En el ranking, "Mi empresa" y "Competidor 1" aparecen ambas con posición 1 y total 3.00. | ☐ Sí<br>☐ No |
| CP-26 | MPC sin competidores | Datos de CP-25 cargados. | 1. Pulse ✕ junto a "Competidor 1" (primera fila de la tabla).<br>2. Busque un ✕ junto a "Mi empresa". | Recuadro rojo con "Ingrese mi empresa y al menos un competidor." y sin tabla de resultados ("Complete o corrija los datos para ver el resultado."). No existe ✕ junto a "Mi empresa". | ☐ Sí<br>☐ No |
| CP-27 | EFI sin restricción de clasificación por tipo de factor | RD. | 1. En EFI escriba peso y clasificación: fortalezas 0.4 y 1, 0.1 y 2; debilidades 0.3 y 1, 0.2 y 2. | Sin recuadro rojo (una fortaleza con clasificación 1 se acepta). Ponderados 0.40, 0.20, 0.30, 0.40. "Total EFI: 1.30. Diagnóstico: Posición interna débil." | ☐ Sí<br>☐ No |
| CP-28 | Matriz sin ningún dato no muestra errores | RD. | 1. Pulse uno por uno BCG, EFI, EFE, MPC, PEYEA y MIE, sin escribir nada.<br>2. En BCG, escriba solo 100 en Ingresos de la fila 1. | BCG, EFI, EFE, MPC y PEYEA: sin recuadro rojo y con el texto "Complete o corrija los datos para ver el resultado." MIE: recuadro rojo con "Complete la matriz EFI para ubicar la empresa en la MIE." y "Complete la matriz EFE para ubicar la empresa en la MIE." Al escribir el 100 en BCG aparece el recuadro rojo "Hay campos vacíos: complete todos los campos antes de calcular." | ☐ Sí<br>☐ No |
| CP-29 | Nombres opcionales | RD. | 1. En EFI escriba los datos de CP-27 sin escribir ningún nombre.<br>2. Escriba "Marca" como nombre de la primera fila. | Las filas de resultados se llaman "Factor 1", "Factor 2", "Factor 3" y "Factor 4" (sin recuadro rojo por falta de nombres). Al escribir el nombre, la primera fila pasa a llamarse "Marca". | ☐ Sí<br>☐ No |
| CP-30 | Coma decimal | RD. | 1. En EFI escriba pesos con coma: 0,20; 0,30; 0,25; 0,25.<br>2. Escriba clasificaciones 4, 3, 2 y 1. | Sin recuadro rojo. En la tabla de resultados los pesos salen con punto (0.20, 0.30, 0.25, 0.25). Ponderados 0.80, 0.90, 0.50, 0.25. "Total EFI: 2.45. Diagnóstico: Posición interna débil." En los campos se sigue viendo lo que se escribió (con coma). | ☐ Sí<br>☐ No |

### 4. Bloque 3: Gran Estrategia (CP-31)

| N.º | Origen | Precondición | Pasos | Resultado esperado | ¿Pasó? |
|---|---|---|---|---|---|
| CP-31 | GE pendiente (decisión del juez, Historia 6) | RD. Cualquier otra matriz activa. | 1. Pulse "GE".<br>2. Intente pulsar "Exportar a Excel".<br>3. Recargue con F5 (con GE activa).<br>4. Pulse otra matriz, por ejemplo "BCG". | Paso 1: aparece el mensaje "Módulo pendiente de definir con el curso: la Gran Estrategia (GE) todavía no tiene definidos el origen de sus dos ejes, su escala ni su punto de corte (Historia 6). Por ahora esta sección no calcula ni dibuja nada." No hay formulario, ni tabla, ni gráfico, ni número, ni cuadrante, ni recuadro rojo. Paso 2: el botón "Exportar a Excel" está deshabilitado (atenuado) y no descarga nada. Paso 3: tras recargar sigue en GE con el mismo mensaje y el botón deshabilitado. Paso 4: el botón "Exportar a Excel" vuelve a estar habilitado. | ☐ Sí<br>☐ No |

### 5. Bloque 4: navegación, persistencia y exportación (CP-32 a CP-46)

| N.º | Origen | Precondición | Pasos | Resultado esperado | ¿Pasó? |
|---|---|---|---|---|---|
| CP-32 | Navegación: estado inicial | RD. | 1. Observe la página recién cargada. | Hay siete botones: BCG, EFI, EFE, MPC, PEYEA, MIE y GE. El botón BCG está resaltado (fondo azul, texto blanco) y solo se ve la sección BCG con 2 filas. "Exportar a Excel" está habilitado. | ☐ Sí<br>☐ No |
| CP-33 | Navegación: un botón por matriz | RD. | 1. Pulse en orden BCG, EFI, EFE, MPC, PEYEA, MIE, GE y otra vez BCG.<br>2. Después de cada clic, observe el título de la sección y el botón resaltado. | Después de cada clic solo se ve la sección elegida, con su título (BCG, EFI, etc.), y solo ese botón aparece resaltado. Ninguna otra sección se ve. | ☐ Sí<br>☐ No |
| CP-34 | Navegación: no se pierden datos | RD. | 1. En BCG escriba 100 en Ingresos de la fila 1.<br>2. Pulse EFI y escriba 0.5 en el peso de la primera fila.<br>3. Vuelva a BCG y luego a EFI. | En BCG sigue el 100 y en EFI sigue el 0.5. | ☐ Sí<br>☐ No |
| CP-35 | Reutilización: la MIE sigue a EFI y EFE | EFI con D2 y EFE con D3 cargados; MIE mostrada con celda V (CP-12). | 1. Vaya a EFI y cambie la clasificación de F1 de 4 a 1.<br>2. Pulse "MIE".<br>3. Vuelva a EFI, devuelva la clasificación de F1 a 4 y pulse "MIE". | Paso 2: "Total EFI" 1.85 (débil), "Total EFE" 2.90 (promedio), celda VI, zona "Cosechar o desinvertir". Paso 3: vuelve a 2.45 (promedio), celda V, "Retener y mantener". | ☐ Sí<br>☐ No |
| CP-36 | Persistencia: recargar conserva datos y resultados | RD. | 1. Escriba los datos D1 en BCG, D2 en EFI (3 y 3 filas), D3 en EFE (3 y 3 filas) y D4 en MPC.<br>2. Deje EFI como matriz activa.<br>3. Pulse F5.<br>4. Revise EFI, BCG, EFE, MPC y MIE. | Después de F5 la matriz activa sigue siendo EFI, con los mismos datos y "Total EFI: 2.45. Diagnóstico: Posición interna débil." Al pulsar los demás botones, BCG, EFE y MPC conservan sus datos y sus resultados (los mismos de CP-01, CP-03 y CP-06) y MIE muestra celda V. | ☐ Sí<br>☐ No |
| CP-37 | Persistencia: datos incompletos | RD. | 1. En BCG escriba 100 en Ingresos de la fila 1 y nada más.<br>2. Pulse F5. | Tras recargar, el 100 sigue en su campo y aparece el recuadro rojo "Hay campos vacíos: complete todos los campos antes de calcular." | ☐ Sí<br>☐ No |
| CP-38 | Persistencia: cerrar la pestaña y volver | RD. | 1. Escriba en PEYEA los datos de la fila 4.1 de D5 y deje PEYEA activa.<br>2. Cierre la pestaña (y si puede, todo el navegador).<br>3. Vuelva a abrir `index.html` con doble clic. | Se abre en PEYEA (no en BCG) con los mismos valores y los resultados de CP-08: "Vector: (2.00, 1.00)." y "Cuadrante: agresivo." | ☐ Sí<br>☐ No |
| CP-39 | Persistencia: estado guardado dañado | Datos guardados de cualquier caso. | 1. Pulse F12, abra la Consola y escriba a mano `localStorage.setItem('mtx.estado', '{no es json')` y Enter.<br>2. Pulse F5.<br>3. Escriba un valor en BCG y pulse F5 otra vez. | Paso 2: la página abre en BCG con formularios vacíos, sin recuadro rojo ni mensaje de error en la página y sin errores en la consola. Paso 3: el valor escrito se conserva (la aplicación vuelve a guardar normalmente). | ☐ Sí<br>☐ No |
| CP-40 | Exportación EFI | EFI con D2 cargado y EFI activo. | 1. Pulse "Exportar a Excel".<br>2. Abra el archivo descargado con Excel, LibreOffice u otro programa de hojas de cálculo. | Se descarga `Mtx-EFI.xlsx` y se abre sin errores. Tiene dos hojas: "Datos" y "Resultados". Datos: encabezado Tipo, Factor, Peso, Clasificación y seis filas (Fortaleza F1 0.2 4, Fortaleza F2 0.15 4, Debilidad D1 0.25 1, Debilidad D2 0.2 2, Fortaleza F3 0.1 3, Debilidad D3 0.1 1, en el orden en que se crearon las filas). Resultados: encabezado Tipo, Factor, Peso, Clasificación, Ponderado; seis filas con ponderados 0.8, 0.6, 0.25, 0.4, 0.3, 0.1; una fila vacía; "Suma de pesos" 1; "Total EFI" 2.45; "Diagnóstico" Posición interna débil. Los números son celdas numéricas. | ☐ Sí<br>☐ No |
| CP-41 | Exportación BCG | BCG con D1 cargado y BCG activo. | 1. Pulse "Exportar a Excel".<br>2. Abra el archivo. | `Mtx-BCG.xlsx` con hojas "Datos" y "Resultados". Datos: encabezado División, Ingresos, Utilidades, Participación relativa, Crecimiento del mercado (%) y las filas A, B, C, D con los números de D1. Resultados: encabezado División, Cuadrante, % de ingresos, % de utilidades; A Estrella 50 50; B Interrogante 30 15; C Vaca lechera 15 30; D Perro 5 5; una fila vacía; "Total ingresos" 1000; "Total utilidades" 200. | ☐ Sí<br>☐ No |
| CP-42 | Exportación EFE | EFE con D3 cargado y EFE activo. | 1. Pulse "Exportar a Excel".<br>2. Abra el archivo. | `Mtx-EFE.xlsx` con hojas "Datos" y "Resultados", con la misma estructura que CP-40. En Resultados: ponderados 1, 0.6, 0.75, 0.3, 0.2, 0.05; "Suma de pesos" 1; "Total EFE" 2.9; "Diagnóstico" La organización aprovecha oportunidades y evita amenazas por encima del promedio. | ☐ Sí<br>☐ No |
| CP-43 | Exportación MPC | MPC con D4 cargado y MPC activo. | 1. Pulse "Exportar a Excel".<br>2. Abra el archivo. | `Mtx-MPC.xlsx`. Datos: encabezado Factor crítico, Peso, Mi empresa, Competidor A, Competidor B y cuatro filas con pesos y clasificaciones de D4. Resultados: encabezado con "(ponderado)" en cada empresa, cuatro filas de ponderados, fila "Total" con 1, 3, 3.1 y 2.9, una fila vacía y el ranking (Empresa, Total, Posición): Competidor A 3.1 1; Mi empresa 3 2; Competidor B 2.9 3. | ☐ Sí<br>☐ No |
| CP-44 | Exportación PEYEA | PEYEA con la fila 4.1 de D5 cargada y PEYEA activo. | 1. Pulse "Exportar a Excel".<br>2. Abra el archivo. | `Mtx-PEYEA.xlsx`. Datos: encabezado Eje, Factor, Valor y 16 filas (4 de Fuerza financiera (FF), 3 de Fuerza de la industria (FI), 4 de Ventaja competitiva (VC) y 5 de Estabilidad del entorno (EE)) con los valores de D5. Resultados: promedios 4, 4, -2, -3; una fila vacía; "X (VC + FI)" 2; "Y (EE + FF)" 1; "Cuadrante" Agresivo. | ☐ Sí<br>☐ No |
| CP-45 | Exportación MIE | EFI con D2 y EFE con D3 cargados; MIE activa. | 1. Pulse "Exportar a Excel".<br>2. Abra el archivo. | `Mtx-MIE.xlsx`. Datos: "Total EFI" 2.45 y "Total EFE" 2.9. Resultados: "Nivel EFI" Promedio, "Nivel EFE" Promedio, "Celda" V, "Zona" Retener y mantener. | ☐ Sí<br>☐ No |
| CP-46 | Exportación sin datos válidos | RD. | 1. Con BCG vacío, pulse "Exportar a Excel".<br>2. Vaya a EFI, escriba los datos de D2 (3 y 3 filas) y ponga 0.05 en el peso de D3; pulse "Exportar a Excel".<br>3. Devuelva el peso a 0.10 y pulse "Exportar a Excel". | Paso 1: no se descarga ningún archivo y aparece el recuadro rojo "Complete los datos antes de exportar." Paso 2: no se descarga ningún archivo y aparece "La suma de los pesos es 0.95 y debe ser 1.00." Paso 3: se descarga `Mtx-EFI.xlsx` y el recuadro rojo desaparece. | ☐ Sí<br>☐ No |

### 6. Bloque 5: despliegue de la Historia 7 (CP-47 a CP-55)

Lista de comprobación de despliegue (LD), que se aplica en todos los casos de este bloque:

- **LD-1:** al abrir, no aparece ninguna ventana de advertencia de macros, de seguridad de Windows (por ejemplo SmartScreen o "Windows protegió su PC") ni solicitud de permisos del navegador (ubicación, notificaciones, cámara, micrófono ni almacenamiento).
- **LD-2:** se ve la página "Mtx" con los siete botones y la sección BCG.
- **LD-3:** con F12 y la pestaña "Consola", después de cargar y después de la prueba de humo no hay mensajes de error (en rojo). Los avisos amarillos o mensajes de extensiones del navegador no cuentan, pero anótelos.
- **LD-4:** con F12 y la pestaña "Red" (Network), tras recargar con F5 solo aparece el propio archivo `index.html`, sin ninguna solicitud a direcciones `http://` o `https://` ni a ningún dominio. Si el navegador pide un ícono (`favicon.ico`), anótelo.
- **LD-5:** la prueba de humo PH da los resultados esperados en cada paso.

| N.º | Origen | Precondición | Pasos | Resultado esperado | ¿Pasó? |
|---|---|---|---|---|---|
| CP-47 | Historia 7: doble clic en Windows con Chrome | Windows con Chrome. Copia local de `index.html` (no descargada de internet). | 1. Haga doble clic en `index.html` con Chrome como navegador predeterminado (o clic derecho, "Abrir con", Chrome).<br>2. Aplique LD-1 a LD-5. | Se cumplen LD-1 a LD-5 en Chrome. | ☐ Sí<br>☐ No |
| CP-48 | Historia 7: Edge | Windows con Edge. Misma copia local. | 1. Abra `index.html` con Edge.<br>2. Aplique LD-1 a LD-5.<br>3. Compruebe que los datos escritos en Chrome no aparecen (cada navegador guarda por separado). | Se cumplen LD-1 a LD-5 en Edge. En Edge se empieza con un estado limpio, lo cual es esperado. | ☐ Sí<br>☐ No |
| CP-49 | Historia 7: Firefox | Windows con Firefox. Misma copia local. | 1. Abra `index.html` con Firefox.<br>2. Aplique LD-1 a LD-5 (en Firefox la pestaña de la consola y la de red se llaman "Consola" y "Red").<br>3. Compruebe que los datos de otro navegador no aparecen. | Se cumplen LD-1 a LD-5 en Firefox. El estado empieza limpio, lo cual es esperado. | ☐ Sí<br>☐ No |
| CP-50 | Historia 7: archivo descargado de internet, Chrome | Copia de `index.html` descargada de internet (por ejemplo, desde el repositorio privado en GitHub con "Download raw file", o recibida por correo o WhatsApp y descargada). | 1. Clic derecho sobre el archivo, "Propiedades": compruebe que al pie aparece el aviso de seguridad "Este archivo proviene de otro equipo..." con la casilla "Desbloquear" (esa es la marca de la web). No la marque.<br>2. Ábralo con Chrome.<br>3. Aplique LD-1 a LD-5. | La marca de la web está presente y se cumplen LD-1 a LD-5 en Chrome sin desbloquear el archivo. | ☐ Sí<br>☐ No |
| CP-51 | Historia 7: archivo descargado de internet, Edge | La misma copia descargada, con la casilla "Desbloquear" sin marcar. | 1. Ábrala con Edge.<br>2. Aplique LD-1 a LD-5. | Se cumplen LD-1 a LD-5 en Edge. | ☐ Sí<br>☐ No |
| CP-52 | Historia 7: archivo descargado de internet, Firefox | La misma copia descargada, con la casilla "Desbloquear" sin marcar. | 1. Ábrala con Firefox.<br>2. Aplique LD-1 a LD-5. | Se cumplen LD-1 a LD-5 en Firefox. | ☐ Sí<br>☐ No |
| CP-53 | Historia 7: sin conexión a internet | Copia local. Desconecte la red (modo avión, o desactive Wi-Fi y Ethernet). | 1. Con la red desconectada, abra `index.html`.<br>2. Ejecute la prueba de humo PH completa, incluida la exportación.<br>3. Aplique LD-3 y LD-4. | Todo funciona igual que con conexión, incluido el paso 6 de PH (se descarga el .xlsx). Ningún error de consola por recursos no encontrados. | ☐ Sí<br>☐ No |
| CP-54 | Historia 7: equipo sin Office ni Access | Equipo o laboratorio sin Microsoft Office ni Access instalados (si no hay uno disponible, anótelo). | 1. Abra `index.html` con doble clic.<br>2. Ejecute PH.<br>3. Abra el `.xlsx` descargado con otro programa (por ejemplo LibreOffice, Google Sheets o Excel en línea). | La aplicación funciona sin pedir instalar nada. Los pasos 1 a 5 de PH dan lo esperado, y el archivo `Mtx-EFI.xlsx` se abre en el programa alternativo con "Total EFI" 2.45. | ☐ Sí<br>☐ No |
| CP-55 | Historia 7 e Inception: carpeta movida o en otra ubicación | Copia de la carpeta del proyecto. | 1. Copie la carpeta a cuatro lugares: el Escritorio, una memoria USB, una carpeta sincronizada con OneDrive o SharePoint y una ruta con espacios y acentos (por ejemplo `C:\Prueba de Matrices\Gestión`).<br>2. En cada una, abra `index.html` con doble clic y ejecute PH pasos 1 a 5.<br>3. Anote si los datos guardados en una copia aparecen o no en otra. | En las cuatro ubicaciones la aplicación abre y funciona sin ninguna configuración ni cambio de rutas. Lo que ocurre con los datos guardados entre copias depende del navegador: anótelo. | ☐ Sí<br>☐ No |

### 7. Bloque 6: validación y robustez (CP-56 a CP-60), agregado

No estaba en la lista pedida. Son funciones ya implementadas que los bloques anteriores no ejercitan de forma directa.

| N.º | Origen | Precondición | Pasos | Resultado esperado | ¿Pasó? |
|---|---|---|---|---|---|
| CP-56 | PEYEA rechaza el 0 y valores fuera de rango | RD. | 1. En PEYEA escriba en la primera fila: FF 0, FI 7, VC 0, EE -7.<br>2. En la segunda fila de cada eje escriba 3, 3, -3, -3. | Recuadro rojo con exactamente cuatro mensajes: "Fuerza financiera (FF), factor 1: el valor debe estar entre 1 y 6 (el 0 no es válido).", "Fuerza de la industria (FI), factor 1: el valor debe estar entre 1 y 6 (el 0 no es válido).", "Ventaja competitiva (VC), factor 1: el valor debe estar entre -6 y -1 (el 0 no es válido).", "Estabilidad del entorno (EE), factor 1: el valor debe estar entre -6 y -1 (el 0 no es válido)." No hay resultados ni gráfico. | ☐ Sí<br>☐ No |
| CP-57 | EFI rechaza clasificaciones y pesos inválidos | RD. | 1. En EFI escriba el nombre F1 en la primera fila y estos peso y clasificación: fila 1 0.5 y 5; fila 2 1.2 y 2.5; fila 3 abc y 0; fila 4 0.1 y 2. | Recuadro rojo con cinco mensajes: "Factor "F1": la clasificación debe ser un número entero de 1 a 4.", "Factor 2: la clasificación debe ser un número entero de 1 a 4.", "Factor 3: la clasificación debe ser un número entero de 1 a 4.", "Factor 2: el peso debe ser un número entre 0 y 1." y "Factor 3: el peso debe ser un número entre 0 y 1." No aparece el mensaje de suma de pesos ni resultados. | ☐ Sí<br>☐ No |
| CP-58 | Los nombres se muestran como texto, no como código | RD. | 1. En EFI escriba como nombre de la primera fila `<b>Marca</b>` y los datos de CP-30 en peso y clasificación. | En la tabla de resultados la fila aparece con el texto literal `<b>Marca</b>` (con los símbolos visibles y sin negrita). No se rompe la página ni aparecen errores en la consola. | ☐ Sí<br>☐ No |
| CP-59 | Agregar y quitar filas mantiene las clasificaciones alineadas (MPC) | RD. | 1. En MPC pulse "+ Agregar factor" una vez (3 factores).<br>2. Escriba pesos 0.5, 0.3 y 0.2; Mi empresa 4, 3, 2; Competidor 1 con 2, 2, 2.<br>3. Pulse ✕ junto al segundo factor.<br>4. Cambie el peso del último factor a 0.5. | Paso 2: Totales 3.30 (Mi empresa) y 2.00 (Competidor 1); "Mi empresa queda en la posición 1 de 2." Paso 3: recuadro rojo "La suma de los pesos es 0.70 y debe ser 1.00." y sin resultados; las clasificaciones que quedan son las del primer y tercer factor (Mi empresa 4 y 2; Competidor 1 con 2 y 2). Paso 4: totales 3.00 y 2.00; posición 1 de 2. | ☐ Sí<br>☐ No |
| CP-60 | MIE indica qué matriz completar o corregir | RD. | 1. Pulse "MIE" con EFI y EFE vacíos.<br>2. Escriba los datos D2 en EFI (3 y 3 filas), con EFE aún vacío; pulse "MIE".<br>3. Escriba los datos D3 en EFE (3 y 3 filas) y ponga 0.05 en el peso de D3 en EFI; pulse "MIE".<br>4. Devuelva el peso a 0.10 y pulse "MIE". | Paso 1: dos mensajes rojos "Complete la matriz EFI para ubicar la empresa en la MIE." y "Complete la matriz EFE para ubicar la empresa en la MIE." Paso 2: un solo mensaje "Complete la matriz EFE para ubicar la empresa en la MIE." Paso 3: "Corrija la matriz EFI para ubicar la empresa en la MIE: La suma de los pesos es 0.95 y debe ser 1.00." En los pasos 1 a 3 no hay gráfico. Paso 4: celda V, "Retener y mantener". | ☐ Sí<br>☐ No |

### 8. Resumen de cobertura

| Bloque | Casos | Rango |
|---|---|---|
| 1. Pruebas de Elaboration I implementadas | 15 | CP-01 a CP-15 |
| 2. Criterios provisionales de Construction II | 15 | CP-16 a CP-30 |
| 3. Gran Estrategia (GE) | 1 | CP-31 |
| 4. Navegación (4), persistencia (4) y exportación (7) | 15 | CP-32 a CP-46 |
| 5. Despliegue de la Historia 7 | 9 | CP-47 a CP-55 |
| 6. Validación y robustez (agregado) | 5 | CP-56 a CP-60 |
| Total | 60 | CP-01 a CP-60 |

Elaboration I tiene 15 pruebas con lógica implementada (1.1, 2.1 a 2.4, 3.1, 3.2, 4.1 a 4.4 y 5.1 a 5.4), y las 15 están en el bloque 1. La prueba 6.1 (GE) y la 7.1 (uso sin instalación) se cubren en los bloques 3 y 5. No se escribió ningún caso para funcionalidad que no existe: no hay caso de GE con datos, de exportación de GE, de entrada manual de totales en la MIE ni de gráficos de EFI, EFE o MPC.

### Observaciones y puntos nuevos marcados [VERIFICAR] en esta fase

Observaciones al preparar el plan (no se cambió código):

1. La aplicación no tiene un botón para borrar datos (`Persistencia.limpiar` existe, pero no está conectado a la interfaz), así que reiniciar un caso exige usar la consola del navegador. [VERIFICAR] si conviene agregar ese botón.
2. Cuando un total cae entre 1.995 y 2.00 (CP-24), la pantalla muestra 2.00 pero el sistema lo clasifica como débil, porque redondea solo al mostrar. Es coherente con el criterio documentado, pero puede confundir a un estudiante. [VERIFICAR] si los totales deben mostrarse con más decimales cuando están cerca de un umbral.
3. Con una utilidad negativa en una división, el porcentaje de utilidades puede pasar de 100 % o ser negativo (CP-20). Es la consecuencia aritmética del criterio provisional del BCG, no un error de cálculo. [VERIFICAR] junto con el punto 2 de Construction II.
4. Como la MIE no tiene campos propios, las pruebas 5.2, 5.3 y 5.4 necesitan las recetas de la sección D6 (pesos con ceros) para lograr totales exactos. Esto es consecuencia de que Elaboration II dejó abierta la entrada manual de totales.

Puntos [VERIFICAR] nuevos:

1. Alcance del criterio de red (LD-4): si el navegador pide `favicon.ico` para `file://`, hay que decidir si eso cuenta como solicitud de red. Se propone que no, siempre que no sea a un dominio externo.
2. Datos guardados entre copias del archivo en distintas carpetas (CP-55): depende del navegador y no está definido cuál es el comportamiento deseado.
3. Programa de hojas de cálculo con el que se valida el `.xlsx` (CP-40 a CP-45, CP-54): el plan pide "Excel u otro". Falta decidir si el curso exige compatibilidad con Excel específicamente.
4. Versiones mínimas de navegadores: el plan usa las versiones actuales de Chrome, Edge y Firefox. La lista de navegadores soportados de la Historia 7 sigue abierta.
5. Quién y con qué frecuencia ejecuta el plan, y cómo se registran los resultados y los fallos: hoy solo hay la columna "¿Pasó?" y el registro de ejecución.

## Transition

Objetivo de la fase: publicar la aplicación, verificarla en su dirección real, dejar material de apoyo para explicar el código, reunir en una sola lista lo que sigue abierto para llevarlo al profesor y dejar las preguntas de reflexión que pide VUP. Esta fase no cambió `index.html` ni `tests/`.

### 1. Configuración de despliegue

| Dato | Valor |
|---|---|
| URL de la aplicación | https://gerson-chumpitaz.github.io/mtx/ |
| Repositorio | https://github.com/gerson-chumpitaz/mtx, ahora **público** (antes era privado). |
| Origen de la publicación | Rama `master`, carpeta raíz (`/`). El archivo que se sirve en la raíz es `index.html`. |
| Tipo de publicación | Por rama (`build_type` = `legacy`): cada `git push` a `master` vuelve a publicar solo. |
| HTTPS | Forzado por GitHub (`https_enforced` = `true`). |

Pasos exactos que se siguieron, con la cuenta `gerson-chumpitaz` ya autenticada en `gh`:

1. Se revisó la sintaxis vigente con `gh repo edit --help`: cambiar la visibilidad exige `--visibility` junto con `--accept-visibility-change-consequences`.
2. Antes de cambiarla se comprobó qué se hace público: los cuatro archivos rastreados (`.gitignore`, `VUP.md`, `index.html` y `tests/elaboration1.test.js`) y los 12 commits. Ninguno contiene claves ni tokens. Los commits llevan como autor el correo personal `gersonechumpitazd@gmail.com`, que queda visible en el historial público.
3. Se hizo público el repositorio:

```bash
gh repo edit gerson-chumpitaz/mtx --visibility public --accept-visibility-change-consequences
```

4. Se comprobó en la documentación oficial (docs.github.com, REST API de Pages, "Create a GitHub Pages site") el endpoint vigente: `POST /repos/{owner}/{repo}/pages`, con el cuerpo `build_type` (`legacy` o `workflow`) y `source.branch` (obligatorio) y `source.path` (`/` o `/docs`, por defecto `/`). Una consulta previa al mismo endpoint respondió 404 porque el sitio aún no existía.
5. Se creó el sitio:

```bash
gh api --method POST repos/gerson-chumpitaz/mtx/pages -H "Accept: application/vnd.github+json" -f "build_type=legacy" -f "source[branch]=master" -f "source[path]=/"
```

   La respuesta trajo `html_url` = `https://gerson-chumpitaz.github.io/mtx/`.
6. Se esperó la publicación consultando cada 15 segundos hasta que el estado pasó de `building` a `built` (algo menos de un minuto):

```bash
gh api repos/gerson-chumpitaz/mtx/pages/builds/latest
```

7. Se comprobó que el archivo servido es idéntico al del repositorio: el SHA-256 de la URL y el de `index.html` es `19502baf90bfb6a934290fc35613463907c3c19b22aeae79b2a04ee94f2c4dc9` (1 020 715 bytes).

Para repetir o deshacer: un nuevo `git push origin master` publica de nuevo sin más pasos. Para desactivar el sitio: `gh api --method DELETE repos/gerson-chumpitaz/mtx/pages`. GitHub Pages sirve todo lo que hay en la raíz, así que `VUP.md` y `tests/elaboration1.test.js` también quedan accesibles públicamente en la misma dirección.

### 2. Resultado de la verificación en la URL real

Se abrió https://gerson-chumpitaz.github.io/mtx/ en el navegador integrado de la aplicación (Chromium) y se repitió una verificación básica.

| Comprobación | Resultado |
|---|---|
| La página carga | Sí: HTTP 200, HTTPS y contenido idéntico al de `index.html` del repositorio. |
| Las siete matrices son accesibles | Sí. Recorrido BCG, EFI, EFE, MPC, PEYEA, MIE, GE y otra vez BCG: en cada paso solo se ve la sección elegida y solo su botón queda resaltado. El botón de exportar se deshabilita únicamente en GE. |
| Prueba 1.1 del BCG | Coincide con Elaboration I: A Estrella 50.00 % y 50.00 %, B Interrogante 30.00 % y 15.00 %, C Vaca lechera 15.00 % y 30.00 %, D Perro 5.00 % y 5.00 %; "Total de ingresos: 1000.00. Total de utilidades: 200.00."; cuatro burbujas dibujadas. |
| Exportación a Excel | Sí: se generó `Mtx-BCG.xlsx` de 18 350 bytes con las hojas "Datos" y "Resultados", con los mismos valores de la prueba 1.1 (totales 1000 y 200). Se comprobó leyendo el archivo generado con SheetJS, no abriéndolo en Excel. |
| Persistencia | Tras recargar la URL, los datos de las cuatro divisiones (por ejemplo, Ingresos 500 en la fila 1) y los resultados siguen ahí. |
| Errores de consola | Ninguno. |
| Solicitudes de red | Solo la del propio documento (`GET https://gerson-chumpitaz.github.io/mtx/`, HTTP 200, una por carga). Ningún recurso externo ni CDN, y no hay enlaces ni scripts externos en la página. |
| Diferencias con abrir el archivo con `file://` | Ninguna de comportamiento, porque es el mismo archivo byte a byte. |

Qué no se verificó: la URL solo se probó en el navegador integrado (no en Chrome, Edge ni Firefox por separado ni en un teléfono), los datos se escribieron con eventos simulados y no con el teclado, y la exportación se validó leyendo el archivo generado, no abriéndolo en Excel. Nada apareció roto y no se tocó `index.html`.

Diferencias de entorno a tener presentes (no son fallos):

- Los datos guardados en la URL pública viven en el origen `https://gerson-chumpitaz.github.io`, separado de los que se guardan al abrir el archivo con `file://` y de los de otros navegadores.
- Ese origen lo comparten otros sitios de Pages de la misma cuenta. La clave que usa Mtx (`mtx.estado`) es específica, pero otro sitio del mismo origen podría leerla o pisarla.

### 3. Resumen del código generado

Este resumen es material de apoyo para poder explicar el código; no reemplaza que se lea. Los números de línea son de `index.html` en el commit `a73a27d` (el último que lo modificó, con Priorización de Iniciativas ya incluida; antes eran los del commit `45d963a`, con Radar Estratégico, y los del commit `f3e4464`, con Análisis Estructural) y cambiarán si el archivo se edita.

**Patrones de diseño**

- **Objetos de responsabilidad única.** Cada componente es un objeto literal (`const Validador = { ... }`) con métodos sobre un solo tema, tal como lo definía el diagrama de clases de Elaboration II. No hay clases con herencia ni instancias múltiples: cada uno existe una sola vez.
- **Orquestador único.** Solo la Vista llama a los otros cinco componentes; ninguno conoce a otro. Esto se parece al patrón mediador o controlador: reduce las dependencias cruzadas y hace que el orden de las llamadas se lea en un solo lugar. Las funciones auxiliares de PI que llaman al Validador y al MotorCalculo (`evaluarCasaPI`, `evaluarCronogramaPI`, `evaluarSeguimientoPI`, `evaluarExportacionPI` y `escribirCampoPI`) están en el bloque de la Vista y cuentan como parte de ella.
- **Funciones puras.** `Validador` y `MotorCalculo` reciben datos y devuelven resultados nuevos sin leer ni escribir en la pantalla. Por eso `tests/elaboration1.test.js` los prueba en Node sin navegador.
- **Una sola fuente de verdad.** Lo que el usuario escribió vive en la variable `estado`. Los resultados no se guardan: se recalculan cada vez que hacen falta, así que no pueden quedar desactualizados respecto de los datos. En PI hay además dos datos de pantalla que tampoco se guardan y por eso no están en `estado`: la pantalla activa con la actividad abierta (`estadoPantallaPI`, 3032) y el renglón elegido en cada ficha (`fichaElegidaPI`, 2923). De la pantalla del cronograma solo se guarda la iniciativa elegida, `iniciativaElegida`, dentro de `estado.datos.PI`.
- **Delegación de eventos y configuración por atributos.** Hay solo cuatro oyentes en `document` (`click`, `input`, `change` y `focusout`; el último lo usa solo PI, para devolver a una fecha de avance su valor guardado cuando el campo pierde el foco). Cada elemento de la página dice qué hace con atributos `data-accion` (por ejemplo `agregar`, `quitar`, `navegar`, `exportar` y, en PI, `pantallaPI`, `agregarActividad` o `abrirSeguimiento`) y `data-campo` (la ruta del dato, por ejemplo `divisiones.0.ingresos`, `matriz.0.1` en Análisis Estructural, `calificaciones.0` en Radar Estratégico o `iniciativas.0.actividades.1.duracion` en PI), de modo que no hay un oyente por campo.
- **Avisos como banderas en el resultado.** Los casos límite pendientes de confirmar salen del `MotorCalculo` como una propiedad (`enLimite`, `enEje`) y la Vista decide mostrar el aviso. El cálculo no sabe nada de la pantalla.
- **Persistencia defensiva.** Cada acceso a `localStorage` va dentro de `try/catch` y el estado guardado se revisa antes de usarse. Desde PI, además, toda escritura que hace la Vista pasa por una sola función, `guardarEstado` (3695), que deja en el encabezado el aviso "No se pudo guardar; exporte sus datos antes de cerrar" cuando `Persistencia.guardar` devuelve `false`. Y `piValido` (1778) revisa solo la forma de `datos.PI` (listas y tipos) y nunca los rangos, para que un valor inválido que el usuario escribió se conserve al recargar.
- **Estado por componente en lugar de estado por matriz.** En Radar Estratégico cada uno de los 14 componentes tiene su propio estado (vacío, incompleto, completo o inválido), que calcula `calcularRadar`. El módulo nunca es "inválido" como un todo: un error en un componente no frena el cálculo ni el gráfico de los otros trece.
- **Colocación de los números de puntaje en la primera posición libre.** `dibujarRadar` prueba hasta ocho posiciones alrededor de cada punto y toma la primera que no pise otro texto ni otro punto, empezando por los puntos más alejados del centro. Los anchos de texto son estimados (siete unidades por carácter) y no medidos, así que el resultado no depende de la tipografía. Si ninguna posición queda libre, el número no se dibuja.
- **Disposición en dos columnas con CSS.** Solo para RADAR: una cuadrícula (CSS Grid) con el formulario a la izquierda y un panel con errores y gráfico a la derecha, fijo con `position: sticky`, dentro de una consulta de medios de 75rem. Por debajo de ese ancho todo va en una sola columna. No interviene ningún JavaScript.
- **Evaluación por unidades independientes.** PI no tiene un resultado único: `evaluarPI` (2416) devuelve `{ casa, cronograma, seguimiento }` y cada unidad se evalúa sin depender de las otras (la Casa, el cronograma de la iniciativa elegida y el seguimiento de la actividad abierta). Un error en los avances de una actividad no frena el cronograma, ni uno del cronograma frena la Casa. El Validador entrega para cada mensaje, en `detalle`, su unidad y su posición (objetivo, iniciativa, actividad y avance), y cada evaluación se queda solo con los de su parte.
- **Dos puertas de validación.** Lo que el usuario escribe en PI entra por una de dos puertas, según el campo. `Validador.validarEntrada` (925) es la puerta de cuatro campos: el valor de un nivel de la escala, la duración de una actividad, la fecha de un avance y su % ejecutado. Si el valor no sirve, `escribirCampoPI` (2370) no lo escribe y el aviso sale junto a su zona. Todo lo demás se escribe tal como llega y lo revisa después `Validador.validar('PI', datos)`, que marca el error sin impedir que el dato quede guardado.
- **Acciones sobre los datos que no tocan la pantalla.** `accionPI` (2336), `accionCronogramaPI` (2465), `accionSeguimientoPI` (2582) y `limpiarFichaPI` (2927) modifican el objeto `datos.PI` que reciben y devuelven una palabra que dice qué ocurrió (`'agregado'`, `'maximo'`, `'quitado'`, `'cancelado'` y otras). La respuesta del cuadro de confirmación les llega como argumento (`confirmar`), así que las pruebas de Node no necesitan navegador. `confirmarAccion` (2329) es el único lugar que abre el cuadro del navegador.
- **Dos maneras de actualizar la pantalla de PI.** Cuando cambia la forma del formulario (se agrega o se quita una fila, se cambia de pantalla o de iniciativa) se dibuja de nuevo el formulario o la parte que cambió (`Vista.renderFormulario('PI')`, `reconstruirCronogramaPI`, `reconstruirSeguimientoPI`) y el foco vuelve al botón pulsado. Cuando solo cambia un valor escrito, las funciones `sincronizar...` (`sincronizarCasaPI`, `sincronizarFichasPI`, `sincronizarCronogramaPI`, `sincronizarSeguimientoPI` y `sincronizarPantallaPI`) reescriben textos y marcas sin crear ni quitar los campos del formulario, para que el cursor no se pierda mientras se escribe (`sincronizarCronogramaPI` y `sincronizarSeguimientoPI` reemplazan por completo su lista de errores, y la primera vuelve a pintar el diagrama).
- **Fechas sin `Date`.** PI convierte `AAAA-MM-DD` en días enteros contados desde `1970-01-01` (`aDiaNumero`, 616, y su inverso `deDiaNumero`, 634) y calcula con esos enteros, así que no depende de la zona horaria del navegador. Una fecha que no existe en el calendario da `null`. `aFechaPantallaPI` (658) corta el texto para mostrar `dd/mm/aaaa`.
- **Una sola decisión compartida.** El Validador y el MotorCalculo usan las mismas funciones para decidir si una actividad es completa, incompleta o inválida (`evaluarActividadPI`, 678) y en qué estado está un rango (`estadoRangoPI`, 691). Están declaradas en un bloque aparte (598 a 722), compartido por los dos, para que no puedan discrepar.
- **Cuadrícula con encabezados fijos y gráfico con desplazamiento.** La cuadrícula de cruces de la Casa va en un recuadro con desplazamiento (`.casa-rejilla`, con un alto máximo de 75 % de la altura de la ventana) y su fila de encabezados y su primera columna quedan fijas con `position: sticky`. El diagrama del cronograma se dibuja en píxeles fijos (28 por día) y el contenedor `grafico` de PI se desplaza en horizontal con `overflow-x: auto`.

No es una arquitectura MVC formal, pero se le parece: el modelo es el `estado` más los motores, la vista son las funciones que dibujan, y el controlador es `Vista.despacharEvento`.

**Cómo está organizado el archivo** (un solo `index.html`):

| Líneas aproximadas | Contenido |
|---|---|
| 7 a 132 | Estilos (`<style>`), mínimos y funcionales, con un bloque propio para la disposición de RADAR en dos columnas (la consulta de medios de la línea 42) y otros para PI (88 a 131): la cuadrícula de la Casa, las fichas, el cronograma, el subnav y el seguimiento. |
| 135 a 151 | Encabezado con el `<nav id="navegacion">` (diez botones: siete matrices, AE, RADAR y PI), el botón "Exportar a Excel" y el párrafo `aviso-guardado`, donde sale el aviso de que no se pudo guardar. |
| 153 a 236 | `<main>` con diez secciones `<section class="matriz">` (las siete del Módulo 1, la de Análisis Estructural, la de Radar Estratégico y la de Priorización de Iniciativas). Nueve llevan cuatro contenedores sueltos: `formulario`, `errores`, `resultados` y `grafico`; la de PI lleva además, antes del formulario, un párrafo de aviso para la exportación. La de RADAR lleva `formulario`, un `panel-radar` que agrupa `errores` y `grafico`, y `resultados`. |
| 238 a 268 | `<script id="sheetjs">`: la librería SheetJS 0.20.3 completa, sin modificar. |
| 270 a 3900 | `<script id="app">`: el código de la aplicación. |

Dentro del script de la aplicación, en este orden: constantes y funciones auxiliares (líneas 273 a 448); Validador (450 a 952); MotorCalculo (954 a 1306); MotorGraficos (1308 a 1733); Persistencia (1735 a 1886); Exportador (1888 a 1997); Vista con sus funciones auxiliares privadas (1999 a 3884); y la rutina de arranque `arrancar()` (3886 a 3899). Análisis Estructural, Radar Estratégico y Priorización de Iniciativas no tienen un bloque propio: sus piezas están repartidas en el lugar de cada componente. Las de AE llevan el sufijo `AE` (`erroresAE` y sus dos auxiliares en el Validador, `clasificarAE` y `calcularAE` en el MotorCalculo, `dibujarAE` en el MotorGraficos, `aeVacio` y `aeValido` en Persistencia, la rama `"AE"` en `hojasExportacion`, y `formularioAE`, `resultadosAE` y `hayCalificacionesAE` en la Vista). Las de RADAR llevan el sufijo `Radar` o el nombre `RADAR`: las constantes `ETAPAS_RADAR`, `TEXTOS_RADAR` (el título y las afirmaciones del profesor), `ESTRUCTURA_RADAR` (los 14 componentes con su rango de índices planos), `TOTAL_CARACTERISTICAS_RADAR` y `ESCALA_RADAR` entre las constantes; `calificacionRadarValida` y `erroresRadar` en el Validador; `calcularRadar` en el MotorCalculo; `dibujarRadar` en el MotorGraficos; `radarVacio` y `radarValido` en Persistencia; la rama `"RADAR"` en `hojasExportacion`; y `formularioRadar`, `resultadosRadar` y `hayCalificacionesRadar` en la Vista. Las de PI llevan casi siempre el sufijo `PI` (o los nombres `Casa`, `Cronograma` y `Seguimiento`) y están así: entre las constantes, `TOLERANCIA_EMPATE_PI` y `TOLERANCIA_PASA_DE_100_PI` (282 y 283); en el bloque del Validador, los ayudantes compartidos (598 a 722), `erroresCasa` (778), `erroresCronograma` (807), `erroresSeguimiento` (838), la rama `"PI"` de `validar` y el método `validarEntrada`; en el MotorCalculo, `calcularCasa` (1195), `calcularCronograma` (1244) y `calcularSeguimiento` (1289); en el MotorGraficos, `dibujarCronograma` (1647); en Persistencia, `piVacio` (1773), `piValido` (1778) e `iniciativaElegidaValida` (1798); en el Exportador, la rama `"PI"` de `hojasExportacion`, que delega en `hojasExportacionPI` (2721), declarada en el bloque de la Vista y no en el del Exportador. En el bloque de la Vista, PI ocupa cinco tramos con su propio rótulo, cada uno con el commit de la Construction II del Módulo 4 que lo escribió: la Casa (desde la línea 2299: `accionPI`, `escribirCampoPI`, `evaluarCasaPI` y `evaluarPI`), el cronograma (2420), el seguimiento (2536), el exportador (2661: `evaluarExportacionPI`, `apilarBloquesPI` y `hojasExportacionPI` y, sin rótulo propio, los ayudantes de la cuadrícula de la Casa, de `numeroCortoPI`, 2807, a `rejillaCasa`, 2870) y las fichas (2885). A continuación de las fichas, sin rótulo propio, vienen los formularios de las pantallas (`formularioCasa`, 2977; `formularioCronograma`, 3036; `formularioSeguimiento`, 3087; `formularioPI`, 3127) y `resultadosCasa` (3142). Más abajo, entre los ayudantes generales de la Vista, están `exportarPI` (3372), el cableado de la pantalla de PI (`sincronizar...`, `ejecutarAccion...` y `alEscribir...`, de 3388 a 3689) y `guardarEstado` (3695). La función auxiliar `obtenerPorRuta` (3182), que antes de PI estaba definida y no se usaba en ninguna parte, ahora la usan `despacharEvento` (3761) y `restaurarFechaAvancePI` (3681).

**Los seis componentes**

| Componente | Responsabilidad | Métodos |
|---|---|---|
| Vista | Dibuja formularios y resultados, escribe los errores y despacha los eventos del usuario. Es el único que llama a los demás. En AE no suma ningún método: `renderFormulario('AE')` usa `formularioAE` y `renderResultados('AE', resultado)` usa `resultadosAE`, que dibuja la tabla de ranking con el selector SÍ o NO y la hoja Validadas. En RADAR tampoco suma ningún método: `renderFormulario('RADAR')` usa `formularioRadar`, que dibuja las 56 calificaciones agrupadas por etapa y por componente, con el título y la afirmación del profesor, y `renderResultados('RADAR', resultado)` usa `resultadosRadar`, la tabla de los 14 componentes. En PI tampoco suma ningún método: `renderFormulario('PI')` usa `formularioPI`, que dibuja el subnav y las tres pantallas (Casa, Cronograma y Seguimiento), y `renderResultados('PI', resultado)` usa `resultadosCasa`, que dibuja los resultados de la Casa; el cronograma y el seguimiento se dibujan y se actualizan con funciones auxiliares (`formularioCronograma`, `sincronizarCronogramaPI`, `formularioSeguimiento` y `sincronizarSeguimientoPI`), y `despacharEvento` tiene una rama propia para PI. | `renderFormulario`, `renderResultados`, `mostrarErrores`, `despacharEvento` |
| Validador | Comprueba los datos antes de calcular: campos vacíos, rangos numéricos y pesos que suman 1. Devuelve `{ valido, errores }` y nunca lanza excepciones. En AE no suma ningún método: `validar('AE', datos)` usa `erroresAE` y revisa solo las celdas fuera de la diagonal. En RADAR tampoco suma ningún método público: `validar('RADAR', datos)` usa `erroresRadar`, no llama a `validarCamposVacios` (una característica sin calificar nunca es un error), revisa solo que cada calificación con valor sea un entero de 0 a 5 y devuelve además `indicesInvalidos`. En PI suma un método, `validarEntrada(campo, valor, contexto)`, que revisa el valor de un campo antes de escribirlo (la escala, la duración, la fecha de un avance y su % ejecutado) y devuelve `{ valido, mensaje }`. `validar('PI', datos)` tampoco llama a `validarCamposVacios` (un campo en blanco no es un error), llama a `erroresCasa`, `erroresCronograma` y `erroresSeguimiento`, y devuelve además `detalle`: un elemento por mensaje, con su unidad y su posición. | `validar`, `validarPesos`, `validarRango`, `validarCamposVacios`, `validarEntrada` |
| MotorCalculo | Aplica las fórmulas y clasificaciones de las siete matrices del Módulo 1, de Análisis Estructural (motricidad, dependencia, cortes, cuadrante y proyección), de Radar Estratégico (el estado y el promedio de cada uno de sus 14 componentes) y de Priorización de Iniciativas: `calcularCasa` (pesos, filas 108 a 110, suma bruta, posición y orden de prioridad), `calcularCronograma` (las columnas por día, el fin y la barra de cada actividad y el resumen) y `calcularSeguimiento` (el acumulado y el restante de cada avance). GE no está implementada. | `calcularBCG`, `calcularEFI`, `calcularEFE`, `calcularMPC`, `calcularPEYEA`, `ubicarMIE`, `ubicarGE`, `calcularAE`, `calcularRadar`, `calcularCasa`, `calcularCronograma`, `calcularSeguimiento` |
| MotorGraficos | Dibuja los gráficos en SVG dentro del contenedor `grafico` de la matriz. `dibujarAE` traza el plano de AE en un recuadro cuadrado, con los cuatro cuadrantes, las líneas de corte, la diagonal de igualdad y la línea de proyección de cada punto. `dibujarRadar` traza el radar de 14 puntas, con el eje fijo de 0 a 5, cinco anillos, un rótulo por punta, un punto por componente completo y su número de puntaje, que se coloca en la primera de ocho posiciones libres. `dibujarCronograma` traza el diagrama de Gantt del cronograma de la iniciativa elegida: una columna por día, una fila por actividad con su barra y su rótulo, una cabecera de cinco filas (el resumen, los años, los meses, el día de la semana y el número del día) y el código y el número de los domingos en rojo. Con un rango no válido deja el contenedor vacío. | `dibujarBCG`, `dibujarPEYEA`, `dibujarMIE`, `dibujarGE`, `dibujarAE`, `dibujarRadar`, `dibujarCronograma` |
| Persistencia | Guarda y recupera el estado en `localStorage` con la clave `mtx.estado`. Si un estado guardado antes de AE no trae `datos.AE` (o lo trae dañado), `cargar` lo completa con AE vacío sin cambiar la versión del formato. Igual con RADAR: si no trae `datos.RADAR` (o lo trae dañado, se comprueba con `radarValido`), lo completa con `radarVacio`, 56 `null`. Con PI, `cargar` completa `datos.PI` con `piVacio` si falta o está dañado (se comprueba con `piValido`, que revisa solo la forma) y pasa `iniciativaElegida` a `null` si ya no apunta a una iniciativa con descripción (`iniciativaElegidaValida`). | `guardar`, `cargar`, `limpiar` |
| Exportador | Arma un libro de Excel con SheetJS (hojas "Datos" y "Resultados") y dispara la descarga. Tiene una rama para AE, otra para RADAR y otra para PI. La de PI recibe como resultado la evaluación completa del módulo que arma la Vista con `evaluarExportacionPI` y delega en `hojasExportacionPI`: la hoja "Datos" apila hasta siete bloques con todo lo escrito y la hoja "Resultados" hasta ocho con lo que el módulo calcula. | `exportarXLSX` |

**Cómo se comunican.** Por llamadas directas a métodos, pasando objetos simples. La Vista toma un dato del `estado`, se lo entrega al Validador, con lo que este devuelve decide si llama al MotorCalculo, y con el resultado llama a `renderResultados` y al MotorGraficos. Después de cada cambio le entrega el `estado` a Persistencia por medio de `guardarEstado`. El Exportador recibe `(matriz, datos, resultado)` que le arma la Vista (en PI, el tercer argumento es la evaluación completa del módulo que devuelve `evaluarExportacionPI`, no el resultado de un solo cálculo). Entre los componentes no hay eventos propios ni variables compartidas; solo la Vista y sus funciones auxiliares usan las variables `estado` y `contextoMatriz` (esta última le dice a `mostrarErrores` sobre qué matriz escribir) y, en PI, `estadoPantallaPI` y `fichaElegidaPI`.

**Cómo se maneja el error de validación.** Es un resultado normal, no una excepción. `Validador.validar` devuelve `{ valido: false, errores: [...] }` con mensajes en texto. La función `evaluarMatriz` traduce eso a uno de cuatro estados: `ok`, `vacia` (todavía no hay ningún dato, y no se muestran errores; en AE significa que ninguna celda fuera de la diagonal tiene una calificación), `invalida` o `pendiente` (GE). Si es `invalida`, la Vista llama a `mostrarErrores` para escribir la lista en el recuadro rojo de esa matriz, deja el texto "Complete o corrija los datos para ver el resultado.", vacía el gráfico y **no llama** al MotorCalculo. Los datos escritos se guardan igual, sean válidos o no (en PI, con la excepción de los cuatro campos de la puerta `validarEntrada`, que no se escriben si no sirven). Los demás errores siguen caminos parecidos: `exportarActiva` captura las excepciones y las muestra en el mismo recuadro, y los fallos de `localStorage` no lanzan excepciones (`guardar` devuelve `false`, `cargar` devuelve un estado vacío). Desde PI, `guardarEstado` convierte ese `false` en el aviso "No se pudo guardar; exporte sus datos antes de cerrar" en el encabezado, que se borra con el siguiente guardado que funcione. `ubicarGE` y `dibujarGE` lanzan un error explícito de módulo pendiente, pero la interfaz nunca los llama.

Radar Estratégico es la excepción al camino anterior. Como cada uno de sus 14 componentes tiene su propio estado (vacío, incompleto, completo o inválido), `evaluarMatriz('RADAR')` nunca devuelve `invalida`: una calificación fuera de rango marca como "inválido" solo a su componente, y el resultado sale con estado `ok` junto con los mensajes de error, que `mostrarErrores` escribe en el recuadro rojo mientras se calculan y se grafican los otros componentes. El estado `vacia` sí existe en RADAR: ninguna de las 56 calificaciones tiene valor.

Priorización de Iniciativas es la otra excepción, por la razón contraria: tiene tres unidades que se evalúan por separado. `evaluarMatriz('PI')` devuelve solo la evaluación de la Casa (`evaluarPI(estado).casa`), con los estados `vacia` (falta al menos un objetivo o una iniciativa con descripción: no se valida y `faltantes` dice qué falta), `invalida` (algún error de la unidad Casa) y `ok` (con el resultado de `calcularCasa`, cuyo `estado` es `completa` o `sinOrden`). El cronograma y el seguimiento tienen su propia evaluación, `evaluarCronogramaPI` (con los estados `sinIniciativa`, `ok`, `sinRango` y `rangoInvalido`) y `evaluarSeguimientoPI` (con `cerrado`, `ok` e `invalido`), y escriben sus errores en su propia pantalla: un error de una unidad no corta a las otras. Cuando la Casa es `vacia` o `invalida`, `actualizarMatriz` igualmente escribe los errores, deja la pista "Complete o corrija los datos para ver el resultado." y llama a `sincronizarCasaPI`, `sincronizarFichasPI` y `sincronizarPantallaPI`. La exportación de PI no depende de que los datos sean válidos: `exportarPI` (3372) exporta en cualquier situación menos con el módulo vacío, y sus avisos salen en el párrafo de exportación de la sección (`data-mensaje="exportar"`), visible en las tres pantallas, y no en la caja de errores de la Casa.

**Cómo seguir el flujo de la historia del BCG**, desde que el usuario escribe hasta que ve el resultado (los nombres son funciones o métodos que se pueden buscar en el archivo):

1. Al abrir la página, `arrancar()` (línea 3891) pide el estado a `Persistencia.cargar()` (1861), llama a `Vista.renderFormulario` (3705) para cada una de las diez matrices de `MATRICES` (278), empezando por la BCG, cuya tabla de divisiones arma `formularioBCG` (2043), y registra los cuatro oyentes en `document` (`click`, `input`, `change` y `focusout`; el último solo lo usa PI).
2. El usuario escribe `500` en Ingresos de la primera fila. El navegador dispara el evento `input`, que llega a `Vista.despacharEvento` (3761).
3. `despacharEvento` lee `data-campo` (`divisiones.0.ingresos`), deduce la matriz (`BCG`) de la sección donde está el campo y escribe el valor en `estado.datos.BCG` con `establecerPorRuta`.
4. `guardarEstado(estado)` (3695), la ruta de guardado de la Vista, llama a `Persistencia.guardar` (1853) y lo guarda en `localStorage`; si falla, deja un aviso en el encabezado. Luego se llama a `actualizarMatriz('BCG')` (línea 3275).
5. `actualizarMatriz` llama a `evaluarMatriz('BCG')` (3235). Si no hay ningún dato escrito devuelve `vacia`. Si lo hay, llama a `Validador.validar('BCG', datos)` (857), que a su vez usa `validarCamposVacios` (911) y `erroresBCG` (454): campos vacíos, ingresos mayores o iguales a 0, participación relativa mayor que 0, crecimiento de -100 o más y suma de ingresos y de utilidades mayores que 0.
6. Si hay errores, el flujo termina en `mostrarErrores` (3752) como se explicó arriba. Si no, `evaluarMatriz` llama a `MotorCalculo.calcularBCG(divisiones)` (1017): convierte los textos a números con `aNumero` (que acepta coma o punto), suma los totales, clasifica cada división con `clasificarBCG` (958) usando los umbrales 1.0 y 10 %, y calcula los porcentajes de ingresos y de utilidades. La Vista agrega al resultado la medida elegida para el tamaño de burbuja.
7. Con el estado `ok`, la Vista llama a `mostrarErrores` con la lista de errores de la evaluación (vacía para BCG, así que limpia el recuadro) y llama a `renderResultados('BCG', resultado)` (3726), que arma la tabla y los totales con `resultadosBCG`, y a `MotorGraficos.dibujarBCG(resultado)` (1334), que construye el SVG: cuadrantes, escala logarítmica en X y lineal en Y, y una burbuja por división con radio proporcional a la raíz de su porcentaje.
8. El usuario ve la tabla y el gráfico. Cada tecla repite los pasos 2 a 7, y al pulsar "Exportar a Excel" se llama a `exportarActiva` (3347), que repite `evaluarMatriz` y entrega el resultado a `Exportador.exportarXLSX` (1985).

Para verlo en acción con las herramientas del navegador (F12): en la pestaña de código fuente, ponga puntos de interrupción en `despacharEvento`, `evaluarMatriz`, `calcularBCG` y `dibujarBCG`, y escriba un valor en el BCG. Para ver el mismo cálculo sin navegador, la prueba 1.1 está en `tests/elaboration1.test.js`.

**Cómo seguir el flujo de la historia de Análisis Estructural (AE)**, con el mismo nivel de detalle y los mismos puntos de partida que el del BCG. Es una sola herramienta con cuatro etapas (variables, matriz, plano y selección) y comparte el recorrido de eventos del BCG, así que solo se detalla lo que cambia:

1. Al abrir la página, `arrancar()` (3891) pide el estado a `Persistencia.cargar()` (1861). Si el estado guardado es de antes de AE y no trae `datos.AE`, o lo trae dañado (se comprueba con `aeValido`, 1752), `cargar` lo reemplaza por `aeVacio` (1748): `{ variables: [], matriz: [], marcas: [] }`. Luego `renderFormulario('AE')` (3705) llama a `formularioAE` (2135), que muestra la lista de variables y, si hay alguna, la matriz de influencias.
2. El usuario pulsa "+ Agregar variable". El clic llega a `despacharEvento` (3761) con `data-accion="agregar"` y llama a `agregarFila` (3314). En la rama de AE suma un nombre vacío, una columna vacía a cada fila, una fila nueva con la diagonal en `null` y una marca `null`. "− Quitar la última variable" (`quitarFila`, 3332) hace lo contrario y siempre borra la última. Después se guarda el estado, se vuelve a dibujar el formulario (porque cambió la forma de la matriz) y se llama a `actualizarMatriz`.
3. El usuario escribe una calificación, por ejemplo un `4` en la celda de V1 sobre V2. El evento `input` llega a `despacharEvento`, que lee `data-campo` (`matriz.0.1`) y escribe el valor en `estado.datos.AE` con `establecerPorRuta`. Las celdas de la diagonal no son campos, así que no pueden escribirse. Los selectores SÍ o NO de la tabla de ranking usan `marcas.i`; el valor "—" se guarda como `null`. Cada cambio se guarda con `guardarEstado` (3695) y llama a `actualizarMatriz('AE')` (3275).
4. `actualizarMatriz` llama a `evaluarMatriz('AE')` (3235). Si ninguna celda fuera de la diagonal tiene valor (`hayCalificacionesAE`, 3205, sobre `celdasFueraDeDiagonalAE`, 585), devuelve `vacia`: es el caso de una sola variable o de una matriz sin calificar. Si no, llama a `Validador.validar('AE', datos)` (857), que le pasa a `validarCamposVacios` (911) solo las celdas fuera de la diagonal y a `erroresAE` (729): al menos dos variables, matriz cuadrada y cada calificación entera de 0 a 4 (`calificacionAEValida`, 594), con un máximo de 20 mensajes por rango.
5. Si hay errores, el flujo termina en `mostrarErrores` (3752): recuadro rojo, sin tabla ni gráfico. Si no, `evaluarMatriz` arma las variables como `{ nombre, marca }` y llama a `MotorCalculo.calcularAE(variables, matriz)` (1131). Este calcula la motricidad de cada variable (suma de su fila, sin la diagonal) y su dependencia (suma de su columna), los cortes (la mitad del máximo de cada una), el cuadrante con `clasificarAE` (1005), donde un valor exactamente en el corte cuenta como alto, y la proyección en x, la proyección en y y el punto sobre la diagonal. Devuelve las variables en el orden en que se cargaron.
6. Con el estado `ok`, la Vista llama a `renderResultados('AE', resultado)` (3726), que arma con `resultadosAE` (2261) los cortes, la tabla de ranking con su selector, el recuadro ámbar sobre el orden pendiente y la hoja Validadas (la lista de solo lectura de las marcadas con SÍ, también en orden de carga). Después llama a `MotorGraficos.dibujarAE(resultado)` (1487), que construye el SVG: un recuadro cuadrado de 435 por 435, los cuatro cuadrantes rotulados, las dos líneas de corte, la diagonal de igualdad, una línea de proyección por variable y un punto con su rótulo V1, V2, V3... y un texto emergente con el nombre completo.
7. El usuario marca SÍ o NO. El evento `change` sigue el mismo camino de los pasos 3 a 6; como las marcas no cambian ningún valor calculado, solo cambian la columna del selector y la hoja Validadas. Al pulsar "Exportar a Excel" se llama a `exportarActiva` (3347), que repite `evaluarMatriz` y entrega el resultado a `Exportador.exportarXLSX` (1985), cuya rama `"AE"` está en `hojasExportacion` (1892).

Para verlo en acción con las herramientas del navegador (F12): ponga puntos de interrupción en `evaluarMatriz`, `erroresAE`, `calcularAE` y `dibujarAE`, y escriba una calificación en la matriz. Para ver el mismo cálculo sin navegador, las pruebas AE.1 a AE.10 están en `tests/elaboration1.test.js` (desde la línea 207).

**Cómo seguir el flujo de la historia de Radar Estratégico**, con el mismo nivel de detalle y los mismos puntos de partida que el del BCG y el de AE. Es una sola herramienta con 56 calificaciones fijas (no hay variables ni filas que agregar o quitar) y comparte el recorrido de eventos del BCG, así que solo se detalla lo que cambia. La diferencia de fondo con los otros módulos es que cada uno de sus 14 componentes tiene su propio estado y ningún error corta el flujo:

1. Al abrir la página, `arrancar()` (3891) pide el estado a `Persistencia.cargar()` (1861). Si el estado guardado es de antes de RADAR y no trae `datos.RADAR`, o lo trae dañado (se comprueba con `radarValido`, 1766: un arreglo `calificaciones` de exactamente 56 posiciones, cada una `null`, número o texto), `cargar` lo reemplaza por `radarVacio` (1762): `{ calificaciones: [null, ...] }` con 56 `null`. Luego `renderFormulario('RADAR')` (3705) llama a `formularioRadar` (2171), que recorre `ETAPAS_RADAR` y `ESTRUCTURA_RADAR` (391, los 14 componentes con su rango de índices planos) y dibuja, por etapa y por componente, una tabla con el título y las afirmaciones del profesor (`TEXTOS_RADAR`) y un campo por característica.
2. El usuario escribe una calificación, por ejemplo un `3` en la afirmación 2 de Traducción 1. El evento `input` llega a `despacharEvento` (3761), que lee `data-campo` (`calificaciones.13`, el índice plano de esa afirmación) y escribe el texto en `estado.datos.RADAR` con `establecerPorRuta`. No hay botones "+" ni "−": la estructura es fija. No se vuelve a dibujar el formulario, así que el cursor sigue en su campo. `guardarEstado` (3695) guarda el estado y se llama a `actualizarMatriz('RADAR')` (3275).
3. `actualizarMatriz` llama a `evaluarMatriz('RADAR')` (3235). Si ninguna de las 56 calificaciones tiene valor (`hayCalificacionesRadar`, 3210) devuelve `vacia`: la pista, sin errores y sin gráfico. Si no, llama a `Validador.validar('RADAR', datos)` (857) y aquí está la excepción: en los demás módulos un error de validación devuelve `invalida` y corta el flujo, pero para RADAR `evaluarMatriz` sigue siempre al cálculo, llama a `MotorCalculo.calcularRadar` con las calificaciones y los índices inválidos y devuelve el estado `ok` con los mensajes en `errores` junto al resultado. En `actualizarMatriz`, con el estado `ok` se llama a `mostrarErrores` con esos mensajes (puede ser una lista vacía), a `renderResultados` y al gráfico.
4. `Validador.validar('RADAR', datos)` no llama a `validarCamposVacios` (911): una característica sin calificar es un estado normal, no un error. Llama a `erroresRadar` (764), que recorre los 14 componentes y, por cada calificación con valor que no pase `calificacionRadarValida` (756, un entero de 0 a 5 con `validarRango`), agrega un mensaje como "Traducción 1, característica 3: debe ser un número entero entre 0 y 5." y guarda su índice plano. `validar` devuelve `{ valido, errores, indicesInvalidos }`.
5. `MotorCalculo.calcularRadar(calificaciones, errores)` (1169) recibe las 56 calificaciones y los índices inválidos (el segundo parámetro conserva el nombre `errores`, pero no son mensajes) y devuelve `ResultadoRadar`: un arreglo de 14 posiciones, en el orden de las puntas, cada una `{ estado, puntaje }`. El estado es "inválido" si alguna de sus características está entre los índices inválidos, "vacío" si ninguna tiene valor, "incompleto" si algunas sí y otras no, y "completo" si todas tienen valor. Solo en este último hay puntaje: el promedio sin redondear de sus calificaciones, con la cantidad de características del componente como divisor.
6. `renderResultados('RADAR', resultado)` (3726) llama a `resultadosRadar` (2288), que arma la tabla de 14 filas (etapa, componente, estado y puntaje a dos decimales solo en los completos) y una nota. `mostrarErrores` (3752) escribe el recuadro rojo, que en pantallas anchas queda a la derecha junto al gráfico. `MotorGraficos.dibujarRadar(resultado)` (1553) construye el SVG de 640 por 650: 14 puntas desde arriba y en sentido horario con su rótulo "<etapa> <posición>", cinco anillos, el eje fijo de 0 en el centro a 5 en el borde, los números de la escala sobre el eje que sale entre las puntas 11 y 12, un punto por componente completo con su texto emergente y un pie de seis líneas. El número de puntaje de cada punto se coloca en la primera de ocho posiciones alrededor de su punto que no pise ningún otro texto ni punto, empezando por los puntos más alejados del centro y con anchos de texto estimados (siete unidades por carácter). Si ninguna posición queda libre, ese número no se dibuja y el puntaje sigue en el texto emergente y en la tabla.
7. Al pulsar "Exportar a Excel" se llama a `exportarActiva` (3347), que repite `evaluarMatriz`. Si el módulo está vacío muestra "Complete los datos antes de exportar." y no exporta. En cualquier otro caso, incluidos componentes incompletos, vacíos o inválidos, entrega el resultado a `Exportador.exportarXLSX` (1985), cuya rama `"RADAR"` está en `hojasExportacion` (1892): la hoja "Datos" con las 56 calificaciones y el texto de su afirmación (un valor que no es un número se exporta como el texto escrito) y la hoja "Resultados" con el estado real de cada componente.

Para verlo en acción con las herramientas del navegador (F12): ponga puntos de interrupción en `evaluarMatriz`, `erroresRadar`, `calcularRadar` y `dibujarRadar`, y escriba una calificación en un campo. Para ver el mismo cálculo sin navegador, las pruebas RE.1 a RE.13 están en `tests/elaboration1.test.js` (desde la línea 368).

**Cómo seguir el flujo de la historia de Priorización de Iniciativas (PI)**, con el mismo nivel de detalle y los mismos puntos de partida que el del BCG, el de AE y el de RADAR. Es una sola herramienta con tres pantallas (Casa, Cronograma y Seguimiento) y una exportación. Comparte con el BCG el recorrido de eventos hasta `despacharEvento`, que tiene una rama propia para PI, así que solo se detalla lo que cambia. Las diferencias de fondo son dos: PI se evalúa por tres unidades independientes (la Casa, el cronograma de la iniciativa elegida y el seguimiento de la actividad abierta) y lo que el usuario escribe entra por una de dos puertas de validación. Los pasos 1 a 6 siguen la Casa, el 7 las fichas, el 8 y el 9 el cronograma, el 10 el seguimiento y el 11 la exportación:

1. Al abrir la página, `arrancar()` (3891) pide el estado a `Persistencia.cargar()` (1861). Si el estado guardado es de antes de PI y no trae `datos.PI`, o lo trae dañado (se comprueba con `piValido`, 1778, que revisa solo la forma y no los rangos, para que un valor inválido que el usuario escribió se conserve), `cargar` lo reemplaza por `piVacio` (1773): `{ objetivos: [], iniciativas: [], valoraciones: [], escala: { fuerte: 9, moderada: 5, debil: 3 }, iniciativaElegida: null }`. Si es válido pero `iniciativaElegida` no apunta a una iniciativa con descripción (`iniciativaElegidaValida`, 1798), `cargar` la pasa a `null`. Luego `renderFormulario('PI')` (3705) llama a `formularioPI` (3127): el subnav con los botones Casa y Cronograma y tres grupos de pantalla, de los que solo se ve el de la pantalla activa, que es la Casa porque `estadoPantallaPI` (3032) empieza en `casa` y no se guarda. `formularioCasa` (2977) dibuja las listas de objetivos y de iniciativas con sus fichas, la escala, la cuadrícula de cruces (`rejillaCasa`, 2870) y el botón "Borrar Prioridades".
2. El usuario pulsa "+ Agregar objetivo". El clic llega a `despacharEvento` (3761) con `data-accion="agregar"` y `data-lista="objetivos"`; como la sección es PI, llama a `ejecutarAccionPI` (3449) en lugar de `agregarFila` (3314). Esta llama a `accionPI` (2336), que agrega un objetivo con la forma completa (`objetivoNuevoPI`, 2320), suma una fila de cruces en `null` a `valoraciones` y devuelve `'agregado'`; con 50 objetivos ya cargados (`MAXIMOS_PI`, 2306) devuelve `'maximo'` y el aviso sale junto a la lista. Si cambió algo, se guarda con `guardarEstado` (3695), se dibuja de nuevo el formulario (cambió su forma), se llama a `actualizarMatriz('PI')` (3275) y el foco vuelve al botón pulsado. "− Quitar el último objetivo" y "Borrar Prioridades" siguen el mismo camino, pero antes piden confirmación con `confirmarAccion` (2329), y quitar borra siempre el último, aunque esté en blanco.
3. El usuario escribe una descripción, por ejemplo `Aumentar ventas` en el primer objetivo. El evento `input` llega a `despacharEvento`, que lee `data-campo` (`objetivos.0.descripcion`) y, por ser PI, llama a `escribirCampoPI` (2370) en lugar de escribir directamente. Para un campo común escribe el texto tal como llega con `establecerPorRuta` (3186); un cruce vacío se guarda como `null`. Después `limpiarMensajesPI` (3433) borra los avisos anteriores, se guarda con `guardarEstado` y, como la ruta no es de un avance, del rango, de una actividad ni de una ficha, se llama a `actualizarMatriz('PI')`. No se vuelve a dibujar el formulario, así que el cursor sigue en su campo.
4. Cuatro campos tienen una puerta de entrada y se comportan distinto: el valor de un nivel de la escala (`escala.fuerte`), la duración de una actividad, la fecha de un avance y su % ejecutado. Solo se escriben cuando el usuario confirma el campo (evento `change`) y antes pasan por `Validador.validarEntrada` (925), que devuelve `{ valido, mensaje }`. Si el valor no sirve, `escribirCampoPI` no escribe nada, el campo recupera el valor guardado y el mensaje sale junto a su zona (`mostrarMensajePI`, 3441). Los demás campos no se rechazan: se guardan y los marca después `Validador.validar`. Cada cruce de la cuadrícula es un `select` (`celdaCasa`, 2860) con `data-campo` `valoraciones.0.1` y cuatro opciones: "Sin relación" y los tres niveles con el valor vigente de la escala entre paréntesis (`textoOpcionPI`, 2812). Un objetivo o una iniciativa sin descripción no cuenta y su cruce queda deshabilitado (`rotularCeldaPI`, 2852).
5. `actualizarMatriz('PI')` llama a `evaluarMatriz('PI')` (3235), que devuelve `evaluarPI(estado).casa` (`evaluarPI`, 2416, evalúa las tres unidades; `evaluarCasaPI`, 2401, la Casa). Si ningún objetivo o ninguna iniciativa tiene descripción (`tieneDescripcion`, 606) el estado es `vacia` y no se valida: `faltantes` dice qué falta y `sincronizarCasaPI` (3396) oculta la cuadrícula y escribe qué hay que completar. Si no, llama a `Validador.validar('PI', datos)` (857), que ejecuta `erroresCasa` (778), `erroresCronograma` (807) y `erroresSeguimiento` (838) y devuelve `{ valido, errores, detalle }`, con un elemento de `detalle` por mensaje; `evaluarCasaPI` se queda solo con los de la unidad `casa`. `erroresCasa` revisa la importancia de cada objetivo con descripción (un número mayor o igual que 0), cada cruce entre un objetivo y una iniciativa con descripción (que sea Fuerte, Moderada o Débil) y los tres valores de la escala (que sean números); lo que no tiene descripción no cuenta y no se revisa. Si hay errores, el estado es `invalida`, no se llama al MotorCalculo y `actualizarMatriz` escribe los errores con `mostrarErrores` (3752), como en el BCG; las sincronizaciones de la pantalla del paso 6 se ejecutan igual.
6. Sin errores, `evaluarCasaPI` llama a `MotorCalculo.calcularCasa` (1195). Este calcula el total de importancias (E4), el peso de cada objetivo (su importancia entre E4) y, por cada iniciativa que cuenta, la fila 108 (la suma de peso por valor de la escala de sus cruces), la fila 109 (su parte de la suma de las filas 108, como fracción), la fila 110 (el mayor valor asignado), la suma bruta (importancia por valor, sin pesos) y, si hay orden, la posición. Los empates (diferencia menor que `TOLERANCIA_EMPATE_PI`, 282) comparten posición y la siguiente se salta (1, 2, 2, 4). El resultado es `completa` si E4 es mayor que 0 y hay al menos un cruce valorado entre un objetivo y una iniciativa que cuentan, y `sinOrden` si no. Con el estado `ok`, `actualizarMatriz` llama a `mostrarErrores` con una lista vacía y a `renderResultados('PI', resultado)` (3726), que arma con `resultadosCasa` (3142) el total, la tabla de objetivos con su peso y, si hay orden, las tablas de iniciativas (filas 108 a 110, suma bruta y posición) y del orden de prioridad; sin orden muestra solo el aviso `AVISO_SIN_ORDEN_PI` (2310). La pantalla de la Casa no tiene gráfico. Después llama a `sincronizarCasaPI`, `sincronizarFichasPI` (3466) y `sincronizarPantallaPI` (3538), que reescriben textos y marcas sin crear ni quitar los campos del formulario: marcan los campos inválidos con `aria-invalid`, rotulan de nuevo los encabezados y reescriben el texto de las opciones solo si cambió un valor de la escala (`firmaEscalaPI`, 2840).
7. Fichas. Bajo cada lista hay una ficha (`grupoFichaPI`, 2963): un selector de renglón y, para el elegido, un campo por pregunta (tres en el objetivo y seis en la iniciativa, con sus textos en `FICHAS_PI`, 2892) y el botón "Limpiar Datos". Elegir el renglón (evento `change` con `data-ficha-lista`) llama a `elegirFichaPI` (3484), que cambia solo el cuerpo de esa ficha: el renglón elegido es de pantalla (`fichaElegidaPI`, 2923), no se guarda, no es `iniciativaElegida` y no recalcula la Casa. Escribir en una ficha (`objetivos.0.ficha.definicion`) pasa por `escribirCampoPI` y `guardarEstado`, pero `despacharEvento` no llama a `actualizarMatriz`, porque las fichas no entran en ningún cálculo. "Limpiar Datos" llama a `ejecutarLimpiarFichaPI` (3495) y a `limpiarFichaPI` (2927), que pide confirmación (también si la ficha ya está vacía) y reemplaza la ficha por una en blanco sin tocar ningún otro dato.
8. Cronograma, la iniciativa. El usuario pulsa la pestaña "Cronograma" (`data-accion="pantallaPI"`), que llama a `mostrarPantallaPI` (3560): cambia `estadoPantallaPI.pantalla`, dibuja de nuevo el formulario del cronograma con `reconstruirCronogramaPI` (3570) y `formularioCronograma` (3036), para que el selector conozca las descripciones que cambiaron en la Casa, y `sincronizarPantallaPI` muestra ese grupo y el contenedor `grafico` y oculta `errores` y `resultados`, que son de la Casa. El selector ofrece solo las iniciativas con descripción (`iniciativasConDescripcionPI`, 2459). Al elegir una (evento `change` con `data-cronograma="iniciativa"`) se llama a `elegirIniciativaCronogramaPI` (3575), que escribe `estado.datos.PI.iniciativaElegida`, el único dato de esta pantalla que se guarda, dibuja de nuevo el formulario y deja al día el diagrama. `iniciativaElegidaVigentePI` (2452) es el único lugar que decide si la elegida todavía cuenta (que exista y tenga descripción), sin borrar el índice guardado.
9. Cronograma, el rango y las actividades. El usuario escribe la Fecha Inicial y la Fecha Final del rango (`iniciativas.0.rango.inicial`) y agrega actividades con "+ Agregar actividad", cada una con descripción, responsable, fecha de inicio y duración en días. Las acciones (`agregarActividad`, `quitarActividad`, `eliminarActividades` y `borrarLineaDeTiempo`) van por `ejecutarAccionCronogramaPI` (3586) y `accionCronogramaPI` (2465), con un máximo de 50 actividades (`MAXIMO_ACTIVIDADES_PI`, 2426). Un campo del rango o de una actividad se escribe con `escribirCampoPI`, se guarda y llama a `alEscribirCronogramaPI` (3603), que, salvo para la descripción y el responsable (que solo se guardan), llama a `sincronizarCronogramaPI` (3509) con `evaluarCronogramaPI` (2494). Esta calcula siempre con `MotorCalculo.calcularCronograma` (1244), también con un rango no válido, y se queda con los errores del Validador de esa iniciativa. `calcularCronograma` decide el estado del rango con `estadoRangoPI` (691: `valido`, `sinRango`, `fechaInicialInvalida`, `fechaFinalInvalida`, `invertido` o `excede365`, con un máximo de 365 días), arma una columna por día si es válido y clasifica cada actividad con `evaluarActividadPI` (678) como completa, incompleta o inválida; el fin es el inicio más la duración menos 1 y la barra se recorta a la línea de tiempo. Las fechas se manejan como enteros (`aDiaNumero`, 616), sin `Date`. `modeloCronogramaPI` (2515) prepara lo que se muestra (la duración del rango, la fecha de fin de cada actividad en `dd/mm/aaaa` y las marcas de error) y `MotorGraficos.dibujarCronograma` (1647) construye el SVG del diagrama de Gantt. `sincronizarCronogramaPI` es la única función que lo dibuja.
10. Seguimiento. En una actividad con fecha de inicio y duración válidas, el botón "Seguimiento" llama a `abrirSeguimientoPI` (3629); con una actividad incompleta no cambia de pantalla y avisa que falta la fecha de inicio o la duración junto a la tabla de actividades (`actividadSeguimientoVigentePI`, 2574). Al abrirla, `estadoPantallaPI` pasa a `seguimiento` con el índice de la actividad (datos de pantalla que no se guardan) y `formularioSeguimiento` (3087) dibuja la tabla de avances. "+ Agregar avance" y "− Quitar el último avance" van por `ejecutarAccionSeguimientoPI` (3657) y `accionSeguimientoPI` (2582), con un máximo de 20 avances (`MAXIMO_AVANCES_PI`, 2542). La fecha (que debe caer entre las fechas de la actividad) y el % ejecutado se escriben al confirmar el campo, con la puerta `validarEntrada`; luego `alEscribirSeguimientoPI` (3674) llama a `sincronizarSeguimientoPI` (3610) con `evaluarSeguimientoPI` (2601), que pide a `MotorCalculo.calcularSeguimiento` (1289) el % acumulado y el % restante de cada avance (el restante es 100 menos el acumulado y puede ser negativo) con las marcas de fecha inexistente, fecha fuera de las fechas de la actividad y acumulado que pasa de 100. Si algún porcentaje es inválido, el acumulado y el restante salen como "Sin calcular". Una fecha de avance rechazada o a medias se queda en el campo hasta que este pierde el foco; entonces el cuarto oyente, `focusout`, llama a `restaurarFechaAvancePI` (3681), que le devuelve el valor guardado. "Volver al cronograma" llama a `cerrarSeguimientoPI` (3643).
11. Exportación. Al pulsar "Exportar a Excel" se llama a `exportarActiva` (3347), que para PI delega en `exportarPI` (3372). `evaluarExportacionPI` (2686) valida una sola vez y evalúa cada iniciativa con descripción como si fuera la elegida, sobre una copia superficial de `datos.PI`, con los mismos evaluadores que usan las pantallas. Si el módulo está vacío (ningún objetivo ni iniciativa con descripción) muestra "Complete los datos antes de exportar." en el párrafo de aviso de la sección (`data-mensaje="exportar"`), visible en las tres pantallas, y no exporta. En cualquier otro caso, incluso con errores, llama a `Exportador.exportarXLSX('PI', datos, exportacion)` (1985), cuya rama `"PI"` en `hojasExportacion` (1892) llama a `hojasExportacionPI` (2721). Esta arma la hoja "Datos" (objetivos, iniciativas, valoraciones, escala, iniciativa elegida, actividades y avances) y la hoja "Resultados" (la Casa, los objetivos, las iniciativas, el orden de prioridad, el cronograma por iniciativa y por actividad, el seguimiento y los errores), apila los bloques con `apilarBloquesPI` (2710) y omite los que no tienen filas. Si hay partes con errores, el libro se exporta igual y el aviso nombra esas partes (`mensajeExportarConErroresPI`, 2800). Si la escritura falla, el aviso empieza con "No se pudo exportar el archivo: ". El archivo se llama `Mtx-PI.xlsx`.

Para verlo en acción con las herramientas del navegador (F12): ponga puntos de interrupción en `despacharEvento`, `escribirCampoPI`, `evaluarCasaPI`, `calcularCasa` y `sincronizarCasaPI`, y escriba una descripción en un objetivo y en una iniciativa y valore un cruce; para el cronograma, en `calcularCronograma` y `dibujarCronograma`; para el seguimiento, en `calcularSeguimiento`; y para la exportación, en `hojasExportacionPI`. Para ver los mismos cálculos sin navegador, las pruebas de PI están en `tests/elaboration1.test.js`: el Motor desde la línea 739, el Validador y la Persistencia desde la 1312, la ruta de guardado y la puerta `validarEntrada` desde la 2012, la Vista de la Casa desde la 2109, las fichas desde la 2591, el dibujo del cronograma desde la 2971, la Vista del cronograma desde la 3211, la del seguimiento desde la 3783 y el Exportador desde la 4360.

### 4. Lista consolidada de puntos [VERIFICAR] para llevar al profesor

Es un listado, no una fase de decisiones: ningún punto se resolvió aquí. Solo incluye lo que sigue abierto al 2026-10-05. Se excluyen los puntos que el juez ya cerró: las escalas de PEYEA (1 a 6 y −1 a −6, sin 0), el uso de un CDN (todo va embebido), la librería de Excel (SheetJS), la prueba del Exportador (se cubrió en Construction III), el nombre del archivo, SVG en vez de canvas, la rutina de arranque, el tipo del parámetro `matriz`, la navegación y la ubicación de la librería. Los puntos de Análisis Estructural se agregaron en la sección F con fecha 2026-10-02, y excluyen igualmente lo que el juez ya cerró en ese módulo: la regla del valor exactamente en el corte, la forma de `ResultadoAE`, cómo viajan las marcas hacia `calcularAE` y la geometría del gráfico (diagonal a 45° y proyecciones a 90°). Los puntos de Radar Estratégico se agregaron en la sección G con fecha 2026-10-05, y excluyen lo que el juez ya cerró en ese módulo: la exportación de un valor no numérico (se exporta como el texto escrito), la disposición en dos columnas y la colocación de los números de puntaje. Los puntos de Priorización de Iniciativas se agregaron en la sección H con fecha 2026-12-07, y excluyen lo que el juez ya cerró en ese módulo: los siete puntos de desarrollo de la Inception y los siete ítems que la Elaboration I dejó sin cubrir, las siete decisiones de arquitectura de la Construction I (el nombre del discriminador `matriz`, los métodos del Validador, quién clasifica los estados de la Casa, la forma de los tres resultados, la importancia tecleada inválida, el estado guardado y la iniciativa elegida), la representación de `mes` y `diaSemana`, los nombres de los campos de las fichas, las cifras de rendimiento con 50 actividades, el cronograma de 365 columnas y la exportación del máximo teórico. Incluye también los puntos de diseño que las fases marcaron como no destinados al profesor, porque el documento no los da por cerrados.

**Inception:** no marcó ningún punto como [VERIFICAR], pero sus riesgos piden confirmar con el profesor: (a) la terminología del modelo PE-BSC (análisis FLOR, ADN de misión y visión) y (b) la fidelidad a la terminología exacta de D'Alessio, que probablemente se usa para calificar. Están fuera del alcance de v1.

**A. Matrices: datos y reglas de cálculo**

| Matriz | Punto abierto | Fase de origen | Criterio provisional implementado |
|---|---|---|---|
| BCG | Si la herramienta debe calcular la participación relativa a partir de ventas de competidores o si la escribe el estudiante | Elaboration I | La escribe el estudiante |
| BCG | Umbrales (participación relativa 1.0 y crecimiento 10 %): fijos, configurables o al estilo D'Alessio (crecimiento centrado en 0 %) | Elaboration I | 1.0 y 10 %, fijos |
| BCG | Escala del eje X (logarítmica o lineal) y su orientación | Elaboration I | Logarítmica, alta participación a la izquierda |
| BCG | Valor exactamente en un umbral | Elaboration I | Cuenta como "alto"; aviso en pantalla |
| BCG | Utilidad negativa o cero: tamaño de la burbuja, porcentaje de utilidades mayor que 100 % o negativo, y rechazo de un conjunto con suma de utilidades cero o negativa (bloquea el caso de pérdidas totales) | Elaboration I, Construction II y III | Burbuja mínima; se rechaza si la suma es 0 o menos |
| BCG | Rango válido del crecimiento del mercado | Construction II | Mayor o igual a −100 % |
| EFI y EFE | Diagnóstico cuando el total es exactamente 2.5 | Elaboration I | Fuerte o "aprovecha"; aviso en pantalla |
| EFI y EFE | Restricción de clasificación por tipo de factor (D'Alessio usa 3 o 4 para fortalezas y 1 o 2 para debilidades) | Elaboration I | 1 a 4 para todos |
| EFI y EFE | Rechazo de clasificación fuera de 1 a 4 y de peso fuera de 0 a 1 | Elaboration I | Se rechaza |
| EFI y EFE | Mostrar los totales con más decimales cuando están cerca de un umbral (1.995 se ve como 2.00 pero cuenta como débil) | Construction III | Solo dos decimales |
| MPC | Cantidad mínima y máxima de competidores | Elaboration I | Mi empresa más al menos un competidor, sin máximo |
| MPC | Si la clasificación 1 a 4 también se valida | Elaboration I | Se valida |
| MPC | Manejo de empates | Elaboration I | Comparten posición |
| MPC, EFI y EFE | Si llevan gráfico además de la tabla (por ejemplo barras en el MPC) | Elaboration II | Solo tabla |
| PEYEA | Definición del vector: segmento del origen a (X, Y) o magnitud y ángulo | Elaboration I | Solo (X, Y) |
| PEYEA | Cuadrante cuando X = 0 o Y = 0 | Elaboration I | El 0 cuenta como positivo; aviso en pantalla |
| PEYEA | Cantidad de factores por eje | Elaboration I | Sin número fijo |
| PEYEA | Si se aceptan decimales (D'Alessio califica con enteros) | Construction II | Se aceptan |
| MIE | Numeración de celdas I a IX y asignación de zonas | Elaboration I | Según David y D'Alessio |
| MIE | Valor entre 1.99 y 2.00 (por ejemplo 1.995) | Elaboration I | Cortes en menos de 2.0 y menos de 3.0 |
| MIE | Si se permiten ingresar los totales a mano cuando EFI y EFE no están llenos | Elaboration II | No; se calcula solo desde EFI y EFE |
| GE | Origen de los dos ejes, su escala y el punto de corte | Elaboration I | No implementada |
| GE | Listas de estrategias por cuadrante (varían entre autores) | Elaboration I | Solo en la especificación, sin código |
| GE | Firmas de `ubicarGE` y `dibujarGE` | Elaboration II | Provisionales; lanzan error de módulo pendiente |
| General | Si el nombre de una división, factor o empresa es obligatorio | Construction II | Opcional |

**B. Exportación a Excel**

- Estructura del archivo (hojas, nombre, valores o fórmulas vivas, si incluye una imagen del gráfico). Elaboration II y Construction II. Provisional: dos hojas, solo valores, sin imagen, `Mtx-<SIGLA>.xlsx`.
- Si se puede exportar con datos incompletos o inválidos. Elaboration II. Provisional: se bloquea en las otras matrices. En Radar Estratégico no se bloquea, por decisión del juez en Construction II: cada componente se valida de forma independiente, y el archivo trae el estado real de cada uno.
- Con qué programa debe validarse el archivo (Excel específicamente u otro). Construction III.

**C. Persistencia y sesión**

- Mensajes de error para una matriz incompleta tras recargar, y aviso al descartar un estado corrupto. Elaboration II. Provisional: una matriz sin datos no muestra errores hasta que se escribe algo, y un estado corrupto se descarta sin aviso.
- Clave, estructura y versión del formato guardado, y si el estado es por matriz o global. Elaboration II. Provisional: una clave (`mtx.estado`), versión 1, estado global.
- Si conviene un botón para borrar los datos (hoy solo se puede desde la consola del navegador). Construction III.
- Qué debe pasar con los datos guardados entre copias del archivo en distintas carpetas. Construction III.

**D. Despliegue y compatibilidad**

- Navegadores y versiones mínimas que el curso debe soportar. Elaboration I, Construction II y III.
- Si un pedido de `favicon.ico` en `file://` cuenta como solicitud de red. Construction III. Se propone que no, si no es hacia un dominio externo.
- Soporte del selector `:has()` y de `position: sticky` en las versiones de Edge y Firefox del equipo donde se use la aplicación, que la disposición de RADAR en dos columnas necesita. Construction II del Módulo 3 (punto 7) y Construction III (casos CP-128 y CP-129). Si el navegador no los soporta, la sección de RADAR conserva 64rem de ancho y la columna del formulario queda angosta pero usable.
- Nuevo en esta fase: si es aceptable el origen compartido `gerson-chumpitaz.github.io` para los datos guardados, y que el historial público muestre el correo personal del autor de los commits.

**E. Proceso y repositorio**

- Si la carpeta `tests/` se conserva en el repositorio. Construction II.
- Diseño visual definitivo (hoy son estilos mínimos). Construction II.
- Quién ejecuta el plan de pruebas manual, con qué frecuencia y cómo se registran los resultados y los fallos. Construction III.
- El plan de pruebas manual de Análisis Estructural (CP-61 a CP-77, Construction III del Módulo 2) también queda sin ejecutar por una persona, igual que el del Módulo 1. Falta, sobre todo, Edge y Firefox, abrir el `.xlsx` de AE en un programa de hojas de cálculo y la sensación de velocidad con la matriz grande.
- El plan de pruebas manual de Radar Estratégico (CP-78 a CP-130, Construction III del Módulo 3) también queda sin ejecutar por una persona, igual que los anteriores. Falta, sobre todo, Edge y Firefox, abrir el `.xlsx` de RADAR en un programa de hojas de cálculo y la usabilidad de escribir las 56 calificaciones.

**F. Análisis Estructural (Módulo 2)**

| Punto abierto | Fase de origen | Criterio provisional implementado |
|---|---|---|
| Criterio de orden de la tabla de ranking y de la hoja Validadas. Nunca se pudo verificar: lo calcula una consulta guardada (`c03_Motricidad_Dependencia`) de la base Access del profesor, protegida con contraseña, que no se pudo abrir | Inception y Elaboration I | Orden de carga (V1, V2, V3...); aviso ámbar en pantalla |
| Si deben aceptarse calificaciones con decimales en la matriz de influencias | Elaboration I y Construction II | Se rechazan: solo enteros de 0 a 4 |
| Estructura de las hojas exportadas de AE. No pudo compararse con el Excel original por la misma contraseña | Elaboration II y Construction II | Dos hojas: "Datos" (matriz completa con los nombres de variable en la fila y la columna de encabezado, diagonal vacía) y "Resultados" (una fila por variable en orden de carga, más las filas Corte Y y Corte X); archivo `Mtx-AE.xlsx` |
| Máximo de variables que el curso necesita | Inception | Sin tope en el código; se comprobó con 200, el máximo de la guía del profesor |
| Rendimiento con una matriz grande: cuánto tiempo es aceptable al escribir y al recalcular | Construction II y III | Sin criterio. Cada tecla recalcula y redibuja todo el módulo; el plan manual (CP-77) pide anotar la experiencia sin fijar un umbral |

**G. Radar Estratégico (Módulo 3)**

| Punto abierto | Fase de origen | Criterio provisional implementado |
|---|---|---|
| Título repetido de los dos componentes de Alineamiento ("LA ESTRATEGIA CORPORATIVA ES UTILIZADA PARA GUIAR LAS ESTRATEGIAS DE LAS UNIDADES DE NEGOCIO", filas 69 y 74 del Excel). Falta que el profesor confirme el título correcto del segundo, cuyas características hablan de unidades de soporte | Inception | La aplicación los muestra tal cual, numerados Alineamiento 1 y Alineamiento 2, y los trata como dos componentes independientes |
| Característica 4 de Gestión 1, idéntica a la característica 4 de Motivación 3 ("Existe un mecanismo para premiar las inciativas y las sugerencias de los colaboradores") y sin relación con un componente sobre el presupuesto | Construction II | Transcrita tal cual |
| Erratas del texto del profesor ("inciativas", "seguiimiento", "establecidda", "l os EE-UN", "del la Estrategia", "EL superior" y el espacio antes de la coma en "estrategicas , actividades"), tildes que faltan y títulos con tildes inconsistentes | Construction II | Conservadas sin corregir, en el formulario y en el archivo exportado |
| Si el profesor prefiere otro control para calificar de 0 a 5 (un selector con los seis niveles y su texto) en lugar de un campo de texto | Construction III | Campo de texto con enteros de 0 a 5 |
| Si se aceptan calificaciones con decimales | Elaboration I y Construction II | Se rechazan: solo enteros de 0 a 5 |
| Criterios de usabilidad nunca acordados: cuánto tarda escribir las 56 calificaciones y cuánta página es aceptable (mide unos 5300 a 6300 px de alto según la ventana) | Construction III | Sin criterio. El plan manual (CP-116 y CP-117) pide anotar la experiencia sin fijar un umbral; en pantallas anchas el panel con errores y gráfico queda fijo a la vista |
| Si el curso necesita usar el módulo en un celular | Construction III | No se atiende, porque no hay requisito: a 390 px de ancho la página mide unos 10 000 px de alto y los rótulos del gráfico quedan en unos 6 px |
| Política de los números de puntaje del gráfico: se omiten los que no caben sin pisar otro texto o un punto (con puntajes muy bajos, como en D-RA4, se dibujan 4 de 14), y si el profesor prefiere un gráfico sin números | Construction III | Se dibujan los que caben; el puntaje siempre está en el texto emergente de cada punto y en la tabla de resultados |
| Aspecto del radar vacío, cómo se distingue en pantalla un componente "incompleto" de uno "vacío" y la redacción de los avisos y errores | Elaboration I y Construction II | Con el módulo vacío solo se ve la pista genérica, sin el marco del radar; incompleto y vacío solo se distinguen por la columna "Estado" de la tabla; la redacción de los avisos es libre |

**H. Priorización de Iniciativas (Módulo 4)**

| Punto abierto | Fase de origen | Criterio provisional implementado |
|---|---|---|
| Qué iniciativas aparecen en el selector del cronograma y en qué orden. Lo carga una consulta (`c13_IniciativasPriorizadas1`) cuyo texto no se recuperó | Inception y Elaboration I | Todas las iniciativas con descripción, en orden de número (convención J1 del juez) |
| Escala por defecto: el Excel y las dos guías dicen 9, 5 y 3, la fila residual de la base reconstruida dice 9, 3 y 1, y esa base trae filas de prueba que contradicen que las bases arrancan vacías | Inception y Elaboration I | 9, 5 y 3 para Fuerte, Moderada y Débil |
| Qué puntaje debe mostrarse: la hoja muestra el ponderado y el porcentaje (filas 108 y 109), la guía y la consulta de la base describen la suma bruta, y la guía menciona un "% de objetivos que cubre cada iniciativa" que no existe en el Excel | Inception y Elaboration I | Se muestran el peso del objetivo y las filas 108, 109 y 110, con el orden por la fila 109. La suma bruta da el mismo orden y la prueba PI.6 lo comprueba. El redondeo es solo de presentación (dos decimales) |
| Dónde se escribe la importancia del objetivo: la guía dice la hoja de Objetivos y el Excel la tiene en la Casa | Inception | En la Casa, en la fila de cada objetivo, como en el Excel |
| Máximo de objetivos e iniciativas: 50 en las listas frente a 100 en la cuadrícula de la Casa | Inception | 50 objetivos y 50 iniciativas, cada uno con su aviso al llegar al máximo |
| Cobertura del cronograma: las validaciones y la fila resumen del Excel cubren 31 actividades (filas 11 a 41) y el máximo es 50 | Inception y Elaboration I | La fila resumen y las validaciones cubren las 50 actividades; se aparta del Excel a propósito (PI.20) |
| El % ejecutado no tiene tope: el acumulado puede pasar de 100 % | Inception, Elaboration I y Construction II | Se acepta cualquier número mayor o igual que 0 y se muestra el valor real con una advertencia, sin bloquear ni topar (PI.22, caso C). El % ejecutado se escribe como número de porcentaje (30 significa 30 %), por convención del juez |
| Fecha de fin de una actividad: la fórmula del Excel incluye el primer día y la guía dice inicio más duración | Inception y Elaboration I | Inicio más duración menos 1 (PI.18) |
| Cómo se abre el seguimiento: la guía dice doble clic y el código del Excel usa el botón "Seguimiento" | Inception, Elaboration I y Construction II | Un botón "Seguimiento" en la última columna de la tabla de actividades del cronograma; el seguimiento no tiene pestaña propia (PI.21) |
| Preguntas de la ficha de la iniciativa: la hoja y la base del Excel tienen siete, con "cómo", y la guía enumera seis sin ese | Inception, Elaboration I y Construction II | Seis campos de texto: por qué, dónde, cuándo, quién, cómo y cuánto va a costar (PI.4). La redacción de las preguntas es de diseño |
| Qué debe pasar con las valoraciones ya cargadas cuando se cambia el valor de Fuerte, Moderada o Débil: el código del Excel reemplaza el valor en la hoja, pero por la forma del evento no escribe el cambio en la base salvo en el caso de una sola celda (leído en el código VBA, no ejecutado) | Inception y Elaboration I | Cada cruce se guarda como nivel, de modo que cambiar el valor de un nivel actualiza todas sus celdas (PI.8) |
| Objetivo sin descripción pero con importancia (punto 12 de la Elaboration I): el Excel lo suma a E4 y deja los pesos por debajo de 100 % | Elaboration I y Construction III | Se excluye del cálculo y de la suma de importancias, de modo que los pesos suman 100 %; conserva sus valoraciones y vuelve al cálculo cuando se le escribe una descripción (PI.12, CP-145 a CP-147) |
| Avance sin porcentaje en medio de la lista (punto 13 de la Elaboration I): el Excel da error en los renglones siguientes | Elaboration I | Cuenta 0 y no rompe el acumulado de los renglones siguientes (PI.22, caso B) |
| "Borrar Linea de Tiempo" (punto 14 de la Elaboration I): en el Excel el botón vacía también la fecha inicial y la fecha final de la iniciativa, sin tocar sus actividades (leído en el código VBA, no ejecutado) | Elaboration I y Construction II | Vacía el rango de la iniciativa elegida, sin tocar actividades ni avances, y pide confirmación también con el rango vacío (PI.25). El botón "−" la pide también con la última actividad en blanco, y "Eliminar Actividades" la pide salvo con 0 actividades |
| Qué cuenta como tener descripción (punto 15 de la Elaboration I): el Excel incluye en el cálculo a una iniciativa sin descripción, corta el orden en la primera descripción en blanco y trata una descripción de solo espacios como válida en el peso de la Casa pero no en el selector de fichas | Elaboration I, Construction II y Construction III | Tiene descripción un texto con algún carácter que no sea espacio, tabulación, salto de línea ni retorno de carro. Una iniciativa sin descripción o de solo espacios queda fuera del cálculo y del orden y conserva sus datos (PI.28 y PI.29). El espacio de no separación cuenta como descripción |
| Qué estado se llama "vacía" (convención J3 del juez, provisional) | Elaboration I y Construction II | La Casa está vacía cuando no hay ningún objetivo con descripción o no hay ninguna iniciativa con descripción (PI.15); se decide antes de validar, y con la Casa vacía una importancia inválida no se marca ni produce error |
| Fecha sugerida: el calendario del Excel propone el inicio de la iniciativa para la primera actividad y el día siguiente al fin de la anterior para las demás | Elaboration I y Construction II | Mtx no sugiere la fecha de inicio de una actividad nueva |
| Aviso al descartar un estado corrupto: es el punto del Módulo 1 de la sección C, que aplica también a este módulo | Elaboration II, Construction I y Construction II | Si `datos.PI` no tiene forma válida, `cargar` lo reemplaza por `piVacio()` sin avisar; el aviso de fallo al guardar cubre solo el fallo al guardar |
| Aviso de fallo al guardar: redacción y alcance | Construction I y Construction II | "No se pudo guardar; exporte sus datos antes de cerrar" en la ruta compartida `guardarEstado`. También aparece al abrir la aplicación si el almacenamiento está bloqueado y se retira en el siguiente guardado que funciona. La indicación "exporte sus datos" es limitada: el botón exporta solo la matriz activa y está deshabilitado en GE |
| Capacidad del almacenamiento en el máximo teórico y con las fichas llenas | Elaboration II, Construction I, Construction II y Construction III | No se reestructura el estado: el máximo teórico con comentarios vacíos mide unos 3,4 millones de caracteres de JSON, es decir entre 3,3 y 6,5 MiB según el navegador cuente uno o dos bytes por carácter, contra un límite de unos 5 MiB, y con comentarios de unos 30 caracteres sube a unos 5 millones; un texto muy largo en las fichas también cuenta contra ese límite. El juez lo midió en Construction III: 4 581 331 caracteres, el 87 % del límite medido, y cabe (estado por confirmar con el juez) |
| Criterios de usabilidad y de rendimiento no acordados: tiempo de cargar, de escribir y de exportar, y comodidad de la cuadrícula de 50 por 50 y del cronograma de 365 columnas | Construction II y Construction III | Sin criterio. El plan manual solo anota la experiencia (CP-149, CP-161 y CP-182 a CP-184) |
| Qué contiene el archivo exportado de PI: el Excel del profesor no define un archivo exportado | Elaboration II, Construction I, Construction II y Construction III | `Mtx-PI.xlsx` con dos hojas: "Datos" (el respaldo completo de lo escrito, también lo que no cuenta) y "Resultados" (lo que el módulo calcula, solo para lo que cuenta), con todas las iniciativas con descripción y no solo la elegida. Solo se bloquea el módulo vacío: lo demás se exporta como está, y el aviso de partes con errores sale en un párrafo estático de la sección. Las fechas salen como texto dd/mm/aaaa y los pesos y la fila 109 en puntos porcentuales, así que el libro no ordena ni filtra por fecha |
| Redacción de los textos: mensajes, avisos, etiquetas, títulos, ayuda, confirmaciones y encabezados de columnas | Elaboration I, Elaboration II y Construction II | Redacción provisional de diseño; se reutilizan los literales del Excel que ya existían (los de PI.17, PI.20, PI.21, PI.25 y PI.26 d) y los demás se pueden retocar sin tocar las pruebas |
| Casos de borde del Motor de Cálculo que ninguna prueba de la Elaboration I fija | Construction I y Construction II | Lo inválido gana a lo ausente: con una fecha en blanco y otra inválida el rango decide por la inválida, y una actividad con un campo ausente y otro inválido es "invalida". No hay orden cuando solo hay valoraciones de lo que no cuenta; `posicion` y `orden` son null sin orden; `renglones` queda vacío sin fechas aunque haya avances guardados; una actividad puede durar más de 365 días; la fila 110 de una iniciativa sin valoraciones que cuenten es 0; y un acumulado pasa de 100 solo si lo supera por más que una tolerancia de coma flotante |
| Qué no se valida: lo que no cuenta o no está completo | Construction I y Construction II | No se validan una importancia o una valoración inválidas en un objetivo o una iniciativa sin descripción, ni el rango ni las actividades de una iniciativa sin descripción. Un % ejecutado o una fecha de avance inválidos en una actividad incompleta o inválida no se reportan hasta que la actividad esté completa. La columna de valoraciones de una iniciativa sin descripción tampoco se valida |
| Cómo valida el Validador: blancos, niveles y detalle | Construction II | `validarEntrada` acepta el blanco en la duración, en la fecha de un avance y en el % ejecutado (cuenta 0) y rechaza el blanco en el valor de la escala; en el cronograma, la duración se valida al confirmar el campo y los demás campos se guardan al escribir, y en el seguimiento la fecha de un avance también se valida al confirmar el campo. Solo valen "fuerte", "moderada" y "debil" en minúscula. `detalle` no identifica el nivel de la escala, los errores se numeran por posición de la lista y `piValido` no comprueba los máximos de 50 objetivos, 50 iniciativas, 50 actividades y 20 avances |
| Forma del `contexto` de `validarEntrada` y texto de cada mensaje de rechazo, que la Construction I dejó para la Construction II | Construction I y Construction II | `escala` recibe `{ nivel }`, `fechaAvance` recibe `{ inicio, fin }` y `duracion` y `porcentajeAvance` reciben null. Cuatro mensajes son literales del Excel y los demás son de diseño (estado por confirmar con el juez) |
| Lo que devuelve exactamente `evaluarPI`, que la Construction I dejó abierto | Construction I y Construction II | `{ casa, cronograma, seguimiento }` como tres unidades independientes; el seguimiento es el de la actividad abierta y queda cerrado si no se indica ninguna (estado por confirmar con el juez) |
| Pantalla de la Casa: si con la Casa sin orden o vacía se muestran las filas 108 a 110 en ceros, la forma de las celdas de valoración y el aspecto de la cuadrícula de 50 por 50 | Elaboration I, Elaboration II y Construction II | Sin orden no se muestran las filas 108 a 110, solo el total de importancias, los objetivos y el aviso. La opción sin relación se llama "Sin relación" y las otras muestran el valor de la escala entre paréntesis. El valor de la escala se guarda como texto, y un mensaje de máximo o de rechazo permanece hasta el siguiente evento de la Casa |
| Pantallas de las fichas y de lo que no tiene descripción | Construction II | No existe "Ver Fichas": la ficha está siempre a la vista bajo su lista. Se puede elegir un renglón sin descripción, a diferencia del Excel. "Limpiar Datos" pide confirmación aunque la ficha ya esté vacía y deja una ficha en blanco, así que una clave ajena a la forma canónica desaparece. Elegir o limpiar una ficha borra los mensajes de la Casa. Los cruces de objetivos o iniciativas sin descripción quedan deshabilitados pero visibles y conservan su valoración, y una iniciativa elegida sin descripción se trata como no elegida sin borrar el índice guardado |
| Qué se conserva al recargar | Construction II | La pantalla activa y la ficha elegida no se guardan: tras recargar se abre la Casa y sin ficha elegida. Se guarda la iniciativa elegida del cronograma. El diagrama solo se pinta con la pantalla Cronograma activa, así que tras recargar hay que abrir la pestaña para verlo |
| Confirmaciones con el diálogo nativo del navegador | Construction II | Es el diálogo nativo, que puede estar bloqueado por la configuración de quien usa la aplicación; entonces las acciones que piden confirmación no se ejecutan |
| Dibujo del cronograma: rótulos, colores y medidas | Construction II | El año y el mes se rotulan al inicio de su tramo y no centrados, con el mes de tres letras y el año de dos cifras cuando su tramo es de una sola columna. Los rótulos de las filas siguen siendo "Actividad n" y la tabla de actividades hace de leyenda. Los colores (barras y domingos en rojo, resumen en amarillo) y las medidas (28 px, 22 px, 140 px y 440 px) son de diseño, no vienen del Excel ni del VUP. El resumen usa posiciones fijas pensadas para una tipografía común |
| Campos de fecha nativos | Construction II | Se comportan como el navegador decida: lo muestran en el formato de su idioma mientras la fecha de fin y el diagrama usan dd/mm/aaaa; una fecha guardada que no existe se ve vacía pero se marca y se conserva; y mientras se teclea el año el campo puede entregar fechas pasajeras que muestren un error por un instante. Una fecha de avance rechazada se queda marcada hasta que el campo pierde el foco, y con el teclado no se puede dejar en blanco una fecha de avance ya escrita. Solo se comprobó en Chromium |
| Seguimiento: máximo de avances y gráfico | Construction II | Máximo de 20 avances por actividad, con un mensaje de diseño (PI.23 fija solo que se avisa). El seguimiento no se dibuja en ningún gráfico, porque las pruebas no definen uno |
| Piezas que un bloque de la Construction II anunció para un commit posterior: las fichas sin pantalla (Cuarto bloque); el rango, las actividades y los avances sin pantalla (Quinto bloque); los rótulos "Actividad n" por posición y el dibujo sin conectar a ninguna pantalla (Sexto bloque); y lo que la Vista del Cronograma dejó pendiente para el seguimiento (Séptimo bloque) | Construction II | El Quinto bloque entrega las fichas; el Séptimo dice que resuelve los puntos 1 y 8 del Sexto (la tabla de actividades hace de leyenda y el dibujo ya está conectado) y el Octavo dice que resuelve lo que el punto 10 del Séptimo dejó pendiente (estado por confirmar con el juez) |
| Lo que la suite automática no ejecuta | Construction II | La suite comprueba funciones de datos, constructores de nodos, un DOM simulado, las hojas en memoria y el texto del script. Los eventos, la sincronización de la pantalla, los campos de fecha nativos, los puntos de llamada del guardado y la descarga del archivo se comprueban leyendo el código y en un navegador real; el juez lo hizo en Chromium 141 en Construction III (estado por confirmar con el juez) |
| Quién ejecuta el plan de pruebas manual de PI (CP-131 a CP-186), con qué frecuencia y cómo se registran los fallos | Construction III y Transition | Ningún caso lo ejecutó completo una persona. El juez ejecutó en Chromium 141 los 53 casos de CP-131 a CP-183 que se pueden ejecutar sin una persona, y Gerson hizo ejecuciones parciales de CP-176, CP-180, CP-181 y CP-185; las casillas "¿Pasó?" y el "Registro de ejecución propio" siguen en blanco |
| Edge y el primer Tab de un campo de fecha (CP-185): que el primer Tab después del año lleve al ícono del calendario sin salir del campo se comprobó en Chromium 141 y para Edge se infiere. Gerson reportó todo correcto, pero no dijo cómo se escriben las partes de la fecha ni qué calendario despliega Edge, y sobre a dónde va el foco con el primer Tab y si la consola quedó sin mensajes en rojo dijo el 2026-12-09 que no entendía esos dos detalles | Construction III y Transition | Sin confirmar para Edge: el Sí del juez se apoya solo en el relato de Gerson, que a la pregunta de a qué se refería su frase "todo salió cómo tu mencionaste, no hubo errores grandes" respondió "ambos" (Excel y Edge); esa frase no confirma ni el foco con el primer Tab ni la consola. El juez recomendó dejar esos dos detalles como no comprobados en Edge e inferidos de Chromium 141, y Gerson no respondió a esa recomendación |
| Cómo muestra Excel de escritorio el archivo `Mtx-PI.xlsx` (CP-176 a CP-181, en particular CP-179): Gerson dijo el 2026-12-09 que los archivos abren en Vista protegida, lo que es normal en Excel con archivos descargados de internet (explicación del juez), y de los detalles que el juez le listó (alineación, celda D4 en dos líneas, triángulos verdes, suma 10 de C3 a C5, H47 y B5) escribió "todo salió cómo tu mencionaste, no hubo errores grandes" | Construction III y Transition | Faltan el Sí o No de Gerson por caso, sus anotaciones celda por celda y si Excel mostró un mensaje de reparación al habilitar la edición, que no mencionó; "no hubo errores grandes" no afirma que no hubiera diferencias menores y no distingue entre CP-176 y CP-181. El juez leyó el contenido de los archivos y coincide con el plan; cómo los muestra Excel solo consta por ese reporte general |
| Registro de las exportaciones de CP-180 y CP-181 y lo que Gerson no reportó de CP-181: los archivos y las capturas que envió por el chat no están en el repositorio y las capturas no muestran el navegador; Gerson reportó el 2026-12-09 que en pantalla no apareció ningún aviso, como CP-181 exige, pero no reportó si la página abrió en BCG tras el reinicio de datos; y el paso 1 de CP-181 no dice que haya que pulsar "PI" después del reinicio | Transition | Los tamaños y los SHA-256 de los tres archivos quedan en la tabla del Transition para cotejarlos si se conservan. La redacción del caso podría corregirse y no se aplicó |
| Firefox (CP-186) no se ejecutó | Construction III y Transition | Límite conocido, por decisión de Gerson: no consta ninguna prueba de PI en Firefox y el comportamiento de los campos de fecha nativos allí sigue sin comprobarse. Toca el punto de la sección D sobre los navegadores y las versiones mínimas |
| Uso de PI en un celular o en Safari | Construction III | No se atiende: mientras no haya requisito no hay casos |
| Formato de los archivos de Excel exportados (requisito nuevo transversal del 2026-12-07): qué nivel de solución se elige (el 1 con la librería actual o el 2 con color, negrita, bordes y paneles inmovilizados) y, si es el 2, con qué librería o con qué modificación del XML; el peso que esa librería añadiría a `index.html` no se midió | Transition | Decidido el 2026-12-09 (ver la Elaboration del requisito transversal): nivel 2 sin paneles inmovilizados, con la librería `xlsx-js-style` 1.2.0; el peso real en `index.html` no se midió (solo hay una estimación del juez) |
| Aspecto del archivo exportado: colores, qué se resalta y anchos | Transition | Decidido el 2026-12-09 (ver la Elaboration del requisito transversal): un color por parte del módulo, estados, errores, totales, diagnósticos y primer lugar resaltados, anchos ajustados y texto ajustado en las celdas largas; colores y medidas provisionales |

### 5. Reflexión

Preguntas de VUP para responder a mano. No las respondió la IA.

**1. ¿Qué fue lo más importante de la especificación?**

Respuesta:

**2. ¿Qué harías distinto?**

Respuesta:

**3. ¿Qué te sorprendió de cómo la IA implementó los requisitos?**

Respuesta:

**4. ¿Cómo ayudó tener un plan de pruebas claro?**

Respuesta:

**5. ¿Qué agregarías si siguieras desarrollando el proyecto?**

Respuesta:

## Inception — Módulo 2: Análisis Estructural

Objetivo de la fase: abrir un segundo ciclo VUP dentro de este mismo documento, para el módulo de Análisis Estructural, con la misma estructura de la Inception original. Esta fase no escribe código, no define firmas de componentes ni pruebas Given-When-Then (eso es Elaboration I de este módulo) y no modifica `index.html` ni `tests/`. El módulo reutiliza la visión, la justificación y los requisitos no funcionales generales de la Inception original; aquí solo se agrega lo que es propio de Análisis Estructural.

### Nombre del módulo

Análisis Estructural (técnica MICMAC de Godet, adaptada por el profesor del curso).

### Alcance v1

Este módulo es una sola herramienta con cuatro etapas internas, no un conjunto de matrices independientes entre sí. Todo lo que sigue se apoya en la revisión directa que hizo el juez de los archivos originales del profesor (ver "Fuentes consultadas").

Etapas de la herramienta:

1. **Carga de variables.** El estudiante define las variables de su tema de análisis. La guía del profesor admite hasta 200; el uso real de un curso probablemente es mucho menor [VERIFICAR, punto 2 de la lista de abajo].
2. **Matriz de influencias directas.** Una matriz de N filas por N columnas, donde el estudiante califica de 0 a 4 cuánto influye cada variable (fila) sobre cada otra (columna): 0 no influye, 1 débil, 2 moderada, 3 fuerte, 4 muy fuerte. La diagonal queda bloqueada: una variable no se califica a sí misma.
3. **Motricidad, dependencia y plano estratégico.** El sistema calcula, para cada variable, la motricidad (suma de su fila: cuánto influye sobre las demás) y la dependencia (suma de su columna: cuánto la influyen las demás), y la ubica como un punto en un plano con la motricidad en el eje Y y la dependencia en el eje X.
4. **Selección para la siguiente etapa.** Junto al gráfico hay una tabla de ranking donde el estudiante marca con SÍ o NO cuáles variables pasan a la siguiente etapa de su trabajo. Una hoja final de solo lectura muestra la lista de las variables marcadas con SÍ.

Lo que hace el gráfico en v1:

- **Cuadrantes.** Las dos líneas que dividen el plano NO van en el promedio de los valores cargados. Van exactamente en la mitad del máximo de motricidad observado entre todas las variables (eje Y) y en la mitad del máximo de dependencia observado (eje X). Esto se verificó leyendo el código VBA del Excel original; no es una suposición de la teoría MICMAC de manual.
- **Rótulos oficiales de los cuatro cuadrantes.** Los que rotula el gráfico real del Excel, el que ve el estudiante: INDEPENDIENTES (motricidad alta, dependencia baja), AMBIGUAS (motricidad alta, dependencia alta), AUTONOMAS (motricidad baja, dependencia baja) y DEPENDIENTES (motricidad baja, dependencia alta). Son la terminología estándar de MICMAC y son los rótulos del sistema.
- **Descripción complementaria.** El PDF "Qué carga usted y qué sale solo" usa lenguaje llano para los mismos cuatro cuadrantes, en el mismo orden: "Las que hay que mover", "Inestables", "Se dejan para después" y "Resultados". Se usan solo como texto de apoyo si hace falta, no como rótulos del gráfico.
- **Proyección sobre la diagonal.** Para cada variable, el gráfico dibuja una línea desde su punto (dependencia, motricidad) hasta su proyección sobre la diagonal de igualdad, el punto donde motricidad y dependencia serían iguales: ((dependencia + motricidad) / 2, (dependencia + motricidad) / 2). Ningún PDF lo menciona, pero el código del Excel lo construye siempre y lo muestra, así que forma parte del alcance v1.

Lo que v1 no incluye de este módulo: la "siguiente etapa" del trabajo del estudiante a la que pasan las variables marcadas con SÍ. El módulo solo entrega la lista de las marcadas.

### Historia de usuario

Como estudiante, quiero cargar las variables de mi tema de análisis y calificar en una matriz cuánto influye cada una sobre las demás, para que el sistema calcule automáticamente su motricidad y dependencia, las ubique en el plano estratégico según esos valores, y me permita marcar cuáles paso a la siguiente etapa de mi trabajo.

Es una sola historia porque el módulo es una sola herramienta con cuatro etapas encadenadas: cada etapa toma como entrada lo que produjo la anterior, y ninguna se usa por separado.

### Requisitos no funcionales específicos del módulo

Ya cubiertos por los requisitos no funcionales generales de la Inception original y por lo tanto no se repiten: cálculo íntegro en el navegador, apertura con doble clic sin instalación, interfaz usable por un estudiante sin conocimientos técnicos, y guardado automático del progreso en localStorage. Los que no están cubiertos:

- **Fidelidad a la regla del profesor, no a la bibliografía.** El requisito general pide coincidir con las fórmulas clásicas verificables contra un caso de bibliografía conocido. En este módulo la referencia autoritativa es el código VBA del Excel del profesor, porque adapta la técnica: las líneas de los cuadrantes van en la mitad del máximo observado, no en el promedio. Donde la teoría de manual y el Excel del profesor difieran, el sistema sigue al Excel.
- **Tamaño de la matriz.** La matriz y el gráfico deben seguir siendo utilizables, dentro de una sola página sin backend, con el máximo que admite la guía del profesor: 200 variables, es decir una matriz de 200 por 200 con la diagonal bloqueada. No se fija todavía un tiempo de respuesta objetivo [VERIFICAR, punto 2 de la lista de abajo].
- **Diagonal no editable.** La diagonal debe quedar bloqueada de forma que el estudiante no pueda calificarla, tal como el Excel original.

### Riesgos de desarrollo y puntos [VERIFICAR] de este módulo

Riesgos:

- La base de datos original del profesor (`data-ae.accdb`) está protegida con contraseña y no se pudo abrir. No hay un caso ya resuelto contra el cual validar los cálculos de este módulo. Igual que en el módulo 1, hay que construir casos de prueba propios a partir de las reglas ya verificadas en el código VBA (motricidad como suma de fila, dependencia como suma de columna, líneas en la mitad del máximo, proyección sobre la diagonal).
- La lógica de la tabla de ranking vive en una consulta guardada dentro de esa misma base protegida, así que no pudo inspeccionarse (ver punto 1 de la lista siguiente).

Puntos [VERIFICAR] para el profesor:

1. **Criterio de orden de la tabla de "ranking estratégico".** No se pudo determinar qué ordena esa tabla: si es simplemente el orden de carga (V1, V2, V3...) o algún criterio de importancia. El cálculo real vive en la consulta guardada `c03_Motricidad_Dependencia` de la base Access protegida con contraseña, que no se pudo abrir.
2. **Cantidad máxima de variables para el curso.** La guía del profesor dice hasta 200, pero el uso real de un curso probablemente es mucho menor. Falta confirmar el máximo que debe soportar v1, porque de eso depende cuánto pesa el requisito de tamaño de la matriz.

### Fuentes consultadas

Archivos originales del profesor, en `C:\Obsidian\Mi_Segundo_Cerebro\07_gestion_estrategica_software\Modelos Estrategicos\`, revisados directamente por el juez (la sesión de Cowork del Project "Prompt Engineering") y usados aquí como hallazgos verificados:

- `Soft Analisis Estructural.xlsm`: el Excel con macros. De su código VBA salen las reglas de los cuadrantes (mitad del máximo observado), los rótulos del gráfico y la línea de proyección sobre la diagonal.
- `Que carga usted y que sale solo.pdf`: qué carga el estudiante y qué sale solo; fuente de los nombres en lenguaje llano de los cuadrantes.
- `Guia de uso - Cargar los Modelos Estrategicos.pdf`: fuente del máximo de 200 variables.
- `Manual tecnico - Modelos Estrategicos.pdf`.
- `data-ae.accdb`: base Access protegida con contraseña, que no se pudo abrir. Contiene la consulta `c03_Motricidad_Dependencia`.

Este Inception se escribió a partir de esos hallazgos, tal como los entregó el juez. El constructor no volvió a abrir los archivos originales en esta fase.

## Elaboration I — Módulo 2: Análisis Estructural

Objetivo de la fase: definir, para la historia de usuario del módulo, pruebas de aceptación concretas en formato Given-When-Then (Dado / Cuando / Entonces), con valores numéricos y resultado esperado exacto. No hay código en esta fase. Los resultados esperados de la prueba AE.1 los verificó el juez aritméticamente y se transcriben tal cual; los de las demás pruebas se calcularon a mano a partir de las fórmulas de abajo y se revisaron fila por fila y columna por columna.

Convenciones de esta sección:

- La numeración es "Prueba AE.n" (AE por Análisis Estructural) y no "Prueba X.Y", porque el módulo tiene una sola historia y las pruebas 1.1 a 7.1 ya pertenecen al Módulo 1.
- Notación de las matrices: la fila influye sobre la columna, la calificación va de 0 a 4 y la diagonal (marcada con "-") está bloqueada. Las variables se llaman V1, V2, V3... en el orden en que se cargan.
- Los valores numéricos se comparan con dos decimales. Las proyecciones se citan con cuatro decimales solo para que se puedan verificar a mano.
- Las marcas [VERIFICAR] señalan una convención que debe confirmarse con el profesor o con el juez. Se consolidan al final de esta sección.

Fórmulas verificadas contra el código VBA original en Inception, que estas pruebas no rederivan:

- motricidad(Vi) = suma de la fila i de la matriz.
- dependencia(Vi) = suma de la columna i de la matriz.
- corteY = (máximo de motricidad entre todas las variables) / 2.
- corteX = (máximo de dependencia entre todas las variables) / 2.
- Cuadrante: motricidad >= corteY y dependencia < corteX es INDEPENDIENTES. Motricidad >= corteY y dependencia >= corteX es AMBIGUAS. Motricidad < corteY y dependencia < corteX es AUTONOMAS. Motricidad < corteY y dependencia >= corteX es DEPENDIENTES. Un valor exactamente en el corte cuenta como alta en ese eje.
- Proyección (x) = (motricidad − dependencia) / 2.
- Proyección (y) = |dependencia − motricidad| / √2.

### Historia: Análisis Estructural

**Prueba AE.1: cuatro variables que cubren los cuatro cuadrantes**

- Dado que el estudiante carga cuatro variables y califica la matriz de influencias así:

  | | V1 | V2 | V3 | V4 |
  |---|---|---|---|---|
  | V1 | - | 4 | 0 | 4 |
  | V2 | 1 | - | 2 | 4 |
  | V3 | 0 | 1 | - | 0 |
  | V4 | 0 | 2 | 0 | - |

- Cuando el sistema calcula el análisis
- Entonces se cumple todo lo siguiente:
  - Los cortes son corteY = 4 y corteX = 4 (el máximo de motricidad es 8, la de V1, y el máximo de dependencia es 8, la de V4).
  - Resultado por variable:

    | Variable | Motricidad | Dependencia | Cuadrante | Proyección (x, y) |
    |---|---|---|---|---|
    | V1 | 8 | 1 | INDEPENDIENTES | (3.5, 4.9497) |
    | V2 | 7 | 7 | AMBIGUAS | (0, 0) |
    | V3 | 1 | 2 | AUTONOMAS | (−0.5, 0.7071) |
    | V4 | 2 | 8 | DEPENDIENTES | (−3, 4.2426) |

  - Cada cuadrante tiene exactamente una variable, así que esta prueba ejercita los cuatro rótulos a la vez.
  - V2 tiene motricidad igual a dependencia, por lo que cae sobre la diagonal de igualdad y su proyección es (0, 0).

**Prueba AE.2: motricidad exactamente en el corte [VERIFICAR]**

- Dado que el estudiante califica tres variables así:

  | | V1 | V2 | V3 |
  |---|---|---|---|
  | V1 | - | 2 | 2 |
  | V2 | 1 | - | 1 |
  | V3 | 0 | 0 | - |

- Cuando el sistema calcula el análisis
- Entonces las motricidades son V1 = 4, V2 = 2 y V3 = 0, y las dependencias son V1 = 1, V2 = 2 y V3 = 3. Por tanto corteY = 4 / 2 = 2 y corteX = 3 / 2 = 1.5. V2 tiene motricidad 2, exactamente igual a corteY, y cuenta como alta. El resultado es:
  - V1: INDEPENDIENTES.
  - V2: AMBIGUAS.
  - V3: DEPENDIENTES.

El juez fijó que un valor exactamente en el corte cuenta como "alta" en ese eje, la misma lógica que el umbral del BCG en el Módulo 1: un valor justo en el corte cuenta como la clasificación más notable. Queda pendiente de confirmar con el profesor, igual que el umbral del BCG.

**Prueba AE.3: dependencia exactamente en el corte [VERIFICAR]**

- Dado que el estudiante califica tres variables así (es la matriz de AE.2 transpuesta):

  | | V1 | V2 | V3 |
  |---|---|---|---|
  | V1 | - | 1 | 0 |
  | V2 | 2 | - | 0 |
  | V3 | 2 | 1 | - |

- Cuando el sistema calcula el análisis
- Entonces las motricidades son V1 = 1, V2 = 2 y V3 = 3, y las dependencias son V1 = 4, V2 = 2 y V3 = 0. Por tanto corteY = 3 / 2 = 1.5 y corteX = 4 / 2 = 2. V2 tiene dependencia 2, exactamente igual a corteX, y cuenta como alta. El resultado es:
  - V1: DEPENDIENTES.
  - V2: AMBIGUAS.
  - V3: INDEPENDIENTES.

Aplica la misma convención de valor en el corte que AE.2.

**Prueba AE.4: los cortes están en la mitad del máximo, no en el promedio**

- Dado que el estudiante califica cuatro variables así:

  | | V1 | V2 | V3 | V4 |
  |---|---|---|---|---|
  | V1 | - | 4 | 4 | 4 |
  | V2 | 3 | - | 2 | 2 |
  | V3 | 3 | 2 | - | 2 |
  | V4 | 3 | 2 | 2 | - |

- Cuando el sistema calcula el análisis
- Entonces las motricidades son V1 = 12, V2 = 7, V3 = 7 y V4 = 7, y las dependencias son V1 = 9, V2 = 8, V3 = 8 y V4 = 8. Los cortes son corteY = 12 / 2 = 6 y corteX = 9 / 2 = 4.5, y las cuatro variables quedan en AMBIGUAS. (Si los cortes se pusieran en el promedio, que es 33 / 4 = 8.25 en los dos ejes, V2, V3 y V4 caerían en AUTONOMAS y solo V1 en AMBIGUAS. Esta prueba detecta ese error.)

**Prueba AE.5: la diagonal está bloqueada**

- Dado que el estudiante tiene cargadas tres variables y abre la matriz de influencias
- Cuando intenta escribir una calificación en una celda de la diagonal (V1 con V1, V2 con V2 o V3 con V3)
- Entonces el sistema no le permite escribir en esas celdas. Además, las celdas de la diagonal no cuentan como celdas sin calificar: si el estudiante completa las seis celdas fuera de la diagonal, la matriz se considera completa y el sistema calcula.

**Prueba AE.6: celdas sin calificar y valores fuera de rango**

Misma regla que el resto del sistema (la función `evaluarMatriz` ya existente), aplicada a tres variables con las seis celdas fuera de la diagonal.

- Dado que el estudiante tiene cargadas tres variables
- Cuando se presentan estos tres casos por separado
- Entonces el sistema responde así en cada uno:
  - Ninguna de las seis celdas tiene valor: estado "vacía". No se muestra ningún error, no se calcula nada y no hay gráfico.
  - Cinco celdas tienen valor y una está en blanco: estado "inválida". Se muestra el error de campos vacíos del sistema (la redacción exacta se define en el diseño), no se calcula nada y no hay gráfico.
  - Las seis celdas tienen valor, pero una es 5 (o −1): estado "inválida". Se muestra un error que indica que la calificación debe estar entre 0 y 4, no se calcula nada y no hay gráfico.
- Los datos escritos se conservan en los tres casos: el estudiante no pierde lo que ya escribió.

**Prueba AE.7: mínimo de dos variables**

- Dado que el estudiante carga una sola variable, V1
- Cuando abre la matriz de influencias
- Entonces no hay ninguna celda que calificar (la única celda es la diagonal, bloqueada), y el sistema trata la situación igual que una matriz vacía: estado "vacía", sin error, sin cálculo y sin gráfico.

- Dado que el estudiante carga dos variables y califica V1 sobre V2 = 3 y V2 sobre V1 = 1
- Cuando el sistema calcula el análisis
- Entonces las motricidades son V1 = 3 y V2 = 1, las dependencias son V1 = 1 y V2 = 3, y corteY = corteX = 3 / 2 = 1.5. V1 queda en INDEPENDIENTES con proyección (1, 1.4142) y V2 en DEPENDIENTES con proyección (−1, 1.4142).

**Prueba AE.8: tabla de ranking y hoja Validadas en orden de carga [VERIFICAR]**

- Dado el análisis de la prueba AE.1 ya calculado
- Cuando el estudiante marca V4 con SÍ, V2 con NO, V3 con NO y, por último, V1 con SÍ
- Entonces se cumple todo lo siguiente:
  - La tabla de ranking lista las cuatro variables en orden de carga: V1, V2, V3, V4.
  - La hoja Validadas (la hoja final de solo lectura) lista exactamente V1 y V4, en ese orden, aunque V4 se haya marcado antes que V1.
  - La hoja Validadas no permite editar ninguna marca.

El orden de carga es un criterio provisional: el criterio real de la tabla de ranking no se pudo verificar (punto 1 de los [VERIFICAR] de la Inception de este módulo). Si el profesor confirma otro criterio, esta prueba debe reescribirse.

**Prueba AE.9: ninguna variable marcada con SÍ**

- Dado el análisis de la prueba AE.1 ya calculado
- Cuando el estudiante no marca ninguna variable con SÍ (todas en NO o sin marcar)
- Entonces la hoja Validadas queda sin ninguna variable en su lista, sin error y sin bloquear el resto del módulo.

**Prueba AE.10: los datos siguen tras recargar**

- Dado el análisis de la prueba AE.1 con las marcas de la prueba AE.8
- Cuando el estudiante recarga la página o vuelve a abrir el archivo
- Entonces las cuatro variables, las calificaciones de la matriz y las marcas SÍ y NO siguen ahí, el sistema recalcula los mismos resultados de la prueba AE.1 y la hoja Validadas vuelve a listar V1 y V4. Esto aplica al módulo el requisito general de guardado automático de la Inception original.

### Resumen de la fase

| Prueba | Qué verifica | Estado |
|---|---|---|
| AE.1 | Motricidad, dependencia, cortes, los cuatro cuadrantes y las proyecciones | Con prueba concreta |
| AE.2 | Motricidad exactamente en corteY | Con prueba concreta, convención del juez, confirmación del profesor pendiente [VERIFICAR] |
| AE.3 | Dependencia exactamente en corteX | Con prueba concreta, convención del juez, confirmación del profesor pendiente [VERIFICAR] |
| AE.4 | Cortes en la mitad del máximo, no en el promedio | Con prueba concreta |
| AE.5 | Diagonal bloqueada | Con prueba concreta |
| AE.6 | Celdas sin calificar (vacía e inválida) y valores fuera de rango | Con prueba concreta |
| AE.7 | Mínimo de dos variables | Con prueba concreta |
| AE.8 | Tabla de ranking y hoja Validadas en orden de carga | Con prueba concreta, orden provisional [VERIFICAR] |
| AE.9 | Ninguna variable marcada con SÍ | Con prueba concreta |
| AE.10 | Persistencia al recargar | Con prueba concreta |

Total: 10 pruebas Given-When-Then.

Puntos [VERIFICAR] de esta fase:

1. **Valor exactamente en el corte, resuelto por el juez.** Cuenta como alta en ese eje (fórmulas corregidas arriba: motricidad >= corteY, dependencia >= corteX). Es la misma lógica que el umbral del BCG en el Módulo 1. Queda pendiente de confirmar con el profesor, igual que ese umbral.
2. **Significado de la proyección, aclarado por el juez.** No hay contradicción: son dos cosas distintas del mismo código VBA. El punto de proyección sobre la diagonal, ((dependencia + motricidad) / 2, mismo valor en los dos ejes), es el punto al que el gráfico dibuja una línea desde cada variable; para V1 de AE.1 es (4.5, 4.5), y no se guarda como dato, solo se dibuja. Las fórmulas verificadas de proyección (x) e (y) son dos valores distintos, derivados de ese mismo punto, que sí se guardan en la tabla de ranking del Excel original: (x) es el desplazamiento con signo entre la variable y el punto de proyección; (y) es la distancia real, siempre positiva, entre la variable y ese mismo punto. Las pruebas de esta fase usan correctamente (x) e (y); no hace falta cambiar ninguna.
3. **Criterio de orden de la tabla de ranking y de la hoja Validadas.** Provisional: orden de carga (V1, V2, V3...). El criterio real vive en una consulta de la base Access protegida y no se pudo verificar (punto 1 de la Inception de este módulo).
4. **Calificaciones con decimales.** La escala es de 0 a 4 con cinco niveles con nombre. Ninguna prueba fija si un valor como 2.5 se rechaza. Se asume que sí, igual que las clasificaciones de EFI, EFE y MPC en el Módulo 1, pero no se fija con una prueba numérica.
5. **Redacción y estado inicial de las marcas.** Las pruebas AE.6 y AE.9 no fijan la redacción exacta de los mensajes de error ni de una lista vacía, que se definen en el diseño. Tampoco se fija si una variable recién cargada aparece como NO o sin marcar; las pruebas AE.8 y AE.9 no dependen de eso.

## Elaboration II — Módulo 2: Análisis Estructural

Objetivo de la fase: definir qué suma Análisis Estructural a la arquitectura de seis componentes ya fijada en Elaboration II del Módulo 1, con escenarios y diagramas, sin escribir código. Las fórmulas, clasificaciones y reglas de validación ya fijadas en Elaboration I de este módulo (pruebas AE.1 a AE.10) no se reinterpretan aquí; los componentes solo las aplican. Lo que esta fase no resuelve se marca [VERIFICAR] y se consolida al final.

Principios de la arquitectura: se mantienen los del Módulo 1 sin cambios. La Vista es el único orquestador, el Validador y el Motor de Cálculo no dependen del navegador, los datos ingresados se guardan en cada cambio sean válidos o no, y los resultados solo se calculan y muestran cuando la validación pasa. Lo que Análisis Estructural suma a la fuente de verdad: lo que el usuario ingresó son las variables, las calificaciones de la matriz y las marcas SÍ y NO. La motricidad, la dependencia, los cortes, los cuadrantes y las proyecciones se recalculan cuando hacen falta y no se guardan. Las marcas SÍ y NO sí se guardan, porque son datos del estudiante y no se pueden derivar de nada.

### 1. Componentes del framework

No se repite la tabla de los seis componentes del Módulo 1. Solo se agrega lo que Análisis Estructural suma a cada uno.

| Componente | Qué suma Análisis Estructural |
|---|---|
| Vista | Ningún método nuevo. Reutiliza `renderFormulario`, `renderResultados` y `despacharEvento` con un octavo valor de matriz, `"AE"`, para la matriz NxN de influencias, la tabla de ranking con sus marcas SÍ y NO y la hoja Validadas (solo lectura). Pregunta abierta para Construction I: si la hoja Validadas necesita su propia función de renderizado o le alcanza `renderResultados` [VERIFICAR]. |
| Validador | Probablemente reutiliza `validarCamposVacios` y `validarRango` aplicados a las celdas fuera de la diagonal (rango de 0 a 4, y mínimo de dos variables), sin método nuevo. Pregunta abierta para Construction I, no se decide aquí [VERIFICAR]. |
| Motor de Cálculo | Método nuevo `calcularAE(variables, matriz)`. Aplica exactamente las fórmulas ya fijadas y probadas en Elaboration I: motricidad (suma de la fila), dependencia (suma de la columna), corteY y corteX (mitad del máximo observado), cuadrante (un valor exactamente en el corte cuenta como alta) y proyección (x) e (y). Devuelve un `ResultadoAE` con esos valores por variable y los dos cortes. |
| Motor de Gráficos | Método nuevo `dibujarAE(resultado)`. Dibuja el plano con la dependencia en el eje X y la motricidad en el eje Y, las dos líneas de corte, los cuatro cuadrantes rotulados (INDEPENDIENTES, AMBIGUAS, AUTONOMAS y DEPENDIENTES), el punto de cada variable y su línea hasta el punto de proyección sobre la diagonal de igualdad. |
| Persistencia | Sin cambios: se reutiliza tal cual. Guarda las variables, la matriz y las marcas como parte del estado de la sesión. |
| Exportador | Sin cambios: se reutiliza tal cual. Qué contiene el archivo de este módulo queda abierto en el escenario AE-3. |

Consecuencia que debe recogerse en Construction I de este módulo: la decisión de Construction I del Módulo 1 dice que `matriz` es siempre uno de siete strings (`"BCG"`, `"EFI"`, `"EFE"`, `"MPC"`, `"PEYEA"`, `"MIE"`, `"GE"`). Con `"AE"` pasan a ser ocho, por lo que esa frase quedará desactualizada y pedirá un commit de sincronización en esa fase, igual que en fases anteriores. Tampoco se decide aquí cómo se acomodan los datos de este módulo en el estado guardado ni si el formato guardado cambia de versión [VERIFICAR].

Relación con las pruebas de Elaboration I de este módulo. Se usa una tabla aparte de la del Módulo 1, porque aquí las pruebas se cruzan contra los dos métodos nuevos y no contra componentes completos:

| Prueba | `calcularAE` | `dibujarAE` | Otros componentes que la ejercitan |
|---|---|---|---|
| AE.1 | Motricidad, dependencia, cortes, cuadrantes y proyecciones de las cuatro variables | Los cuatro cuadrantes rotulados, cuatro puntos y cuatro líneas de proyección | Vista |
| AE.2 | Cuadrante de V2 con motricidad exactamente en corteY | Posición del punto de V2 en AMBIGUAS | |
| AE.3 | Cuadrante de V2 con dependencia exactamente en corteX | Posición del punto de V2 en AMBIGUAS | |
| AE.4 | Cortes en la mitad del máximo y no en el promedio | Posición de las líneas de corte en el plano | |
| AE.5 | No se invoca | No se invoca | Vista (las celdas de la diagonal no se pueden escribir) y Validador (la diagonal no cuenta como celda sin calificar) |
| AE.6 | No se invoca | No se invoca | Validador (matriz incompleta y valor fuera de rango) y Vista (muestra el error o no muestra nada) |
| AE.7 | Cálculo con dos variables | Gráfico con dos variables | Validador y Vista (una sola variable se trata como vacía) |
| AE.8 | No interviene | No interviene | Vista (tabla de ranking y hoja Validadas en orden de carga) y Persistencia (guarda las marcas) |
| AE.9 | No interviene | No interviene | Vista (hoja Validadas sin variables) |
| AE.10 | Recalcula los mismos resultados de AE.1 | Vuelve a dibujar el mismo gráfico | Persistencia, Validador y Vista |

### 2. Escenarios (plays)

**Escenario AE-1: flujo principal, de la carga a la selección**

El estudiante abre el módulo de Análisis Estructural y carga las cuatro variables V1 a V4. Con cada cambio, la Vista pide a la Persistencia que guarde el estado. Cuando completa las doce celdas fuera de la diagonal con las calificaciones de la prueba AE.1, la Vista pasa los datos al Validador, que confirma que todas las celdas tienen un valor de 0 a 4 y que hay al menos dos variables. La Vista pasa las variables y la matriz al Motor de Cálculo, que devuelve para cada variable su motricidad y dependencia (8 y 1, 7 y 7, 1 y 2, 2 y 8), los cortes (4 y 4), el cuadrante (INDEPENDIENTES, AMBIGUAS, AUTONOMAS, DEPENDIENTES) y la proyección. La Vista entrega ese resultado al Motor de Gráficos, que dibuja el plano con los cuatro cuadrantes, los cuatro puntos y sus líneas de proyección, y muestra la tabla de ranking en orden de carga. Después el estudiante marca V1 y V4 con SÍ y V2 y V3 con NO, como en la prueba AE.8. Cada marca la guarda la Persistencia y la Vista actualiza la hoja Validadas, que lista V1 y V4. Las marcas no cambian ningún resultado calculado, así que en ese paso no se invocan el Validador ni los motores.
Componentes: Vista, Persistencia, Validador, Motor de Cálculo, Motor de Gráficos.

**Escenario AE-2: rechazo por matriz incompleta**

El estudiante tiene tres variables cargadas y completa solo cinco de las seis celdas fuera de la diagonal, como en la prueba AE.6. La Vista guarda el estado en la Persistencia y pasa los datos al Validador, que detecta una celda sin calificar y devuelve el error. La Vista muestra el error y no muestra resultados ni gráfico. El Motor de Cálculo y el Motor de Gráficos no se invocan. Con ninguna celda escrita, o con una sola variable, la Vista sigue el mismo camino pero no muestra ningún error, porque la matriz está en estado "vacía". Con un valor fuera de 0 a 4 (por ejemplo 5), el Validador devuelve un error de rango y el flujo se corta igual.
Componentes: Vista, Persistencia, Validador.
Este escenario cubre las pruebas AE.6 y la parte de AE.7 con una sola variable. Tiene el mismo patrón que el escenario 3 del Módulo 1: el flujo se corta en la validación.

**Escenario AE-3: exportación a Excel**

Con el análisis de AE.1 ya calculado y válido, el usuario pulsa "Exportar". La Vista pasa los datos al Validador, que confirma que sean válidos. La Vista pide el resultado al Motor de Cálculo y entrega al Exportador el módulo, los datos ingresados y el resultado. El Exportador genera el archivo .xlsx con la librería embebida y la Vista dispara la descarga, todo sin conexión a internet. Si los datos no son válidos, la Vista muestra los errores y no llama al Exportador, como en el escenario 4 del Módulo 1.
Componentes: Vista, Validador, Motor de Cálculo, Exportador.
[VERIFICAR] qué contiene la hoja de datos de una matriz NxN: la matriz de influencias cruda (N filas por N columnas, con la diagonal vacía), los resultados por variable (motricidad, dependencia, cuadrante y proyección), o las dos cosas en hojas separadas. Falta decidir también si el archivo incluye las marcas SÍ y NO y la lista de Validadas. Como referencia, el Módulo 1 exporta dos hojas, "Datos" y "Resultados", con solo valores y sin imagen del gráfico, de forma provisional.

**Escenario AE-4: recuperación tras recargar**

El estudiante recarga la página o vuelve a abrir el archivo, con el análisis de AE.1 y las marcas de AE.8 ya guardados. La Vista pide a la Persistencia el estado guardado. Si existe, la Vista vuelve a llenar las variables, la matriz y las marcas, y el Validador revisa los datos. Como la matriz está completa y es válida, el Motor de Cálculo recalcula los mismos resultados de AE.1 y el Motor de Gráficos vuelve a dibujar el plano; la hoja Validadas vuelve a listar V1 y V4. Si la matriz estuviera incompleta, se muestran sus datos sin resultado. Si el almacenamiento está vacío, corrupto o inaccesible, la Persistencia devuelve un estado vacío y la Vista muestra el módulo en blanco.
Componentes: Vista, Persistencia, Validador, Motor de Cálculo, Motor de Gráficos.
Este escenario cubre la prueba AE.10. Aplica a este módulo los mismos puntos abiertos del escenario 5 del Módulo 1 (mensajes de error de una matriz incompleta tras la recarga y aviso al descartar un estado corrupto), sin agregar otros.

Cobertura de componentes por escenario:

| Componente | AE-1 | AE-2 | AE-3 | AE-4 |
|---|---|---|---|---|
| Vista | sí | sí | sí | sí |
| Validador | sí | sí | sí | sí |
| Motor de Cálculo | sí | no | sí | sí |
| Motor de Gráficos | sí | no | no | sí |
| Persistencia | sí | sí | no | sí |
| Exportador | no | no | sí | no |

### 3. Diagramas

**Diagrama de clases**

No se crea un diagrama nuevo. Se editó el `classDiagram` de la Elaboration II del Módulo 1 (arriba, en este documento) para agregar `+calcularAE(variables, matriz) ResultadoAE` a `MotorCalculo` y `+dibujarAE(resultado)` a `MotorGraficos`. Las demás clases y relaciones no cambian.

**Diagrama de secuencia del escenario AE-1: flujo principal**

```mermaid
sequenceDiagram
    autonumber
    actor U as Usuario
    participant V as Vista
    participant P as Persistencia
    participant VA as Validador
    participant MC as Motor de Cálculo
    participant MG as Motor de Gráficos
    U->>V: carga las variables y califica la matriz de influencias
    V->>P: guardar(estado)
    V->>VA: validar(AE, datos)
    VA-->>V: datos válidos
    V->>MC: calcularAE(variables, matriz)
    MC-->>V: motricidad, dependencia, cortes, cuadrantes y proyecciones
    V->>MG: dibujarAE(resultado)
    MG-->>V: plano con cuadrantes, puntos y líneas de proyección
    V-->>U: muestra resultados, gráfico y tabla de ranking
    U->>V: marca SÍ o NO en cada variable
    V->>P: guardar(estado)
    V-->>U: actualiza la hoja Validadas
```

**Diagrama de secuencia del escenario AE-2: rechazo por matriz incompleta**

```mermaid
sequenceDiagram
    autonumber
    actor U as Usuario
    participant V as Vista
    participant P as Persistencia
    participant VA as Validador
    U->>V: deja una celda de la matriz sin calificar
    V->>P: guardar(estado)
    V->>VA: validar(AE, datos)
    VA-->>V: error, hay celdas sin calificar
    V-->>U: muestra el error sin resultados ni gráfico
```

Los escenarios AE-3 y AE-4 no tienen diagrama propio: siguen la misma secuencia que los escenarios 4 y 5 del Módulo 1, con el valor de matriz `"AE"` y las llamadas `calcularAE` y `dibujarAE` en lugar de las de EFI.

### Puntos nuevos marcados [VERIFICAR] en esta fase

1. Hoja Validadas: si necesita su propia función de renderizado en la Vista o le alcanza `renderResultados`. Se decide en Construction I.
2. Validador: si reutiliza `validarCamposVacios` y `validarRango` sobre las celdas fuera de la diagonal o necesita un método nuevo. Se decide en Construction I.
3. Estructura del Excel exportado del módulo: matriz cruda, resultados por variable o ambas en hojas separadas, y si incluye las marcas SÍ y NO y la lista de Validadas.
4. Estado guardado: cómo se acomodan variables, matriz y marcas, y si el formato guardado cambia de versión. Se decide en Construction I, junto con la sincronización de la frase de las siete siglas.
5. Los puntos abiertos de recuperación de sesión del Módulo 1 (mensajes de error de una matriz incompleta y aviso al descartar un estado corrupto) aplican también a este módulo.
6. Siguen abiertos los puntos de Elaboration I de este módulo: el orden provisional del ranking, las calificaciones con decimales y la redacción de mensajes.

## Construction I — Módulo 2: Análisis Estructural

Objetivo de la fase: resolver las tres preguntas que Elaboration II del Módulo 1 y de este módulo dejaron abiertas para Construction I, y dejar el esqueleto del proyecto extendido con los stubs de Análisis Estructural, sin comportamiento real. Los cuerpos de los métodos están vacíos o llevan un comentario de marcador de posición. Ninguna lógica de cálculo, validación, graficado ni renderizado se implementa en esta fase, y esta fase no toca `index.html` ni `tests/`: el esqueleto sigue viviendo dentro de este documento.

### 1. Decisiones de arquitectura

El stack no cambia: archivo único `index.html`, HTML, CSS y JavaScript sin framework ni backend, SVG para los gráficos, SheetJS embebido y localStorage. Se aplica tal cual a este módulo.

Las tres preguntas abiertas se resuelven con decisiones del juez:

| Pregunta abierta en Elaboration II | Decisión |
|---|---|
| ¿La hoja Validadas necesita su propia función de renderizado en la Vista? | No. Ningún método público nuevo en la Vista. `renderResultados('AE', resultado)` cubre también la hoja Validadas, con una auxiliar privada, `resultadosAE`, que construye tanto la tabla de ranking como la lista filtrada de solo lectura. |
| ¿El Validador necesita un método nuevo para esta matriz? | No. Ningún método público nuevo. `validar('AE', datos)` reutiliza `validarCamposVacios` y `validarRango` sobre las celdas fuera de la diagonal, con una auxiliar privada, `erroresAE`, equivalente a `erroresBCG` para este módulo. `erroresAE` aplica el mínimo de dos variables y excluye la diagonal del conteo de campos vacíos. |
| ¿Cómo se acomodan los datos del módulo en el estado guardado, y cambia la versión del formato? | Es una clave nueva, `datos.AE`, junto a `BCG`, `EFI` y las demás. No cambia la versión del formato guardado. `Persistencia.cargar()` debe devolver `AE` vacío si un estado guardado anterior no la tiene. Su forma está justo debajo. |

Forma de `estado.datos.AE`:

```text
{
  variables: [nombre1, nombre2, ...],
  matriz:    [[null, v12, v13, ...], [v21, null, v23, ...], ...],
  marcas:    [marca1, marca2, ...]
}
```

- `matriz[i][j]` es cuánto influye la variable i sobre la variable j. La diagonal es `null`, no 0: el 0 significa "no influye" y es una calificación hecha, mientras que `null` significa "no aplica".
- `marcas[i]` es `"SI"`, `"NO"` o `null` si no se marcó.
- Ejemplo con los datos de las pruebas AE.1 y AE.8:

```text
{
  variables: ["V1", "V2", "V3", "V4"],
  matriz: [[null, 4, 0, 4],
           [1, null, 2, 4],
           [0, 1, null, 0],
           [0, 2, 0, null]],
  marcas: ["SI", "NO", "NO", "SI"]
}
```

Reglas que acompañan a esa forma:

- **Campos del formulario.** Cada celda de la matriz usa el mismo patrón `data-campo` que las demás matrices, con una ruta como `matriz.0.1` (fila 0, columna 1). Las celdas de la diagonal no llevan campo editable, lo que cumple la prueba AE.5.
- **Agregar y quitar variables.** Quitar una variable sigue la regla ya establecida para BCG y las demás matrices: "− borra siempre el último". Se elimina la última variable, su fila y su columna de la matriz y su marca, nunca una del medio, lo que simplifica el ajuste de la matriz. Agregar una variable suma una fila y una columna al final, con la diagonal en `null`, y una marca `null`.
- **Estado guardado anterior.** Un estado guardado sin `datos.AE` no se descarta: se completa con `AE` vacío, de modo que los datos de las otras matrices sobreviven a la actualización. Además, `"AE"` pasa a ser un valor válido de matriz activa.

### 2. Esqueleto del proyecto

No hay un bloque de código nuevo. Se extendió el esqueleto de la Construction I del Módulo 1 (arriba, en este documento) agregando solo estos stubs, en el lugar de cada componente que corresponde y con la convención de nombres ya usada (`calcularBCG`, `erroresBCG`, `formularioBCG`, `resultadosBCG`). Cada cuerpo queda vacío con un marcador de posición.

| Dónde en el esqueleto | Stub nuevo | Tipo |
|---|---|---|
| `<main>`, después de la sección GE | `<section id="matriz-ae" class="matriz" data-matriz="AE" hidden>` con los cuatro contenedores `formulario`, `errores`, `resultados` y `grafico` | Contenedor HTML |
| Antes de `Validador` | `erroresAE(datos, errores)` | Auxiliar privada |
| `MotorCalculo` | `calcularAE(variables, matriz)` | Método público, ya definido en Elaboration II |
| `MotorGraficos` | `dibujarAE(resultado)` | Método público, ya definido en Elaboration II |
| `Persistencia.cargar` | Solo un comentario: devolver `AE` vacío si el estado guardado no lo trae | Comentario |
| Antes de `Vista` | `formularioAE(datos)` y `resultadosAE(resultado)` | Auxiliares privadas |

Lo que no cambia en el esqueleto: los seis objetos y sus firmas públicas, salvo las dos firmas nuevas de arriba. `Vista`, `Validador`, `Persistencia` y `Exportador` no suman ningún método público. Las auxiliares privadas son funciones sueltas del script, igual que `erroresBCG` y `formularioBCG`: no son métodos de los objetos y no modifican sus firmas.

Con estas extensiones, dos frases de "Correspondencia con Elaboration II" en la Construction I del Módulo 1 describían el esqueleto de ese módulo sin acotarlo: "El script no agrega métodos ni componentes nuevos" y "No hay métodos auxiliares". Un commit de sincronización aparte ya les agregó esa acotación, apuntando a esta sección.

### Puntos nuevos marcados [VERIFICAR] en esta fase

1. Celda fuera de la diagonal sin calificar: la decisión del juez fija `null` para la diagonal pero no para una celda por calificar. Se asume la convención de las demás matrices (texto vacío), de modo que la diagonal se distingue por su posición y no por su valor.
2. Cantidad de variables en un estado limpio: cuántas variables, con qué nombres y con cuántas marcas empieza el módulo. Las demás matrices arrancan con dos filas, y la prueba AE.7 admite una sola variable.
3. Rutas `data-campo` de los nombres de variable y de las marcas: se asume `variables.0` y `marcas.0` por analogía con `matriz.0.1`. La decisión del juez fija solo la de la matriz.

## Construction II — Módulo 2: Análisis Estructural

Objetivo de la fase: implementar en `index.html` la lógica y las pantallas de Análisis Estructural sobre el esqueleto de Construction I, con las fórmulas de Elaboration I ya corregidas. Es la primera fase de este módulo que escribe código. Lo que ya está en las fases anteriores no se repite aquí.

### 1. Qué se implementó

| Pieza | Estado |
|---|---|
| Sección `matriz-ae` y botón "AE" en la navegación | Implementada. El botón lleva el título "Análisis Estructural". El botón de exportar queda habilitado en AE. |
| `formularioAE` | Lista de variables (con "+ Agregar variable" y "− Quitar la última variable") y matriz NxN de influencias. Cada celda usa `data-campo="matriz.i.j"`; la diagonal no tiene campo y se ve bloqueada. Los rótulos de fila y columna son V1, V2, V3... |
| `erroresAE` y `validar('AE')` | Mínimo de dos variables, matriz cuadrada y calificaciones enteras de 0 a 4. La diagonal no cuenta como campo vacío: `validar` solo le pasa a `validarCamposVacios` las celdas fuera de la diagonal. |
| `calcularAE` | Aplica las fórmulas corregidas de Elaboration I (motricidad, dependencia, cortes, cuadrante con el corte como "alto", proyección (x) e (y) y punto de proyección). |
| `dibujarAE` | SVG con la misma técnica de BCG y PEYEA: plano con los cuatro cuadrantes rotulados, las dos líneas de corte, la diagonal de igualdad, un punto por variable rotulado V1, V2... (el nombre completo sale al pasar el mouse) y una línea de cada punto hasta su punto de proyección. |
| `resultadosAE` | Tabla de ranking en orden de carga con la columna SÍ o NO, y la hoja Validadas (lista de solo lectura de las marcadas con SÍ), ambas dentro de `renderResultados('AE', resultado)`. |
| Persistencia | `estadoVacio` trae `AE` vacío. `cargar()` completa `datos.AE` con vacío si un estado guardado anterior no lo trae o lo trae dañado, y conserva los demás datos. Sin cambio de versión del formato. |
| Exportador | Rama `"AE"` con las hojas "Datos" y "Resultados". Ver el punto 3. |
| Pruebas | `tests/elaboration1.test.js`: pruebas AE.1 a AE.10, más la comprobación X.6 del Exportador de AE. |

### 2. Forma final de `ResultadoAE`

La forma que devuelve `calcularAE` no cambió: `{ corteY, corteX, variables: [{ nombre, motricidad, dependencia, cuadrante, proyeccion: { x, y }, puntoProyeccion, marca }] }`, con las variables en el mismo orden de entrada. Lo que sí hubo que precisar es la entrada. `calcularAE(variables, matriz)` tiene dos parámetros y las marcas viven aparte en `estado.datos.AE.marcas`, así que el resultado no podía traer `marca` sin recibirla. Decisión de esta fase: cada elemento de `variables` puede ser un texto (el nombre) o un objeto `{ nombre, marca }`, igual que `valorDeFactor` ya acepta un número o un objeto en PEYEA. La Vista arma esos objetos a partir de `datos.variables` y `datos.marcas`. Una variable sin nombre se llama V1, V2, V3... según su posición.

### 3. [VERIFICAR] Estructura del Excel exportado

Decisión del juez: dos hojas, "Datos" y "Resultados", archivo `Mtx-AE.xlsx`. En "Datos", la matriz completa con los nombres de variable como encabezado de fila y de columna y la diagonal vacía. En "Resultados", una fila por variable en orden de carga (nombre, motricidad, dependencia, cuadrante, proyección x, proyección y y marca, que sale como SÍ, NO o vacío) y, después de una fila vacía, las filas "Corte Y" y "Corte X". No hay manera de confirmar si esto coincide con lo que produciría el Excel original: la base de datos del profesor está protegida con contraseña y ningún método disponible en este entorno logra abrirla. Queda pendiente de confirmar con el profesor.

### 4. Criterios aplicados donde las fases anteriores no fijaban un valor

- **Estado limpio:** `datos.AE` empieza con listas vacías, sin ninguna variable (cierra el punto 2 de los [VERIFICAR] de Construction I). El estudiante agrega las suyas con "+".
- **Celda sin calificar:** texto vacío, como en las demás matrices. La diagonal se distingue por su posición y vale `null` (punto 1 de Construction I).
- **Rutas de campos:** `variables.0` y `marcas.0` (punto 3 de Construction I). Una marca sin definir se guarda como `null` (el selector la manda como texto vacío y `despacharEvento` la convierte).
- **Matriz "vacía":** sin ninguna celda calificada fuera de la diagonal. Los nombres y las marcas no cuentan. Con una variable no hay celdas que calificar, así que cae en el mismo caso (prueba AE.7).
- **Calificaciones con decimales:** se rechazan, como en EFI, EFE y MPC. Sigue abierto el punto 4 de [VERIFICAR] de Elaboration I.
- **Muchos errores de rango:** el Validador lista los primeros 20 y resume el resto en una línea, para no escribir miles de mensajes en una matriz grande.
- **Aviso en pantalla:** debajo de la tabla de ranking hay un recuadro ámbar que dice que el orden es el de carga y que el criterio del curso está pendiente, igual que los demás criterios provisionales.
- **Escala del plano:** la misma en los dos ejes, para que la diagonal de igualdad quede a 45°, con un 10 % de margen sobre el máximo.
- **Todas las calificaciones en 0:** los cortes quedan en 0 y, como un valor en el corte cuenta como alto, todas las variables caen en AMBIGUAS. Es consecuencia de las fórmulas, no un criterio nuevo; no se agregó ningún aviso.

### 5. Verificación

Comando: `node tests/elaboration1.test.js`. Resultado de la última corrida: 32 de 32 comprobaciones correctas (las 21 anteriores, que incluyen la X.1 contra el diagrama de clases con `calcularAE` y `dibujarAE`, más AE.1 a AE.10 y X.6). Con cuatro fallos introducidos a propósito en una copia fuera del repositorio (corte en el promedio, corte con `>` en lugar de `>=`, variables ordenadas por motricidad y sin completar `AE` en estados anteriores), 8 comprobaciones fallaron.

Para poder probar el estado "vacía", "inválida" u "ok" con el `evaluarMatriz` real de la aplicación, `cargarApp` del arnés ahora devuelve además `evaluarMatriz` y un `fijarEstado`. No cambia ningún componente.

Además se recorrió el módulo en Chrome sin interfaz con eventos reales del DOM, sobre una copia temporal fuera del repositorio: agregar cuatro variables, completar la matriz de AE.1, ver los cuatro cuadrantes, las cuatro proyecciones y la lista Validadas con V1 y V4, quitar la última variable y la validación de un valor 5. Sin errores de consola, y BCG y GE siguen como estaban.

### 6. Qué queda para Construction III

- El resultado visual real de `dibujarAE` (posición de puntos, líneas de corte, rótulos y líneas de proyección), igual que `dibujarGE` solo se prueba por su error de pendiente.
- El bloqueo de la diagonal en pantalla (prueba AE.5) y el orden de renderizado de la tabla de ranking y de la hoja Validadas (AE.8 y AE.9).
- Rendimiento con una matriz grande (hasta 200 variables, 40 000 celdas): no se midió. Cada tecla recalcula y redibuja todo el módulo.
- Navegadores distintos de Chrome, el archivo descargado de internet y la exportación abierta en Excel: nada de esto se verificó en esta fase.

## Construction III — Módulo 2: Análisis Estructural

Objetivo de la fase: dejar un plan de pruebas manual para Análisis Estructural, pensado para que una persona lo siga con el navegador real, el mouse y el teclado. Esta fase no escribe ni modifica código de la aplicación. Cubre lo que Construction II dejó pendiente: el resultado visual de `dibujarAE`, el bloqueo de la diagonal en pantalla, el orden de la tabla de ranking y de la hoja Validadas, la experiencia con una matriz grande, Edge y Firefox, y la apertura del archivo exportado en un programa de hojas de cálculo. Lo que es propiedad del archivo completo (abre sin instalar, no pide red, funciona sin conexión) ya está en el bloque 5 de la Construction III del Módulo 1 y no se repite.

Estado del plan: ningún caso ha sido ejecutado por una persona, por eso todas las casillas "¿Pasó?" están en blanco. Los textos y números de "Resultado esperado" no se calcularon a mano: se obtuvieron recorriendo los mismos pasos sobre `index.html` en Chrome sin interfaz, con eventos reales del DOM (clics, escritura en los campos, cambio de los selectores, botón de exportar, recarga de la página y un script de consola), sobre una copia temporal fuera del repositorio. Los textos salen del DOM, la geometría del gráfico sale de los elementos SVG (posición de cada punto, línea y rótulo) y el contenido del archivo exportado sale del libro que genera SheetJS, leído antes de que el navegador lo descargue. Eso no reemplaza la ejecución real. Lo que la simulación no pudo reproducir queda marcado en cada caso: el aspecto del mouse y el retraso del texto emergente, la tecla Tab real, Edge y Firefox, la apertura en un programa de hojas de cálculo y la sensación de velocidad con la matriz grande.

### 0. Convenciones propias de Análisis Estructural

Valen las convenciones de la sección 0 de la Construction III del Módulo 1 (abrir la aplicación, cómo leer los resultados, el aviso ámbar y el recuadro rojo de errores, y la casilla "¿Pasó?"). Se agregan o se precisan estas:

- **Reinicio de datos (RD):** el mismo de siempre: F12, pestaña "Consola", escribir `localStorage.removeItem('mtx.estado'); location.reload()` y pulsar Enter. Después de un RD se abre en BCG.
- **Estado limpio de AE:** cero variables, no dos filas como las demás matrices. La sección AE muestra "Todavía no hay variables. Agregue al menos dos." y los botones "+ Agregar variable" y "− Quitar la última variable". Este último está deshabilitado mientras no haya variables.
- **Botones:** "+ Agregar variable" suma una variable al final, con su fila y su columna en la matriz. "− Quitar la última variable" borra siempre la última, nunca una del medio.
- **Rótulos:** las filas y columnas de la matriz y los puntos del gráfico se llaman V1, V2, V3... según el orden de carga. El nombre que escribe la persona se ve en la tabla de variables, en la tabla de ranking (por ejemplo "V1 (Clima)") y en el texto emergente de cada punto del gráfico.
- **Diagonal:** la celda de la diagonal (una variable sobre sí misma) se ve atenuada, con un guion, y no acepta foco ni escritura. Las demás celdas son campos de texto de ancho corto.
- **Selector de marca:** cada fila de la tabla de ranking tiene un selector con tres opciones: "—" (sin definir), "SÍ" y "NO".
- **Aviso ámbar de AE:** siempre que hay resultado, debajo de la tabla de ranking aparece el recuadro ámbar "La tabla de ranking se muestra en el orden en que se cargaron las variables. El criterio de orden del curso está pendiente de confirmar." Es el comportamiento esperado, no un fallo.
- **Cómo cargar los datos:** escribir en la matriz con la tecla Tab para saltar de una celda a la siguiente, fila por fila. Tab salta la diagonal. Los números se escriben como texto, sin decimales.

### 1. Datos de prueba

**D-AE1: las cuatro variables de la prueba AE.1**, con estos nombres y esta matriz (la fila influye sobre la columna):

| Variable | Nombre | V1 | V2 | V3 | V4 |
|---|---|---|---|---|---|
| V1 | Clima | — | 4 | 0 | 4 |
| V2 | Precio | 1 | — | 2 | 4 |
| V3 | Costos | 0 | 1 | — | 0 |
| V4 | Demanda | 0 | 2 | 0 | — |

**Cargar D-AE1 (procedimiento CA), partiendo de un RD:**

1. Pulse "AE" en la navegación.
2. Pulse "+ Agregar variable" cuatro veces.
3. En la columna "Nombre" de la tabla de variables escriba Clima, Precio, Costos y Demanda, en ese orden.
4. Haga clic en la primera celda de la matriz (V1 sobre V2) y escriba, con Tab entre celdas: 4, 0, 4 (fila V1); 1, 2, 4 (fila V2); 0, 1, 0 (fila V3); 0, 2, 0 (fila V4).

**D-AE2: secuencia de marcado de CP-70.** Se marcan las variables en un orden distinto al de carga: V4 con SÍ, V3 con SÍ, V2 con NO y, por último, V1 con SÍ.

**D-AE3: script de consola para la matriz grande (CP-77).** Genera 200 variables llamadas "Variable 1" a "Variable 200" con calificaciones enteras al azar de 0 a 4 (diagonal sin valor), las guarda con `Persistencia.guardar` y recarga la página. Pegar en la pestaña "Consola" (si el navegador pide escribir `allow pasting`, hágalo) y pulsar Enter:

```javascript
(() => {
  const n = 200;
  const variables = [], matriz = [], marcas = [];
  for (let i = 0; i < n; i++) {
    variables.push('Variable ' + (i + 1));
    marcas.push(null);
    matriz.push(Array.from({ length: n }, (_, j) => (i === j ? null : String(Math.floor(Math.random() * 5)))));
  }
  const guardado = Persistencia.cargar();
  guardado.matrizActiva = 'AE';
  guardado.datos.AE = { variables, matriz, marcas };
  console.log('Guardado:', Persistencia.guardar(guardado));
  location.reload();
})();
```

### 2. Registro de ejecución propio

Se completa antes de empezar. Es adicional al registro de la sección 0 del Módulo 1, que sigue valiendo para los datos del equipo. Aquí se anota el navegador de cada caso, porque CP-75 y CP-76 se hacen en navegadores distintos del resto.

| Dato | Valor |
|---|---|
| Persona que ejecuta | |
| Fecha | |
| Equipo y versión de Windows | |
| Ruta del archivo `index.html` probado | |
| Programa de hojas de cálculo y versión (CP-74) | |
| Resultado global | |

| Casos | Navegador y versión | Observaciones |
|---|---|---|
| CP-61 a CP-74 y CP-77 | | |
| CP-75 (Edge) | | |
| CP-76 (Firefox) | | |

### 3. Casos de prueba (CP-61 a CP-77)

Los casos continúan la numeración del Módulo 1 (CP-01 a CP-60). Cada caso parte de un RD, salvo que su precondición diga otra cosa. Las filas de la tabla de ranking se escriben "variable, motricidad, dependencia, cuadrante, proyección x, proyección y"; la columna del selector se indica aparte.

| N.º | Origen | Precondición | Pasos | Resultado esperado | ¿Pasó? |
|---|---|---|---|---|---|
| CP-61 | Prueba AE.7 y estado limpio | RD. | 1. Observe la navegación al abrir.<br>2. Pulse "AE". | Hay ocho botones: BCG, EFI, EFE, MPC, PEYEA, MIE, GE y AE, y al abrir está resaltado BCG. Al pulsar AE se ve la sección "AE" con el texto de ayuda que empieza con "Análisis Estructural (MICMAC). Cargue las variables de su tema y califique de 0 a 4…", el título "Variables", el texto "Todavía no hay variables. Agregue al menos dos.", el botón "+ Agregar variable" y el botón "− Quitar la última variable" deshabilitado (atenuado). No hay tabla de matriz, ni recuadro rojo, ni gráfico. En resultados dice "Complete o corrija los datos para ver el resultado." "Exportar a Excel" está habilitado. | ☐ Sí<br>☐ No |
| CP-62 | Prueba AE.7 (una y cuatro variables) | RD. AE visible. | 1. Pulse "+ Agregar variable" una vez y observe.<br>2. Pulse "+ Agregar variable" tres veces más (cuatro variables). | Con una variable: la tabla de variables muestra la fila V1 con su campo "Nombre"; aparece el título "Matriz de influencias directas" con una sola celda, la de la diagonal, atenuada y con un guion; no hay ninguna celda editable; sin recuadro rojo; resultados "Complete o corrija los datos para ver el resultado."; el botón "− Quitar la última variable" ya está habilitado. Con cuatro variables: la matriz tiene los encabezados "Influye ↓ / sobre →", V1, V2, V3 y V4; 12 celdas editables y 4 celdas de diagonal atenuadas; sin recuadro rojo ni gráfico. | ☐ Sí<br>☐ No |
| CP-63 | Prueba AE.1 (cálculo) | RD. | 1. Cargue D-AE1 con el procedimiento CA.<br>2. Observe los resultados. | Sin recuadro rojo. Texto: "Corte de motricidad (eje Y): 4.00. Corte de dependencia (eje X): 4.00." Tabla de ranking con los encabezados Variable, Motricidad, Dependencia, Cuadrante, Proyección x, Proyección y y "¿Pasa a la siguiente etapa?", y cuatro filas en este orden: V1 (Clima), 8.00, 1.00, INDEPENDIENTES, 3.50, 4.95; V2 (Precio), 7.00, 7.00, AMBIGUAS, 0.00, 0.00; V3 (Costos), 1.00, 2.00, AUTONOMAS, -0.50, 0.71; V4 (Demanda), 2.00, 8.00, DEPENDIENTES, -3.00, 4.24. El selector de cada fila muestra "—". Debajo, el recuadro ámbar sobre el orden pendiente de confirmar. Después, el título "Validadas" y el texto "Ninguna variable marcada con SÍ." Se dibuja un gráfico. | ☐ Sí<br>☐ No |
| CP-64 | Prueba AE.1 (gráfico: puntos y cuadrantes) | D-AE1 cargado (CP-63). | 1. Observe el gráfico: los cuatro rótulos de cuadrante y los cuatro puntos. | El plano tiene el eje horizontal rotulado "Dependencia (eje X)" y el vertical "Motricidad (eje Y)", con los valores 0, 4 y 8.8 en cada eje. Los cuadrantes son: arriba a la izquierda INDEPENDIENTES (verde claro), arriba a la derecha AMBIGUAS (amarillo claro), abajo a la izquierda AUTONOMAS (celeste) y abajo a la derecha DEPENDIENTES (rosado). Hay cuatro puntos con los rótulos V1, V2, V3 y V4. Posición aproximada, como porcentaje del ancho desde la izquierda y del alto desde arriba del recuadro: V1 en 11 % y 9 % (cuadrante INDEPENDIENTES, cerca del borde superior); V2 en 80 % y 20 % (AMBIGUAS); V3 en 23 % y 89 % (AUTONOMAS, cerca del borde inferior); V4 en 91 % y 77 % (DEPENDIENTES, cerca del borde derecho). | ☐ Sí<br>☐ No |
| CP-65 | Prueba AE.1 y AE.4 (gráfico: cortes, diagonal y proyecciones) | D-AE1 cargado (CP-63). | 1. Observe las líneas punteadas del gráfico.<br>2. Fíjese en la línea diagonal y en la línea que sale de cada punto. | Hay dos líneas de corte discontinuas, una vertical y una horizontal, en la mitad del máximo observado (4 en cada eje): la vertical queda en el 45.5 % del ancho desde la izquierda y la horizontal en el 54.5 % del alto desde arriba, es decir, no están en el centro del recuadro. El recuadro del plano es cuadrado. Una diagonal de puntos va de la esquina inferior izquierda a la esquina superior derecha: es la diagonal de igualdad, donde motricidad y dependencia valen lo mismo, y queda a 45°. V2 (7 y 7) está exactamente sobre esa diagonal y su línea de proyección tiene longitud cero, por lo que no se ve. De V1, V3 y V4 sale una línea fina discontinua cuyo extremo toca la diagonal y que le queda perpendicular (90°). Esto quedó resuelto en la corrección de la geometría de `dibujarAE`: los dos ejes tienen los mismos píxeles por unidad. | ☐ Sí<br>☐ No |
| CP-66 | Prueba AE.1 (nombre completo en el gráfico) | D-AE1 cargado (CP-63). | 1. Deje el cursor quieto sobre el punto V1 durante un par de segundos.<br>2. Repita con V2, V3 y V4. | Aparece un texto emergente con el nombre completo, el cuadrante y los valores. V1: "Clima: INDEPENDIENTES, motricidad 8, dependencia 1". V2: "Precio: AMBIGUAS, motricidad 7, dependencia 7". V3: "Costos: AUTONOMAS, motricidad 1, dependencia 2". V4: "Demanda: DEPENDIENTES, motricidad 2, dependencia 8". Los textos están en el gráfico; que el navegador los muestre, y cuánto tarda, es comportamiento del navegador y no se pudo simular. | ☐ Sí<br>☐ No |
| CP-67 | Prueba AE.5 (diagonal bloqueada) | D-AE1 cargado (CP-63). | 1. Haga clic en la celda atenuada de V1 sobre V1.<br>2. Intente escribir un 3.<br>3. Repita con las celdas de V2, V3 y V4.<br>4. Haga clic en la celda V1 sobre V4, pulse Tab y observe dónde queda el cursor.<br>5. Haga clic en V2 sobre V1 y pulse Tab una vez. | Ninguna celda de la diagonal acepta foco ni escritura: no aparece cursor, no cambia ningún valor y los resultados no cambian (siguen los de CP-63). Tab no se detiene en la diagonal: desde V1 sobre V4 pasa a V2 sobre V1, y desde V2 sobre V1 pasa a V2 sobre V3 (se salta V2 sobre V2). En la simulación se comprobó que las celdas de la diagonal no son campos y no son enfocables; la tecla Tab real y el puntero no se pudieron simular. | ☐ Sí<br>☐ No |
| CP-68 | Prueba AE.6 (celdas sin calificar y valores fuera de rango) | RD. AE con cuatro variables y los nombres de D-AE1 (pasos 1 a 3 de CA). | 1. Escriba solo un 4 en V1 sobre V2.<br>2. Complete el resto de D-AE1 menos V4 sobre V3, que queda en blanco.<br>3. Escriba 5 en V4 sobre V3.<br>4. Cámbielo por -1.<br>5. Cámbielo por 2,5.<br>6. Cámbielo por 0. | Pasos 1 y 2: recuadro rojo con "Hay campos vacíos: complete todos los campos antes de calcular.", resultados "Complete o corrija los datos para ver el resultado." y sin gráfico. Pasos 3, 4 y 5: recuadro rojo con "Calificación de Demanda sobre Costos: debe ser un número entero entre 0 y 4.", sin tabla ni gráfico. Paso 6: el error desaparece y vuelve el resultado de CP-63 con su gráfico. Lo escrito se conserva en todos los pasos. | ☐ Sí<br>☐ No |
| CP-69 | Escenario AE-1 (agregar y quitar variables) | D-AE1 cargado (CP-63). | 1. Pulse "− Quitar la última variable" una vez.<br>2. Pulse "+ Agregar variable" una vez. | Paso 1: quedan tres variables (Clima, Precio y Costos) y la matriz de tres por tres con los mismos valores (4, 0 / 1, 2 / 0, 1); 6 celdas editables; sin recuadro rojo. "Corte de motricidad (eje Y): 2.00. Corte de dependencia (eje X): 2.50." Tabla de ranking de tres filas: V1 (Clima), 4.00, 1.00, INDEPENDIENTES, 1.50, 2.12; V2 (Precio), 3.00, 5.00, AMBIGUAS, -1.00, 1.41; V3 (Costos), 1.00, 2.00, AUTONOMAS, -0.50, 0.71. El gráfico tiene tres puntos. Paso 2: vuelve a haber cuatro variables, la cuarta sin nombre (se rotula V4) y con su fila y columna en blanco; 12 celdas editables; recuadro rojo con "Hay campos vacíos: complete todos los campos antes de calcular."; resultados "Complete o corrija los datos para ver el resultado." y sin gráfico. Los valores de las tres primeras variables no cambian. | ☐ Sí<br>☐ No |
| CP-70 | Prueba AE.8 (orden de carga) | D-AE1 cargado (CP-63), sin marcas. | 1. Marque con el selector, uno por uno y en este orden (D-AE2): V4 con SÍ, V3 con SÍ, V2 con NO, V1 con SÍ.<br>2. Después de cada marca, anote el orden de la lista Validadas.<br>3. Al final observe la tabla de ranking y el recuadro ámbar. | Lista Validadas tras cada paso: con V4 SÍ, "V4 (Demanda)"; con V3 SÍ, "V3 (Costos)" y "V4 (Demanda)" (V3 va antes aunque se marcó después); con V2 NO, igual que antes; con V1 SÍ, "V1 (Clima)", "V3 (Costos)" y "V4 (Demanda)". Es el orden de carga: no es el orden en que se marcaron (V4, V3, V1), ni el de motricidad de mayor a menor (V1, V4, V3), ni el de dependencia de mayor a menor (V4, V3, V1, que además coincide con el orden de marcado). La tabla de ranking sigue en el orden V1, V2, V3, V4 y los selectores muestran SÍ, NO, SÍ y SÍ. Sigue visible el recuadro ámbar sobre el orden pendiente de confirmar. Ninguna de las dos vistas se reordena. | ☐ Sí<br>☐ No |
| CP-71 | Prueba AE.8 (marca sin definir) | Marcas de CP-70 puestas. | 1. Cambie el selector de V3 a "—". | La lista Validadas queda con "V1 (Clima)" y "V4 (Demanda)". La fila V3 (Costos) de la tabla de ranking muestra "—" en el selector y conserva sus valores (1.00, 2.00, AUTONOMAS, -0.50, 0.71). | ☐ Sí<br>☐ No |
| CP-72 | Prueba AE.9 (ninguna con SÍ) | D-AE1 cargado y marcas de CP-70 puestas. | 1. Cambie a NO los selectores de V1, V3 y V4 (V2 ya está en NO). | La hoja Validadas muestra "Ninguna variable marcada con SÍ.", sin recuadro rojo. La tabla de ranking, los cortes y el gráfico siguen igual que en CP-63, con los cuatro selectores en NO. El módulo no se bloquea. | ☐ Sí<br>☐ No |
| CP-73 | Prueba AE.10 (recarga) | D-AE1 cargado, con las marcas V1 SÍ, V2 NO, V3 SÍ y V4 SÍ. | 1. Pulse F5.<br>2. Revise la sección, los campos, los selectores y el gráfico. | Después de F5 sigue abierta la sección AE, con el botón AE resaltado. Los nombres son Clima, Precio, Costos y Demanda, la matriz conserva los valores de D-AE1 y los selectores muestran SÍ, NO, SÍ y SÍ. Se ven los mismos resultados de CP-63 (cortes 4.00 y 4.00 y las cuatro filas) y el gráfico con cuatro puntos. La lista Validadas muestra "V1 (Clima)", "V3 (Costos)" y "V4 (Demanda)". | ☐ Sí<br>☐ No |
| CP-74 | Escenario AE-3 (exportación) y estructura [VERIFICAR] | D-AE1 cargado, con las marcas V1 SÍ, V2 NO, V3 SÍ y V4 SÍ. AE activa. Un programa de hojas de cálculo (Excel, LibreOffice u otro). | 1. Pulse "Exportar a Excel".<br>2. Abra el archivo descargado con el programa de hojas de cálculo.<br>3. Revise las dos hojas.<br>4. En una celda libre escriba una fórmula que compruebe si es número, sobre algunas celdas de números (por ejemplo `=ESNUMERO(C2)` en la hoja Datos y `=ESNUMERO(B2)` en la hoja Resultados, en Excel en español; en inglés `=ISNUMBER(...)`). | Se descarga `Mtx-AE.xlsx` y se abre sin errores, sin recuadro rojo en la página. Tiene dos hojas, "Datos" y "Resultados". Datos (A1 a E5): fila 1 con Variable, Clima, Precio, Costos y Demanda; fila 2 Clima, vacío, 4, 0, 4; fila 3 Precio, 1, vacío, 2, 4; fila 4 Costos, 0, 1, vacío, 0; fila 5 Demanda, 0, 2, 0, vacío. Las celdas de la diagonal están vacías. Resultados (A1 a G8): fila 1 con Variable, Motricidad, Dependencia, Cuadrante, Proyección x, Proyección y y Marca; fila 2 Clima, 8, 1, INDEPENDIENTES, 3.5, 4.949747, SÍ; fila 3 Precio, 7, 7, AMBIGUAS, 0, 0, NO; fila 4 Costos, 1, 2, AUTONOMAS, -0.5, 0.707107, SÍ; fila 5 Demanda, 2, 8, DEPENDIENTES, -3, 4.242641, SÍ; fila 6 vacía; fila 7 Corte Y, 4; fila 8 Corte X, 4. Los valores de la matriz, la motricidad, la dependencia, las proyecciones y los cortes son celdas numéricas (la fórmula da VERDADERO); los nombres, el cuadrante y la marca son texto. La estructura es provisional y no se pudo comparar con la del Excel original [VERIFICAR]. | ☐ Sí<br>☐ No |
| CP-75 | Historia 7 y módulo AE: Edge | Windows con Edge. Misma copia local de `index.html`. RD en Edge. | 1. Abra `index.html` con Edge.<br>2. Cargue D-AE1 (procedimiento CA).<br>3. Repita lo de CP-64 y CP-65 (puntos, cuadrantes, cortes, diagonal y líneas de proyección).<br>4. Repita lo de CP-67 (clic, escritura y Tab en la diagonal). | Se cumple lo esperado en CP-63, CP-64, CP-65 y CP-67: mismos resultados, el gráfico se ve igual que en Chrome (cuatro cuadrantes rotulados, cuatro puntos con sus rótulos, las dos líneas de corte, la diagonal y las líneas de proyección) y la diagonal no acepta foco ni escritura. Sin mensajes de error en la consola. Anote el navegador y la versión en el registro. | ☐ Sí<br>☐ No |
| CP-76 | Historia 7 y módulo AE: Firefox | Windows con Firefox. Misma copia local de `index.html`. RD en Firefox. | 1. Abra `index.html` con Firefox.<br>2. Cargue D-AE1 (procedimiento CA).<br>3. Repita lo de CP-64 y CP-65.<br>4. Repita lo de CP-67. | Se cumple lo esperado en CP-63, CP-64, CP-65 y CP-67, igual que en CP-75. Anote el navegador y la versión en el registro. | ☐ Sí<br>☐ No |
| CP-77 | Requisito de tamaño de Inception (hasta 200 variables) | RD. Chrome (u otro navegador ya probado). Equipo en condiciones normales. | 1. Pegue el script D-AE3 en la consola y pulse Enter. La consola escribe "Guardado: true" y la página se recarga.<br>2. Observe cuánto tarda en aparecer la sección AE con sus datos, y anote la experiencia.<br>3. Desplácese por la matriz y por la tabla de ranking.<br>4. Escriba un 0 y luego un 4 en una celda cualquiera y observe qué tan fluido responde el recálculo.<br>5. Pase el cursor sobre un par de puntos del gráfico.<br>6. En la consola escriba `document.querySelectorAll('#matriz-ae input.celda').length`, y después lo mismo con `#matriz-ae .resultados tbody tr` y con `#matriz-ae .grafico circle`.<br>7. Haga un RD. | Tras la recarga se abre la sección AE con 200 variables, sin recuadro rojo. Hay el texto "Corte de motricidad (eje Y): …" con dos valores (varían, porque las calificaciones son al azar), una tabla de ranking de 200 filas desde "V1 (Variable 1)" hasta "V200 (Variable 200)" en orden de carga, el recuadro ámbar sobre el orden, la hoja Validadas con "Ninguna variable marcada con SÍ." y un gráfico con 200 puntos y 200 líneas de proyección. Los tres comandos del paso 6 devuelven 39800 (200 por 199 celdas editables), 200 y 200; la matriz tiene además 200 celdas de diagonal atenuadas. No se fija un tiempo como criterio de aprobación, porque ese umbral nunca se acordó con el profesor. Se marca "Sí" si el módulo carga, calcula y dibuja sin errores ni bloqueos; anote en observaciones cuánto tardó cada paso y si la escritura se sintió lenta, para llevarlo al profesor. | ☐ Sí<br>☐ No |

### 4. Resumen de cobertura

| Bloque | Casos | Rango |
|---|---|---|
| A. Estado limpio, carga y resultados | 3 | CP-61 a CP-63 |
| B. Gráfico de `dibujarAE` | 3 | CP-64 a CP-66 |
| C. Diagonal, validación y variables | 3 | CP-67 a CP-69 |
| D. Marcas, orden de ranking y hoja Validadas | 3 | CP-70 a CP-72 |
| E. Recarga y exportación | 2 | CP-73 y CP-74 |
| F. Edge y Firefox | 2 | CP-75 y CP-76 |
| G. Matriz grande | 1 | CP-77 |
| Total | 17 | CP-61 a CP-77 |

Lo que Construction II dejó pendiente y dónde se cubre:

| Pendiente de Construction II | Casos |
|---|---|
| Resultado visual real de `dibujarAE` | CP-64, CP-65, CP-66 |
| Bloqueo de la diagonal en pantalla (prueba AE.5) | CP-62, CP-67 |
| Orden de la tabla de ranking y de la hoja Validadas (pruebas AE.8 y AE.9) | CP-70, CP-71, CP-72 |
| Rendimiento con una matriz grande | CP-77 |
| Edge y Firefox | CP-75, CP-76 |
| Exportación abierta en un programa de hojas de cálculo | CP-74 |

Las pruebas AE.6, AE.7 y AE.10 de Elaboration I, que `tests/elaboration1.test.js` ya verifica sin pantalla, se cubren aquí en lo que tienen de visible: CP-68 y CP-61 a CP-62, y CP-73. No se escribió ningún caso para funcionalidad que no existe: no hay caso de criterio de orden del ranking distinto al orden de carga ni de otra estructura de exportación.

### Observaciones y puntos nuevos marcados [VERIFICAR] en esta fase

Observaciones al preparar el plan (no se cambió código):

1. El botón de la navegación y el título de la sección dicen "AE"; el nombre "Análisis Estructural" solo aparece como texto emergente del botón y en el párrafo de ayuda.
2. El recuadro ámbar sobre el orden del ranking se ve siempre que hay resultado, no solo en un caso límite. Es deliberado: el orden de carga es provisional (punto 3 de Elaboration I de este módulo).
3. El estado limpio de AE no tiene variables, así que la persona debe pulsar "+ Agregar variable" al menos dos veces antes de poder calificar nada.
4. Con la matriz de 200 variables la aplicación recalcula y redibuja todo el módulo en cada tecla. En esta fase no se fija ningún tiempo como criterio de aprobación y no se midió desde el punto de vista de una persona.

Puntos [VERIFICAR] nuevos:

1. Criterio de rendimiento para la matriz grande: cuánto tiempo es aceptable al escribir y al recalcular con hasta 200 variables, y si el curso necesita llegar a ese tamaño. Sigue abierto el punto 2 de la Inception de este módulo.
2. Quién ejecuta este plan, con qué frecuencia y cómo se registran los fallos: igual que el punto 5 de la Construction III del Módulo 1.

## Transition — Módulo 2: Análisis Estructural

Objetivo de la fase: publicar Análisis Estructural, verificarlo en su dirección real, y cerrar el ciclo VUP de este módulo. El resumen del código y la lista consolidada de [VERIFICAR] para el profesor no se repiten aquí: se actualizaron dentro del "## Transition" del Módulo 1, partes 3 y 4, porque describen el archivo completo. Esta fase no cambió `index.html` ni `tests/`, y no resolvió ningún punto [VERIFICAR]: solo publica y enumera.

### 1. Configuración de despliegue

No hay nada nuevo que configurar. El sitio de GitHub Pages ya existe (ver la parte 1 del Transition del Módulo 1: URL https://gerson-chumpitaz.github.io/mtx/, rama `master`, carpeta raíz, publicación por rama, HTTPS forzado) y se vuelve a publicar solo con cada `git push` a `master`.

Lo que se hizo en este módulo:

1. Se subieron los commits del módulo a `master`. El último push fue `36d5e83..f3e4464`; `f3e4464` es el último commit que modificó `index.html`.
2. Se esperó la publicación consultando cada 15 segundos, con el mismo método del Módulo 1, hasta que el estado pasó de `building` a `built` (algo menos de un minuto):

```bash
gh api repos/gerson-chumpitaz/mtx/pages/builds/latest
```

   La respuesta final trajo `status` = `built` y `commit` = `f3e4464`.
3. Se comprobó que el archivo servido es idéntico al del repositorio: el SHA-256 de la URL y el de `index.html` es `f648e0736d7f92c7f355cca3af0ae8dec369935ad7690bfdab0d439d390b5d06` (1 039 759 bytes). `VUP.md` también queda servido en la misma dirección, como ya advertía el Módulo 1.

Los commits de esta fase solo cambian `VUP.md`: al subirlos Pages vuelve a publicar, con el mismo `index.html`.

### 2. Resultado de la verificación en la URL real

Se abrió https://gerson-chumpitaz.github.io/mtx/ en el navegador integrado de la aplicación (Chromium), se partió de un estado limpio (`localStorage.removeItem('mtx.estado')`) y se recorrió AE con los datos de la prueba AE.1, con eventos del DOM. No se repitió la verificación de las otras siete matrices: sigue siendo válida la del Módulo 1.

| Comprobación | Resultado |
|---|---|
| La página carga | Sí: HTTP 200 y contenido idéntico a `index.html` del commit (ver arriba). |
| Navegación | Ocho botones (BCG, EFI, EFE, MPC, PEYEA, MIE, GE y AE). Al abrir está resaltado BCG. |
| Estado limpio de AE | Sin variables, con el texto "Todavía no hay variables. Agregue al menos dos." y "− Quitar la última variable" deshabilitado. |
| Carga de AE.1 | Cuatro variables (Clima, Precio, Costos y Demanda): 12 celdas editables y 4 celdas de diagonal sin campo. Sin recuadro de errores. |
| Resultados de AE.1 | "Corte de motricidad (eje Y): 4.00. Corte de dependencia (eje X): 4.00." Filas: V1 (Clima), 8.00, 1.00, INDEPENDIENTES, 3.50, 4.95; V2 (Precio), 7.00, 7.00, AMBIGUAS, 0.00, 0.00; V3 (Costos), 1.00, 2.00, AUTONOMAS, -0.50, 0.71; V4 (Demanda), 2.00, 8.00, DEPENDIENTES, -3.00, 4.24. Coinciden con la prueba AE.1 y con CP-63. |
| Gráfico | Cuatro puntos con los rótulos V1 a V4 y los rótulos de cuadrante INDEPENDIENTES, AMBIGUAS, AUTONOMAS y DEPENDIENTES; dos líneas de corte; los textos emergentes traen el nombre completo (por ejemplo "Clima: INDEPENDIENTES, motricidad 8, dependencia 1"). |
| Geometría corregida | El área de trazado mide 435 por 435 (`viewBox` de 525 por 520). La diagonal de igualdad mide 45° y las líneas de proyección de V1, V3 y V4 le quedan a 90°, con el extremo sobre la diagonal; V2, con motricidad igual a dependencia, tiene línea de longitud cero. Se midió desde la geometría del SVG, igual que en la corrección. |
| Diagonal bloqueada | Las celdas de la diagonal no tienen campo; un clic y una tecla sobre una de ellas no cambian el estado guardado. |
| Marcas y hoja Validadas | Con V4 SÍ, V3 SÍ, V2 NO y V1 SÍ (en ese orden), la hoja Validadas lista "V1 (Clima)", "V3 (Costos)" y "V4 (Demanda)": orden de carga. Se ve el recuadro ámbar sobre el orden pendiente. Con ninguna marcada dice "Ninguna variable marcada con SÍ." |
| Exportación | Se generó `Mtx-AE.xlsx` con las hojas "Datos" y "Resultados" y los mismos valores de CP-74 (cortes 4 y 4, proyección y 4.949747 para V1). Se comprobó leyendo el libro de SheetJS antes de que el navegador lo descargara, no abriéndolo en Excel. |
| Persistencia | Tras recargar la URL siguen la sección AE abierta, los nombres, la matriz, los selectores (SÍ, NO, SÍ y SÍ), los mismos resultados, el gráfico con cuatro puntos y la lista Validadas con V1, V3 y V4. |
| Errores de consola | Ninguno, ni en el recorrido ni tras recargar. |
| Solicitudes de red | Solo la del propio documento (`GET https://gerson-chumpitaz.github.io/mtx/`, HTTP 200, una por carga). Ningún recurso externo ni CDN. |

Al terminar se borró `mtx.estado` del origen para dejarlo limpio. Qué no se verificó: la URL solo se probó en el navegador integrado (no en Chrome, Edge ni Firefox por separado ni en un teléfono); los datos se escribieron con eventos simulados y no con el teclado; la exportación se validó leyendo el libro generado, no abriéndolo en un programa de hojas de cálculo (no se descargó ningún archivo); no se probó la matriz de 200 variables en la URL pública; y el plan de pruebas manual de este módulo (CP-61 a CP-77) no se ha ejecutado con una persona.

### 3. Reflexión

Preguntas de VUP. La plantilla original pide que las responda la persona a mano; estas cinco las redactó el juez (la IA) con autorización explícita de Gerson.

**1. ¿Qué fue lo más importante de la especificación?**

Respuesta: Haber derivado las reglas de Análisis Estructural del código VBA real del Excel del profesor, no de la teoría MICMAC de los libros. La teoría dice que los cortes van en el promedio; el Excel del profesor los pone en la mitad del máximo. Si la especificación se hubiera basado solo en la teoría, el programa habría calculado algo razonable pero distinto de lo que el curso espera.

**2. ¿Qué harías distinto?**

Respuesta: Pediría que la geometría del gráfico, específicamente si dos ejes necesitan la misma escala en píxeles para que una diagonal tenga sentido visual, se revisara en Elaboration II o en Construction I, cuando se diseña el componente, y no en Construction III, cuando ya se prueba. La fórmula estaba bien desde el principio; lo que faltó fue pensar en la geometría de la pantalla al mismo tiempo que en la fórmula.

**3. ¿Qué te sorprendió de cómo la IA implementó los requisitos?**

Respuesta: Que el error más interesante de todo el módulo no lo encontró ninguna de las 32 pruebas automatizadas, sino el propio plan de pruebas manual, al simular el gráfico y medir un ángulo con un transportador digital, por así decirlo. El código calculaba los números correctos y aun así el dibujo salía torcido. También me sorprendió que la IA se corrigiera a sí misma varias veces antes de entregarme algo, por ejemplo un error en su propio script de prueba, sin que yo tuviera que encontrarlo.

**4. ¿Cómo ayudó tener un plan de pruebas claro?**

Respuesta: Los diez casos de Elaboration I, con números calculados y verificados a mano desde el principio, se volvieron el patrón de referencia para todo lo demás: la implementación, las pruebas automatizadas y después el plan manual reutilizaron la misma matriz de ejemplo. Cualquier desviación tenía un número exacto contra el cual compararse, no una impresión de "se ve bien".

**5. ¿Qué agregarías si siguieras desarrollando el proyecto?**

Respuesta: Un botón para reiniciar los datos sin usar la consola del navegador, que quedó pendiente desde el Módulo 1, y resolver con el profesor el criterio de orden del ranking de Análisis Estructural, que nunca se pudo verificar porque la base de datos está protegida.

## Inception — Módulo 3: Radar Estratégico

Objetivo de la fase: abrir un tercer ciclo VUP dentro de este mismo documento, para el módulo de Radar Estratégico, con la misma estructura de la Inception original y de la del Módulo 2. Esta fase no escribe código, no define firmas de componentes ni pruebas Given-When-Then (eso es Elaboration I de este módulo) y no modifica `index.html` ni `tests/`. El módulo reutiliza la visión, la justificación y los requisitos no funcionales generales de la Inception original; aquí solo se agrega lo que es propio de Radar Estratégico.

### Nombre del módulo

Radar Estratégico (el profesor lo nombra "El Radar de la Posición Estratégica"; se basa en el modelo Execution Premium de Kaplan y Norton, los mismos autores del Balanced Scorecard).

### Alcance v1

Este módulo es una sola herramienta con cinco etapas internas fijas, no un conjunto de matrices independientes entre sí. Mide qué tan lejos está una organización de la gestión estratégica ideal. Todo lo que sigue se apoya en la revisión directa que hizo el juez del archivo original del profesor (ver "Fuentes consultadas").

Las cinco etapas, en orden:

1. **Movilización:** liderazgo ejecutivo para el cambio. 3 componentes.
2. **Traducción:** la estrategia en términos operacionales. 3 componentes.
3. **Alineamiento:** toda la organización en torno a la estrategia. 2 componentes.
4. **Motivación:** hacer de la estrategia el trabajo de todos. 3 componentes.
5. **Gestión:** la estrategia como proceso continuo. 3 componentes.

Estructura del contenido:

- Son 14 componentes en total (3 + 3 + 2 + 3 + 3). Cada componente se descompone en un número fijo de características a evaluar, de tres a cinco cada uno, 56 en total.
- Los nombres de las etapas, los componentes y las características, así como el texto de cada afirmación, son contenido fijo del profesor. El estudiante no los redacta ni los modifica.

Lo que hace la herramienta en v1:

- **Calificación.** El estudiante califica cada una de las 56 afirmaciones con un número de 0 a 5 que mide su nivel de concordancia con ella. La escala está invertida: el propio archivo lo advierte con la frase "a mayor intensidad de acuerdo, menor alejamiento y menor debe ser el número a utilizar". 0 significa "Estoy completamente de acuerdo" (el objetivo ideal ya se cumple, cero alejamiento) y 5 significa "Estoy en completo desacuerdo" (máximo alejamiento). No es una escala donde más puntaje es mejor. La escala completa, tal como figura en el Excel:
  - 0: Estoy completamente de acuerdo.
  - 1: Estoy bastante de acuerdo.
  - 2: Estoy algo de acuerdo.
  - 3: No estoy muy de acuerdo.
  - 4: No estoy casi nada de acuerdo.
  - 5: Estoy en completo desacuerdo.
- **Puntaje por componente.** El puntaje de cada uno de los 14 componentes es el promedio de los puntajes de sus características. En el Excel original la fórmula real de una celda es `=SUM(F23:F26)/4` para un componente de cuatro características, y otras hojas del mismo archivo que usan la misma mecánica calculan lo mismo con `=AVERAGE(...)`. En Mtx se usa el promedio (AVERAGE) en vez de replicar una suma dividida entre un número fijo escrito a mano: es matemáticamente idéntico y no depende de un número mágico que se desalinee si cambia la cantidad de características de un componente.
- **Gráfico radar.** Un radar de 14 puntas, una por componente. Se verificó directamente en el XML del gráfico del Excel, no por lectura visual, que el eje de valores va de 0 en el centro a 5 en el borde exterior. Como la escala está invertida, una figura que se estira hacia afuera en una punta señala un problema en ese componente, no una fortaleza, al revés de la lectura intuitiva habitual de un gráfico radar. Esto debe quedar explícito en la interfaz para que el estudiante no lo lea al revés.
- **Rótulos de las puntas.** El gráfico original de Excel no tiene ninguna etiqueta de categoría conectada a los datos: la serie solo referencia el rango de los 14 promedios, sin ningún rango de categorías, así que las 14 puntas aparecen sin nombre. El nombre completo de cada componente y el nombre corto de cada etapa existen como texto al lado del gráfico, pero no están enlazados a él. Decisión del juez: en Mtx sí se rotulan las puntas, al menos con el nombre corto de la etapa de cada componente, porque un radar de catorce puntas sin ninguna referencia visual no es utilizable para un estudiante. Es una mejora de interfaz, no un cambio de cálculo, en el mismo espíritu que las correcciones visuales ya aceptadas en Construction II del Módulo 1.

### Fuera de alcance (v1) de este módulo

- **Ejemplo 5S de Lean.** El mismo archivo contiene, en dos hojas adicionales ("5s situación anterior" y "situación actual con mejoras"), un ejemplo distinto armado con la misma mecánica de radar pero aplicado a la metodología 5S (Seiri, Seiton, Seiso, Seiketsu, Shitsuke), con un caso de antes y después de una empresa de servicio posventa. Es un ejemplo ilustrativo propio del profesor para otra aplicación de la misma herramienta genérica, no parte de lo que el estudiante del curso debe cargar para su Radar Estratégico. Queda fuera de v1.

### Historia de usuario

Como estudiante, quiero calificar mi nivel de acuerdo con cada una de las cincuenta y seis afirmaciones agrupadas en las cinco etapas de la gestión estratégica, para que el sistema calcule automáticamente el puntaje de cada uno de los catorce componentes y me muestre en un gráfico radar qué tan lejos estoy del objetivo ideal en cada uno.

Es una sola historia porque el módulo es una sola herramienta con cinco etapas internas fijas, no matrices independientes entre sí: el estudiante no recorre las etapas por separado ni obtiene un resultado útil de una sola, sino que califica las 56 afirmaciones y lee un único radar.

### Requisitos no funcionales específicos del módulo

Ya cubiertos por los requisitos no funcionales generales de la Inception original y por lo tanto no se repiten: cálculo íntegro en el navegador, apertura con doble clic sin instalación, interfaz usable por un estudiante sin conocimientos técnicos, y guardado automático del progreso en localStorage. Los que no están cubiertos:

- **Estructura fija, sin listas de longitud variable.** Esta es la diferencia estructural más importante frente a los módulos anteriores. El estudiante no agrega ni quita etapas, componentes ni características: solo califica los 56 ítems fijos del profesor. No aplica el patrón de botones "+" y "−" usado en Análisis Estructural, ni ninguna otra forma de alterar la cantidad de filas. La interfaz no debe ofrecer controles para agregar, quitar, renombrar ni reordenar etapas, componentes o características.
- **Fidelidad a la regla del profesor, no a la bibliografía.** El requisito general pide coincidir con las fórmulas clásicas verificables contra un caso de bibliografía conocido. En este módulo la referencia autoritativa es el Excel del profesor: puntaje de componente como promedio de sus características, escala de 0 a 5 con el sentido invertido, y eje del gráfico de 0 en el centro a 5 en el borde. Donde la presentación habitual de un gráfico radar y el Excel del profesor difieran, el sistema sigue al Excel, salvo las mejoras de interfaz aceptadas (rótulos de las puntas).
- **Lectura invertida explícita.** La interfaz debe dejar claro, junto a la calificación y junto al gráfico, que 0 es el mejor valor y 5 el peor, y que una punta que se estira hacia afuera indica un problema. Es un requisito de interfaz propio de este módulo, porque la lectura intuitiva de una escala y de un gráfico radar es la contraria.

### Riesgos de desarrollo y puntos [VERIFICAR] de este módulo

Riesgos:

- Para este modelo no existe ninguna guía del profesor. Ni la "Guía de uso, Cargar los Modelos Estratégicos" ni "Qué carga usted y qué sale solo" lo cubren, porque ambas se limitan explícitamente a los tres modelos que dependen de Access. El "Manual técnico" solo confirma, en una tabla, que este modelo no usa base de datos y calcula directamente en la hoja. Las reglas de este módulo salen por eso de la inspección directa del Excel (celdas, fórmulas y XML del gráfico), no de un documento que las explique.
- El contenido fijo del profesor trae al menos una inconsistencia propia, no de la lógica del sistema (punto 1 de la lista siguiente). Como el texto es del profesor y el estudiante no lo edita, cualquier error de redacción se hereda tal cual hasta que el profesor lo confirme.

Puntos [VERIFICAR]:

1. **Título repetido de dos componentes de Alineamiento (para el profesor).** El componente de la fila 69 y el de la fila 74 del Excel, ambos dentro de la etapa de Alineamiento, tienen exactamente el mismo título ("LA ESTRATEGIA CORPORATIVA ES UTILIZADA PARA GUIAR LAS ESTRATEGIAS DE LAS UNIDADES DE NEGOCIO"), aunque sus características a evaluar son distintas: las de la fila 74 hablan de reuniones con "unidades de soporte", no de unidades de negocio. Parece un error de copiar y pegar. No se corrige el texto por cuenta propia: falta que el profesor confirme el título correcto del segundo componente.
2. **Gráfico con ítems sin completar (de desarrollo, se resuelve en Elaboration I).** Falta decidir si debe exigirse completar las 56 características antes de mostrar el gráfico, o si se permite verlo parcial, con las que falten en su valor por defecto.

### Fuentes consultadas

Archivos originales del profesor, en `C:\Obsidian\Mi_Segundo_Cerebro\07_gestion_estrategica_software\Modelos Estrategicos\`, revisados directamente por el juez (la sesión de Cowork del Project "Prompt Engineering") abriendo sus celdas, sus fórmulas y el XML real de su gráfico, y usados aquí como hallazgos verificados:

- `RADAR ESTRATEGICO (1).xls`: el Excel del modelo. De él salen las cinco etapas, los 14 componentes y las 56 características, la escala invertida de 0 a 5, la fórmula del puntaje de cada componente, el eje del gráfico (0 a 5), la ausencia de etiquetas de categoría en el gráfico, el título repetido de la fila 69 y la fila 74, y las dos hojas del ejemplo 5S.
- `Manual tecnico - Modelos Estrategicos.pdf`: solo confirma, en una tabla, que este modelo no usa base de datos y calcula directamente en la hoja.
- `Guia de uso - Cargar los Modelos Estrategicos.pdf` y `Que carga usted y que sale solo.pdf`: no cubren este modelo, porque se limitan a los tres modelos que dependen de Access.

Este Inception se escribió a partir de esos hallazgos, tal como los entregó el juez. El constructor no volvió a abrir los archivos originales en esta fase.

## Elaboration I — Módulo 3: Radar Estratégico

Objetivo de la fase: definir, para la historia de usuario del módulo, pruebas de aceptación concretas en formato Given-When-Then (Dado / Cuando / Entonces), con valores numéricos y resultado esperado exacto. No hay código en esta fase. Los resultados esperados de la prueba RE.1 los verificó el juez aritméticamente y se transcriben tal cual; los de las demás pruebas se calcularon a mano a partir de las fórmulas de abajo.

Convenciones de esta sección:

- La numeración es "Prueba RE.n" (RE por Radar Estratégico) y no "Prueba X.Y", porque el módulo tiene una sola historia y las pruebas 1.1 a 7.1 y AE.1 a AE.10 ya pertenecen a los módulos anteriores.
- Los componentes se identifican por su posición dentro de la etapa ("componente 2 de Movilización"), no por su título. Esto es deliberado: dos componentes de Alineamiento comparten título en el documento original (punto 1 de los [VERIFICAR] de la Inception de este módulo) y por eso el título no sirve como identificador. El texto de las 56 afirmaciones es contenido fijo del profesor y no se transcribe aquí: las pruebas solo necesitan la calificación de cada una, que se anota en el orden en que aparecen dentro de su componente.
- Las calificaciones van de 0 a 5, con la escala invertida: 0 es el mejor valor (el objetivo ideal ya se cumple) y 5 el peor (máximo alejamiento).
- Los puntajes se comparan con dos decimales. En el radar, la distancia al centro de un punto es su puntaje dividido entre 5, como fracción del radio del gráfico.
- Las marcas [VERIFICAR] señalan una convención que debe confirmarse con el profesor o con el juez. Se consolidan al final de esta sección.

Estructura fija, transcrita de la Inception (ya verificada contra el Excel original, estas pruebas no la rederivan). Los números de "punta" son el orden de los 14 componentes alrededor del radar:

| Etapa | Componente (posición) | Características | Punta |
|---|---|---|---|
| Movilización | 1 | 4 | 1 |
| Movilización | 2 | 4 | 2 |
| Movilización | 3 | 4 | 3 |
| Traducción | 1 | 5 | 4 |
| Traducción | 2 | 4 | 5 |
| Traducción | 3 | 3 | 6 |
| Alineamiento | 1 | 4 | 7 |
| Alineamiento | 2 | 4 | 8 |
| Motivación | 1 | 4 | 9 |
| Motivación | 2 | 4 | 10 |
| Motivación | 3 | 4 | 11 |
| Gestión | 1 | 4 | 12 |
| Gestión | 2 | 4 | 13 |
| Gestión | 3 | 4 | 14 |

Total: 5 etapas, 14 componentes, 56 características.

Fórmulas verificadas, que estas pruebas no rederivan:

- Puntaje de un componente = promedio (AVERAGE) de las calificaciones de sus propias características. El divisor es la cantidad de características de ese componente (3, 4 o 5), no un número fijo.
- Un componente tiene tres estados, que se evalúan componente por componente, de forma independiente de los otros trece:
  - **Completo:** todas sus características tienen calificación válida. Se calcula su puntaje y se grafica su punto.
  - **Incompleto:** solo algunas de sus características están calificadas. No se calcula, no se grafica y no se muestra ningún error: es un estado normal de trabajo en progreso, no una entrada inválida.
  - **Vacío:** ninguna de sus características está calificada. No se calcula, no se grafica y no se muestra ningún error.
- Una calificación fuera de la escala 0 a 5 sí es una entrada inválida (ver la prueba RE.10).
- El gráfico muestra únicamente los puntos de los componentes completos.
- El gráfico es un radar de 14 puntas, una por componente, con el eje de valores de 0 en el centro a 5 en el borde exterior.

### Historia: Radar Estratégico

**Prueba RE.1: cuatro componentes completos y diez vacíos (caso principal)**

- Dado que el estudiante califica por completo solo cuatro componentes y deja los otros diez sin tocar:
  - Componente 1 de Movilización (4 características): 0, 1, 2, 3.
  - Componente 1 de Traducción (5 características): 0, 0, 5, 5, 5.
  - Componente 3 de Traducción (3 características): 0, 0, 0.
  - Componente 3 de Gestión (4 características): 5, 5, 5, 5.
- Cuando el sistema calcula el radar
- Entonces se cumple todo lo siguiente:
  - Resultado por componente:

    | Componente | Calificaciones | Divisor | Puntaje | Estado | Punta | Posición en el radar |
    |---|---|---|---|---|---|---|
    | Movilización 1 | 0, 1, 2, 3 | 4 | 1.50 | completo | 1 | al 30 % del radio |
    | Traducción 1 | 0, 0, 5, 5, 5 | 5 | 3.00 | completo | 4 | al 60 % del radio |
    | Traducción 3 | 0, 0, 0 | 3 | 0.00 | completo | 6 | en el centro |
    | Gestión 3 | 5, 5, 5, 5 | 4 | 5.00 | completo | 14 | en el borde exterior |

  - Los otros diez componentes quedan en estado "vacío": no tienen puntaje, no tienen punto en el gráfico y no muestran ningún error.
  - El gráfico muestra exactamente cuatro puntos.
  - Esta prueba ejercita a la vez el promedio con tres divisores distintos (4, 5 y 3), un promedio no entero (1.50), el extremo ideal (0.00, en el centro) y el extremo peor (5.00, en el borde). Traducción 3 con 0.00 es un componente completo en el ideal, no un componente sin calificar: el sistema debe distinguirlos, porque los dos tienen "cero" a la vista.

**Prueba RE.2: un componente incompleto no se calcula, y se calcula al completarlo**

- Dado el estado de la prueba RE.1, y que el estudiante califica solo dos de las cuatro características del componente 2 de Movilización: la primera con 1 y la segunda con 3, dejando la tercera y la cuarta sin calificar
- Cuando el sistema calcula el radar
- Entonces se cumple todo lo siguiente:
  - El componente 2 de Movilización queda en estado "incompleto": no tiene puntaje, no tiene punto en el gráfico y no se muestra ningún error (un promedio de 1 y 3 sobre dos valores, que daría 2.00, no debe aparecer).
  - El gráfico sigue mostrando exactamente los mismos cuatro puntos de la prueba RE.1, sin cambios.
  - Los otros nueve componentes siguen "vacíos".
- Cuando después el estudiante califica la tercera con 2 y la cuarta con 4
- Entonces el componente 2 de Movilización pasa a "completo" con puntaje (1 + 3 + 2 + 4) / 4 = 2.50, aparece su punto en la punta 2 al 50 % del radio, y el gráfico muestra cinco puntos. Los cuatro puntos anteriores no cambian.

**Prueba RE.3: el módulo entero vacío**

- Dado que el estudiante abre el módulo sin haber calificado ninguna de las 56 características
- Cuando el sistema calcula el radar
- Entonces los 14 componentes quedan en estado "vacío": ninguno tiene puntaje, el gráfico no tiene ningún punto y no se muestra ningún error. El sistema no bloquea la pantalla ni exige completar nada para poder abrir el módulo y empezar a calificar.

**Prueba RE.4: el eje es fijo de 0 a 5, no se ajusta a los datos**

- Dado que el estudiante califica por completo un solo componente, el componente 1 de Movilización, con 0, 1, 2, 3 (puntaje 1.50), y deja los otros trece sin tocar
- Cuando el sistema calcula el radar
- Entonces el gráfico muestra un solo punto, en la punta 1, al 30 % del radio (1.50 / 5). El eje sigue yendo de 0 en el centro a 5 en el borde exterior: el punto no se estira hasta el borde aunque sea el único ni el de mayor valor. Esta prueba detecta un gráfico que ajuste su escala al máximo observado.

**Prueba RE.5: catorce puntas rotuladas con la etapa de cada componente**

- Dado el estado de la prueba RE.1
- Cuando el estudiante mira el gráfico
- Entonces se cumple todo lo siguiente:
  - El gráfico tiene exactamente 14 puntas, una por componente, en el orden de la tabla de estructura fija, aunque solo cuatro de ellas tengan punto.
  - Cada punta está rotulada, al menos, con el nombre corto de la etapa de su componente: tres puntas "Movilización" (1 a 3), tres "Traducción" (4 a 6), dos "Alineamiento" (7 y 8), tres "Motivación" (9 a 11) y tres "Gestión" (12 a 14).
  - Los cuatro puntos de la prueba RE.1 caen en las puntas 1 (Movilización), 4 (Traducción), 6 (Traducción) y 14 (Gestión).

El Excel original no rotula las puntas: esta es la mejora de interfaz decidida por el juez en la Inception de este módulo, que no cambia ningún cálculo.

**Prueba RE.6: la lectura invertida está explícita en la interfaz**

- Dado que el estudiante abre el módulo, en cualquier estado de calificación
- Cuando mira las preguntas y el gráfico
- Entonces se cumple todo lo siguiente:
  - Junto a la calificación se muestran los seis niveles de la escala con su texto: 0 "Estoy completamente de acuerdo", 1 "Estoy bastante de acuerdo", 2 "Estoy algo de acuerdo", 3 "No estoy muy de acuerdo", 4 "No estoy casi nada de acuerdo" y 5 "Estoy en completo desacuerdo".
  - Junto a la escala o al gráfico se indica que 0 es el mejor valor (el objetivo ideal ya se cumple) y 5 el peor (máximo alejamiento).
  - Junto al gráfico se indica que un punto que se aleja del centro señala un problema en ese componente, no una fortaleza.

La redacción exacta de estos avisos se define en el diseño. La prueba solo fija que existan y que digan lo anterior.

**Prueba RE.7: la estructura es fija y no se puede alterar**

- Dado que el estudiante abre el módulo
- Cuando recorre las cinco etapas
- Entonces se cumple todo lo siguiente:
  - Hay exactamente 5 etapas, con 3, 3, 2, 3 y 3 componentes, es decir 14 componentes.
  - Los componentes tienen 4, 4, 4 (Movilización), 5, 4, 3 (Traducción), 4, 4 (Alineamiento), 4, 4, 4 (Motivación) y 4, 4, 4 (Gestión) características, es decir 56 características, cada una con su selector de calificación de 0 a 5.
  - No existe ningún control para agregar o quitar etapas, componentes o características: no hay botones "+" ni "−" como los de Análisis Estructural.
  - Los nombres de las etapas, los componentes y las características, y el texto de cada afirmación, no son editables.

**Prueba RE.8: los dos componentes de Alineamiento con el mismo título son distintos entre sí**

Ver el punto 1 de los [VERIFICAR] de la Inception de este módulo. Esta prueba no resuelve cuál es el título correcto del segundo componente: solo verifica que el sistema los trate como dos componentes independientes.

- Dado que el estudiante califica por completo solo el componente 2 de Alineamiento, con 3, 3, 3, 3, y deja el componente 1 de Alineamiento sin tocar
- Cuando el sistema calcula el radar
- Entonces el componente 2 de Alineamiento queda "completo" con puntaje 3.00, su punto cae en la punta 8, y el componente 1 de Alineamiento queda "vacío", sin punto en la punta 7, aunque los dos tengan el mismo título.
- Cuando después el estudiante califica por completo el componente 1 de Alineamiento con 1, 1, 1, 1
- Entonces el componente 1 de Alineamiento pasa a "completo" con puntaje 1.00 y su punto cae en la punta 7. El componente 2 sigue en 3.00 en la punta 8, sin cambios.

**Prueba RE.9: editar una calificación recalcula o devuelve el componente a incompleto**

- Dado el estado de la prueba RE.1
- Cuando el estudiante cambia la cuarta característica del componente 1 de Movilización de 3 a 5
- Entonces el puntaje de ese componente pasa a (0 + 1 + 2 + 5) / 4 = 2.00, su punto se mueve de 30 % a 40 % del radio, y los otros tres puntos no cambian.
- Cuando después el estudiante borra la calificación de la primera característica de ese mismo componente, dejándola sin calificar
- Entonces el componente 1 de Movilización pasa a "incompleto": su punto desaparece del gráfico, no se muestra ningún error, y el gráfico queda con los otros tres puntos. Las otras tres calificaciones del componente se conservan.

**Prueba RE.10: calificación fuera de rango**

Misma regla que el resto del sistema (como en AE.6): un valor fuera de la escala es una entrada inválida y no se calcula con él. La diferencia con un componente incompleto es que aquí sí se muestra un error.

- Dado el estado de la prueba RE.1, pero con la cuarta característica del componente 1 de Movilización en 6 (o −1) en vez de 3
- Cuando el sistema calcula el radar
- Entonces se cumple todo lo siguiente:
  - El componente 1 de Movilización queda en estado "inválido": se muestra un error que indica que la calificación debe estar entre 0 y 5, no tiene puntaje y no tiene punto en el gráfico.
  - Los otros tres componentes completos de la prueba RE.1 no se ven afectados: siguen con 3.00, 0.00 y 5.00 y con sus puntos en el gráfico.
  - El valor escrito se conserva: el estudiante no pierde lo que ya escribió.

El mecanismo por el cual un valor fuera de rango puede llegar al sistema (un campo numérico, datos guardados alterados) se define en el diseño. La prueba solo fija la respuesta del sistema si llega.

**Prueba RE.11: los datos siguen tras recargar**

- Dado el estado de la prueba RE.2 antes de completar el componente 2 de Movilización: los cuatro componentes completos de la prueba RE.1 y el componente 2 de Movilización con solo dos características calificadas (1 y 3)
- Cuando el estudiante recarga la página o vuelve a abrir el archivo
- Entonces las calificaciones de las 56 características siguen ahí, tal como estaban, incluidas las dos del componente incompleto. El sistema recalcula los mismos resultados de la prueba RE.1: cuatro puntos con 1.50, 3.00, 0.00 y 5.00, y el componente 2 de Movilización sigue "incompleto", sin punto. Esto aplica al módulo el requisito general de guardado automático de la Inception original.

### Resumen de la fase

| Prueba | Qué verifica | Estado |
|---|---|---|
| RE.1 | Promedio con distinto número de características, extremo ideal (centro), extremo peor (borde), no entero, diez componentes vacíos | Con prueba concreta, verificada por el juez |
| RE.2 | Componente incompleto sin cálculo, ni punto, ni error; paso a completo | Con prueba concreta |
| RE.3 | Módulo entero vacío | Con prueba concreta |
| RE.4 | Eje fijo de 0 a 5, sin ajuste a los datos | Con prueba concreta |
| RE.5 | Catorce puntas rotuladas con la etapa | Con prueba concreta |
| RE.6 | Lectura invertida explícita en la interfaz (escala de seis niveles, 0 mejor, 5 peor) | Con prueba concreta |
| RE.7 | Estructura fija: 5 etapas, 14 componentes, 56 características, sin controles para alterarla | Con prueba concreta |
| RE.8 | Los dos componentes de Alineamiento con el mismo título son independientes | Con prueba concreta, título correcto pendiente [VERIFICAR] |
| RE.9 | Editar o borrar una calificación recalcula o devuelve a incompleto | Con prueba concreta |
| RE.10 | Calificación fuera de rango | Con prueba concreta |
| RE.11 | Persistencia al recargar | Con prueba concreta |

Total: 11 pruebas Given-When-Then.

Nota de consistencia con el Módulo 2: aquí un componente parcialmente calificado queda "incompleto", sin error, mientras que en Análisis Estructural una matriz parcialmente calificada es "inválida". La diferencia es arquitectónica, no un olvido: la matriz de Análisis Estructural es un solo objeto interdependiente (una celda afecta la motricidad y la dependencia de dos variables a la vez), mientras que cada componente del Radar se calcula de forma completamente independiente de los otros trece.

Puntos de esta fase:

1. **Criterio de completitud, resuelto por el juez.** Un componente se calcula y se grafica si todas sus características están calificadas, por componente y no por módulo. Con esto queda resuelto el punto 2 de los [VERIFICAR] de la Inception de este módulo (si exigir las 56 características antes de mostrar el gráfico).
2. **Título repetido de los dos componentes de Alineamiento [VERIFICAR].** Sigue pendiente del profesor (punto 1 de la Inception de este módulo). La prueba RE.8 no depende de cuál sea el título correcto.
3. **Calificaciones con decimales [VERIFICAR].** La escala es de 0 a 5 con seis niveles con nombre. Ninguna prueba fija si un valor como 2.5 se rechaza. Se asume que sí, igual que en los otros dos módulos, pero no se fija con una prueba numérica.
4. **Redacción y mecanismos que se definen en el diseño.** Las pruebas RE.6 y RE.10 no fijan la redacción exacta de los avisos ni de los mensajes de error, y la prueba RE.3 no fija si el gráfico vacío muestra su marco con las 14 puntas rotuladas o un aviso. Tampoco se fija cómo se identifica visualmente un componente "incompleto" frente a uno "vacío" en la interfaz (si es que se distinguen); las pruebas solo exigen que ninguno tenga puntaje, punto ni error.

## Elaboration II — Módulo 3: Radar Estratégico

Objetivo de la fase: definir qué suma Radar Estratégico a la arquitectura de seis componentes ya fijada en Elaboration II del Módulo 1, con escenarios y diagramas, sin escribir código. Las fórmulas, los estados de cada componente y las reglas de validación ya fijados en Elaboration I de este módulo (pruebas RE.1 a RE.11) no se reinterpretan aquí; los componentes solo las aplican. Lo que esta fase no resuelve se marca [VERIFICAR] y se consolida al final.

Principios de la arquitectura: se mantienen los del Módulo 1 sin cambios. La Vista es el único orquestador, el Validador y el Motor de Cálculo no dependen del navegador, los datos ingresados se guardan en cada cambio sean válidos o no, y los resultados solo se calculan y muestran cuando la validación pasa. Lo que Radar Estratégico suma a la fuente de verdad: lo que el usuario ingresó son las calificaciones de las 56 características, y algunas pueden estar sin calificar. El puntaje de cada componente, su estado (completo, incompleto o vacío) y la posición de su punto en el radar se recalculan cuando hacen falta y no se guardan. La estructura (etapas, componentes y características) es contenido fijo del profesor y no forma parte de los datos del estudiante, así que tampoco se guarda. Una diferencia con los módulos anteriores: aquí la validación y el cálculo trabajan componente por componente, no sobre el módulo completo. Un componente que no está completo no corta el flujo de los otros trece (ver el escenario RE-2).

### 1. Componentes del framework

No se repite la tabla de los seis componentes del Módulo 1. Solo se agrega lo que Radar Estratégico suma a cada uno.

| Componente | Qué suma Radar Estratégico |
|---|---|
| Vista | Ningún método nuevo. Reutiliza `renderFormulario`, `renderResultados` y `despacharEvento` con un noveno valor de matriz, `"RADAR"`, para las 56 calificaciones agrupadas en cinco etapas y el radar de 14 puntas. Pregunta abierta para Construction I: si conviene seguir llamando "matriz" a ese discriminador cuando este módulo no tiene ninguna matriz NxN, o generalizar el nombre del campo ahora que ya no describe solo matrices [VERIFICAR]. |
| Validador | Reutiliza `validarRango` con los límites de este módulo (0 a 5) sobre cada calificación (RE.10). La clasificación de cada componente en completo, incompleto o vacío no es el patrón binario de vacía o inválida que ya existe en los otros módulos, y probablemente necesita un método o ayudante nuevo. Pregunta abierta para Construction I, no se decide aquí [VERIFICAR]. |
| Motor de Cálculo | Método nuevo `calcularRadar(calificaciones, errores)`. Aplica exactamente la regla ya fijada y probada en Elaboration I: el puntaje de cada componente es el promedio de las calificaciones de sus propias características, con el número de características de ese componente como divisor, y solo se calcula si el componente está completo y ninguna de sus características tiene un error de rango. Devuelve un `ResultadoRadar` con el estado de los 14 componentes (completo, incompleto, vacío o inválido) y el puntaje de los completos. |
| Motor de Gráficos | Método nuevo `dibujarRadar(resultado)`. Dibuja el radar de 14 puntas, cada una rotulada con el nombre corto de la etapa de su componente (RE.5), con el eje fijo de 0 en el centro a 5 en el borde, sin ajustarse al máximo observado (RE.4). Grafica solo los puntos de los componentes completos. |
| Persistencia | Sin cambios: se reutiliza tal cual. Guarda las 56 calificaciones, con sus huecos, como parte del estado de la sesión. |
| Exportador | Sin cambios en su firma. Qué contiene el archivo de este módulo queda abierto en el escenario RE-4. (Resuelto en la Construction II de este módulo, punto 3) |

Consecuencia que debe recogerse en Construction I de este módulo: la decisión de Construction I dice que `matriz` es siempre un string con una de ocho siglas (las siete del Módulo 1 y `"AE"`). Con `"RADAR"` pasan a ser nueve, por lo que esa frase quedará desactualizada y pedirá un commit de sincronización en esa fase, igual que cuando se agregó `"AE"`. Tampoco se decide aquí cómo se acomodan las calificaciones de este módulo en el estado guardado ni si el formato guardado cambia de versión [VERIFICAR].

Relación con las pruebas de Elaboration I de este módulo. Se usa una tabla aparte de las de los módulos anteriores, porque aquí las pruebas se cruzan contra los dos métodos nuevos y no contra componentes completos:

| Prueba | `calcularRadar` | `dibujarRadar` | Otros componentes que la ejercitan |
|---|---|---|---|
| RE.1 | Cuatro promedios con divisores 4, 5, 3 y 4 (1.50, 3.00, 0.00 y 5.00) y diez componentes vacíos | Cuatro puntos: al 30 % del radio, al 60 %, en el centro y en el borde | Vista |
| RE.2 | Componente 2 de Movilización incompleto sin puntaje, y luego completo con 2.50 | El punto no aparece mientras está incompleto y aparece en la punta 2 al 50 % del radio al completarlo | Vista |
| RE.3 | Los 14 componentes vacíos | Radar sin ningún punto | Vista |
| RE.4 | Puntaje 1.50 de un solo componente | Punto al 30 % del radio, con el eje fijo de 0 a 5 | |
| RE.5 | No interviene | 14 puntas rotuladas con la etapa, y los cuatro puntos en las puntas 1, 4, 6 y 14 | |
| RE.6 | No interviene | No interviene | Vista (escala de seis niveles y avisos de lectura invertida) |
| RE.7 | No interviene | No interviene | Vista (estructura fija y ningún control para alterarla) |
| RE.8 | Dos componentes de Alineamiento calculados de forma independiente | Puntos en las puntas 7 y 8 | |
| RE.9 | Recalcula el puntaje al editar, y devuelve el componente a incompleto al borrar | El punto se mueve o desaparece | Vista y Persistencia |
| RE.10 | No calcula el componente inválido y calcula los otros tres | Sin punto para el componente inválido | Validador y Vista (muestra el error) |
| RE.11 | Recalcula los mismos resultados de RE.1 y el componente incompleto sigue incompleto | Vuelve a dibujar los mismos cuatro puntos | Persistencia, Validador y Vista |

### 2. Escenarios (plays)

**Escenario RE-1: flujo principal, del calificar al radar**

El estudiante abre el módulo de Radar Estratégico y empieza a calificar características. Con cada cambio, la Vista pide a la Persistencia que guarde el estado y pasa las calificaciones al Validador, que confirma que todos los valores escritos están entre 0 y 5. La Vista pasa las calificaciones al Motor de Cálculo, que clasifica cada uno de los 14 componentes y calcula el puntaje de los que están completos. La Vista entrega ese resultado al Motor de Gráficos, que dibuja el radar con sus 14 puntas rotuladas por etapa y el eje fijo de 0 a 5, con el punto de cada componente completo. Mientras el estudiante avanza, el radar va mostrando los puntos solo de los componentes que se completan. Con las calificaciones de la prueba RE.1 el radar muestra cuatro puntos, con 1.50, 3.00, 0.00 y 5.00 en las puntas 1, 4, 6 y 14, y las otras diez puntas siguen sin punto aunque ya estén rotuladas. Junto a la calificación y al gráfico, la Vista muestra la escala de seis niveles y los avisos de lectura invertida (RE.6).
Componentes: Vista, Persistencia, Validador, Motor de Cálculo, Motor de Gráficos.

**Escenario RE-2: componente sin completar, sin rechazo**

El estudiante califica solo dos de las cuatro características del componente 2 de Movilización, como en la prueba RE.2, o no ha calificado ninguna característica de un componente, como en la prueba RE.3. La Vista guarda el estado en la Persistencia y pasa las calificaciones al Validador, que no encuentra ningún valor fuera de rango y no devuelve ningún error. El Motor de Cálculo clasifica ese componente como "incompleto" (o "vacío") y no calcula su puntaje. El Motor de Gráficos no recibe ni dibuja ningún punto para ese componente, y la Vista no muestra ningún aviso de error ni bloquea nada: los componentes completos siguen con su puntaje y su punto. Cuando el estudiante termina de calificar las características que faltan, el componente pasa a "completo" y su punto aparece. A diferencia del Escenario AE-2, aquí no hay rechazo ni mensaje de error, y el flujo no se corta: el Motor de Cálculo y el Motor de Gráficos sí se invocan.
Componentes: Vista, Persistencia, Validador, Motor de Cálculo, Motor de Gráficos.
Este escenario cubre las pruebas RE.2 y RE.3. [VERIFICAR] si el filtro que deja fuera del gráfico a los componentes no completos lo hace el Motor de Cálculo (`ResultadoRadar` trae puntaje solo en los completos) o el Motor de Gráficos (`dibujarRadar` recibe los 14 estados y decide qué dibuja). Se decide en Construction I, junto con la forma de `ResultadoRadar`.

**Escenario RE-3: calificación fuera de rango**

El estudiante escribe, o llega al sistema, una calificación fuera de 0 a 5 en una característica (por ejemplo 6) del componente 1 de Movilización, como en la prueba RE.10. La Vista guarda el estado en la Persistencia, sin perder el valor escrito, y pasa las 56 calificaciones al Validador, que detecta el valor fuera de rango con `erroresRadar` y devuelve el error asociado a esa característica. La Vista pasa las 56 calificaciones y esos errores al Motor de Cálculo con `calcularRadar(calificaciones, errores)`, que marca ese componente como "inválido" sin calcularlo, y calcula normalmente los otros trece. La Vista muestra el error del componente inválido. El Motor de Gráficos no dibuja su punto, pero sí el de los componentes completos, que mantienen su puntaje. Es la diferencia con los módulos anteriores, donde un error de validación corta todo el flujo.
Componentes: Vista, Persistencia, Validador, Motor de Cálculo, Motor de Gráficos.
Este escenario cubre la prueba RE.10. [VERIFICAR] cómo se excluye el componente inválido del cálculo: si el Validador devuelve los errores por componente y la Vista le pasa al Motor de Cálculo solo los componentes sin error, o si `calcularRadar` reconoce el estado "inválido" por sí mismo. Se decide en Construction I, junto con la pregunta abierta del Validador de la tabla de arriba.

**Escenario RE-4: exportación a Excel**

Con el radar de RE.1 ya calculado, el usuario pulsa "Exportar". La Vista pasa los datos al Validador, que revisa el rango de las calificaciones, y pide el resultado al Motor de Cálculo con `calcularRadar(calificaciones, errores)`. La Vista entrega al Exportador el módulo, los datos ingresados y el resultado. El Exportador genera el archivo .xlsx con la librería embebida y la Vista dispara la descarga, todo sin conexión a internet. Un componente incompleto, vacío o inválido no impide exportar: la invalidez de este módulo es por componente y no del módulo entero (a diferencia del escenario 4 del Módulo 1), así que la Vista muestra los errores de los componentes inválidos y llama igual al Exportador, que escribe el estado real de cada componente. Solo se pide completar datos si no hay ninguna característica calificada (módulo vacío).
Componentes: Vista, Validador, Motor de Cálculo, Exportador.
Resuelto en Construction II del Módulo 3: dos hojas, "Datos" con las 56 calificaciones y "Resultados" con los 14 componentes y su estado real, y se puede exportar con componentes sin completar (el puntaje se escribe solo en los completos). Como referencia, el Módulo 1 exporta dos hojas, "Datos" y "Resultados", con solo valores y sin imagen del gráfico, de forma provisional.

**Escenario RE-5: recuperación tras recargar**

El estudiante recarga la página o vuelve a abrir el archivo, con el estado de la prueba RE.11 ya guardado: cuatro componentes completos y el componente 2 de Movilización con dos características calificadas. La Vista pide a la Persistencia el estado guardado. Si existe, la Vista vuelve a llenar las 56 calificaciones, incluidas las de un componente incompleto, y el Validador revisa los datos. El Motor de Cálculo recalcula los mismos resultados de RE.1 y clasifica de nuevo el componente 2 de Movilización como incompleto, y el Motor de Gráficos vuelve a dibujar los mismos cuatro puntos. Si el almacenamiento está vacío, corrupto o inaccesible, la Persistencia devuelve un estado vacío y la Vista muestra el módulo en blanco, con los 14 componentes vacíos.
Componentes: Vista, Persistencia, Validador, Motor de Cálculo, Motor de Gráficos.
Este escenario cubre la prueba RE.11. Aplica a este módulo el mismo punto abierto del escenario 5 del Módulo 1 (aviso al descartar un estado corrupto), sin agregar otros: el mensaje de error de una matriz incompleta tras la recarga no aplica, porque aquí un componente incompleto no es un error.

Cobertura de componentes por escenario:

| Componente | RE-1 | RE-2 | RE-3 | RE-4 | RE-5 |
|---|---|---|---|---|---|
| Vista | sí | sí | sí | sí | sí |
| Validador | sí | sí | sí | sí | sí |
| Motor de Cálculo | sí | sí | sí | sí | sí |
| Motor de Gráficos | sí | sí | sí | no | sí |
| Persistencia | sí | sí | sí | no | sí |
| Exportador | no | no | no | sí | no |

### 3. Diagramas

**Diagrama de clases**

No se crea un diagrama nuevo. Se editó el `classDiagram` de la Elaboration II del Módulo 1 (arriba, en este documento) para agregar `+calcularRadar(calificaciones, errores) ResultadoRadar` a `MotorCalculo` y `+dibujarRadar(resultado)` a `MotorGraficos`. Las demás clases y relaciones no cambian.

**Diagrama de secuencia del escenario RE-1: flujo principal**

```mermaid
sequenceDiagram
    autonumber
    actor U as Usuario
    participant V as Vista
    participant P as Persistencia
    participant VA as Validador
    participant MC as Motor de Cálculo
    participant MG as Motor de Gráficos
    U->>V: califica características de uno o varios componentes
    V->>P: guardar(estado)
    V->>VA: validar(RADAR, datos)
    VA-->>V: ninguna calificación fuera de rango
    V->>MC: calcularRadar(calificaciones, errores)
    MC-->>V: estado de los 14 componentes y puntaje de los completos
    V->>MG: dibujarRadar(resultado)
    MG-->>V: radar de 14 puntas rotuladas con los puntos de los completos
    V-->>U: muestra el radar, los puntajes y los avisos de lectura invertida
```

**Diagrama de secuencia del escenario RE-2: componente sin completar, sin rechazo**

A diferencia del diagrama del Escenario AE-2, el flujo no se corta después del Validador: el cálculo y el gráfico se ejecutan igual, y no hay ningún mensaje de error.

```mermaid
sequenceDiagram
    autonumber
    actor U as Usuario
    participant V as Vista
    participant P as Persistencia
    participant VA as Validador
    participant MC as Motor de Cálculo
    participant MG as Motor de Gráficos
    U->>V: deja un componente con características sin calificar
    V->>P: guardar(estado)
    V->>VA: validar(RADAR, datos)
    VA-->>V: ninguna calificación fuera de rango, sin error
    V->>MC: calcularRadar(calificaciones, errores)
    MC-->>V: ese componente incompleto o vacío sin puntaje, los demás con su estado
    V->>MG: dibujarRadar(resultado)
    MG-->>V: radar sin punto para ese componente
    V-->>U: muestra el radar sin aviso de error
```

**Diagrama de secuencia del escenario RE-3: calificación fuera de rango**

Tampoco se corta todo el flujo: el error afecta solo a un componente.

```mermaid
sequenceDiagram
    autonumber
    actor U as Usuario
    participant V as Vista
    participant P as Persistencia
    participant VA as Validador
    participant MC as Motor de Cálculo
    participant MG as Motor de Gráficos
    U->>V: escribe una calificación fuera de 0 a 5
    V->>P: guardar(estado)
    V->>VA: validar(RADAR, datos)
    VA-->>V: error de rango en una característica
    V->>MC: calcularRadar(calificaciones, errores)
    MC-->>V: ese componente "inválido", estado y puntaje de los demás
    V->>MG: dibujarRadar(resultado)
    MG-->>V: radar sin punto para el componente inválido
    V-->>U: muestra el error de ese componente y el radar de los demás
```

Los escenarios RE-4 y RE-5 no tienen diagrama propio: siguen la misma secuencia que los escenarios 4 y 5 del Módulo 1, con el valor de matriz `"RADAR"` y las llamadas `calcularRadar` y `dibujarRadar` en lugar de las de EFI.

### Puntos nuevos marcados [VERIFICAR] en esta fase

1. Discriminador `matriz`: si se sigue llamando así con el noveno valor `"RADAR"` o se generaliza el nombre del campo. Se decide en Construction I, junto con la sincronización de la frase de las ocho siglas.
2. Validador: si la clasificación de cada componente en completo, incompleto o vacío necesita un método o ayudante nuevo, y cómo se excluye de los cálculos un componente con una calificación fuera de rango (escenario RE-3). Se decide en Construction I.
3. Filtro de los componentes no completos: si lo hace `calcularRadar` o `dibujarRadar`, y la forma de `ResultadoRadar` (escenario RE-2). Se decide en Construction I.
4. Estructura del Excel exportado del módulo: calificaciones crudas, promedios por componente o ambas en hojas separadas, y qué se escribe para los componentes no completos (escenario RE-4). (Resuelto en la Construction II de este módulo, punto 3)
5. Estado guardado: cómo se acomodan las 56 calificaciones con sus huecos, y si el formato guardado cambia de versión. Se decide en Construction I.
6. El punto abierto de recuperación de sesión del Módulo 1 (aviso al descartar un estado corrupto) aplica también a este módulo.
7. Siguen abiertos los puntos de Elaboration I de este módulo: el título repetido de los dos componentes de Alineamiento, las calificaciones con decimales, y la redacción de avisos y errores junto con el aspecto del radar vacío.

## Construction I — Módulo 3: Radar Estratégico

Objetivo de la fase: resolver las preguntas que Elaboration II de este módulo dejó abiertas para Construction I, y dejar el esqueleto del proyecto extendido con los stubs de Radar Estratégico, sin comportamiento real. Los cuerpos de los métodos están vacíos o llevan un comentario de marcador de posición. Ninguna lógica de cálculo, validación, graficado ni renderizado se implementa en esta fase, y esta fase no toca `index.html` ni `tests/`: el esqueleto sigue viviendo dentro de este documento.

### 1. Decisiones de arquitectura

El stack no cambia: archivo único `index.html`, HTML, CSS y JavaScript sin framework ni backend, SVG para los gráficos, SheetJS embebido y localStorage. Se aplica tal cual a este módulo.

Las preguntas abiertas se resuelven con decisiones del juez:

| Pregunta abierta en Elaboration II | Decisión |
|---|---|
| ¿Se sigue llamando `matriz` al discriminador, con un noveno valor, o se generaliza el nombre? | Se mantiene el nombre, con un valor nuevo, `"RADAR"`. Cambiarlo tocaría los ocho usos ya existentes del campo por un beneficio solo cosmético, y el campo ya funciona como discriminador de tipo desde que incluye PEYEA (un vector) y MIE (una cuadrícula), que tampoco son matrices de influencia en sentido estricto. "Matriz" es el nombre histórico del campo, no una descripción literal de su contenido. |
| ¿El Validador necesita un método nuevo para clasificar los estados de un componente? | No. Ningún método público nuevo. `validar('RADAR', datos)` reutiliza `validarRango` (límites 0 a 5) sobre cada una de las 56 calificaciones que tengan un valor, con una auxiliar privada, `erroresRadar`, que solo revisa el rango sobre las calificaciones presentes. Una calificación sin valor (sin calificar) nunca es un error de rango: ausencia no es invalidez. `erroresRadar` devuelve los errores por característica, no por componente. La clasificación en completo, incompleto o vacío no es del Validador: la hace `calcularRadar`. |
| ¿Quién filtra los componentes no completos y cómo se excluye uno inválido? ¿Cuál es la forma de `ResultadoRadar`? | `calcularRadar(calificaciones, errores)` recibe las 56 calificaciones y el resultado de `erroresRadar`, y devuelve un arreglo de 14 posiciones (forma abajo). `dibujarRadar(resultado)` solo recorre ese arreglo y dibuja un punto donde `estado` sea `"completo"`: no vuelve a decidir nada que ya haya decidido `calcularRadar`. |
| ¿Cómo se acomodan las calificaciones en el estado guardado, y cambia la versión del formato? | Es una clave nueva, `datos.RADAR`, junto a las otras ocho. No cambia la versión del formato guardado. `Persistencia.cargar()` debe devolver `RADAR` con 56 `null` si un estado guardado anterior no la tiene. Su forma está justo debajo. |
| ¿Qué contiene el archivo exportado (escenario RE-4)? | No se resuelve en esta fase: sigue abierto para Construction II. (Resuelto en la Construction II de este módulo, punto 3) |

**Forma de `ResultadoRadar`.** Un arreglo de 14 posiciones, una por componente, en el orden fijo de la tabla de estructura de Elaboration I de este módulo (Movilización 1, 2 y 3, Traducción 1, 2 y 3, Alineamiento 1 y 2, Motivación 1, 2 y 3, Gestión 1, 2 y 3, que son también las puntas 1 a 14 del radar). Cada posición es `{ estado, puntaje }`:

- `estado: "inválido"` si alguna de las características de ese componente tiene un error de rango, sin importar cuántas otras estén calificadas. `puntaje: null`.
- Si ninguna de sus características tiene error:
  - `estado: "completo"` con `puntaje` (el promedio de sus calificaciones) si todas tienen valor.
  - `estado: "incompleto"` con `puntaje: null` si algunas tienen valor y otras no.
  - `estado: "vacío"` con `puntaje: null` si ninguna tiene valor.

Con esto, `ResultadoRadar` agrega a los tres estados de Elaboration I el cuarto, `"inválido"`, que corresponde a la prueba RE.10. Ejemplo con el caso de la prueba RE.1, donde las posiciones 0, 3, 5 y 13 son completas y las otras diez están vacías:

```text
[
  { estado: "completo", puntaje: 1.5 },   // Movilización 1
  { estado: "vacío",    puntaje: null },  // Movilización 2
  { estado: "vacío",    puntaje: null },  // Movilización 3
  { estado: "completo", puntaje: 3.0 },   // Traducción 1
  { estado: "vacío",    puntaje: null },  // Traducción 2
  { estado: "completo", puntaje: 0.0 },   // Traducción 3
  { estado: "vacío",    puntaje: null },  // Alineamiento 1
  { estado: "vacío",    puntaje: null },  // Alineamiento 2
  { estado: "vacío",    puntaje: null },  // Motivación 1
  { estado: "vacío",    puntaje: null },  // Motivación 2
  { estado: "vacío",    puntaje: null },  // Motivación 3
  { estado: "vacío",    puntaje: null },  // Gestión 1
  { estado: "vacío",    puntaje: null },  // Gestión 2
  { estado: "completo", puntaje: 5.0 }    // Gestión 3
]
```

Esta decisión cambia una firma de Elaboration II: `calcularRadar(calificaciones)` pasa a `calcularRadar(calificaciones, errores)`. La nota del diagrama de clases, el escenario RE-3 y su diagrama de secuencia de Elaboration II de este módulo describen todavía la firma anterior y el filtrado de componentes por parte de la Vista; quedan pendientes de un commit de sincronización aparte, igual que en fases anteriores.

**Forma de `estado.datos.RADAR`:**

```text
{
  calificaciones: [c1, c2, ..., c56]
}
```

- Cada `ci` es un entero de 0 a 5, o `null` si no se calificó. En el estado limpio, las 56 posiciones son `null`.
- El índice de cada característica es plano, de 0 a 55, y sigue el orden fijo de la tabla de estructura de Elaboration I: desde la primera característica del primer componente de Movilización hasta la última de Gestión. Las características de cada componente ocupan estos índices:

  | Componente | Índices | Componente | Índices |
  |---|---|---|---|
  | Movilización 1 | 0 a 3 | Alineamiento 2 | 28 a 31 |
  | Movilización 2 | 4 a 7 | Motivación 1 | 32 a 35 |
  | Movilización 3 | 8 a 11 | Motivación 2 | 36 a 39 |
  | Traducción 1 | 12 a 16 | Motivación 3 | 40 a 43 |
  | Traducción 2 | 17 a 20 | Gestión 1 | 44 a 47 |
  | Traducción 3 | 21 a 23 | Gestión 2 | 48 a 51 |
  | Alineamiento 1 | 24 a 27 | Gestión 3 | 52 a 55 |

- Ejemplo con los datos de la prueba RE.1 (calificadas las posiciones 0 a 3, 12 a 16, 21 a 23 y 52 a 55, el resto `null`):

```text
{
  calificaciones: [
    0, 1, 2, 3,           // Movilización 1
    null, null, null, null,   // Movilización 2
    null, null, null, null,   // Movilización 3
    0, 0, 5, 5, 5,        // Traducción 1
    null, null, null, null,   // Traducción 2
    0, 0, 0,              // Traducción 3
    null, null, null, null,   // Alineamiento 1
    null, null, null, null,   // Alineamiento 2
    null, null, null, null,   // Motivación 1
    null, null, null, null,   // Motivación 2
    null, null, null, null,   // Motivación 3
    null, null, null, null,   // Gestión 1
    null, null, null, null,   // Gestión 2
    5, 5, 5, 5            // Gestión 3
  ]
}
```

Reglas que acompañan a esa forma:

- **Campos del formulario.** Cada calificación usa el mismo patrón `data-campo` que las demás matrices, con una ruta como `calificaciones.0` (índice plano, no fila y columna como en Análisis Estructural, porque aquí no hay matriz NxN).
- **Sin agregar ni quitar.** La estructura es fija (prueba RE.7): el módulo no tiene botones "+" ni "−", y la forma guardada nunca cambia de longitud, siempre son 56 posiciones.
- **Estado guardado anterior.** Un estado guardado sin `datos.RADAR` no se descarta: se completa con `RADAR` con 56 `null`, de modo que los datos de las otras matrices sobreviven a la actualización. Además, `"RADAR"` pasa a ser un valor válido de matriz activa. Con él, el discriminador `matriz` tiene nueve valores.

### 2. Esqueleto del proyecto

No hay un bloque de código nuevo. Se extendió el esqueleto de la Construction I del Módulo 1 (arriba, en este documento) agregando solo estos stubs, en el lugar de cada componente que corresponde y con la convención de nombres ya usada (`calcularAE`, `erroresAE`, `formularioAE`, `resultadosAE`). Cada cuerpo queda vacío con un marcador de posición.

| Dónde en el esqueleto | Stub nuevo | Tipo |
|---|---|---|
| `<main>`, después de la sección AE | `<section id="matriz-radar" class="matriz" data-matriz="RADAR" hidden>` con los cuatro contenedores `formulario`, `errores`, `resultados` y `grafico` | Contenedor HTML |
| Antes de `Validador` | `erroresRadar(datos, errores)` | Auxiliar privada |
| `MotorCalculo` | `calcularRadar(calificaciones, errores)` | Método público, con una firma ajustada respecto de Elaboration II |
| `MotorGraficos` | `dibujarRadar(resultado)` | Método público, ya definido en Elaboration II |
| `Persistencia.cargar` | Solo un comentario: devolver `RADAR` con 56 `null` si el estado guardado no lo trae | Comentario |
| Antes de `Vista` | `formularioRadar(datos)` y `resultadosRadar(resultado)` | Auxiliares privadas |

Lo que no cambia en el esqueleto: los seis objetos y sus firmas públicas, salvo las dos firmas nuevas de arriba. `Vista`, `Validador`, `Persistencia` y `Exportador` no suman ningún método público. Las auxiliares privadas son funciones sueltas del script, igual que `erroresAE` y `formularioAE`: no son métodos de los objetos y no modifican sus firmas.

### Puntos nuevos marcados [VERIFICAR] en esta fase

1. Forma de cada error de `erroresRadar`: la decisión del juez fija que son por característica, no por componente, pero no el formato de cada error. Se asume que cada error identifica la característica por su índice plano (0 a 55) y lleva un mensaje, a confirmar al implementar contra el formato de errores de los otros módulos.
2. Redondeo del `puntaje`: la decisión del juez fija que es el promedio, no cuántos decimales conserva. Se asume el promedio sin redondear en `ResultadoRadar`, y que los dos decimales de las pruebas de Elaboration I son solo la forma de comparar y de mostrar.
3. Control de la calificación en el formulario (selector, botones u otro) y mecanismo por el cual un valor fuera de rango llega al sistema (prueba RE.10): se definen en Construction II, junto con el diseño de `formularioRadar`.
4. Contenido del archivo exportado y qué se escribe para los componentes no completos (escenario RE-4): sigue abierto para Construction II. (Resuelto en la Construction II de este módulo, punto 3)
5. Siguen abiertos los puntos de Elaboration I y II de este módulo: el título repetido de los dos componentes de Alineamiento, las calificaciones con decimales, la redacción de avisos y errores, el aspecto del radar vacío y el aviso al descartar un estado corrupto.

## Construction II — Módulo 3: Radar Estratégico

Objetivo de la fase: implementar en `index.html` la lógica y las pantallas de Radar Estratégico sobre el esqueleto de Construction I, con las reglas ya fijadas en Elaboration I (pruebas RE.1 a RE.11) y las decisiones de arquitectura de Construction I. Es la primera fase de este módulo que escribe código. Lo que ya está en las fases anteriores no se repite aquí.

### 1. Qué se implementó

| Pieza | Estado |
|---|---|
| Sección `matriz-radar` y botón "RADAR" en la navegación | Implementada. El botón lleva el título "Radar Estratégico". El botón de exportar queda habilitado en RADAR. `"RADAR"` es el noveno valor de `MATRICES`. |
| `ESTRUCTURA_RADAR` | Una sola constante con los 14 componentes en el orden de las puntas (etapa, posición, cantidad de características, los índices planos `desde` y `hasta` derivados de esas cantidades, y el `titulo` y las `afirmaciones` del profesor). De ella salen los rangos de índice, el nombre de cada punta ("Movilización 1", "Alineamiento 2"...), los textos del formulario, los mensajes de error y las hojas del Excel. La tabla de índices no está escrita a mano en ningún otro lugar del código. Se acompaña de `ETAPAS_RADAR` (nombre, descripción corta y características por componente de cada etapa; de ahí sale la cantidad de características de cada componente), de `TEXTOS_RADAR` (el título y las afirmaciones de los 14 componentes, transcritos del Excel del profesor) y de `ESCALA_RADAR` (los seis niveles). |
| `formularioRadar` | Las 56 entradas agrupadas por componente y, estas, por etapa, con el helper `entrada()` y `data-campo="calificaciones.i"` (índice plano). El encabezado de cada componente es "<nombre>: <título del profesor>" y cada fila de su tabla muestra "<n>. <afirmación del profesor>" junto a su calificación; ese n es el mismo que usan los mensajes de error ("Traducción 2, característica 3"). Antes de las etapas, un aviso de que la escala está invertida y la lista de los seis niveles. No hay ningún botón "+" ni "−". |
| `erroresRadar` y `validar('RADAR')` | Revisa solo el rango (enteros de 0 a 5, con `validarRango`) de las calificaciones que tienen valor. Empuja un mensaje por característica fuera de rango, con el nombre de su componente y su posición dentro de él ("Traducción 2, característica 3: debe ser un número entero entre 0 y 5."), y devuelve los índices planos. `validar` los devuelve en la propiedad extra `indicesInvalidos`, solo para RADAR, y no llama a `validarCamposVacios` para esta matriz. |
| `calcularRadar` | Devuelve el arreglo de 14 posiciones `{ estado, puntaje }` con los cuatro estados por componente, de forma independiente. El puntaje es el promedio sin redondear de las calificaciones del componente, con su propia cantidad de características como divisor. |
| `dibujarRadar` | SVG con la misma técnica de BCG, PEYEA y AE (`svg()` y `texto()`): 14 puntas desde arriba y en sentido horario, cinco anillos (1 a 5), el eje fijo de 0 en el centro a 5 en el borde, cada punta rotulada "<Etapa> <posición>", y un punto con su puntaje solo donde el estado es "completo". Los puntos no se unen con una línea. Los números de la escala (0 a 5) van sobre el eje que sale entre las puntas 11 y 12, donde no hay ninguna punta ni rótulo. Debajo, seis líneas cortas (no más de 65 caracteres) que recuerdan la escala invertida. |
| `resultadosRadar` | Tabla de 14 filas (Etapa, Componente, Estado, Puntaje), con el puntaje a dos decimales solo en los completos, y una nota. |
| Flujo genérico (decisión C) | `evaluarMatriz`, `actualizarMatriz` y `exportarActiva` ajustados para que un componente incompleto o inválido no bloquee el módulo. Ver el punto 2. |
| Persistencia | `estadoVacio` trae `RADAR` con 56 `null`. `cargar()` completa `datos.RADAR` con 56 `null` si un estado guardado anterior no lo trae o lo trae dañado, y conserva los demás datos. Sin cambio de versión del formato. |
| Exportador | Rama `"RADAR"` con las hojas "Datos" (con el texto de cada afirmación) y "Resultados" (con el título de cada componente). Ver el punto 3. |
| Pruebas | `tests/elaboration1.test.js`: pruebas RE.1 a RE.12, más la comprobación X.7 del Exportador de RADAR. RE.12 comprueba el marcado de la disposición en dos columnas (punto 7). |

### 2. Forma final de `ResultadoRadar` y ajuste del flujo genérico

La forma que devuelve `calcularRadar` no cambió respecto de Construction I: un arreglo de 14 posiciones `{ estado, puntaje }`, con `estado` en `"completo"`, `"incompleto"`, `"vacío"` o `"inválido"` y `puntaje: null` salvo en los completos. Lo que se precisó:

- El segundo parámetro, `errores`, conserva ese nombre para no romper la firma, pero contiene los índices planos de las características fuera de rango, no mensajes. Está documentado en un comentario sobre el método.
- Un componente con una característica fuera de rango es "inválido" aunque el resto de sus características esté sin calificar.
- `dibujarRadar` solo recorre el arreglo y dibuja un punto donde `estado` es "completo": no vuelve a decidir nada.

El flujo genérico de las otras ocho matrices da por hecho que la matriz es válida o inválida como un todo, y por eso no servía para RE.2, RE.3, RE.9 y RE.10. Se aplicaron los tres cambios puntuales de la decisión C sobre código ya existente, más el mismo ajuste en `exportarActiva`:

1. En `Validador.validar`, la llamada a `validarCamposVacios` exceptúa también a RADAR, igual que ya exceptuaba a AE con `celdasFueraDeDiagonalAE`.
2. En `evaluarMatriz`, `hayCalificacionesRadar` decide el estado "vacía"; el corte `if (!validacion.valido)` exceptúa a RADAR (nunca es "invalida", siempre sigue al cálculo); se agrega el caso `'RADAR'` y el `return` final usa siempre `validacion.errores` (en las otras ocho matrices es `[]` en ese punto, así que no cambia nada para ellas).
3. En `actualizarMatriz`, `Vista.mostrarErrores([])` pasa a `Vista.mostrarErrores(evaluacion.errores)` y se agrega `dibujarRadar` a la cadena de dibujo. `exportarActiva` hace el mismo cambio antes de llamar al Exportador.

Consecuencia: un módulo RADAR con calificaciones es siempre de estado "ok". Los errores de los componentes inválidos viajan en `evaluacion.errores` junto al resultado, y la pantalla los muestra sin dejar de calcular y dibujar los otros componentes.

### 3. Estructura del Excel exportado (cierra el escenario RE-4)

Decisión del juez: dos hojas, "Datos" y "Resultados", archivo `Mtx-RADAR.xlsx` (el nombre sale de la lógica genérica). En "Datos", 56 filas (Etapa, Componente, Característica, Afirmación, Calificación), con el texto exacto de la afirmación del profesor, la calificación vacía si no se calificó y el valor tal cual si está fuera de rango. En "Resultados", 14 filas (Etapa, Componente, Título del componente, Estado, Puntaje), con el estado real de cada componente, "Inválido" incluido, y el puntaje solo en los "Completo". Solo se agregó la rama `"RADAR"` a `hojasExportacion`; la firma de `Exportador.exportarXLSX` no cambia.

La exportación no se bloquea por componentes incompletos, vacíos o inválidos: se puede exportar en cualquier estado del módulo que no sea "vacía" (el mismo criterio que ya aplicaba `exportarActiva` de forma genérica). Esto se aparta de la redacción original del escenario RE-4 de Elaboration II ("si hay un valor fuera de rango, la Vista muestra el error y no llama al Exportador"), escrita antes de que Construction I resolviera que en este módulo la invalidez es por componente. Un commit de sincronización aparte actualiza esa frase.

### 4. Criterios aplicados donde las fases anteriores no fijaban un valor

- **Estado limpio:** `datos.RADAR` empieza con 56 `null`.
- **Control de calificación:** el helper `entrada()` ya existente, un campo de texto, sin crear un control nuevo (cierra el punto 3 de los [VERIFICAR] de Construction I). Ese helper marca el campo con `inputmode="decimal"`, no `numeric`; no se cambió para no tocar un helper compartido por las demás matrices.
- **Calificación borrada:** el formulario guarda lo que escribe el estudiante, así que una calificación borrada queda como texto vacío y no como `null`. Para todo el código ambos valen "sin calificar" (`esVacio`).
- **Forma de los errores:** un mensaje de texto por característica, en el arreglo compartido de errores, y los índices planos aparte, como valor de retorno (cierra el punto 1 de los [VERIFICAR] de Construction I).
- **Redondeo:** el puntaje no se redondea nunca internamente; los dos decimales son solo de presentación en la tabla, en el rótulo de cada punto y en el título que sale al pasar el mouse (cierra el punto 2 de los [VERIFICAR] de Construction I).
- **Calificaciones con decimales:** se rechazan (por ejemplo 2.5), como en AE, EFI, EFE y MPC. Sigue abierto el punto 3 de los [VERIFICAR] de Elaboration I de este módulo.
- **Texto de las afirmaciones y títulos de los componentes:** en una primera versión de esta fase las 56 afirmaciones no estaban en el repositorio y cada característica se rotulaba "Característica 1", "Característica 2"... Ahora el formulario muestra el título de cada componente y el texto de cada afirmación, que el juez extrajo de la hoja "radar" de `RADAR ESTRATEGICO (1).xls` y entregó transcrito. La política es la transcripción fiel: el texto es del profesor y cualquier cambio se decide con él. Solo se hicieron dos normalizaciones mecánicas, quitar las viñetas iniciales y colapsar los espacios repetidos. No se corrigió ninguna errata, tilde ni palabra, y se conservan los defectos visibles (ver "Puntos [VERIFICAR] para el profesor"). El texto vive en una sola constante, `TEXTOS_RADAR`, que `ESTRUCTURA_RADAR` incorpora; la cantidad de características de cada componente sigue saliendo de `ETAPAS_RADAR`, y una comprobación de las pruebas verifica que las dos coincidan en los 14 componentes. Los números de la primera columna de cada tabla (1, 2, 3...) no son del profesor: son la posición de la característica dentro de su componente, la misma que usan los mensajes de error.
- **Módulo vacío:** con ninguna característica calificada no se muestra ni la tabla ni el radar, solo la pista genérica de las demás matrices ("Complete o corrija los datos para ver el resultado."), y no hay ningún error. El aspecto del radar vacío seguía abierto desde Elaboration I.
- **Componente incompleto frente a vacío:** la interfaz solo los distingue por la columna "Estado" de la tabla. Ninguno tiene punto, puntaje ni error.
- **Radar:** la primera punta va arriba y el orden sigue el sentido horario; los puntos no se unen con una línea, porque unir solo los componentes completos dibujaría una figura engañosa cuando faltan puntas. Los rótulos de las puntas van a 20 unidades del borde (en vez de 12) para que el rótulo de un componente en 5.00 no toque su propio punto.
- **Textos de lectura invertida:** el aviso va en el formulario, en la nota de la tabla de resultados y en seis líneas cortas al pie del SVG (RE.6). La redacción es libre; solo el contenido es el de la prueba.
- **Persistencia:** `cargar()` considera válido un `RADAR` con exactamente 56 posiciones, cada una `null`, número o texto. No revisa el rango: un valor fuera de rango se conserva y lo marca el Validador.

### 5. Verificación

Comando: `node tests/elaboration1.test.js`. Resultado de la última corrida: 45 de 45 comprobaciones correctas (las 32 anteriores, que incluyen la X.1 contra el diagrama de clases con `calcularRadar` y `dibujarRadar`, más RE.1 a RE.12 y X.7; eran 44 de 44 antes de la prueba RE.12). La ronda correctiva del texto del profesor no agregó comprobaciones: agregó aserciones dentro de RE.7 (14 títulos, 56 afirmaciones, `afirmaciones.length` igual a `caracteristicas` en los 14 componentes y el texto exacto de la primera afirmación de Movilización 1, la quinta de Traducción 1, la primera de Alineamiento 2 y la cuarta de Gestión 3) y cambió las de X.7 para las nuevas columnas del Excel. La ronda de las dos columnas (punto 7) agregó la prueba RE.12, que lee el marcado estático de la sección RADAR y comprueba que hay un solo `.formulario`, `.errores`, `.resultados` y `.grafico`, y que `.errores` y `.grafico` están dentro de un `.panel-radar` que va después de `.formulario` y antes de `.resultados`. Con una mutación en una copia fuera del repositorio (quitar el `div class="grafico"` de la sección RADAR) RE.12 falló, con el mensaje "cantidad de .grafico: se esperaba 1 y salió 0" y 44 de 45 correctas; con una segunda mutación (sacar el `div class="grafico"` del panel, dejándolo después de él) RE.12 también falló. Antes de implementar los dos métodos nuevos, la X.1 era la única que fallaba, porque el diagrama de Elaboration II ya los declaraba. Con tres fallos introducidos a propósito en una copia fuera del repositorio (divisor fijo de 4 en el promedio, `validarCamposVacios` aplicado también a RADAR y eje del gráfico ajustado al máximo observado), fallaron 7, 5 y 1 comprobaciones, respectivamente.

Las pruebas que dependen del dibujo y del formulario (RE.4 a RE.7) no tienen navegador. Para que no queden sin verificar, el arnés usa un DOM simulado mínimo y comprueba la estructura de lo que generan `dibujarRadar` y `formularioRadar`: cuántos puntos hay, a qué fracción del radio, sobre qué punta, qué rótulos, cuántos campos y cuántos botones. No comprueba cómo se ve en pantalla. La tabla de índices de esas pruebas está transcrita de Elaboration I, sin derivarla de la aplicación, para comprobar la aplicación contra ella.

Además se recorrió el módulo en el navegador integrado del escritorio de Claude, con una copia servida desde un servidor temporal fuera del repositorio (ya detenido) y eventos reales del DOM (en la primera ronda): escribir las calificaciones de RE.1 (cuatro puntos), un componente incompleto, un valor 7 fuera de rango (mensaje "Alineamiento 2, característica 1", componente "Inválido" y los otros cuatro puntos intactos), 56 campos y ningún botón "+" ni "−", recarga con los valores y la matriz activa conservados, y volver a BCG. Los rótulos del radar caben dentro del recuadro del SVG. Sin errores de consola. No se pudo tomar una captura de pantalla (la ventana estaba minimizada) ni se pulsó "Exportar a Excel" para no descargar archivos; el contenido del archivo lo cubre X.7.

En la ronda correctiva se repitió el recorrido con el caso de RE.1 cargado y se midió el cuadro de cada rótulo de punta, de cada número de la escala, de cada punto y de cada línea del pie del SVG: ninguno se superpone con otro, todos quedan dentro del recuadro de 640 por 650 y las líneas del pie, aun con 9 píxeles por carácter, caben dentro del ancho. La primera medición encontró que el rótulo "Gestión 3" tocaba su punto en 5.00; por eso los rótulos se alejaron del borde. Es una medición de cuadros, no una captura: cómo se ve el radar sigue siendo trabajo de Construction III.

### 6. Qué queda para Construction III

- El resultado visual real de `dibujarRadar` (si los 14 rótulos se leen sin pisarse, el aspecto de los puntos y los anillos, el radar con muy pocos puntos) y el aspecto del formulario con sus 56 campos.
- La usabilidad de escribir 56 calificaciones: orden de tabulación, y si conviene un control distinto de un campo de texto. Hallazgo de la revisión del juez: con las 56 afirmaciones a la vista, la página mide unos 5300 a 6300 píxeles de alto, según la ventana y los datos (las medidas por ventana están en la observación 1 de la Construction III de este módulo), y el mensaje de error y el gráfico quedan muy por debajo de los campos, lejos de lo que el estudiante acaba de escribir. Ver el punto 7.
- La apertura del archivo `Mtx-RADAR.xlsx` en un programa de hojas de cálculo, con componentes incompletos e inválidos.
- Navegadores distintos de Chrome y el archivo descargado de internet: nada de esto se verificó en esta fase.
- La comprobación de la disposición de dos columnas del punto 7 en el navegador real del equipo (Chrome, Edge y Firefox), incluido el selector `:has()`.

### 7. Ronda correctiva: disposición en dos columnas

Hallazgo del juez al renderizar el módulo en un navegador real: con las 56 afirmaciones a la vista, la página de RADAR medía unos 5300 a 6300 píxeles de alto, según la ventana y los datos (las medidas por ventana están en la observación 1 de la Construction III de este módulo), y el recuadro de errores y el gráfico quedaban al final, lejos de los campos que la persona está escribiendo.

**Contrato.** Con una ventana de 75rem (1200 px) o más, dos columnas: a la izquierda el formulario y a la derecha un panel con el recuadro de errores (cuando hay) y el gráfico, fijo (`position: sticky`) en la parte alta de la ventana mientras se recorren los 56 campos, con un alto máximo igual al de la ventana menos un margen y desplazamiento interno solo como último recurso (Reemplazado en la Construction III, punto 5, corrección C: el panel ya no lleva alto máximo propio; el recuadro de errores se limita al 30 % del alto de la ventana y se desplaza por dentro, y el gráfico se escala hacia abajo si no cabe). La tabla de resultados y su nota van debajo de las dos columnas, a todo el ancho. Con menos de 75rem, una sola columna en el orden formulario, errores, gráfico y resultados, con el gráfico centrado y de no más de 36rem. El ancho máximo de `main` (64rem) pasa a 92rem solo cuando la sección RADAR está visible y solo con 75rem o más; las otras ocho secciones conservan 64rem. No cambia ningún JavaScript, dato, persistencia, exportación ni texto.

**Solución adoptada.** La referencia del juez, tal cual. En el marcado de `matriz-radar` solo cambia el orden de los bloques y aparece el contenedor `panel-radar`, que agrupa `.errores` y `.grafico`; las cuatro clases que usa el código se conservan. El código las busca con `querySelector` desde la sección (o con un selector descendiente), así que las encuentra dentro del panel. El CSS nuevo es un bloque justo después de la regla `.grafico svg`: una consulta de medios de 75rem con una cuadrícula de dos columnas (la derecha de 36rem) y el selector `main:has(#matriz-radar:not([hidden]))` para ampliar `main` a 92rem, más una regla que limita el `svg` del gráfico a 36rem y lo centra.

**Decisiones del juez**

- La tabla de resultados queda debajo, a todo el ancho, y no dentro del panel fijo. Medida en la captura, la tabla de 15 filas mide unos 470 px y el panel ya mide unos 680 px, así que juntos pasarían de los 744 px disponibles en una ventana de 768 de alto.
- La columna derecha reserva su espacio con el módulo vacío, para que el diseño no se reacomode cuando aparece el primer componente completo. Es deliberado.
- Los umbrales son 75rem para pasar a dos columnas, 92rem de ancho máximo de `main` y 36rem para el panel y el gráfico.
- Los celulares (390 px de ancho) no se atienden en esta fase: ahí el gráfico mide unos 324 px y sus rótulos quedan en unos 6 px. Es una observación para Construction III, no un defecto corregido.

**Mediciones** (navegador integrado del escritorio de Claude, sobre una copia servida desde un servidor temporal fuera del repositorio, ya detenido; con `getBoundingClientRect`; datos de RE.1 más Movilización 2 incompleta y un 7 en Alineamiento 2, característica 1). Los anchos de documento son el `clientWidth`, que descuenta la barra de desplazamiento de 15 px.

| Criterio | Medición |
|---|---|
| C1. `svg` y `ul` de errores dentro de la ventana, con la página al 25, 50 y 75 % | A 1366 por 768: `svg` en y de 76 a 661 (alto 585) y x de 742 a 1318; `ul` en y de 24 a 64. A 1280 por 720: `svg` en y de 76 a 661 y x de 656 a 1232; `ul` en y de 24 a 64. Los mismos valores en los tres puntos de desplazamiento; todo queda dentro de la ventana. El panel mide 657 px de alto, que con el margen superior de 12 px cabe en 720. |
| C2. Ancho del `svg` | 576 px a 1366 por 768 y a 1280 por 720 (al menos 560). |
| C3. Sin desborde horizontal (`scrollWidth` y `clientWidth`) | 1366 por 768: 1351 y 1351. 1280 por 720: 1265 y 1265. 1200 por 800: 1185 y 1185. 1190 por 800: 1175 y 1175. 390 por 844: 390 y 390. |
| C4. Ancho de `main` en las otras ocho secciones a 1366 por 768 | 1024 px en BCG, EFI, EFE, MPC, PEYEA, MIE, GE y AE, antes y después de visitar RADAR; igual a lo que daba `HEAD` antes de esta ronda (medido sobre una copia sin la ronda). En RADAR, `main` mide 1351 px, que es todo el ancho disponible (el máximo de 92rem no se alcanza). |
| C5. Una sola columna por debajo de 75rem | 1190 por 800: `display: block`; tope vertical del formulario 145, errores 4400, gráfico 4453, resultados 5046; `svg` de 576 px. 390 por 844: `display: block`; 304, 8796, 8871 y 9208; `svg` de 324 px. |
| C6. Orden de los campos | Los 56 `data-campo` del documento son `calificaciones.0` a `calificaciones.55`, en orden; ningún `tabindex`. Con la tecla Tab real: 10 pulsaciones desde el campo 0 llevan al 10, y 45 más al 55 (en y 695 dentro de la ventana, con la página desplazada 4265 px). Con el foco en el campo 55 el `svg` sigue en y de 76 a 661 y el `ul` de 24 a 64. |
| C7. Módulo vacío (1366 por 768) | Ningún `svg`; `.errores` y `.grafico` sin hijos; `.resultados` con solo "Complete o corrija los datos para ver el resultado."; el panel existe, con 576 px de ancho (la columna reservada) y 0 de alto; sin desborde. |
| C8. `git diff` de `index.html` | 14 líneas agregadas y 2 quitadas, en dos hunks: las líneas 40 a 49 (el bloque CSS nuevo, dentro de `<style>`, que cierra en la 84) y las 171 a 175 (el marcado de la sección, entre `<main>` en la 103 y `</main>` en la 177). Los bloques `<script id="sheetjs">` (línea 179) y `<script id="app">` (línea 211) no cambian. |
| C9. Pruebas | 45 de 45. En `tests/elaboration1.test.js` solo cambia el comentario del encabezado que cuenta las pruebas y se inserta RE.12; ninguna prueba anterior se cambió ni se eliminó. |
| C10. Consola | Sin errores ni advertencias. La consola del navegador estaba vacía tras cada carga, y una captura propia de `console.error`, `console.warn` y del evento `error` de la ventana, activa mientras se escribían calificaciones y se visitaban las nueve secciones, quedó con 0 entradas. |

Altura total de la página con esos datos a 1366 por 768: 6024 px antes de esta ronda (medida sobre una copia sin ella) y 5636 después. La página sigue siendo larga; lo que cambia es que el panel con los errores y el gráfico acompaña a la persona mientras recorre los campos. A 1280 por 720 mide 5940 px y a 1200 por 800, 6320 px, porque la columna del formulario es más angosta y las afirmaciones ocupan más líneas.

**[VERIFICAR]** El soporte del selector `:has()` en las versiones de Edge y Firefox del equipo donde se use la aplicación. Si el navegador no lo soporta, `main` conserva 64rem y la columna del formulario queda angosta (unos 360 px) pero usable. Construction III lo prueba en Edge y Firefox. Todo lo medido arriba se midió en un solo navegador, el integrado del escritorio de Claude.

### Puntos [VERIFICAR] para el profesor

Salen de transcribir fielmente el texto del Excel. Ninguno se corrigió en la aplicación ni en el Excel exportado.

1. **Título repetido de los dos componentes de Alineamiento.** Ya está registrado en la Inception de este módulo (punto 1 de los [VERIFICAR]); remitirse a él. La aplicación lo muestra tal cual: "Alineamiento 1: LA ESTRATEGIA CORPORATIVA ES UTILIZADA PARA GUIAR LAS ESTRATEGIAS DE LAS UNIDADES DE NEGOCIO" y "Alineamiento 2: LA ESTRATEGIA CORPORATIVA ES UTILIZADA PARA GUIAR LAS ESTRATEGIAS DE LAS UNIDADES DE NEGOCIO". Las afirmaciones del segundo hablan de unidades de soporte y de áreas o secciones, no de unidades de negocio.
2. **Característica repetida y fuera de lugar.** La característica 4 de Gestión 1 ("Existe un mecanismo para premiar las inciativas y las sugerencias de los colaboradores") es idéntica a la característica 4 de Motivación 3. Es fiel al Excel, pero no tiene relación con un componente sobre el presupuesto ("EL PRESUPUESTO ESTÁ ESTABLECIDO Y EXISTE UN MÉTODO DE SEGUIMIENTO"). Falta que el profesor confirme cuál es la afirmación correcta de Gestión 1.
3. **Erratas evidentes del texto transcrito**, que se conservaron sin corregir y que el profesor puede querer corregir en su archivo:
   - "inciativas" (característica 4 de Motivación 3 y característica 4 de Gestión 1).
   - "seguiimiento" (característica 3 de Gestión 2).
   - "establecidda" (característica 1 de Motivación 3).
   - "l os EE-UN" (característica 3 de Alineamiento 1).
   - "del la Estrategia" (característica 4 de Gestión 3).
   - "EL superior" (característica 2 de Motivación 2).
   - El espacio antes de la coma en "estrategicas , actividades" (característica 1 de Traducción 3).
   - Además, faltan tildes en varias palabras ("estrategicos", "actuacion", "organizacion", "formulacion", "tecnologia", "periodicas") y algunos títulos en mayúsculas llevan tilde y otros no ("ESTÁN" frente a "VISION, MISION").

## Construction III — Módulo 3: Radar Estratégico

Objetivo de la fase: dejar un plan de pruebas manual para Radar Estratégico, pensado para que una persona lo siga con el navegador real, el mouse y el teclado. Normalmente esta fase no escribe ni modifica código de la aplicación ni de las pruebas automáticas; la excepción son las tres correcciones descritas en el punto 5, que el juez decidió al verificar este plan contra la aplicación real. Cubre lo que Construction II dejó pendiente en el punto 6 de su sección: el resultado visual real de `dibujarRadar` y del formulario con sus 56 campos, la usabilidad de escribir las 56 calificaciones, la disposición en dos columnas de la ronda correctiva, el archivo `Mtx-RADAR.xlsx` abierto en un programa de hojas de cálculo, y Edge y Firefox. Lo que es propiedad del archivo completo (abre sin instalar, no pide red, funciona sin conexión, archivo descargado de internet) ya está en el bloque 5 de la Construction III del Módulo 1 y no se repite.

Estado del plan: ningún caso ha sido ejecutado por una persona, por eso todas las casillas "¿Pasó?" están en blanco. Los textos y números de "Resultado esperado" no se calcularon a mano, salvo los puntajes de los datos de prueba, que se calcularon a mano por separado y se compararon con lo medido (ver "Datos de prueba"). Se obtuvieron recorriendo los mismos pasos sobre `index.html` en el navegador integrado del escritorio de Claude (un navegador Chromium), con eventos reales del DOM (clics, escritura en los campos con teclas reales, la tecla Tab, la tecla F5, el borrado con Retroceso, el botón de exportar, la recarga de la página y scripts de consola), sobre una copia temporal servida desde un servidor fuera del repositorio, ya detenido y borrado. Los textos salen del DOM, la geometría del gráfico sale de los elementos SVG (posición de cada punto, círculo y rótulo) y el contenido del archivo exportado sale del libro que genera SheetJS, leído antes de que el navegador lo descargue. Los resultados esperados describen el comportamiento después de las tres correcciones de código del punto 5 (exportación de un valor no numérico, colocación de los números de puntaje y tamaño del panel). Eso no reemplaza la ejecución real. Lo que la simulación no pudo reproducir queda marcado en cada caso: el aspecto del mouse y el retraso del texto emergente, la sensación de comodidad al escribir, Edge, Firefox, la apertura en un programa de hojas de cálculo y la escala de pantalla de Windows.

### 0. Convenciones propias de Radar Estratégico

Valen las convenciones de la sección 0 de la Construction III del Módulo 1 (abrir la aplicación, cómo leer los resultados, el aviso ámbar y el recuadro rojo de errores, y la casilla "¿Pasó?"). Se agregan o se precisan estas:

- **Reinicio de datos (RD):** el mismo de siempre: F12, pestaña "Consola", escribir `localStorage.removeItem('mtx.estado'); location.reload()` y pulsar Enter. Después de un RD se abre en BCG.
- **Estado limpio de RADAR:** los 56 campos en blanco, sin etapas ni componentes que agregar o quitar. La sección muestra, en este orden, el texto de ayuda, el aviso de escala invertida con los seis niveles, las cinco etapas con sus 14 componentes y, por componente, una tabla de dos columnas ("Afirmación" y "Calificación (0 a 5)"). En resultados dice "Complete o corrija los datos para ver el resultado.", sin recuadro rojo y sin gráfico.
- **Estructura fija:** el módulo no tiene botones "+" ni "−", ni selectores. Las etapas, los componentes y las afirmaciones son texto fijo del profesor y no se editan. Lo único que escribe la persona son las 56 calificaciones.
- **Escala invertida:** 0 es el mejor valor (el objetivo ideal ya se cumple) y 5 el peor (máximo alejamiento). Cada calificación es un número entero de 0 a 5. Un punto del radar que se aleja del centro señala un problema, no una fortaleza.
- **Estados de un componente:** "Completo" (todas sus características calificadas: tiene puntaje y punto), "Incompleto" (algunas sí y otras no: sin puntaje, sin punto y sin error), "Vacío" (ninguna calificada: igual) e "Inválido" (alguna calificación fuera de 0 a 5, no entera o no numérica: sin puntaje, sin punto y con un mensaje de error). Cada componente se evalúa solo, sin depender de los otros trece. Los estados salen en la columna "Estado" de la tabla de resultados.
- **Nombres:** cada componente se llama "<etapa> <posición>" (por ejemplo "Movilización 1", "Alineamiento 2"). Ese nombre es el rótulo de su punta en el radar, el que usan los mensajes de error y el de la hoja "Resultados". Dos componentes de Alineamiento comparten título en el documento del profesor, así que lo que los distingue es el nombre. Las características se numeran de 1 al número de características de su componente.
- **Mensajes de error:** el recuadro rojo lista un mensaje por cada calificación no válida, con el formato "<componente>, característica <n>: debe ser un número entero entre 0 y 5." y en el orden del formulario.
- **Disposición según la ventana:** con una ventana de 75rem (1200 px) o más, el formulario va a la izquierda y, a la derecha, un panel con los errores (cuando hay) y el gráfico, que se queda a la vista mientras se recorre el formulario; la tabla de resultados queda debajo, a todo el ancho. Con menos de 75rem todo va en una sola columna: formulario, errores, gráfico y resultados. Los casos de disposición se escriben como relaciones y no como píxeles, porque la tipografía cambia entre equipos y con ella las alturas.
- **Gráfico:** radar de 14 puntas, una por componente, con la primera punta (Movilización 1) arriba y las demás en sentido horario. Eje fijo de 0 en el centro a 5 en el borde exterior, con cinco anillos (1 a 5). Las posiciones del SVG se dan en unidades del recuadro de 640 de ancho por 650 de alto, con el centro en (320, 285) y el radio exterior en 200, y también como porcentaje del ancho y del alto del recuadro. La distancia de un punto al centro es su puntaje dividido entre 5, como fracción del radio, sobre la dirección de su punta.
- **Cómo cargar los datos:** hay dos formas. Escribir en los campos con la tecla Tab (procedimiento CA-R, abajo), que es lo que hace una persona, o pegar un script en la consola (el patrón del D-AE3 del Módulo 2), que sirve para llegar rápido a un estado. Los casos dicen cuál usar.

### 1. Datos de prueba

Los arreglos de los cuatro conjuntos van por componente, en el orden de las puntas (Movilización 1, 2 y 3; Traducción 1, 2 y 3; Alineamiento 1 y 2; Motivación 1, 2 y 3; Gestión 1, 2 y 3), con "—" para una característica sin calificar.

**D-RA1: los datos de la prueba RE.1** (cuatro componentes completos, el resto vacío):

| Punta | Componente | Calificaciones | Estado y puntaje esperados |
|---|---|---|---|
| 1 | Movilización 1 | 0, 1, 2, 3 | Completo 1.50 |
| 4 | Traducción 1 | 0, 0, 5, 5, 5 | Completo 3.00 |
| 6 | Traducción 3 | 0, 0, 0 | Completo 0.00 |
| 14 | Gestión 3 | 5, 5, 5, 5 | Completo 5.00 |
| 2, 3, 5, 7 a 13 | los otros diez | — | Vacío |

**D-RA2: los 14 componentes completos**, con promedios variados:

| Punta | Componente | Calificaciones | Puntaje esperado |
|---|---|---|---|
| 1 | Movilización 1 | 1, 2, 2, 3 | 2.00 |
| 2 | Movilización 2 | 0, 1, 1, 1 | 0.75 |
| 3 | Movilización 3 | 4, 4, 5, 4 | 4.25 |
| 4 | Traducción 1 | 2, 3, 3, 2, 3 | 2.60 |
| 5 | Traducción 2 | 1, 1, 2, 1 | 1.25 |
| 6 | Traducción 3 | 2, 2, 3 | 2.33 (7 entre 3, sin redondear internamente) |
| 7 | Alineamiento 1 | 5, 5, 4, 5 | 4.75 |
| 8 | Alineamiento 2 | 0, 0, 0, 1 | 0.25 |
| 9 | Motivación 1 | 3, 3, 3, 3 | 3.00 |
| 10 | Motivación 2 | 2, 1, 2, 2 | 1.75 |
| 11 | Motivación 3 | 4, 4, 5, 5 | 4.50 |
| 12 | Gestión 1 | 1, 0, 1, 0 | 0.50 |
| 13 | Gestión 2 | 3, 2, 3, 3 | 2.75 |
| 14 | Gestión 3 | 2, 2, 1, 1 | 1.50 |

**D-RA3: estados mezclados**, con tres clases de valor no válido (un 6, un 2.5 y el texto "abc"):

| Punta | Componente | Calificaciones | Estado esperado |
|---|---|---|---|
| 1 | Movilización 1 | 1, 1, 1, 1 | Completo 1.00 |
| 2 | Movilización 2 | 2, 3, —, — | Incompleto |
| 3 | Movilización 3 | —, —, —, — | Vacío |
| 4 | Traducción 1 | 0, 1, 6, —, — | Inválido (el 6 es la característica 3) |
| 5 | Traducción 2 | 2.5, 1, 1, 1 | Inválido (el 2.5 es la característica 1) |
| 6 | Traducción 3 | —, —, — | Vacío |
| 7 | Alineamiento 1 | —, —, —, — | Vacío |
| 8 | Alineamiento 2 | —, —, —, — | Vacío |
| 9 | Motivación 1 | —, abc, —, — | Inválido (el "abc" es la característica 2) |
| 10 a 13 | Motivación 2 y 3, Gestión 1 y 2 | todo — | Vacío |
| 14 | Gestión 3 | 0, 0, 0, 0 | Completo 0.00 |

Con D-RA3 el recuadro rojo lista tres errores, en este orden: "Traducción 1, característica 3: debe ser un número entero entre 0 y 5.", "Traducción 2, característica 1: debe ser un número entero entre 0 y 5." y "Motivación 1, característica 2: debe ser un número entero entre 0 y 5."; y el gráfico tiene dos puntos: Movilización 1 al 20 % del radio y Gestión 3 en el centro.

**D-RA4: calificaciones bajas ("empresa sana")**, con los 14 componentes completos y puntajes muy cercanos al centro del radar (CP-130):

| Punta | Componente | Calificaciones | Puntaje esperado |
|---|---|---|---|
| 1 | Movilización 1 | 0, 0, 1, 0 | 0.25 |
| 2 | Movilización 2 | 0, 1, 0, 0 | 0.25 |
| 3 | Movilización 3 | 1, 0, 0, 0 | 0.25 |
| 4 | Traducción 1 | 0, 0, 0, 1, 0 | 0.20 |
| 5 | Traducción 2 | 1, 0, 0, 0 | 0.25 |
| 6 | Traducción 3 | 0, 0, 1 | 0.33 |
| 7 | Alineamiento 1 | 0, 1, 0, 0 | 0.25 |
| 8 | Alineamiento 2 | 0, 0, 0, 0 | 0.00 |
| 9 | Motivación 1 | 0, 0, 0, 1 | 0.25 |
| 10 | Motivación 2 | 1, 0, 0, 0 | 0.25 |
| 11 | Motivación 3 | 0, 0, 1, 0 | 0.25 |
| 12 | Gestión 1 | 0, 1, 0, 0 | 0.25 |
| 13 | Gestión 2 | 0, 0, 0, 0 | 0.00 |
| 14 | Gestión 3 | 1, 0, 0, 1 | 0.50 |

**Cargar un conjunto escribiendo (procedimiento CA-R), partiendo de un RD:**

1. Pulse "RADAR" en la navegación.
2. Haga clic en el primer campo de calificación (la afirmación "1." de Movilización 1).
3. Escriba la calificación de la primera característica y pulse Tab. Siga en el orden de la tabla del conjunto: los cuatro campos de Movilización 1, los cuatro de Movilización 2, y así hasta Gestión 3. Tab pasa siempre al campo siguiente del formulario; la sección no tiene otros controles entre los campos.
4. Para dejar una característica sin calificar, pulse Tab sin escribir nada. Para un valor como 2.5 o abc, escríbalo tal cual.
5. Son 56 campos: 56 calificaciones o espacios en blanco y 55 pulsaciones de Tab.

**Cargar un conjunto con un script de consola (SC), partiendo de un RD.** Pegar en la pestaña "Consola" (si el navegador pide escribir `allow pasting`, hágalo) y pulsar Enter. Se reemplaza el arreglo `porComponente` por el del conjunto:

```javascript
(() => {
  const porComponente = /* arreglo del conjunto */;
  const calificaciones = porComponente.flat().map((v) => (v === null ? null : String(v)));
  const guardado = Persistencia.cargar();
  guardado.matrizActiva = 'RADAR';
  guardado.datos.RADAR = { calificaciones };
  console.log('Guardado:', Persistencia.guardar(guardado));
  location.reload();
})();
```

Los arreglos, con `null` para una característica sin calificar:

- **D-RA1:** `[[0,1,2,3],[null,null,null,null],[null,null,null,null],[0,0,5,5,5],[null,null,null,null],[0,0,0],[null,null,null,null],[null,null,null,null],[null,null,null,null],[null,null,null,null],[null,null,null,null],[null,null,null,null],[null,null,null,null],[5,5,5,5]]`
- **D-RA2:** `[[1,2,2,3],[0,1,1,1],[4,4,5,4],[2,3,3,2,3],[1,1,2,1],[2,2,3],[5,5,4,5],[0,0,0,1],[3,3,3,3],[2,1,2,2],[4,4,5,5],[1,0,1,0],[3,2,3,3],[2,2,1,1]]`
- **D-RA3:** `[[1,1,1,1],[2,3,null,null],[null,null,null,null],[0,1,6,null,null],[2.5,1,1,1],[null,null,null],[null,null,null,null],[null,null,null,null],[null,"abc",null,null],[null,null,null,null],[null,null,null,null],[null,null,null,null],[null,null,null,null],[0,0,0,0]]`
- **D-RA4:** `[[0,0,1,0],[0,1,0,0],[1,0,0,0],[0,0,0,1,0],[1,0,0,0],[0,0,1],[0,1,0,0],[0,0,0,0],[0,0,0,1],[1,0,0,0],[0,0,1,0],[0,1,0,0],[0,0,0,0],[1,0,0,1]]`

**Resultados esperados de los conjuntos.** Los puntajes los calculó el juez a mano y se compararon con lo que mostró la aplicación: coinciden los de los tres primeros conjuntos, sin ninguna diferencia (D-RA1: 1.50, 3.00, 0.00 y 5.00; D-RA2: 2.00, 0.75, 4.25, 2.60, 1.25, 2.33, 4.75, 0.25, 3.00, 1.75, 4.50, 0.50, 2.75 y 1.50; D-RA3: los estados y los tres mensajes de arriba). Los puntajes de D-RA4 también los calculó el juez a mano (0.25, 0.25, 0.25, 0.20, 0.25, 0.33, 0.25, 0.00, 0.25, 0.25, 0.25, 0.25, 0.00 y 0.50, en el orden de las puntas) y coinciden con la tabla de resultados que muestra la aplicación.

**Posición de los puntos de D-RA1 en el SVG** (unidades del recuadro y porcentaje del ancho y del alto desde la esquina superior izquierda): Movilización 1 en (320, 225), es decir 50.0 % y 34.6 %, a 60 de distancia del centro (0.30 del radio); Traducción 1 en (436.99, 258.30), 68.3 % y 39.7 %, a 120 (0.60); Traducción 3 en (320, 285), 50.0 % y 43.8 %, en el centro (0.00); Gestión 3 en (233.22, 104.81), 36.4 % y 16.1 %, a 200 (1.00).

**Posición de los puntos de D-RA2 en el SVG** (unidades del recuadro; entre paréntesis, el porcentaje del ancho y del alto; después, la fracción del radio):

| Punta | Componente | Puntaje | Posición | Fracción del radio |
|---|---|---|---|---|
| 1 | Movilización 1 | 2.00 | (320.00, 205.00), 50.0 % y 31.5 % | 0.40 |
| 2 | Movilización 2 | 0.75 | (333.02, 257.97), 52.0 % y 39.7 % | 0.15 |
| 3 | Movilización 3 | 4.25 | (452.91, 179.01), 70.8 % y 27.5 % | 0.85 |
| 4 | Traducción 1 | 2.60 | (421.39, 261.86), 65.8 % y 40.3 % | 0.52 |
| 5 | Traducción 2 | 1.25 | (368.75, 296.13), 57.6 % y 45.6 % | 0.25 |
| 6 | Traducción 3 | 2.33 | (392.97, 343.19), 61.4 % y 52.8 % | 0.4667 |
| 7 | Alineamiento 1 | 4.75 | (402.44, 456.18), 62.9 % y 70.2 % | 0.95 |
| 8 | Alineamiento 2 | 0.25 | (320.00, 295.00), 50.0 % y 45.4 % | 0.05 |
| 9 | Motivación 1 | 3.00 | (267.93, 393.12), 41.9 % y 60.5 % | 0.60 |
| 10 | Motivación 2 | 1.75 | (265.27, 328.64), 41.4 % y 50.6 % | 0.35 |
| 11 | Motivación 3 | 4.50 | (144.51, 325.05), 22.6 % y 50.0 % | 0.90 |
| 12 | Gestión 1 | 0.50 | (300.50, 280.55), 47.0 % y 43.2 % | 0.10 |
| 13 | Gestión 2 | 2.75 | (234.00, 216.42), 36.6 % y 33.3 % | 0.55 |
| 14 | Gestión 3 | 1.50 | (293.97, 230.94), 45.9 % y 35.5 % | 0.30 |

### 2. Registro de ejecución propio

Se completa antes de empezar. Es adicional al registro de la sección 0 del Módulo 1, que sigue valiendo para los datos del equipo. Aquí se anotan el navegador de cada caso y la pantalla, porque los casos de disposición dependen del ancho de la ventana, y CP-128 y CP-129 se hacen en navegadores distintos del resto.

| Dato | Valor |
|---|---|
| Persona que ejecuta | |
| Fecha | |
| Equipo y versión de Windows | |
| Resolución de la pantalla (por ejemplo 1920 por 1080) | |
| Escala de pantalla de Windows (100 %, 125 %, 150 %...) | |
| Programa de hojas de cálculo y versión (CP-122 a CP-127) | |
| Ruta del archivo `index.html` probado | |
| Resultado global | |

| Casos | Navegador, versión y tamaño de la ventana | Observaciones |
|---|---|---|
| CP-78 a CP-106 y CP-130 | | |
| CP-107 a CP-117 | | |
| CP-118 a CP-127 | | |
| CP-128 (Edge) | | |
| CP-129 (Firefox) | | |

El ancho útil de la ventana en píxeles es el que cuenta para los casos de disposición. Con una escala de Windows de 125 % o 150 %, una pantalla de 1920 por 1080 se comporta como una ventana más estrecha (unos 1536 o 1280 píxeles de ancho) y la altura disponible baja de la misma manera. Para cada caso del bloque D anote el ancho y el alto de la ventana (por ejemplo, abriendo F12 en la pestaña "Consola" y escribiendo `innerWidth + ' por ' + innerHeight`).

### 3. Casos de prueba (CP-78 a CP-130)

Los casos continúan la numeración del Módulo 2 (CP-61 a CP-77). Cada caso parte de un RD, salvo que su precondición diga otra cosa, y comprueba una sola cosa. Los casos de disposición suponen una ventana de 1366 por 768 salvo que digan otro tamaño.

| N.º | Origen | Precondición | Pasos | Resultado esperado | ¿Pasó? |
|---|---|---|---|---|---|
| CP-78 | Escenario RE-1 y estado limpio (navegación) | RD. | 1. Observe la navegación al abrir.<br>2. Pulse "RADAR". | Hay nueve botones: BCG, EFI, EFE, MPC, PEYEA, MIE, GE, AE y RADAR, y al abrir está resaltado BCG. Al pulsar RADAR queda resaltado ese botón, se ve la sección con el título "RADAR" y, debajo, el texto de ayuda: "Radar Estratégico (El Radar de la Posición Estratégica, de Kaplan y Norton). Califique de 0 a 5 su nivel de acuerdo con cada una de las 56 afirmaciones, agrupadas en 14 componentes y 5 etapas. El puntaje de cada componente y el radar salen solos cuando todas las características de ese componente están calificadas." El botón "Exportar a Excel" está habilitado. El texto emergente del botón RADAR ("Radar Estratégico") es comportamiento del navegador y no se pudo simular. | ☐ Sí<br>☐ No |
| CP-79 | Prueba RE.6 (aviso de escala invertida) | RD. RADAR visible. | 1. Lea el recuadro ámbar y la lista que está debajo, antes de las etapas. | El recuadro ámbar dice: "La escala está invertida: 0 es el mejor valor (el objetivo ideal ya se cumple, cero alejamiento) y 5 el peor (máximo alejamiento). Cuanto mayor es su acuerdo, menor debe ser el número." Debajo, la lista de los seis niveles: "0: Estoy completamente de acuerdo", "1: Estoy bastante de acuerdo", "2: Estoy algo de acuerdo", "3: No estoy muy de acuerdo", "4: No estoy casi nada de acuerdo" y "5: Estoy en completo desacuerdo". | ☐ Sí<br>☐ No |
| CP-80 | Prueba RE.7 (etapas y componentes) | RD. RADAR visible. | 1. Lea los títulos de las cinco etapas.<br>2. Lea el encabezado de cada uno de los 14 componentes. | Las cinco etapas, en este orden: "Movilización: liderazgo ejecutivo para el cambio", "Traducción: la estrategia en términos operacionales", "Alineamiento: toda la organización en torno a la estrategia", "Motivación: hacer de la estrategia el trabajo de todos" y "Gestión: la estrategia como proceso continuo". Los 14 encabezados, con el formato "<nombre>: <título>" (3, 3, 2, 3 y 3 componentes por etapa): "Movilización 1: LA VISION, MISION Y ESTRATEGIA ESTÁN CLARAMENTE DEFINIDAS"; "Movilización 2: LOS EJECUTIVOS LIDERAN EL CAMBIO ESTRATEGICO Y CREAN EQUIPO LIDER DEL PROYECTO"; "Movilización 3: LOS EJECUTIVOS COMUNICAN EL SENTIDO DE URGENCIA"; "Traducción 1: LA ESTRATEGIA ESTA EXPLICITADA A TRAVES DE UN MAPA ESTRATEGICO COMO PARTE DEL PROCESO DE PLANEAMIENTO: LOS OBJETIVOS ESTRATÉGICOS"; "Traducción 2: LOS INDICADORES SON UTILIZADOS PARA COMUNICAR LA ESTRATEGIA Y SON BALANCEADOS EN LAS PERSPECTIVAS"; "Traducción 3: LAS METAS SON ESTABLECIDAS PARA CADA INDICADOR Y LAS INICIATIVAS ESTRATEGICAS SON CLARAMENTE DEFINIDAS"; "Alineamiento 1: LA ESTRATEGIA CORPORATIVA ES UTILIZADA PARA GUIAR LAS ESTRATEGIAS DE LAS UNIDADES DE NEGOCIO"; "Alineamiento 2: LA ESTRATEGIA CORPORATIVA ES UTILIZADA PARA GUIAR LAS ESTRATEGIAS DE LAS UNIDADES DE NEGOCIO"; "Motivación 1: LA COMUNICACIÓN ES ABIERTA Y TRANSPARENTE, PARA QUE SEA FLUIDA"; "Motivación 2: LAS METAS INDIVIDUALES ESTÁN ESTABLECIDAS Y DETERMINADAS"; "Motivación 3: MEDIANTE LA REMUNERACIÓN VARIABLE, LA EMPRESA ASOCIA TALENTOS"; "Gestión 1: EL PRESUPUESTO ESTÁ ESTABLECIDO Y EXISTE UN MÉTODO DE SEGUIMIENTO"; "Gestión 2: LA EMPRESA TIENE SISTEMAS PARA SEGUIMIENTO DE LAS OPERACIONES"; "Gestión 3: LA EMPRESA REALIZA UN SEGUIMIENTO SISTEMÁTICO DE LA GESTION ESTRATÉGICA". | ☐ Sí<br>☐ No |
| CP-81 | Prueba RE.7 (56 campos y estructura de cada tabla) | RD. RADAR visible. | 1. Cuente los campos de calificación de cada componente, de arriba abajo.<br>2. Lea los encabezados de columna de una tabla. | Cada componente tiene una tabla con los encabezados "Afirmación" y "Calificación (0 a 5)", y tantas filas como características: Movilización 1, 2 y 3, 4 cada uno; Traducción 1, 2 y 3, 5, 4 y 3; Alineamiento 1 y 2, 4 cada uno; Motivación 1, 2 y 3, 4 cada uno; y Gestión 1, 2 y 3, 4 cada uno. En total 56 campos, todos en blanco. Cada fila empieza con su número ("1.", "2."...) seguido del texto de la afirmación. | ☐ Sí<br>☐ No |
| CP-82 | Prueba RE.7 (estructura fija) | RD. RADAR visible. | 1. Busque en toda la sección un botón "+", un botón "−" o un selector. | No hay ningún botón ni selector en la sección RADAR (la sección no agrega ni quita etapas, componentes ni características, a diferencia de AE). Los títulos y las afirmaciones no son campos: no se pueden editar. | ☐ Sí<br>☐ No |
| CP-83 | Prueba RE.3 (módulo vacío) | RD. RADAR visible. Ventana de 1366 por 768. | 1. Observe la zona de resultados, la de errores y el lado derecho de la página. | Resultados: "Complete o corrija los datos para ver el resultado." No hay tabla de resultados, ni recuadro rojo, ni gráfico. La columna derecha existe pero está vacía: el formulario ocupa la columna izquierda, todo lo que queda entre el borde izquierdo de la sección y el panel, y a la derecha queda un hueco de 576 px (36rem), que es el mismo ancho que ocupará el panel con el gráfico (el diseño no se reacomoda cuando aparece el primer componente completo; se comprueba en CP-87). | ☐ Sí<br>☐ No |
| CP-84 | Escenario RE-4 (exportar con el módulo vacío) | RD. RADAR visible, sin ninguna calificación. | 1. Pulse "Exportar a Excel".<br>2. Revise la zona de descargas del navegador. | Aparece el recuadro rojo con "Complete los datos antes de exportar." y no se descarga ningún archivo. | ☐ Sí<br>☐ No |
| CP-85 | Contenido fijo del profesor (afirmaciones) | RD. RADAR visible. | 1. Lea, en cada caso del texto entre comillas, la afirmación indicada. | Se leen exactamente estas (con su número y sus mayúsculas, tildes y errores tal como están): Movilización 1, 1: "1. La Estrategia está definida y formalizada por escrito". Movilización 1, 4: "4. Existe el convencimiento en el Empresario y en la Gerencia que la Gestión Estratégica es su misión principal". Traducción 1, 5: "5. La Empresa tiene definidos el despliegue de sus objetivos a los niveles inferiores de la organizacion". Traducción 3, 1: "1. Las iniciativas estrategicas , actividades y tareas a realizar están determinados". Alineamiento 1, 3: "3. Los miembros de l os EE-UN participan en la formulacion de la estrategia". Alineamiento 2, 1: "1. Los Gerentes programan reuniones periodicas para evaluar la información necesaria con sus unidades de soporte". Gestión 3, 4: "4. La empresa tiene una reunión anual de redefinición del la Estrategia". | ☐ Sí<br>☐ No |
| CP-86 | Contenido fijo del profesor (defectos conservados a propósito) | RD. RADAR visible. | 1. Lea la afirmación 4 de Motivación 3 y la 4 de Gestión 1.<br>2. Compare los encabezados de Alineamiento 1 y Alineamiento 2. | La afirmación 4 de Motivación 3 y la 4 de Gestión 1 son idénticas: "4. Existe un mecanismo para premiar las inciativas y las sugerencias de los colaboradores" (con "inciativas", sin corregir). Los encabezados de Alineamiento 1 y 2 dicen lo mismo después de los dos puntos ("LA ESTRATEGIA CORPORATIVA ES UTILIZADA PARA GUIAR LAS ESTRATEGIAS DE LAS UNIDADES DE NEGOCIO") y se distinguen solo por el nombre. Son conservaciones del texto del profesor y no fallos, y están registradas para confirmar con él. | ☐ Sí<br>☐ No |
| CP-87 | Prueba RE.1 y RE.2 (calcular con calificaciones escritas, un componente completo) | RD. RADAR visible. Ventana de 1366 por 768. | 1. Haga clic en el primer campo y escriba, con Tab entre campos: 0, 1, 2, 3 (los cuatro de Movilización 1).<br>2. Observe la tabla de resultados y el gráfico. | Sin recuadro rojo. La tabla de resultados tiene el encabezado Etapa, Componente, Estado y Puntaje y 14 filas; la primera es "Movilización", "Movilización 1", "Completo", "1.50", y las otras 13 dicen "Vacío" y sin puntaje. Debajo, la nota "Un componente se calcula y se grafica cuando todas sus características están calificadas. Los que están incompletos o vacíos todavía no muestran su punto. Recuerde que la escala está invertida: un puntaje cercano a 0 es lo ideal y uno cercano a 5 señala un problema." El gráfico aparece a la derecha con un solo punto, en la punta de Movilización 1 (arriba), a 0.30 del radio, con el número "1.50" al lado. El formulario no cambia de ancho al aparecer el gráfico. | ☐ Sí<br>☐ No |
| CP-88 | Prueba RE.1 (cuatro componentes completos) | RD. | 1. Cargue D-RA1 (con CA-R o con SC).<br>2. Observe la tabla de resultados y el gráfico. | Sin recuadro rojo. Estados de la tabla: Movilización 1 Completo 1.50, Traducción 1 Completo 3.00, Traducción 3 Completo 0.00, Gestión 3 Completo 5.00, y los otros diez componentes "Vacío" sin puntaje. El gráfico tiene exactamente cuatro puntos. | ☐ Sí<br>☐ No |
| CP-89 | Prueba RE.2 (componente incompleto) | RD. RADAR visible. | 1. Escriba las dos primeras calificaciones de Movilización 2 (los campos 5 y 6 del formulario), por ejemplo 2 y 3, y deje las otras dos en blanco.<br>2. Observe los resultados y el recuadro de errores. | Sin recuadro rojo y sin ningún aviso. En la tabla, Movilización 2 dice "Incompleto" y no tiene puntaje (no aparece un promedio de los dos valores escritos). Los otros 13 componentes dicen "Vacío". El gráfico aparece con su marco y sin ningún punto (ver CP-97). | ☐ Sí<br>☐ No |
| CP-90 | Prueba RE.10 (valor mayor que 5) | RD. RADAR visible. | 1. Escriba 7 en la primera característica de Movilización 1 (primer campo). | Recuadro rojo con una sola línea: "Movilización 1, característica 1: debe ser un número entero entre 0 y 5." En la tabla, Movilización 1 dice "Inválido" y no tiene puntaje; los otros 13 dicen "Vacío". Lo escrito se conserva en el campo. | ☐ Sí<br>☐ No |
| CP-91 | Prueba RE.10 (otras clases de valor no válido) | D-RA2 cargado (con SC). | 1. En la primera característica de Movilización 1 escriba, uno por vez y reemplazando lo que hay, -1; después 2.5; después abc. | Con cada uno de los tres valores, el mismo resultado: recuadro rojo con "Movilización 1, característica 1: debe ser un número entero entre 0 y 5.", Movilización 1 "Inválido" sin puntaje, los otros 13 componentes "Completo" con sus puntajes de D-RA2 (el gráfico tiene 13 puntos). Lo escrito se conserva en el campo. | ☐ Sí<br>☐ No |
| CP-92 | Prueba RE.10 (corregir un valor no válido) | Continuación de CP-91, con abc escrito. | 1. Reemplace abc por 1 (el valor original de D-RA2). | El recuadro rojo desaparece, Movilización 1 vuelve a "Completo" con 2.00 y el gráfico vuelve a 14 puntos. Los otros 13 puntajes no cambiaron. | ☐ Sí<br>☐ No |
| CP-93 | Prueba RE.10 (estados mezclados) | RD. | 1. Cargue D-RA3 (con SC o con CA-R).<br>2. Lea los estados, los mensajes y cuente los puntos del gráfico. | Estados: Movilización 1 Completo 1.00; Movilización 2 Incompleto; Movilización 3 Vacío; Traducción 1 Inválido; Traducción 2 Inválido; Traducción 3, Alineamiento 1 y 2 Vacío; Motivación 1 Inválido; Motivación 2 y 3, Gestión 1 y 2 Vacío; Gestión 3 Completo 0.00. El recuadro rojo lista tres líneas, en este orden: "Traducción 1, característica 3: debe ser un número entero entre 0 y 5.", "Traducción 2, característica 1: debe ser un número entero entre 0 y 5." y "Motivación 1, característica 2: debe ser un número entero entre 0 y 5." El gráfico tiene dos puntos: Movilización 1 a 0.20 del radio (con el número "1.00") y Gestión 3 en el centro (con "0.00"). Los campos con 6, 2.5 y abc conservan lo escrito. | ☐ Sí<br>☐ No |
| CP-94 | Prueba RE.1 (catorce componentes completos y dos decimales) | RD. | 1. Cargue D-RA2 (con SC).<br>2. Lea la columna Puntaje de la tabla de resultados. | Sin recuadro rojo. Los 14 componentes dicen "Completo" y los puntajes, en el orden de las puntas, son: 2.00, 0.75, 4.25, 2.60, 1.25, 2.33, 4.75, 0.25, 3.00, 1.75, 4.50, 0.50, 2.75 y 1.50, todos con dos decimales. Traducción 3 muestra 2.33 (es 7 entre 3 y la aplicación no lo redondea internamente). El gráfico tiene 14 puntos. | ☐ Sí<br>☐ No |
| CP-95 | Prueba RE.9 (de completo a incompleto y de vuelta) | RD. Movilización 1 con 0, 1, 2, 3 (CP-87). | 1. Haga clic en el cuarto campo de Movilización 1, seleccione su contenido y pulse Retroceso.<br>2. Observe resultados, errores y gráfico.<br>3. Escriba 3 otra vez. | Paso 2: Movilización 1 pasa a "Incompleto", sin puntaje, sin recuadro rojo; el gráfico queda sin ningún punto y las otras tres calificaciones del componente se conservan. Paso 3: vuelve a "Completo" con 1.50 y reaparece el punto. | ☐ Sí<br>☐ No |
| CP-96 | Prueba RE.3 (borrar todo vuelve al módulo vacío) | Continuación de CP-95: Movilización 1 con 0, 1, 2, 3. | 1. Borre los cuatro campos de Movilización 1, uno por uno, con Retroceso.<br>2. Observe resultados y gráfico después del último. | Con tres campos borrados, Movilización 1 es "Incompleto" y el gráfico sigue visible, sin puntos. Después de borrar el último, la zona de resultados dice "Complete o corrija los datos para ver el resultado.", sin tabla, sin recuadro rojo y sin gráfico (el módulo vuelve al estado de CP-83). | ☐ Sí<br>☐ No |
| CP-97 | Prueba RE.5 (marco del radar sin ningún punto) | RD. Movilización 1 con una sola calificación escrita, por ejemplo un 2 en el primer campo. | 1. Observe el gráfico. | El gráfico aparece con su marco completo y sin ningún punto ni número de puntaje: 14 puntas rotuladas, cinco anillos concéntricos, los números 0 a 5 sobre el eje de la izquierda y las seis líneas de texto del pie. En la tabla, Movilización 1 dice "Incompleto". | ☐ Sí<br>☐ No |
| CP-98 | Prueba RE.5 (los 14 rótulos y su posición) | D-RA2 cargado (con SC). | 1. Lea los rótulos alrededor del radar, empezando por el de arriba y siguiendo el sentido de las agujas del reloj. | Los 14 rótulos, en este orden: Movilización 1 (arriba, centrado), Movilización 2, Movilización 3, Traducción 1 (a la derecha, un poco por encima del centro), Traducción 2 (a la derecha, un poco por debajo), Traducción 3, Alineamiento 1, Alineamiento 2 (abajo, centrado), Motivación 1, Motivación 2, Motivación 3 (a la izquierda, un poco por debajo del centro), Gestión 1 (a la izquierda, un poco por encima), Gestión 2 y Gestión 3. Posiciones del texto (unidades del recuadro): Movilización 1 (320, 69), Movilización 2 (415, 91), Movilización 3 (492, 152), Traducción 1 (534, 240), Traducción 2 (534, 338), Traducción 3 (492, 426), Alineamiento 1 (415, 487), Alineamiento 2 (320, 509), Motivación 1 (225, 487), Motivación 2 (148, 426), Motivación 3 (106, 338), Gestión 1 (106, 240), Gestión 2 (148, 152) y Gestión 3 (225, 91). Los de la derecha empiezan en ese punto, los de la izquierda terminan en él y los de arriba y abajo van centrados. Hay 14 líneas finas que salen del centro, una por rótulo. | ☐ Sí<br>☐ No |
| CP-99 | Prueba RE.4 (anillos y números de la escala) | D-RA2 cargado (con SC). | 1. Observe los círculos y los números 0 a 5. | Hay cinco círculos concéntricos centrados en (320, 285), de radios 40, 80, 120, 160 y 200 (el último, el borde exterior, con un trazo más marcado). Los números 0, 1, 2, 3, 4 y 5 van sobre una línea horizontal a la izquierda del centro, a 289 de altura, entre los rótulos de Motivación 3 (abajo) y Gestión 1 (arriba): el 0 en x 310, el 1 en 277, el 2 en 237, el 3 en 197, el 4 en 157 y el 5 en 117, cada uno justo a la izquierda del círculo que le corresponde. Ningún número toca un rótulo de punta. | ☐ Sí<br>☐ No |
| CP-100 | Prueba RE.4 (posición de los puntos de D-RA1) | D-RA1 cargado (con SC). | 1. Ubique cada uno de los cuatro puntos. | Los cuatro puntos están sobre la punta de su componente y a esta distancia del centro: Movilización 1 a 0.30 del radio (50.0 % y 34.6 % del recuadro), Traducción 1 a 0.60 (68.3 % y 39.7 %), Traducción 3 en el centro (50.0 % y 43.8 %) y Gestión 3 a 1.00 (36.4 % y 16.1 %). Cada punto lleva a su lado su puntaje con dos decimales: 1.50, 3.00, 0.00 y 5.00. | ☐ Sí<br>☐ No |
| CP-101 | Prueba RE.4 (posición de los puntos de D-RA2) | D-RA2 cargado (con SC). | 1. Ubique los 14 puntos. | Hay 14 puntos, cada uno sobre la punta de su componente, a la fracción del radio y en la posición de la tabla de "Posición de los puntos de D-RA2" de la sección 1 (por ejemplo, Movilización 3 a 0.85, en 70.8 % y 27.5 % del recuadro, y Alineamiento 2 a 0.05, casi en el centro). Los de mayor alejamiento son Alineamiento 1 (4.75) y Motivación 3 (4.50); los más cercanos al centro, Alineamiento 2 (0.25) y Gestión 1 (0.50). | ☐ Sí<br>☐ No |
| CP-102 | Prueba RE.4 (los dos extremos de la escala) | D-RA1 cargado (con SC). | 1. Mire el punto de Traducción 3 (0.00).<br>2. Mire el punto de Gestión 3 (5.00) y el rótulo "Gestión 3". | El punto de Traducción 3 está exactamente en el centro del radar. El punto de Gestión 3 está sobre el círculo exterior (el de radio 200), en (233, 105), y no toca el rótulo "Gestión 3", que termina en (225, 91), ni su propio número "5.00". | ☐ Sí<br>☐ No |
| CP-103 | Escenario RE-1 (texto emergente de cada punto) | D-RA2 cargado (con SC). | 1. Deje el cursor quieto sobre cada punto un par de segundos, al menos sobre los de Movilización 1, Traducción 3 y Gestión 3. | Aparece un texto emergente con el nombre del componente y su puntaje: "Movilización 1: 2.00", "Traducción 3: 2.33" y "Gestión 3: 1.50" (y, en general, "<componente>: <puntaje con dos decimales>"). Los textos están en el gráfico; que el navegador los muestre, y cuánto tarda, es comportamiento del navegador y no se pudo simular. | ☐ Sí<br>☐ No |
| CP-104 | Prueba RE.6 (pie del gráfico) | D-RA1 cargado (con SC). | 1. Lea el texto que está debajo del radar. | Seis líneas centradas, todas dentro del recuadro y ninguna cortada: "Escala invertida: 0 en el centro (el objetivo ideal ya se cumple)", "y 5 en el borde exterior (máximo alejamiento).", "Un punto que se aleja del centro señala un problema", "en ese componente, no una fortaleza.", "Solo se grafican los componentes con todas sus" y "características calificadas." (a 535, 553, 571, 589, 607 y 625 de altura en el recuadro de 650). | ☐ Sí<br>☐ No |
| CP-105 | Prueba RE.5 (los puntos no se unen) | D-RA2 cargado (con SC). | 1. Mire el gráfico buscando una línea o un polígono que una los puntos. | No hay ninguna línea ni área que una los 14 puntos entre sí. Las únicas líneas son las 14 que salen del centro hacia los rótulos y los cinco círculos. | ☐ Sí<br>☐ No |
| CP-106 | Prueba RE.13 (los números de puntaje no se pisan) | D-RA2 cargado (con SC). | 1. Mire los 14 números de puntaje que acompañan a los puntos, sobre todo los de la zona alrededor del centro del radar, donde están los puntos de menor puntaje (0.25, 0.50 y 0.75).<br>2. Mire el "0" de la escala (a la izquierda del centro). | Se dibujan los 14 números, uno junto a cada punto, y cada uno queda en una de las ocho posiciones alrededor de su punto (arriba a la derecha si cabe y, si no, abajo a la derecha, arriba a la izquierda, abajo a la izquierda, a la derecha, a la izquierda, arriba o abajo). Ningún número toca otro número, un rótulo de punta, un número de la escala ni un punto. La única superposición que queda es el "0" de la escala, que queda parcialmente bajo el punto de Gestión 1 (0.50): es inherente al eje fijo de 0 a 5, y no se corrige. Medido en el SVG, con el cuadro real de cada texto: 14 números dibujados de 14, 0 pares de textos que se tocan, 0 pares número-punto y 1 par dígito de la escala-punto. Antes de la corrección había 2, 2 y 1 respectivamente. | ☐ Sí<br>☐ No |
| CP-107 | Disposición: dos columnas a 1366 por 768 | D-RA2 cargado (con SC). Ventana de 1366 por 768, página arriba. | 1. Observe dónde están el formulario, el panel con el gráfico y la tabla de resultados. | El formulario ocupa la columna izquierda y el gráfico queda a la derecha, en un panel de 576 px de ancho (36rem); la tabla de resultados queda debajo de las dos columnas, a todo el ancho de la sección, después del último componente. No hay barra de desplazamiento horizontal. La sección ocupa todo el ancho de la ventana menos la barra de desplazamiento (el máximo es de 92rem, que a este ancho no se alcanza). | ☐ Sí<br>☐ No |
| CP-108 | Disposición: panel fijo a 1366 por 768 | Igual que CP-107. | 1. Baje la página hasta el 25 % de su recorrido, después hasta el 50 % y hasta el 75 %.<br>2. En cada posición observe el gráfico y los componentes del formulario a su izquierda. | En las tres posiciones el gráfico completo (su recuadro, de unos 585 px de alto) queda visible dentro de la ventana, pegado arriba a la derecha, mientras el formulario se desplaza a su izquierda. El gráfico mide 576 px de ancho. | ☐ Sí<br>☐ No |
| CP-109 | Disposición: el panel con errores cabe entero en la ventana | D-RA3 cargado (con SC). Ventana de 1280 por 720. | 1. Baje la página hasta el 25 %, 50 % y 75 % de su recorrido.<br>2. En cada posición observe el panel de la derecha: el recuadro rojo y el gráfico.<br>3. Repita los pasos 1 y 2 con una ventana más baja, de 1366 por 650 (la de un portátil de 1366 por 768, que deja unos 650 px útiles). | En todas las posiciones y en las dos ventanas, el panel completo (el recuadro rojo con los tres errores y el gráfico) queda dentro de la ventana, pegado arriba a la derecha, sin que ninguna de sus partes quede cortada por el borde superior ni por el inferior. Los tres errores se leen enteros, sin barra de desplazamiento propia. Con errores el gráfico se escala hacia abajo, conservando su proporción, solo lo que hace falta para caber: es más chico que el que se ve sin errores (CP-108) y más chico en la ventana más baja. Al principio de la página (arriba de todo) el panel todavía no está fijo y su parte de abajo puede quedar cortada por el borde inferior de la ventana: es normal y se corrige solo al empezar a bajar. Medido a 1280 por 720 y a 1366 por 650, con la página desplazada 2000 px: el panel completo dentro de la ventana en las dos. | ☐ Sí<br>☐ No |
| CP-110 | Disposición: con muchos errores el recuadro rojo se desplaza por dentro | D-RA3 cargado (con SC). Ventana de 1280 por 720. | 1. Escriba un 9 en los primeros 12 campos de calificación (los de Movilización 1, 2 y 3).<br>2. Observe el panel de la derecha.<br>3. Desplace el contenido del recuadro rojo con la rueda del mouse puesta sobre él.<br>4. Baje la página hasta el 25 %, 50 % y 75 % de su recorrido. | El recuadro rojo lista 15 errores (los 12 de las calificaciones escritas más los 3 que ya traía D-RA3). No crece sin límite: ocupa como máximo cerca de un tercio del alto de la ventana (el 30 %), muestra una barra de desplazamiento propia y con ella se pueden leer los 15 mensajes. El gráfico entero sigue a la vista debajo del recuadro, escalado hacia abajo si hace falta, y el panel completo queda dentro de la ventana en las tres posiciones de la página. La página no se desplaza por culpa de los errores. Medido: con 15 errores, el contenido del recuadro rojo es más alto que el recuadro (se desplaza por dentro) en las ventanas de 1366 por 650, 1280 por 720, 1366 por 768 y 1920 por 1080, y el panel entero queda dentro de la ventana en todas. | ☐ Sí<br>☐ No |
| CP-111 | Disposición: dos columnas a 1920 por 1080 | D-RA2 cargado (con SC). Ventana de 1920 por 1080. | 1. Observe la sección.<br>2. Baje la página hasta el 25 %, 50 % y 75 % de su recorrido. | La sección se centra en la ventana con un ancho de 1472 px (92rem), con márgenes vacíos a los lados. El formulario queda a la izquierda, ocupando lo que queda entre el borde izquierdo de la sección y el panel de 576 px, que va a la derecha. En las tres posiciones el gráfico completo queda visible. No hay barra de desplazamiento horizontal. | ☐ Sí<br>☐ No |
| CP-112 | Disposición: una columna por debajo de 75rem | D-RA3 cargado (con SC). Ventana de 1190 por 800. | 1. Observe la sección de arriba abajo, sin saltarse nada. | Una sola columna, en este orden, de arriba abajo: el formulario con sus 56 campos, el recuadro rojo con los tres errores, el gráfico (centrado y de 576 px de ancho como máximo) y la tabla de resultados. El panel no queda fijo: se desplaza con la página. No hay barra de desplazamiento horizontal. El ancho de la sección es de 1024 px. | ☐ Sí<br>☐ No |
| CP-113 | Disposición: las otras ocho secciones conservan su ancho | RD. Ventana de 1366 por 768. | 1. Pulse BCG, EFI, EFE, MPC, PEYEA, MIE, GE y AE, uno por uno, y anote el ancho de cada sección (en la consola: `document.querySelector('main').getBoundingClientRect().width`).<br>2. Pulse RADAR y vuelva a hacer lo mismo con las otras ocho. | En los dos recorridos las ocho secciones miden 1024 px de ancho (64rem), antes y después de visitar RADAR. Solo RADAR se ensancha: ocupa todo el ancho de la ventana menos la barra de desplazamiento (hasta un máximo de 92rem). | ☐ Sí<br>☐ No |
| CP-114 | Prueba RE.10 y disposición (los errores quedan junto al gráfico) | D-RA2 cargado (con SC). RADAR visible. Ventana de 1366 por 768. | 1. Baje la página hasta el último componente (Gestión 3).<br>2. Haga clic en la última calificación (la cuarta de Gestión 3), seleccione su contenido y escriba 7.<br>3. Mire el lado derecho sin mover la página. | Sin mover la página aparece, arriba a la derecha, el recuadro rojo con "Gestión 3, característica 4: debe ser un número entero entre 0 y 5." y, debajo, el gráfico con 13 puntos (sin el de Gestión 3). El campo que se acaba de escribir y el recuadro rojo se ven a la vez en la ventana. Al reemplazar el 7 por 1, el recuadro desaparece y el gráfico vuelve a 14 puntos. | ☐ Sí<br>☐ No |
| CP-115 | Escenario RE-1 (el orden de la tecla Tab) | RD. RADAR visible. | 1. Haga clic en el primer campo de calificación.<br>2. Pulse Tab 10 veces y anote en qué afirmación está el cursor.<br>3. Pulse Tab 45 veces más y anote dónde está.<br>4. Pulse Tab una vez más. | Tras 10 pulsaciones el cursor está en la afirmación 3 de Movilización 3 (el campo 11 del formulario). Tras 45 más, en la afirmación 4 de Gestión 3 (el campo 56, el último). Con una pulsación más el cursor sale del último campo: no hay ningún otro control después, dentro de la sección. Tab recorre los 56 campos de arriba abajo, sin saltarse ninguno ni entrar en el panel de la derecha. | ☐ Sí<br>☐ No |
| CP-116 | Escenario RE-1 (el punto aparece apenas se completa el componente) | RD. RADAR visible. Ventana de 1366 por 768 o mayor. | 1. Cargue D-RA2 escribiendo (CA-R).<br>2. Después de escribir la última calificación de cada componente (y antes de pulsar Tab) mire el gráfico. | Mientras faltan calificaciones de un componente, este dice "Incompleto" en la tabla y su punto no está. En el instante en que se escribe la última de sus calificaciones, el componente pasa a "Completo", sin recuadro rojo, y aparece su punto. Tras terminar cada componente hay 1, 2, 3... hasta 14 puntos, con los puntajes de D-RA2. Anote cuánto tiempo y cuántas pulsaciones cuesta (56 calificaciones y 55 pulsaciones de Tab). | ☐ Sí<br>☐ No |
| CP-117 | Requisito de usabilidad (experiencia de escribir las 56 calificaciones) | RD. Ventana de 1366 por 768 o mayor. | 1. Escriba los 56 valores de D-RA2 con Tab (CA-R), como lo haría un estudiante.<br>2. Anote la experiencia: cuánto tarda, si pierde el lugar, si el gráfico y los errores quedan a la vista, si los campos se leen bien, si escribir 0, 1... 5 en un campo de texto es cómodo.<br>3. Anote si le serviría otro control para calificar (un selector con los seis niveles, o seis botones, en lugar de un campo de texto). | No se fija un tiempo como criterio de aprobación, porque ese umbral nunca se acordó con el profesor. Se marca "Sí" si la persona pudo escribir las 56 calificaciones sin perder el lugar y sin que el módulo falle, y se anotan sus observaciones. En la simulación se escribieron los 56 valores en orden, con un evento de entrada por campo, sin errores y sin recuadro rojo en ningún momento; cómo se siente no se pudo simular. La pregunta de otro control para las calificaciones está abierta para el profesor (punto 2 de los [VERIFICAR] de esta fase). | ☐ Sí<br>☐ No |
| CP-118 | Prueba RE.11 (recarga conserva calificaciones, errores y sección) | D-RA3 cargado (con SC). RADAR visible. | 1. Pulse F5.<br>2. Revise la sección, los campos con 6, 2.5 y abc, los errores, los estados y el gráfico. | Después de F5 sigue abierta la sección RADAR, con el botón RADAR resaltado. Los campos conservan lo escrito (6, 2.5 y abc, y los demás valores de D-RA3). El recuadro rojo muestra los mismos tres errores, en el mismo orden. Los estados son los de CP-93 y el gráfico tiene los mismos dos puntos. | ☐ Sí<br>☐ No |
| CP-119 | Prueba RE.11 (ir a otra sección y volver) | Continuación de CP-118. | 1. Pulse BCG.<br>2. Pulse RADAR otra vez. | Al pulsar BCG se ve la sección BCG sin cambios. Al volver a RADAR se ven los mismos valores, los mismos tres errores, los mismos estados y los dos puntos de CP-93. | ☐ Sí<br>☐ No |
| CP-120 | Prueba RE.11 (reinicio de datos) | D-RA3 cargado (con SC). | 1. Haga un RD.<br>2. Pulse "RADAR". | Después del RD se abre BCG, y RADAR vuelve al estado limpio de CP-83: los 56 campos en blanco, la pista de resultados, sin recuadro rojo y sin gráfico. | ☐ Sí<br>☐ No |
| CP-121 | Prueba RE.11 (estado guardado dañado) | D-RA3 cargado (con SC), con un valor en BCG: escriba 500 en los ingresos de la primera división de BCG. | 1. En la consola escriba y ejecute: `(() => { const g = Persistencia.cargar(); g.matrizActiva = 'RADAR'; g.datos.RADAR = { calificaciones: ['1', '2'] }; localStorage.setItem('mtx.estado', JSON.stringify(g)); location.reload(); })();`<br>2. Mire RADAR y después BCG. | Tras la recarga se abre RADAR con los 56 campos en blanco, "Complete o corrija los datos para ver el resultado.", sin recuadro rojo ni gráfico (el estado dañado se reemplaza por uno vacío, sin aviso). Al pulsar BCG, el valor 500 de la primera división sigue ahí: los datos de los demás módulos se conservan. | ☐ Sí<br>☐ No |
| CP-122 | Escenario RE-4 (exportación: nombre y hojas) | D-RA2 cargado (con SC). RADAR activa. Un programa de hojas de cálculo (Excel, LibreOffice u otro). | 1. Pulse "Exportar a Excel".<br>2. Abra el archivo descargado con el programa de hojas de cálculo.<br>3. Mire los nombres de las hojas. | Se descarga `Mtx-RADAR.xlsx` y se abre sin errores, sin recuadro rojo en la página. Tiene dos hojas, "Datos" y "Resultados", en este orden. | ☐ Sí<br>☐ No |
| CP-123 | Escenario RE-4 (exportación: hoja Datos) | Continuación de CP-122. | 1. En la hoja "Datos", lea la fila 1, las filas 2, 3 y 14, y la última fila.<br>2. Compruebe cuántas filas y columnas hay. | La hoja ocupa de A1 a E57: la fila 1 más 56 filas, cinco columnas. Fila 1: Etapa, Componente, Característica, Afirmación, Calificación. Fila 2: Movilización, Movilización 1, Característica 1, "La Estrategia está definida y formalizada por escrito", 1. Fila 3: Movilización, Movilización 1, Característica 2, "Existe alto conocimiento de la Misión y Visión por parte del Empresario y de los niveles Ejecutivos", 2. Fila 14: Traducción, Traducción 1, Característica 1, "La Empresa tiene definidas las áreas de trabajo", 2. Fila 57: Gestión, Gestión 3, Característica 4, "La empresa tiene una reunión anual de redefinición del la Estrategia", 1. La columna E (Calificación) tiene, de la fila 2 a la 57, estos valores: 1, 2, 2, 3, 0, 1, 1, 1, 4, 4, 5, 4, 2, 3, 3, 2, 3, 1, 1, 2, 1, 2, 2, 3, 5, 5, 4, 5, 0, 0, 0, 1, 3, 3, 3, 3, 2, 1, 2, 2, 4, 4, 5, 5, 1, 0, 1, 0, 3, 2, 3, 3, 2, 2, 1, 1. | ☐ Sí<br>☐ No |
| CP-124 | Escenario RE-4 (exportación: hoja Resultados) | Continuación de CP-122. | 1. En la hoja "Resultados", lea la fila 1, las filas 2 y 7 y las 14 filas de componentes. | La hoja ocupa de A1 a E15: la fila 1 más 14 filas, cinco columnas. Fila 1: Etapa, Componente, Título del componente, Estado, Puntaje. Fila 2: Movilización, Movilización 1, "LA VISION, MISION Y ESTRATEGIA ESTÁN CLARAMENTE DEFINIDAS", Completo, 2. Fila 7: Traducción, Traducción 3, "LAS METAS SON ESTABLECIDAS PARA CADA INDICADOR Y LAS INICIATIVAS ESTRATEGICAS SON CLARAMENTE DEFINIDAS", Completo, 2.3333333333333335. Las 14 filas dicen "Completo" y los puntajes (columna E, de la fila 2 a la 15) son: 2, 0.75, 4.25, 2.6, 1.25, 2.3333333333333335, 4.75, 0.25, 3, 1.75, 4.5, 0.5, 2.75 y 1.5. | ☐ Sí<br>☐ No |
| CP-125 | Escenario RE-4 (exportación: el puntaje es numérico y sin redondear) | Continuación de CP-122, con la hoja "Resultados" abierta. | 1. En una celda libre escriba una fórmula que compruebe si es número, sobre las celdas de puntaje (por ejemplo `=ESNUMERO(E7)` en Excel en español; en inglés `=ISNUMBER(E7)`).<br>2. En otra celda escriba `=E7*3`.<br>3. Haga lo mismo con `=ESNUMERO(E2)`. | La primera fórmula da VERDADERO: el puntaje es una celda numérica, no texto. `=E7*3` da 7: Traducción 3 guarda 7 entre 3 sin redondear (2.3333333333333335), aunque la celda se muestre con menos decimales según el formato. `=ESNUMERO(E2)` también da VERDADERO. Los textos (etapa, componente, título y estado) no son números. | ☐ Sí<br>☐ No |
| CP-126 | Escenario RE-4 (exportación con estados mezclados: hoja Datos) | D-RA3 cargado (con SC). RADAR activa. Un programa de hojas de cálculo. | 1. Pulse "Exportar a Excel".<br>2. En la hoja "Datos" del archivo descargado lea las celdas de calificación (columna E) de las filas 14 a 22 y la de la fila 35. | La exportación no se bloquea: se descarga `Mtx-RADAR.xlsx` aunque haya componentes inválidos, y en la página no cambia nada (siguen los tres errores). En la columna E: E14 = 0, E15 = 1, E16 = 6 (el valor fuera de rango tal cual), E17 y E18 vacías, E19 = 2.5 (tal cual), E20 a E22 = 1. La calificación abc (fila 35, Motivación 1, característica 2) se exporta como el texto "abc": E35 es una celda de texto, no un error de hoja de cálculo (en Excel no aparece #¡VALOR!). Las calificaciones sin valor (por ejemplo la fila 34) quedan vacías. | ☐ Sí<br>☐ No |
| CP-127 | Escenario RE-4 (exportación con estados mezclados: hoja Resultados) | Continuación de CP-126. | 1. En la hoja "Resultados" lea las columnas Componente, Estado y Puntaje de las 14 filas. | Estado y puntaje de cada componente: Movilización 1 Completo 1; Movilización 2 Incompleto; Movilización 3 Vacío; Traducción 1 Inválido; Traducción 2 Inválido; Traducción 3, Alineamiento 1, Alineamiento 2 Vacío; Motivación 1 Inválido; Motivación 2, Motivación 3, Gestión 1 y Gestión 2 Vacío; Gestión 3 Completo 0. Motivación 1, cuya calificación abc es no numérica, figura "Inválido", como en la página. El puntaje solo tiene valor en las filas "Completo" (la de Movilización 1 y la de Gestión 3); en las demás la celda está vacía. La columna C trae el título del profesor de cada componente (por ejemplo, el de la fila 5, Traducción 1: "LA ESTRATEGIA ESTA EXPLICITADA A TRAVES DE UN MAPA ESTRATEGICO COMO PARTE DEL PROCESO DE PLANEAMIENTO: LOS OBJETIVOS ESTRATÉGICOS"). | ☐ Sí<br>☐ No |
| CP-128 | Historia 7 y módulo RADAR: Edge | Windows con Edge. Misma copia local de `index.html`. RD en Edge. Ventana de al menos 1366 px de ancho. | 1. Abra `index.html` con Edge.<br>2. Cargue D-RA2 con SC (o con CA-R).<br>3. Repita lo de CP-94 (14 completos y puntajes), CP-98 (los 14 rótulos) y CP-101 (los 14 puntos).<br>4. Repita lo de CP-103 (texto emergente de un punto).<br>5. Repita lo de CP-107 y CP-108 (dos columnas y panel fijo). | Se cumple lo esperado en CP-94, CP-98, CP-101, CP-103, CP-107 y CP-108: mismos puntajes, el gráfico con sus 14 puntos y 14 rótulos, el texto emergente con el nombre y el puntaje, y la disposición de dos columnas con el gráfico fijo a la derecha mientras se baja la página. La disposición de dos columnas depende del selector `:has()` y de `position: sticky`: si Edge no los soporta, la sección mantiene el ancho de 64rem y la columna del formulario queda angosta pero usable. Sin mensajes de error en la consola. Anote el navegador y la versión en el registro. | ☐ Sí<br>☐ No |
| CP-129 | Historia 7 y módulo RADAR: Firefox | Windows con Firefox. Misma copia local de `index.html`. RD en Firefox. Ventana de al menos 1366 px de ancho. | 1. Abra `index.html` con Firefox.<br>2. Cargue D-RA2 con SC (o con CA-R).<br>3. Repita lo de CP-94, CP-98, CP-101, CP-103, CP-107 y CP-108. | Se cumple lo esperado en CP-94, CP-98, CP-101, CP-103, CP-107 y CP-108, igual que en CP-128. Anote el navegador y la versión en el registro. | ☐ Sí<br>☐ No |
| CP-130 | Prueba RE.13 (puntos muy juntos, "empresa sana") | RD. | 1. Cargue D-RA4 (con SC).<br>2. Mire la zona del centro del radar y cuente los números de puntaje que se dibujan.<br>3. Deje el cursor sobre un par de puntos del centro (por ejemplo, los de Alineamiento 2 y Movilización 1) y compare con la tabla de resultados. | Los 14 puntos están dibujados, todos muy cerca del centro y muchos tocándose entre sí (a un puntaje de 0.25 corresponde un 5 % del radio). Cada uno conserva su texto emergente "<componente>: <puntaje>": por ejemplo "Movilización 1: 0.25", "Traducción 1: 0.20", "Traducción 3: 0.33", "Alineamiento 2: 0.00", "Gestión 2: 0.00" y "Gestión 3: 0.50"; los dos de 0.00 están exactamente en el centro. La tabla de resultados trae los 14 puntajes, en el orden de las puntas: 0.25, 0.25, 0.25, 0.20, 0.25, 0.33, 0.25, 0.00, 0.25, 0.25, 0.25, 0.25, 0.00 y 0.50. De los 14 números solo se dibujan los que caben sin tocar otro texto ni un punto; en la medición se dibujan 4 (Gestión 3, 0.50; Traducción 3, 0.33; Motivación 2, 0.25; y Alineamiento 1, 0.25) y los otros 10 no se dibujan (su puntaje queda en el texto emergente y en la tabla). Esta colocación no depende de la tipografía del equipo: usa un ancho estimado por carácter, así que el número de números dibujados es el mismo en todos los navegadores. Ninguno de los números dibujados toca otro texto ni un punto (0 pares). Observación: los propios puntos se tocan entre sí (en la medición, 46 pares de puntos) y 4 dígitos de la escala quedan parcialmente bajo un punto; es inherente al eje fijo de 0 a 5 con puntajes bajos y no se corrige. | ☐ Sí<br>☐ No |

### 4. Resumen de cobertura

| Bloque | Casos | Rango |
|---|---|---|
| A. Estado limpio y contenido del formulario | 9 | CP-78 a CP-86 |
| B. Estados por componente y cálculo | 10 | CP-87 a CP-96 |
| C. Gráfico de `dibujarRadar` | 11 | CP-97 a CP-106 y CP-130 |
| D. Disposición y usabilidad | 11 | CP-107 a CP-117 |
| E. Recarga y persistencia | 4 | CP-118 a CP-121 |
| F. Exportación | 6 | CP-122 a CP-127 |
| G. Edge y Firefox | 2 | CP-128 y CP-129 |
| Total | 53 | CP-78 a CP-130 |

Lo que Construction II dejó pendiente en el punto 6 de su sección y dónde se cubre:

| Pendiente de Construction II | Casos |
|---|---|
| Resultado visual real de `dibujarRadar` (rótulos sin pisarse, aspecto de puntos y anillos, el radar con muy pocos puntos) | CP-97 a CP-106 |
| Aspecto del formulario con sus 56 campos | CP-78 a CP-82, CP-85, CP-86 |
| Usabilidad de escribir 56 calificaciones: orden de tabulación y si conviene otro control | CP-115, CP-116, CP-117 |
| Longitud de la página y mensaje de error y gráfico lejos de los campos | CP-107 a CP-112, CP-114 |
| Apertura de `Mtx-RADAR.xlsx` en un programa de hojas de cálculo, con componentes incompletos e inválidos | CP-122 a CP-127 |
| Navegadores distintos de Chrome | CP-128, CP-129 |
| Archivo descargado de internet | CP-50 a CP-52 del Módulo 1 (a nivel de archivo; no se repite para RADAR) |
| Disposición de dos columnas en el navegador real del equipo (Chrome, Edge y Firefox), incluido el selector `:has()` | CP-107 a CP-113 (Chrome u otro navegador ya probado), CP-128, CP-129 |

Pendientes que este plan no puede cubrir, declarados aparte: un criterio de tiempo aceptable para escribir las 56 calificaciones (nunca se acordó con el profesor, por eso CP-116 y CP-117 solo anotan la experiencia); el uso desde un celular (no hay requisito, ver las observaciones); la comparación del archivo exportado con uno equivalente del profesor (la estructura de las hojas la fijó el juez y no existe un archivo de referencia del profesor para este modelo); y la comparación del texto fijo con el original más allá de las siete afirmaciones y los 14 títulos de CP-80 y CP-85.

Las pruebas RE.1 a RE.13 de Elaboration I y de la ronda correctiva, que `tests/elaboration1.test.js` ya verifica sin pantalla, se cubren aquí en lo que tienen de visible: RE.1 y RE.2 en CP-87 a CP-89 y CP-94, RE.3 en CP-83 y CP-96, RE.4 y RE.5 en CP-97 a CP-106 y CP-130, RE.13 en CP-106 y CP-130, RE.6 en CP-79 y CP-104, RE.7 en CP-80 a CP-82, RE.9 en CP-95, RE.10 en CP-90 a CP-93 y CP-114, RE.11 en CP-118 a CP-121 y RE.12 en CP-107 a CP-112. RE.8 (los dos componentes de Alineamiento con el mismo título) se cubre en CP-86, en lo que tiene de visible. No se escribió ningún caso para funcionalidad que no existe: no hay botones para agregar ni quitar componentes, ni otro control de calificación, ni versión para celular.

### 5. Correcciones de código hechas durante esta fase

Esta es la excepción a que la Construction III no escribe código. El juez verificó este plan contra la aplicación real, confirmó dos de los hallazgos que el plan había registrado y encontró un tercer problema que el plan no veía, y decidió corregir los tres en una ronda corta de código dentro de esta fase, para que el plan describa el comportamiento final. Cada corrección es un commit aparte, con sus pruebas, y el plan se actualizó en un cuarto commit.

**A. Exportación de un valor no numérico.** En la rama RADAR de `hojasExportacion`, una calificación como abc salía como una celda de error (tipo `e`, valor 15), porque `aNumero` devuelve NaN y SheetJS escribe un NaN como error. Ahora una calificación que no es un número se exporta como el texto escrito; los números y los vacíos quedan como antes. Se amplió la prueba X.7.

**B. Números de puntaje que se pisaban.** Cada número se dibujaba siempre arriba a la derecha de su punto, y con puntajes bajos se amontonaban. Ahora `dibujarRadar` coloca cada número en la primera de ocho posiciones alrededor de su punto que no pise ningún otro texto ni ningún punto; si ninguna queda libre, el número no se dibuja (el punto sigue con su texto emergente y el número sigue en la tabla de resultados). Se reparte primero a los puntos más alejados del centro. Los anchos de texto que usa la colocación son estimados (7 unidades por carácter), así que el resultado no depende de la tipografía. Se agregó la prueba RE.13. Además de la referencia del juez se descartan las posiciones que quedarían fuera del recuadro del SVG.

**C. El panel de la derecha no siempre cabía.** El panel tenía un alto máximo y un desplazamiento propio: con errores y una ventana baja, el gráfico quedaba cortado. Ahora el panel no lleva alto máximo: el recuadro rojo tiene como máximo el 30 % del alto de la ventana y se desplaza por dentro, y el gráfico se escala hacia abajo, conservando su proporción, hasta el alto de la ventana menos un margen (el 70 % menos el margen cuando hay errores). Es solo CSS, dentro de la consulta de medios de 75rem; por debajo de ese ancho nada cambia. No se prueba con el arnés: la prueba RE.12 sigue valiendo porque el marcado no cambió.

Mediciones (navegador integrado del escritorio de Claude, un Chromium, sobre una copia servida desde un servidor temporal fuera del repositorio, ya detenido y borrado).

| Criterio | Medición |
|---|---|
| K1. Exportación (con el libro que genera SheetJS, leído antes de la descarga) | Con D-RA3: E35 es de tipo texto con el valor "abc" (antes, tipo error con valor 15); E16 es numérica con 6 y E19 numérica con 2.5; hay 0 celdas de tipo error en las dos hojas (antes, 1). Con D-RA2 las 360 celdas del archivo son idénticas a las de antes de la corrección. |
| K2. Números de puntaje (1366 por 768; cuadro real de cada texto y de cada punto) | D-RA1: 4 números de 4 puntos, 0 pares texto-texto, 0 pares número-punto. D-RA2: 14 de 14, 0 y 0 (más 1 par dígito de la escala-punto, inherente). D-RA4: 4 de 14, 0 y 0 (más 4 pares dígito de la escala-punto), con los 14 textos emergentes y la tabla con los 14 puntajes. En los 36 conjuntos al azar (3 familias por 12 semillas): 0 pares texto-texto, 0 pares número-punto y 0 elementos fuera del recuadro en todos; se dibujan 4 a 6 de 14 números en "sano", 11 a 14 en "medio" y 14 de 14 en "mixto". Antes de la corrección: D-RA2 tenía 2 pares texto-texto y 2 número-punto; "sano" tenía de 42 a 79 y de 30 a 48, "medio" de 0 a 6 y de 2 a 7, y "mixto" de 0 a 2 y de 0 a 2 (el juez midió, con otra tipografía, 3 pares en D-RA2 y de 22 a 75 y de 28 a 47 en "sano"). |
| K3. Panel completo dentro de la ventana (página desplazada 2000 px) | El borde superior y el inferior del panel quedaron dentro de la ventana, con D-RA2, D-RA3 y D-RA3 con 12 errores más, a 1366 por 650, 1280 por 720, 1366 por 768 y 1920 por 1080 (y también a 1366 por 560). Con 15 errores el recuadro rojo se desplaza por dentro (altura del contenido 378 px, contra la del recuadro: 195, 216, 230 y 324 px en esas cuatro ventanas) y el gráfico entero sigue dentro de la ventana. Con D-RA2 (sin errores) el gráfico mide 576 por 585 px en las cuatro ventanas. Con errores se escala: con D-RA3, 409 por 415 px a 1366 por 650, 457 por 464 a 1280 por 720, 490 por 498 a 1366 por 768 y 576 por 585 a 1920 por 1080. A 1190 por 800, con D-RA3 y 12 errores más, la sección sigue en una columna: el panel no es fijo, el gráfico mide 576 por 585 px, el recuadro rojo no tiene alto máximo ni desplazamiento propio, el orden es formulario, errores, gráfico y resultados, y no hay desborde horizontal. |

Mutaciones, cada una en una copia fuera del repositorio: volver a exportar con `n(valor)` a secas hace fallar X.7 (el texto abc sale como celda de tipo error, 44 de 45 correctas); volver a colocar siempre el número en la primera posición hace fallar RE.13 (D-RA2: 2 números que pisan un punto; D-RA4: 14 números dibujados y 70 textos y 38 puntos pisados; 45 de 46 correctas); y quitar la comprobación de superposición de la colocación da el mismo fallo de RE.13.

Commits de la ronda: A, `16bcee4` ("Construction III (Modulo 3): exportar a Excel como texto una calificacion no numerica de RADAR"); B, `de7db41` ("Construction III (Modulo 3): dibujarRadar coloca los numeros de puntaje sin que se pisen entre si ni con los puntos"); C, `45d963a` ("Construction III (Modulo 3): el panel de RADAR cabe siempre en la ventana, con los errores desplazables y el grafico escalado"); y el de esta actualización del plan. Con la ronda las pruebas son 46 de 46 (eran 45): la prueba nueva es RE.13 y X.7 ganó aserciones.

### Observaciones y puntos nuevos marcados [VERIFICAR] en esta fase

Observaciones al preparar el plan (no se cambió código ni pruebas):

1. **Longitud de la página.** Con las 56 afirmaciones a la vista, la página de RADAR es muy larga: unos 5300 a 6300 px en las ventanas de escritorio medidas (5322 a 1920 por 1080, 5610 a 1366 por 768, 5940 a 1280 por 720 y 6320 a 1200 por 800, cada una con sus datos de prueba; la de 1200 por 800 se midió en la ronda de las dos columnas), y unos 10 000 px a 390 px de ancho. La revisión del juez la midió entre 5600 y 6900 px según la ventana: la diferencia entre las dos mediciones viene de la tipografía de cada equipo, que cambia cuántas líneas ocupa cada afirmación. La ronda de las dos columnas no acortó la página; lo que mejoró es la visibilidad: con una ventana de 75rem o más, el recuadro de errores y el gráfico acompañan a la persona mientras recorre el formulario (CP-108, CP-109, CP-111 y CP-114). Por debajo de ese ancho, el gráfico y los errores siguen al final de la página.
2. **Celulares.** A 390 px de ancho la sección va en una columna, el gráfico mide unos 324 px y sus rótulos quedan en unos 6 px de alto. No hay ningún caso para el celular porque no hay requisito de usarlo; queda como observación.
3. **Gráfico cortado.** Con errores y una ventana baja, el panel de la derecha no cabía entero: el recuadro rojo y el gráfico quedaban cortados por el borde inferior o con una barra de desplazamiento propia. Se corrigió en esta fase (punto 5): el recuadro rojo se desplaza por dentro si son muchos errores y el gráfico se escala hacia abajo solo cuando no cabe. Queda una salvedad, descrita en CP-109: arriba de todo de la página el panel todavía no está fijo y, con errores y una ventana baja, su parte de abajo puede quedar cortada hasta que se empieza a bajar.
4. **Puntos cercanos al centro.** Con D-RA2 había rótulos que se tocaban entre sí y con los puntos. Se corrigió en esta fase (punto 5): cada número de puntaje se coloca donde no pisa otro texto ni un punto y, si no hay lugar (puntos muy juntos, como en D-RA4), no se dibuja: el punto conserva su texto emergente y el número sigue en la tabla de resultados (CP-106 y CP-130). Quedan dos observaciones, ambas inherentes al eje fijo de 0 a 5: con puntajes bajos los propios puntos se tocan entre sí, y algún dígito de la escala (el "0" con D-RA2) queda parcialmente bajo un punto.
5. **Valor no numérico en el Excel.** Una calificación como abc se exportaba como una celda de error de hoja de cálculo (en Excel, #¡VALOR!). Se corrigió en esta fase (punto 5), por decisión del juez: se exporta el texto tal cual ("abc"); 6 y 2.5 siguen exportándose como números (CP-126).
6. **Una calificación borrada queda guardada como texto vacío**, no como `null` (el formulario guarda lo que escribe la persona). Para la aplicación es lo mismo que "sin calificar" y no se ve en pantalla. Ya está documentado en los criterios de Construction II.
7. **Tecla Tab y escritura.** En la simulación se usaron teclas reales para escribir los cuatro valores de Movilización 1, los valores no válidos, el borrado con Retroceso, F5 y la tecla Tab para recorrer los 56 campos (10 pulsaciones llevan al campo 11, y 45 más al 56). La escritura completa de las 56 calificaciones de D-RA2 se reprodujo escribiendo cada valor con un evento de entrada en su campo, en orden, y no con teclas reales; el efecto sobre el estado es el mismo, pero la sensación de escribir 56 valores con Tab no se pudo simular.
8. **Botón y título de la sección.** Igual que en AE, el botón de la navegación y el título de la sección dicen "RADAR" y el nombre "Radar Estratégico" solo aparece como texto emergente del botón.
9. Un texto que contiene una tabulación dentro de un solo campo se trata como un valor no numérico y da el mismo error que CP-90 (se observó al intentar escribir varios valores de una vez con un solo envío de texto).

Puntos [VERIFICAR] nuevos:

1. **Criterios de usabilidad no acordados.** Ningún criterio de usabilidad (cuánto tarda escribir, cuánta página es demasiada, qué tamaño de pantalla debe atenderse) fue acordado con el profesor. CP-116 y CP-117 solo anotan la experiencia.
2. **Control para las calificaciones.** Si el profesor prefiere otro control para calificar de 0 a 5 (un selector con los seis niveles con su texto, o seis botones) en lugar de un campo de texto. Es una pregunta para el profesor; CP-117 recoge la opinión de quien ejecuta el plan.
3. **Exportación de un valor no numérico.** Resuelto en esta fase con el criterio de que el archivo exporta el texto que escribió la persona, de acuerdo con lo ya documentado en Construction II ("el valor tal cual si está fuera de rango"). Está en CP-126; lo decidió el juez y no hace falta confirmarlo con el profesor.
4. **Selector `:has()` y `position: sticky` en Edge y Firefox.** Ya registrado en el punto 7 de Construction II de este módulo. Lo prueban CP-128 y CP-129.
5. **Quién ejecuta este plan, con qué frecuencia y cómo se registran los fallos:** igual que el punto 5 de la Construction III del Módulo 1.
6. **Uso en celular.** Si el curso necesita usar el módulo en un celular. Mientras no haya requisito no hay casos.
7. Siguen abiertos los puntos de las fases anteriores de este módulo: el título repetido de los dos componentes de Alineamiento, la afirmación repetida de Motivación 3 y Gestión 1 y las erratas del texto del profesor (ver "Puntos [VERIFICAR] para el profesor" en Construction II), y las calificaciones con decimales (el 2.5 se rechaza, como en AE, EFI, EFE y MPC).

## Transition — Módulo 3: Radar Estratégico

Objetivo de la fase: publicar Radar Estratégico, verificarlo en su dirección real y cerrar el ciclo VUP de este módulo. El resumen del código y la lista consolidada de [VERIFICAR] para el profesor no se repiten aquí: se actualizaron dentro del "## Transition" del Módulo 1, partes 3 y 4, porque describen el archivo completo. Esta fase no cambió `index.html` ni `tests/`, y no resolvió ningún punto [VERIFICAR]: solo publica y enumera.

### 1. Configuración de despliegue

No hay nada nuevo que configurar. El sitio de GitHub Pages ya existe (ver la parte 1 del Transition del Módulo 1: URL https://gerson-chumpitaz.github.io/mtx/, rama `master`, carpeta raíz, publicación por rama, HTTPS forzado) y se vuelve a publicar solo con cada `git push` a `master`.

Lo que se hizo en este módulo:

1. Se subieron los commits del módulo a `master`. El primer intento de push falló por red: la red de la universidad bloqueaba GitHub (`Failed to connect to github.com:443`). Se resolvió cambiando de red, y con la nueva el push funcionó. El último push fue `0351d41..5085ad3`: incluyó los 19 commits de Construction II y Construction III de este módulo (Inception, Elaboration I y II y Construction I ya estaban publicados) y los dos primeros commits de documentación de esta fase (`a239719` y `5085ad3`), 21 commits en total. `45d963a` es el último commit que modificó `index.html`.
2. Se esperó la publicación consultando cada 15 segundos, con el mismo método del Módulo 1, hasta que el estado pasó de `building` a `built` (poco más de un minuto):

```bash
gh api repos/gerson-chumpitaz/mtx/pages/builds/latest
```

   La respuesta final trajo `status` = `built` y `commit` = `5085ad3` (completo: `5085ad30ac8278533d4635c6d3df80c328900f91`), con una duración de 72 segundos según la propia API.
3. Se comprobó que el archivo servido es idéntico al del repositorio. Se descargó en bruto el contenido de https://gerson-chumpitaz.github.io/mtx/ (respuesta HTTP 200) y se comparó, byte por byte, con `git show 45d963a:index.html`: el SHA-256 de los dos es `4879587e93566f9981267f8b6278bb4a2d047da8ae8dee62b0caf8eaef5efc6c` (1 068 084 bytes). `VUP.md` también queda servido en la misma dirección, como ya advertía el Módulo 1.

Los commits de documentación restantes de esta fase solo cambian `VUP.md`: al subirlos Pages vuelve a publicar, con el mismo `index.html`.

### 2. Resultado de la verificación en la URL real

Se abrió https://gerson-chumpitaz.github.io/mtx/ en el navegador integrado de la aplicación (Chromium), se partió de un estado limpio (`localStorage.removeItem('mtx.estado')`) y se recorrió RADAR con eventos del DOM. Las 56 calificaciones de D-RA2 y de D-RA3 (los conjuntos de datos de la Construction III de este módulo) se escribieron con un evento de entrada en cada campo, en el orden de los índices planos 0 a 55, y los valores `null` se dejaron vacíos. Los valores de la tabla se midieron en el navegador. La ventana se fijó en 1366 por 768 y en 1280 por 720, y se registraron `innerWidth` e `innerHeight` reales en cada medición.

| Comprobación | Resultado |
|---|---|
| 1. Navegación | Nueve botones, en este orden: BCG, EFI, EFE, MPC, PEYEA, MIE, GE, AE y RADAR. Al abrir está resaltado BCG. El botón RADAR tiene el texto emergente "Radar Estratégico" (atributo `title`). |
| 2. Estado limpio de RADAR | 56 campos con `data-campo` desde `calificaciones.0` hasta `calificaciones.55`, en ese orden. La zona de resultados dice "Complete o corrija los datos para ver el resultado." No hay recuadro rojo (0 mensajes) ni ningún elemento `svg`. |
| 3. D-RA2 completo | Ventana de 1366 por 768. La tabla trae 14 filas "Completo" con los puntajes 2.00, 0.75, 4.25, 2.60, 1.25, 2.33, 4.75, 0.25, 3.00, 1.75, 4.50, 0.50, 2.75 y 1.50, en el orden de las puntas. El SVG tiene 14 elementos `circle.punto-radar` y 14 números de puntaje. Con el cuadro real de cada texto y de cada punto (`getBBox`): 0 pares texto con texto, 0 pares número de puntaje con punto, 1 par dígito de la escala con punto (el "0" de la escala con el punto de Gestión 1, 0.50) y 0 elementos fuera del `viewBox`. |
| 4. D-RA3 | Estados: Movilización 1 Completo 1.00; Movilización 2 Incompleto; Movilización 3 Vacío; Traducción 1 Inválido; Traducción 2 Inválido; Traducción 3, Alineamiento 1 y Alineamiento 2 Vacío; Motivación 1 Inválido; Motivación 2, Motivación 3, Gestión 1 y Gestión 2 Vacío; Gestión 3 Completo 0.00. El recuadro rojo trae tres mensajes, en este orden: "Traducción 1, característica 3: debe ser un número entero entre 0 y 5.", "Traducción 2, característica 1: debe ser un número entero entre 0 y 5." y "Motivación 1, característica 2: debe ser un número entero entre 0 y 5." El gráfico tiene 2 puntos, con los textos emergentes "Movilización 1: 1.00" y "Gestión 3: 0.00". |
| 5. Disposición | A 1366 por 768 (`innerWidth` 1366, `innerHeight` 768): `display` de `#matriz-radar` igual a `grid`, `.panel-radar` con `position: sticky`, sin desborde horizontal (`scrollWidth` y `clientWidth` de 1351). Con la página desplazada 2000 px y D-RA2 el panel quedó entre 12 y 613 px de la ventana y el SVG mide 576 por 585 px; con D-RA3 el panel quedó entre 12 y 635 px y el SVG, escalado hacia abajo, mide 490 por 498 px. A 1280 por 720 (`innerWidth` 1280, `innerHeight` 720): `grid`, `sticky`, sin desborde (1265 y 1265); con D-RA2 el panel quedó entre 12 y 613 px y el SVG mide 576 por 585 px; con D-RA3 el panel quedó entre 12 y 601 px y el SVG mide 457 por 464 px. En todos los casos el borde superior del panel es mayor o igual a 0 y el inferior menor o igual a `innerHeight`. |
| 6. Exportación (se reemplazó `XLSX.writeFile` para guardar el libro, sin descargar ningún archivo) | Con D-RA2: nombre `Mtx-RADAR.xlsx`; hoja "Datos" con 56 filas más el encabezado (Etapa, Componente, Característica, Afirmación, Calificación); hoja "Resultados" con 14 filas más el encabezado (Etapa, Componente, Título del componente, Estado, Puntaje); 0 celdas de tipo error. Con D-RA3: la exportación no se bloquea (se genera el libro y siguen los tres mensajes en pantalla); E35 de "Datos" (la calificación "abc") es de tipo texto con el valor "abc"; E16 es numérica con 6; E19 es numérica con 2.5; 0 celdas de tipo error en las dos hojas. |
| 7. Persistencia | Con D-RA2 cargado y tras recargar la URL, sigue abierta la sección RADAR, los 56 campos conservan los valores de D-RA2, la tabla trae los 14 puntajes de la comprobación 3 y el gráfico tiene 14 puntos. |
| 8. Las otras ocho secciones | Con la ventana en 1366 por 768, el ancho de `main` mide 1024 px en BCG, EFI, EFE, MPC, PEYEA, MIE, GE y AE, tanto antes como después de visitar RADAR (en una carga que abrió en BCG); en RADAR mide 1351 px. Con los datos de la prueba 1.1 del BCG (cuatro divisiones A, B, C y D): Estrella, Interrogante, Vaca lechera y Perro; porcentajes de ingresos 50.00, 30.00, 15.00 y 5.00; porcentajes de utilidades 50.00, 15.00, 30.00 y 5.00; totales de ingresos 1000.00 y de utilidades 200.00; 4 burbujas, sin recuadro rojo. Con los datos de la prueba AE.1 (Clima, Precio, Costos y Demanda): 12 celdas editables y 4 de diagonal; "Corte de motricidad (eje Y): 4.00. Corte de dependencia (eje X): 4.00."; filas V1 (Clima), 8.00, 1.00, INDEPENDIENTES, 3.50, 4.95; V2 (Precio), 7.00, 7.00, AMBIGUAS, 0.00, 0.00; V3 (Costos), 1.00, 2.00, AUTONOMAS, -0.50, 0.71; V4 (Demanda), 2.00, 8.00, DEPENDIENTES, -3.00, 4.24; 4 puntos en el gráfico. Coinciden con lo que esperan esas dos pruebas. |
| 9. Consola y red | Sin errores ni advertencias. Un capturador de `console.error`, de `console.warn` y del evento `error` de la ventana, instalado después de cada carga, quedó con 0 entradas durante todo el recorrido, y la consola del navegador estaba vacía también tras la última recarga. Las solicitudes de red fueron 5, todas `GET https://gerson-chumpitaz.github.io/mtx/` con HTTP 200 (la carga inicial y cuatro recargas, una solicitud por carga). No hubo ningún recurso externo ni pedido de favicon. |
| 10. Estado final | Al terminar se borró `mtx.estado` del origen: `localStorage.getItem('mtx.estado')` devuelve `null` y no queda ninguna clave. |

Qué no se verificó: la URL solo se probó en el navegador integrado (no en Chrome, Edge ni Firefox por separado ni en un teléfono); los datos se escribieron con eventos simulados y no con el teclado; la exportación se validó leyendo el libro generado, no abriéndolo en un programa de hojas de cálculo (no se descargó ningún archivo); las otras ocho secciones se comprobaron solo con AE.1 y la prueba 1.1 del BCG, y con la medición del ancho de `main`; y el plan de pruebas manual de este módulo (CP-78 a CP-130) no se ha ejecutado con una persona.

### 3. Reflexión

Preguntas de VUP para responder a mano. No las respondió la IA.

**1. ¿Qué fue lo más importante de la especificación?**

Respuesta:

**2. ¿Qué harías distinto?**

Respuesta:

**3. ¿Qué te sorprendió de cómo la IA implementó los requisitos?**

Respuesta:

**4. ¿Cómo ayudó tener un plan de pruebas claro?**

Respuesta:

**5. ¿Qué agregarías si siguieras desarrollando el proyecto?**

Respuesta:

## Inception — Módulo 4: Priorización de Iniciativas

Objetivo de la fase: abrir un cuarto ciclo VUP dentro de este mismo documento, para el módulo de Priorización de Iniciativas, con la misma estructura de la Inception original y de las de los Módulos 2 y 3. Esta fase no escribe código, no define firmas de componentes ni pruebas Given-When-Then (eso es Elaboration I de este módulo) y no modifica `index.html` ni `tests/`. El módulo reutiliza la visión, la justificación y los requisitos no funcionales generales de la Inception original; aquí solo se agrega lo que es propio de Priorización de Iniciativas.

### Nombre del módulo

Priorización de Iniciativas (es el modelo del profesor; su portada lo presenta con el título "Priorización de Iniciativas" y lo resume en tres componentes: Objetivos, Iniciativas y Seguimiento de Iniciativas).

### Alcance v1

Este módulo es una herramienta con tres partes que se recorren en orden. El libro del profesor tiene ocho hojas: PortadaBSC, ObjetivosBSC, IniciativasBSC, FOBJBSC (ficha del objetivo), FINIBSC (ficha de la iniciativa), CasaBSC, GANTTBSC (cronograma) y ActividadesBSC (seguimiento de una actividad). La guía del profesor plantea el problema así: el estudiante tiene objetivos y proyectos para lograrlos, pero no alcanza el presupuesto ni la gente para hacerlos todos, y el modelo le dice cuáles hacer primero. El recorrido es Portada, Objetivos, Iniciativas, Casa y Gantt. Es uno de los tres modelos del profesor que usan VBA y Access: sus datos viven en la base `data-pi.mdb` y no en el Excel. El libro no tiene ningún objeto de gráfico de Excel; sus únicas visualizaciones son la cuadrícula coloreada de la Casa y el cronograma de barras.

Todo lo que sigue se apoya en la revisión directa que hizo el juez de los archivos originales del profesor (ver "Fuentes consultadas"). Cada hallazgo dice de dónde salió, con una de estas bases: leído en las celdas, las validaciones y los formatos del Excel; recalculado por el juez con las fórmulas reales del Excel en LibreOffice; leído en el código VBA, no ejecutado (el código VBA no se puede ejecutar fuera de Excel para Windows); leído en la base `data-pi.mdb`; dicho por las guías en PDF del profesor; o inferido por el juez, no comprobado.

**Parte 1. Objetivos, iniciativas y sus fichas.**

- **Listas.** Los objetivos y las iniciativas son cada uno una lista de descripciones de texto. El botón "+" agrega un renglón vacío al final; el botón "−" quita siempre el último, con confirmación. El máximo es de 50 objetivos y 50 iniciativas: el código compara con 50 y avisa "Se llegó al número máximo de Objetivos" o "Se llegó al número máximo de Iniciativas" (leído en el código VBA, no ejecutado). Cada lista tiene un botón "Ver Fichas".
- **Ficha del objetivo.** Un selector del objetivo y tres textos libres: "Definición del objetivo (aclarar el objetivo buscado): ¿qué quiero realmente conseguir?", "Conceptualizar la medición: ¿qué necesito asegurar?" y "Responsable(s) del objetivo" (leído en las celdas y en el código VBA, no ejecutado).
- **Ficha de la iniciativa.** Un selector de la iniciativa ("Iniciativa: ¿qué se va a hacer?", que es su propia descripción) y seis textos libres, en este orden: por qué se va a hacer, dónde, cuándo, quién lo va a hacer, cómo y cuánto va a costar. La guía enumera "qué, por qué, dónde, cuándo, quién y cuánto" y no menciona el "cómo", que sí existe en la hoja y en la base (ver punto 10 de la lista de abajo).
- **Limpiar.** Cada ficha tiene un botón "Limpiar Datos" con confirmación.
- **Cómo se elige la ficha en el Excel.** Los selectores encuentran el objetivo o la iniciativa por el texto de su descripción, de modo que dos con la misma descripción se confundirían (leído en el código VBA, no ejecutado). Mtx elige por número (ver D5).

**Parte 2. La Casa: valoración y orden de prioridad.**

- **Estructura.** Los objetivos van en filas y las iniciativas en columnas. Cada objetivo trae su número, su descripción, su importancia (columna E, "Importancia de objetivo": número decimal mayor o igual que 0, sin tope superior) y su peso porcentual (columna F, "% objetivos"). La importancia se escribe en la Casa; la guía dice que se escribe en la hoja de Objetivos, y esa hoja no tiene tal columna (leído en las celdas; ver punto 4 de la lista de abajo). La cuadrícula está dimensionada para 100 por 100 (filas 7 a 106, columnas G a DB), pero como las listas se detienen en 50, el máximo real es 50 por 50 (ver punto 5).
- **Escala de valoración.** En cada cruce de objetivo e iniciativa, la valoración solo puede ser uno de los tres valores guardados en las celdas C1, D1 y E1 (lista desplegable) o quedar vacía, que significa sin relación. Los valores que trae el archivo son Fuerte 9, Moderada 5 y Débil 3; las dos guías dicen lo mismo (leído en las celdas; dicho por las guías). Tres botones (Fuerte, Moderada, Débil) piden un número nuevo y reemplazan en la cuadrícula el valor anterior por el nuevo. El botón "Borrar Prioridades" vacía todas las valoraciones, previa confirmación. Los botones "Actualizar" y "Priorizar" arman la cuadrícula y ordenan; en Mtx no serán pasos manuales (ver D5).
- **Fórmulas de la hoja CasaBSC** (recalculadas por el juez con las fórmulas reales del Excel en LibreOffice):
  - E4 es la suma de las importancias (E7 a E106).
  - El peso de cada objetivo (columna F) es su importancia entre E4. Queda vacío si el objetivo no tiene descripción o si E4 vale cero. Se muestra en porcentaje con dos decimales.
  - Fila 108, "Importancia de las Iniciativas por objetivo": para cada iniciativa, un SUMPRODUCT de los pesos por las valoraciones de su columna, es decir, la suma de peso por valoración. Formato con dos decimales. F108 es la suma de esa fila.
  - Fila 109, "Relación de la Importancia de las Iniciativas por objetivo": el valor de la fila 108 de la iniciativa entre F108, o 0 si la división falla. Formato porcentaje con dos decimales. Las iniciativas suman 100 %.
  - Fila 110, "Valor Max Asignado": el valor máximo de la columna de la iniciativa.
- **Regla de orden.** En las filas 112 y 113, "PRIORIDAD DE INICIATIVAS", el código VBA copia número, descripción y fila 109 de cada iniciativa y las ordena de mayor a menor por la fila 109 (leído en el código VBA, no ejecutado). Dividir por E4 y por F108 no cambia el orden, así que coincide con el de la suma bruta de valoración por importancia que describen la guía ("multiplica cada valoración por la importancia del objetivo, suma por columna y ordena") y la consulta `c13_IniciativasPriorizadas` de la base (leída en la base: solo se recuperó el cálculo, suma de valoración por importancia, con 0 si no hay valoraciones). Lo que cambia es la escala de lo que se muestra. Ni la hoja ni el código definen el desempate entre iniciativas con el mismo puntaje (ver punto a de desarrollo).

**Parte 3. Cronograma de una iniciativa y seguimiento de sus actividades.**

- **Selector y fechas de la iniciativa.** Un selector de iniciativa se carga con la consulta `c13_IniciativasPriorizadas1` de la base. El texto SQL de esa consulta no se pudo recuperar porque la base fue reconstruida, así que no se sabe si el selector lista todas las iniciativas o solo algunas, ni en qué orden (ver punto 1). Cada iniciativa guarda su propia fecha inicial y fecha final. La duración es la fecha final menos la fecha inicial, más 1 día. Hay botones para cambiar cada fecha con un calendario, "Borrar Linea de Tiempo" (con confirmación) y "Eliminar Actividades" (borra todas las de la iniciativa, con confirmación).
- **Crear la línea de tiempo.** "Crear Línea de Tiempo" exige una iniciativa elegida y las dos fechas, y avisa con estos textos: "Seleccione una Iniciativa Estratégica", "Por favor determine el rango temporal estimado.", "La Fecha Inicial es Mayor que la Fecha Final" y, si la duración pasa de 365 días, "Esta plantilla solo permite proyectos de hasta 365 dias de duracion." (leído en el código VBA, no ejecutado).
- **Encabezados del cronograma.** La línea de tiempo tiene una columna por día, hasta 365 (columnas K a NK), con cuatro encabezados: año, mes (combinado por tramo), día de la semana en dos letras (DO, LU, MA, MI, JU, VI, SA) y número del día. Los domingos llevan letra roja (leído en las celdas y los formatos).
- **Actividades.** Hasta 50 por iniciativa, con el aviso "Se llegó al número máximo de Actividades"; "+" agrega una al final y "−" quita la última, con confirmación. Campos: actividad (texto), responsable (texto), fecha de inicio (fecha, con calendario), duración (entero mayor que 0, en días) y fecha de fin, que el Excel calcula con la fórmula `=IF(OR(H11="",G11=""),"",G11+H11-1)`, o sea inicio más duración menos 1. La guía dice "inicio + duración" y la fórmula incluye el primer día (leído en las celdas; ver punto 8). Las barras son las casillas de los días entre el inicio y el fin, ambos incluidos, pintadas de rojo por formato condicional. Al abrir el calendario, la fecha sugerida es la fecha inicial de la iniciativa para la primera actividad, y el día siguiente al fin de la actividad anterior para las demás (leído en el código VBA, no ejecutado).
- **Fila resumen.** G10 es la fecha de inicio más temprana de las actividades e I10 la fecha de fin más tardía; se pintan de amarillo cuando difieren de la fecha inicial y final de la iniciativa. Las fechas de las actividades no están obligadas a caer dentro del rango de la iniciativa (ver punto d de desarrollo).
- **Cobertura de las validaciones.** Las validaciones de fecha de inicio y de duración, y las fórmulas MIN y MAX de la fila resumen, cubren solo las filas 11 a 41 (31 actividades), aunque el máximo es 50 (filas 11 a 60) (leído en las celdas; ver punto 6).
- **Seguimiento de una actividad.** Se abre con el botón "Seguimiento", visible solo con una actividad seleccionada. La guía dice "doble clic", pero en el código el doble clic sobre la fecha de inicio abre el calendario (ver punto 9). Exige que la actividad tenga fecha de inicio y de fin ("Defina la Fecha de Inicio y/o la Fecha Final"). La hoja muestra iniciativa, actividad, fecha de inicio y fecha de fin, y una lista de hasta 20 avances ("+" agrega, "−" quita el último con confirmación). Cada avance tiene fecha, comentario y % ejecutado. La fecha debe estar entre el inicio y el fin de la actividad; el mensaje es "Ingrese Fechas entre los límites de la Fecha de Inicio y la Fecha Final mostrados en la parte superior". El % ejecutado es un decimal mayor o igual que 0, sin tope superior, que se muestra como porcentaje. El % acumulado es la suma de los % ejecutados en el orden de los renglones y el % restante es 1 menos el acumulado (leído en las celdas y el código VBA, no ejecutado). Por esas fórmulas, un renglón sin % ejecutado en medio de la lista hace que los siguientes den error, el acumulado sigue el orden de los renglones y no el de las fechas, y el acumulado puede pasar de 100 % con un restante negativo; la fórmula está leída y ese comportamiento es una inferencia del juez, no se recalculó.

### Fuera de alcance (v1) de este módulo

- **La base Access, las contraseñas, la conexión ADO y la protección de hojas.** Son los mecanismos con los que el sistema original guarda y protege sus datos, y son justamente la dependencia que Mtx elimina (ver la visión de la Inception original). Los datos del módulo se guardan en el navegador, como en los demás módulos. Las seis tablas de la base original (01_Tableros, 04_ObjetivosBSC, 06_IniciativasBSC, 11_CasaBSC, 13_ActividadesBSC y 13_SeguimientoBSC) quedan solo como referencia de qué información guarda el modelo.
- **Más de un tablero.** El modelo trabaja con un solo tablero: el número de tablero está fijo en 1 en la portada.
- **El cambio de logo de la portada y su gráfico.**
- **El intercambio de datos con otros módulos (D6).** En v1 este módulo no comparte información con ningún otro.
- **Los botones "Actualizar" y "Priorizar" como pasos manuales (D5).** El resultado se recalcula solo; los dos botones del Excel no se replican como acciones que el estudiante deba pulsar.

### Decisiones de alcance y diferencias deliberadas con el Excel

Son decisiones del juez, ya tomadas. Se registran aquí con su razón y no se discuten en este documento.

- **D1. Alcance v1: el flujo completo del Excel.** Se replican objetivos, iniciativas, fichas, Casa con priorización, cronograma y seguimiento, como se hizo con las cuatro etapas de Análisis Estructural. Se escriben tres historias de usuario. La tercera (cronograma y seguimiento) es la única que no hace falta para responder cuáles iniciativas hacer primero, y es separable de las otras dos si el esfuerzo lo exigiera; esa decisión no se toma ahora.
- **D2. La escala por defecto es 9, 5 y 3.** Es lo que traen el Excel y las dos guías. La discrepancia con la base reconstruida (9, 3 y 1) queda como punto [VERIFICAR] para el profesor (punto 2).
- **D3. Máximos de v1.** 50 objetivos, 50 iniciativas, 50 actividades por iniciativa, 20 avances por actividad y 365 días de cronograma. Son los límites que aplica el código del Excel. La diferencia entre 50 en las listas y 100 en la cuadrícula queda como punto [VERIFICAR] (punto 5).
- **D4. Lo que se muestra del cálculo sigue a la hoja.** Se muestran el peso del objetivo, la fila 108, la fila 109 y la fila 110, con el orden por la fila 109. El redondeo es solo de presentación (dos decimales, igual que los formatos de celda del Excel); no se redondea al calcular ni al ordenar. Que la guía y la base describan la suma bruta queda como punto [VERIFICAR] (punto 3).
- **D5. Diferencias deliberadas con el Excel.** Todas son mejoras de interfaz y no cambios de cálculo:
  - El resultado se recalcula solo, sin "Actualizar" ni "Priorizar".
  - Las fichas se eligen por el número del objetivo o de la iniciativa y no por el texto de su descripción, para que dos descripciones iguales no se confundan.
  - El texto libre se guarda tal como se escribe, sin sustituir saltos de línea ni comillas. El código del Excel los reemplaza por el signo ´ (acento agudo) al guardar (leído en el código VBA, no ejecutado).
  - Al quitar un objetivo o una iniciativa se descartan también sus valoraciones y, para una iniciativa, su ficha, sus actividades y sus avances. En el Excel, quitar el último objetivo solo borra su registro en `04_ObjetivosBSC` y no sus valoraciones en `11_CasaBSC`; qué ocurre al agregar otro después no se comprobó (inferido).
  - Cambiar el valor de un nivel de la escala actualiza todas las valoraciones de ese nivel, que es lo que el código del Excel intenta hacer; por la forma del evento no escribe el cambio en la base salvo en el caso de una sola celda, así que al volver a armar la Casa reaparecerían los valores anteriores (inferido, no comprobado). Qué debe pasar con las valoraciones ya cargadas sigue abierto como punto 11.
  - Las etiquetas de las fichas se escriben con ortografía normal.
- **D6. No se comparte información con otros módulos en v1.** PE-BSC tiene sus propios objetivos e iniciativas y es un módulo posterior e independiente.

### Historias de usuario

- **Historia 1.** Como estudiante, quiero cargar la lista de mis objetivos y la de mis iniciativas y completar la ficha de cada una, para que queden definidos con claridad qué quiero conseguir y qué se va a hacer para lograrlo.
- **Historia 2.** Como estudiante, quiero indicar la importancia de cada objetivo y valorar cuánto contribuye cada iniciativa a cada objetivo, para que el sistema calcule el aporte de cada iniciativa y me muestre el orden de prioridad, es decir, cuáles hacer primero.
- **Historia 3.** Como estudiante, quiero planificar en un cronograma las actividades de una iniciativa y registrar el avance de cada actividad, para que pueda ver cuándo se hace cada una y cuánto de ella he ejecutado.

Son tres historias y no una porque, a diferencia de Análisis Estructural y de Radar Estratégico, aquí las tres pantallas tienen entradas y salidas propias. La primera recibe descripciones y textos y entrega las listas y las fichas. La segunda recibe las importancias y las valoraciones y entrega el orden de prioridad. La tercera recibe fechas, actividades y avances de una iniciativa elegida y entrega un cronograma y el porcentaje ejecutado de cada actividad. La tercera es la única que no hace falta para saber cuáles iniciativas hacer primero, y por eso es separable de las otras dos si el esfuerzo lo exigiera (D1); esa decisión no se toma en esta fase.

### Caso de referencia para validar el cálculo

La guía del profesor ilustra la Casa con tres objetivos y tres iniciativas, pero no publica los resultados. Los resultados de abajo los calculó el juez con las fórmulas reales del Excel (recalculadas en LibreOffice), porque la guía no los publica; no hay un caso resuelto por el profesor.

Objetivos con su importancia y valoraciones (las demás celdas están vacías, es decir, sin relación):

| Objetivo | Importancia | Peso | Plan de expansión | Portal autoservicio | Capacitación |
|---|---|---|---|---|---|
| Reducir tiempo de atención | 5 | 50.00 % | | 9 | 3 |
| Ampliar cobertura | 3 | 30.00 % | 9 | 3 | |
| Mejorar clima laboral | 2 | 20.00 % | | | 9 |

Resultados:

- E4 = 10. Los pesos son 50.00 %, 30.00 % y 20.00 %.
- Fila 108: Plan de expansión 2.70, Portal autoservicio 5.40, Capacitación 3.30. F108 = 11.40.
- Fila 109: Plan de expansión 23.68 %, Portal autoservicio 47.37 %, Capacitación 28.95 %.
- Fila 110: 9, 9 y 9.
- Orden de prioridad: Portal autoservicio, Capacitación, Plan de expansión.
- Suma bruta de valoración por importancia: Plan de expansión 27, Portal autoservicio 54, Capacitación 33. Da el mismo orden.

Casos límite recalculados por el juez con las fórmulas reales del Excel:

- **(a) Todas las importancias en 0.** E4 = 0, los pesos quedan vacíos, las filas 108 y 109 valen 0 en todas las iniciativas y la fila 110 conserva el máximo asignado.
- **(b) Dos iniciativas empatadas.** Con dos objetivos de importancia 1 y cada iniciativa con 9 en un objetivo distinto: fila 108 = 4.50 y 4.50, fila 109 = 50.00 % y 50.00 %.
- **(c) Hay importancias pero ninguna valoración.** Las filas 108, 109 y 110 valen 0.
- **(d) Un objetivo sin descripción pero con importancia 1,** junto a otro con descripción e importancia 1. E4 = 2, el objetivo sin descripción no muestra peso y el otro muestra 50.00 %, de modo que los pesos mostrados no suman 100 %.

### Requisitos no funcionales específicos del módulo

Ya cubiertos por los requisitos no funcionales generales de la Inception original y por lo tanto no se repiten: cálculo íntegro en el navegador, apertura con doble clic sin instalación, interfaz usable por un estudiante sin conocimientos técnicos, y guardado automático del progreso en localStorage. Los que no están cubiertos:

- **Límites de v1 y usabilidad de la Casa.** El módulo debe admitir los máximos de D3: 50 objetivos, 50 iniciativas, 50 actividades por iniciativa, 20 avances por actividad y 365 días de cronograma. La Casa de 50 por 50 debe seguir siendo usable dentro de una sola página sin backend: el estudiante debe poder recorrer la cuadrícula, ver qué objetivo y qué iniciativa corresponde a cada celda y valorar cada cruce sin perder la referencia. No se fija un tiempo de respuesta objetivo, porque no está acordado [VERIFICAR, punto 5 de la lista de abajo].
- **Fidelidad a las fórmulas de la hoja, no a la descripción de la guía.** El requisito general pide coincidir con las fórmulas clásicas verificables contra un caso de bibliografía conocido. En este módulo la referencia autoritativa son las fórmulas de la hoja CasaBSC y la fórmula de fecha de fin del cronograma, como en Análisis Estructural y en Radar Estratégico. Donde la guía y el Excel difieran, el sistema sigue al Excel (peso del objetivo, fila 108, fila 109, fila 110 y fecha de fin como inicio más duración menos 1).
- **Redondeo solo de presentación.** Los valores se muestran con dos decimales, como los formatos de celda del Excel, pero el cálculo y el orden usan los valores sin redondear (D4).
- **Listas variables con el patrón de "+" y "−".** Objetivos, iniciativas, actividades y avances son listas de longitud variable: "+" agrega un renglón al final y "−" quita el último, con confirmación. Es el patrón del Excel y el de Análisis Estructural, a diferencia de Radar Estratégico, que tiene estructura fija. La forma exacta se define en Elaboration I leyendo el patrón del Módulo 2.
- **Fechas de calendario, sin zona horaria.** Las fechas de la iniciativa, de las actividades y de los avances se tratan como fechas de calendario (día, mes y año), sin hora ni zona horaria, de modo que una fecha guardada no cambie de día según dónde se abra la página.

### Riesgos de desarrollo y puntos [VERIFICAR] de este módulo

Riesgos:

- La lógica de la Casa y del cronograma sale de las celdas y del código VBA que el juez leyó, no de un documento del profesor que la explique. El código VBA no se pudo ejecutar, de modo que los comportamientos que dependen de él están leídos, no observados.
- Las consultas guardadas de la base reconstruida no se pudieron recuperar completas: no se tiene el texto de `c13_IniciativasPriorizadas1` y de `c13_IniciativasPriorizadas` solo se recuperó el cálculo.
- No hay un caso resuelto por el profesor, solo la tabla ilustrativa de la guía sin resultados. Hay que validar con los casos que calculó el juez (ver "Caso de referencia para validar el cálculo"). Las filas de prueba de la base reconstruida no son un caso resuelto.
- Es el módulo con más superficie de interfaz hasta ahora: tres pantallas, un calendario y un cronograma de barras por día.

Puntos [VERIFICAR] para el profesor (entre paréntesis, la base de cada hallazgo):

1. **Qué iniciativas aparecen en el selector del cronograma y en qué orden.** El selector se carga con la consulta `c13_IniciativasPriorizadas1`, cuyo texto no se recuperó; no se sabe si lista todas las iniciativas o solo algunas (leído en el código VBA, no ejecutado, y en la base: se vio el nombre de la consulta pero no su texto).
2. **Escala por defecto y filas de prueba de la base.** El Excel y las dos guías dicen Fuerte 9, Moderada 5 y Débil 3 (leído en las celdas; dicho por las guías). La fila residual de `01_Tableros` en la base reconstruida dice 9, 3 y 1 (leído en la base). Esa base trae además filas de prueba ("Obj A", "Obj B", "Ini X", "Ini Y", valoraciones 9 y 3, una actividad de 7 días y un avance de 50), lo cual contradice la afirmación del manual de que las bases arrancan vacías.
3. **Qué puntaje debe mostrarse.** La hoja muestra el ponderado y el porcentaje (fila 108 y fila 109); la guía y la consulta de la base describen la suma bruta (recalculado con las fórmulas reales del Excel; dicho por la guía; leído en la base). Además, la guía menciona un "% de objetivos que cubre cada iniciativa" que no existe en el Excel; lo más parecido es la fila 109 y la columna F, que es el peso del objetivo.
4. **Dónde se escribe la importancia del objetivo.** La guía dice la hoja de Objetivos y el Excel la tiene en la Casa (dicho por la guía; leído en las celdas).
5. **Máximo de objetivos e iniciativas.** 50 en las listas frente a 100 en la cuadrícula de la Casa (leído en las celdas y en el código VBA, no ejecutado).
6. **Cobertura del cronograma.** Las validaciones y la fila resumen cubren 31 actividades (filas 11 a 41) y el máximo es 50 (leído en las celdas).
7. **El % ejecutado no tiene tope.** El acumulado puede pasar de 100 % (la fórmula está leída en las celdas; que el acumulado pase de 100 % es inferido, no se recalculó).
8. **Fecha de fin de una actividad.** La fórmula incluye el primer día (inicio más duración menos 1) y la guía dice inicio más duración (leído en las celdas; dicho por la guía).
9. **Cómo se abre el seguimiento.** La guía dice doble clic; el código usa el botón "Seguimiento" y el doble clic sobre la fecha de inicio abre el calendario (dicho por la guía; leído en el código VBA, no ejecutado).
10. **Preguntas de la ficha de la iniciativa.** La ficha tiene siete preguntas, con "cómo", y la guía enumera seis sin ese (leído en las celdas y en la base; dicho por la guía).
11. **Qué debe pasar con las valoraciones ya cargadas cuando se cambia el valor de Fuerte, Moderada o Débil.** El código reemplaza el valor en la hoja, pero por la forma del evento no escribe el cambio en la base salvo en el caso de una sola celda (leído en el código VBA, no ejecutado; el efecto de que reaparezcan los valores anteriores es inferido, no comprobado).

Puntos de desarrollo, se resuelven en Elaboration I (no se toma ninguna decisión sobre ellos en esta fase):

a. **Desempate entre iniciativas con el mismo puntaje.** Ni la hoja ni el código lo definen (caso límite (b) del caso de referencia).

b. **Objetivo sin descripción pero con importancia, e importancias en cero.** Son los casos límite (a) y (d) del caso de referencia: pesos vacíos, pesos que no suman 100 % y filas en 0.

c. **Avance sin porcentaje en medio de la lista y orden del acumulado.** Por las fórmulas leídas, los renglones siguientes darían error y el acumulado sigue el orden de los renglones y no el de las fechas.

d. **Fechas de actividades fuera del rango de la iniciativa.** Y qué hacer con las actividades existentes si se cambia el rango de la iniciativa.

e. **Representación de las fechas sin zona horaria.**

f. **Escala con valores repetidos o no numéricos.** Cómo se trata una escala en la que dos niveles tengan el mismo valor o en la que un valor no sea un número.

g. **Reglas de validación y estados de los datos de entrada.** Importancia no numérica o negativa, duración no entera, fecha inválida, y qué se muestra con datos incompletos.

### Fuentes consultadas

Archivos originales del profesor, en `C:\Obsidian\Mi_Segundo_Cerebro\07_gestion_estrategica_software\Modelos Estrategicos\`, revisados directamente por el juez (la sesión de Cowork del Project "Prompt Engineering") y usados aquí como hallazgos verificados, con la base de cada uno indicada en el texto:

- `Soft Priorización de iniciativas.xlsm`: el Excel con macros. De él salen las celdas, las fórmulas, las validaciones, los formatos condicionales y el código VBA (leído, no ejecutado). Las fórmulas de la Casa se recalcularon con LibreOffice en cinco casos: el de la guía y los cuatro casos límite de la sección "Caso de referencia para validar el cálculo".
- `data-pi.mdb`: la base Access. De ella salen las seis tablas y los nombres de las consultas; el texto de las consultas no se recuperó completo.
- `Guia de uso - Cargar los Modelos Estrategicos.pdf`.
- `Que carga usted y que sale solo.pdf`.
- `Manual tecnico - Modelos Estrategicos.pdf`.

Este Inception se escribió a partir de esos hallazgos, tal como los entregó el juez. El constructor no volvió a abrir los archivos originales en esta fase.

## Elaboration I — Módulo 4: Priorización de Iniciativas

Objetivo de la fase: definir, para las tres historias de usuario de la Inception de este módulo, pruebas de aceptación concretas en formato Given-When-Then (Dado, Cuando, Entonces), con valores exactos y resultado esperado exacto. No hay código en esta fase. Los resultados esperados los calculó el juez con las fórmulas reales del Excel del profesor (los de la Casa, recalculados en LibreOffice, cada caso con su libro de prueba) y con aritmética de calendario, y se transcriben tal cual. Esta fase resuelve los siete puntos de desarrollo (a a g) de la Inception de este módulo y deja abiertos los once puntos para el profesor.

Convenciones de esta sección:

- La numeración es "Prueba PI.n" (PI por Priorización de Iniciativas) y no "Prueba X.Y", RE.n ni AE.n, porque los números 1.1 a 7.1 y las pruebas AE y RE ya pertenecen a otros módulos.
- Los objetivos y las iniciativas se identifican por su número de renglón (objetivo 2, iniciativa 3) y no por el texto de su descripción, porque la Inception (D5) elige las fichas por número y porque dos descripciones pueden repetirse. Las magnitudes del cálculo se llaman como en la Inception: peso (columna F del Excel), fila 108 (puntaje ponderado), fila 109 (porcentaje), fila 110 (valor máximo asignado) y "suma bruta" para la suma de valoración por importancia.
- Los valores se comparan con dos decimales (los porcentajes con dos decimales y signo %). El cálculo y el orden usan los valores sin redondear. Donde una prueba cita un valor sin redondear (por ejemplo 3.375) es para que se vea de dónde sale el redondeado.
- Las fechas se escriben dd/mm/aaaa, que es como las muestra la interfaz (D5 y decisión e). Internamente son fechas de calendario sin hora ni zona horaria.
- Los mensajes que son literales del Excel del profesor se comparan tal cual. Son: "Se llegó al número máximo de Objetivos", "Se llegó al número máximo de Iniciativas", "Se llegó al número máximo de Actividades", "Seleccione una Iniciativa Estratégica", "Por favor determine el rango temporal estimado.", "La Fecha Inicial es Mayor que la Fecha Final", "Esta plantilla solo permite proyectos de hasta 365 dias de duracion.", "Defina la Fecha de Inicio y/o la Fecha Final" e "Ingrese Fechas entre los límites de la Fecha de Inicio y la Fecha Final mostrados en la parte superior". Además se compara tal cual el aviso de la Casa sin orden, decidido por el juez: "Asigne importancia a algún objetivo y valore al menos un cruce para ver el orden". Los demás mensajes y avisos (errores de entrada inválida, advertencia por pasar de 100 %, aviso de máximo de avances) solo fijan qué dicen en esencia y se redactan en el diseño.
- La confirmación del botón "Borrar Linea de Tiempo", "¿Está seguro que desea eliminar la línea de tiempo?", también es un literal del Excel y se compara tal cual en la prueba PI.25.
- El % ejecutado de un avance se escribe como número de porcentaje: el estudiante escribe 30 y el sistema lo lee como 30 %. Es una convención del juez (en el Excel la celda tiene formato de porcentaje) y se registra en "Puntos de esta fase".
- Las pruebas no nombran funciones, componentes ni estructuras de datos de Mtx, ni la forma en que se guarda la información. Dicen qué ve y qué obtiene el estudiante.
- Datos comunes. Objetivos: O1 "Reducir tiempo de atención", O2 "Ampliar cobertura", O3 "Mejorar clima laboral". Iniciativas: I1 "Plan de expansión", I2 "Portal autoservicio", I3 "Capacitación". "Estado de la guía" es el estado que deja la prueba PI.6.
- Las marcas [VERIFICAR] señalan lo que debe confirmarse con el profesor. Se consolidan al final de esta sección.

Fórmulas y reglas fijadas, que estas pruebas no rederivan:

- Total de importancias E4 = suma de las importancias de los objetivos que cuentan (los que tienen descripción; una importancia en blanco vale 0).
- Peso de un objetivo = su importancia entre E4. No se muestra si E4 = 0.
- Fila 108 de una iniciativa = suma, sobre los objetivos que cuentan, de peso por valor de la valoración (las celdas sin relación no suman). F108 = suma de la fila 108 de todas las iniciativas.
- Fila 109 de una iniciativa = su fila 108 entre F108, o 0 si F108 es 0.
- Fila 110 de una iniciativa = el mayor valor de valoración asignado en su columna (0 si no tiene ninguna).
- Suma bruta de una iniciativa = suma de valor de la valoración por importancia del objetivo. Da el mismo orden que la fila 109.
- Orden de prioridad: de mayor a menor por la fila 109. Los empates se ordenan por número de iniciativa y comparten posición (decisión a). No hay orden si E4 = 0 o si no hay ninguna valoración (decisión b).
- Escala por defecto: Fuerte 9, Moderada 5, Débil 3.
- Duración de una iniciativa en días = (fecha final menos fecha inicial) más 1. Fecha de fin de una actividad = inicio más duración menos 1 (vacía si falta el inicio o la duración). La línea de tiempo tiene una columna por día, de 1 a 365.
- Fila resumen: el inicio más temprano y el fin más tardío de todas las actividades; se resaltan en amarillo cuando difieren de la fecha inicial y de la fecha final de la iniciativa.
- % acumulado de un avance = suma de los % ejecutados de su renglón y los anteriores (un blanco vale 0). % restante = 100 % menos el acumulado.
- Tiene descripción un objetivo o una iniciativa cuyo texto contiene al menos un carácter que no es espacio, tabulación ni salto de línea. El texto se conserva tal como se escribió. Los objetivos y las iniciativas sin descripción no cuentan (no entran en E4, en F108 ni en el orden) y sus valoraciones se conservan.
- Un avance está fuera de las fechas de su actividad cuando su fecha es anterior al inicio o posterior a la fecha de fin de la actividad (los límites cuentan como dentro).

### Historia 1: Objetivos, iniciativas y fichas

**Prueba PI.1: Listas de objetivos y de iniciativas con "+" y "−"**

- Dado el módulo sin datos: cero objetivos y cero iniciativas, y los dos botones "−" deshabilitados (como en el estado limpio de Análisis Estructural)
- Cuando el estudiante pulsa "+" tres veces en objetivos y escribe, en orden, O1, O2 y O3, y pulsa "+" tres veces en iniciativas y escribe I1, I2 e I3
- Entonces cada lista muestra tres renglones numerados 1, 2 y 3 en el orden en que se agregaron. Cada "+" agrega un renglón vacío al final y no cambia los anteriores.
- Cuando pulsa "−" en objetivos y cancela la confirmación
- Entonces siguen los tres objetivos.
- Cuando pulsa "−" en objetivos y confirma
- Entonces quedan dos (O1 y O2): se quitó el último, nunca uno del medio, y las descripciones de O1 y O2 no cambian.
- Cuando pulsa "+" en objetivos
- Entonces vuelve un tercer renglón vacío y "Mejorar clima laboral" no reaparece. Un renglón sin descripción es un estado permitido: no se muestra ningún error.
- Después el estudiante vuelve a escribir O3. Ese es el estado de listas que usan las pruebas siguientes.

**Prueba PI.2: Máximo de 50 objetivos y de 50 iniciativas**

- Dado que hay 49 objetivos
- Cuando el estudiante pulsa "+" en objetivos
- Entonces se agrega el objetivo 50.
- Dado que hay 50 objetivos
- Cuando pulsa "+" en objetivos
- Entonces no se agrega nada, se muestra "Se llegó al número máximo de Objetivos" y sigue habiendo 50.
- Dado que hay 50 iniciativas
- Cuando pulsa "+" en iniciativas
- Entonces no se agrega nada, se muestra "Se llegó al número máximo de Iniciativas" y sigue habiendo 50.
- Los dos límites son independientes: tener 50 objetivos no impide agregar iniciativas, y al revés.
- Cuando quita el último con "−" (confirmando) desde 50 y pulsa "+"
- Entonces el "+" vuelve a funcionar.

**Prueba PI.3: Ficha del objetivo**

- Dado el estado de listas de la prueba PI.1
- Cuando el estudiante abre la ficha del objetivo 2 por su número
- Entonces ve su descripción "Ampliar cobertura" y tres campos de texto vacíos, cada uno con la pregunta del Excel, con ortografía normal (D5): "Definición del objetivo (aclarar el objetivo buscado): ¿qué quiero realmente conseguir?", "Conceptualizar la medición: ¿qué necesito asegurar?" y "Responsable(s) del objetivo".
- Cuando escribe "Llegar a 12 distritos nuevos en 2027", "Cantidad de distritos con servicio activo" y "Gerencia de Operaciones", y después abre la ficha del objetivo 1 y vuelve a la del 2
- Entonces la ficha del objetivo 1 está vacía y la del 2 conserva sus tres textos.
- Texto tal como se escribe (D5). Cuando el estudiante escribe en la definición del objetivo 2 el texto Primera línea, un salto de línea y el texto Segunda línea con "comillas" y d'apóstrofe (que lleva comillas dobles y un apóstrofe)
- Entonces el sistema muestra y conserva exactamente ese texto, sin sustituir ningún carácter por ´.
- Cuando pulsa "Limpiar Datos" y cancela la confirmación
- Entonces los textos siguen.
- Cuando pulsa "Limpiar Datos" y confirma
- Entonces los tres textos de la ficha del objetivo 2 quedan vacíos. Su descripción "Ampliar cobertura", su importancia y las fichas de los objetivos 1 y 3 no cambian.

**Prueba PI.4: Ficha de la iniciativa y descripciones repetidas**

- Dado el estado de listas de la prueba PI.1
- Cuando el estudiante abre la ficha de la iniciativa 3 por su número
- Entonces ve su descripción "Capacitación" y seis campos de texto vacíos, en este orden: por qué se va a hacer, dónde, cuándo, quién lo va a hacer, cómo y cuánto va a costar. La guía enumera seis preguntas sin el "cómo"; la hoja y la base del Excel tienen siete con "cómo" (punto 10 para el profesor).
- Cuando escribe "Falta de personal capacitado", "Sede Lima", "Primer trimestre de 2027", "Recursos Humanos", "Talleres presenciales" y "12000 soles"
- Entonces la ficha de la iniciativa 3 conserva los seis textos.
- Descripción repetida. Cuando cambia la descripción de la iniciativa 2 a "Capacitación" (igual que la 3), abre la ficha de la 2 por su número y escribe "Prueba" en su "por qué"
- Entonces la ficha de la 2 estaba vacía antes de escribir, y la ficha de la 3 conserva sus seis textos sin cambios. Esto detecta un sistema que busque la ficha por el texto de la descripción. Después el estudiante restaura la descripción de la iniciativa 2 a "Portal autoservicio".
- Cuando pulsa "Limpiar Datos" en la ficha de la iniciativa 3 y confirma
- Entonces los seis textos de esa ficha quedan vacíos y nada más cambia.

**Prueba PI.5: Quitar un objetivo o una iniciativa descarta lo que dependía de él**

- Dado el estado de la guía (prueba PI.6), más: la ficha de la iniciativa 3 de la prueba PI.4, un rango de la iniciativa 3 del 28/12/2026 al 10/01/2027, una actividad "Diseño" de la iniciativa 3 con inicio 28/12/2026 y duración 3, y un avance de esa actividad con fecha 29/12/2026, comentario "Inicio" y 40 %
- Caso A. Cuando el estudiante quita la iniciativa 3 (la última), confirmando
- Entonces quedan I1 e I2. Las valoraciones de Capacitación (Débil con O1 y Fuerte con O3) desaparecen. E4 = 10 y los pesos son 50.00 %, 30.00 % y 20.00 %. F108 = 8.10.

  | Iniciativa | Fila 108 | Fila 109 | Fila 110 | Suma bruta | Posición |
  |---|---|---|---|---|---|
  | Plan de expansión | 2.70 | 33.33 % | 9 | 27 | 2 |
  | Portal autoservicio | 5.40 | 66.67 % | 9 | 54 | 1 |

  Orden: 1 Portal autoservicio, 2 Plan de expansión.
- Cuando pulsa "+" en iniciativas y escribe "Capacitación"
- Entonces la columna nueva no tiene ninguna valoración (no reaparecen las anteriores), su ficha está vacía y no tiene rango, ni actividades, ni avances. F108 = 8.10.

  | Iniciativa | Fila 108 | Fila 109 | Fila 110 | Posición |
  |---|---|---|---|---|
  | Plan de expansión | 2.70 | 33.33 % | 9 | 2 |
  | Portal autoservicio | 5.40 | 66.67 % | 9 | 1 |
  | Capacitación | 0.00 | 0.00 % | 0 | 3 |

  Orden: 1 Portal autoservicio, 2 Plan de expansión, 3 Capacitación.
- Caso B. Dado otra vez el estado inicial de esta prueba, cuando el estudiante quita el objetivo 3 (el último), confirmando
- Entonces quedan O1 y O2 y la ficha del objetivo 3 desaparece. E4 = 8 y los pesos son 62.50 % y 37.50 %. F108 = 12.00. La valoración Fuerte de Capacitación con O3 ya no existe.

  | Iniciativa | Fila 108 | Fila 110 | Suma bruta | Posición |
  |---|---|---|---|---|
  | Plan de expansión | 3.375 (3.38 con dos decimales) | 9 | 27 | 2 |
  | Portal autoservicio | 6.75 | 9 | 54 | 1 |
  | Capacitación | 1.875 (1.88 con dos decimales) | 3 | 15 | 3 |

  Orden: 1 Portal autoservicio, 2 Plan de expansión, 3 Capacitación. No se piden aquí los porcentajes de la fila 109 de este caso, porque 28.125 % y 15.625 % caen en un empate exacto de redondeo.

### Historia 2: La Casa y el orden de prioridad

**Prueba PI.6: Caso de la guía completo**

- Dado que la escala está en su valor por defecto (Fuerte 9, Moderada 5, Débil 3), que las importancias de O1, O2 y O3 son 5, 3 y 2, y que las valoraciones son: O1 con I2 Fuerte, O1 con I3 Débil, O2 con I1 Fuerte, O2 con I2 Débil y O3 con I3 Fuerte (las demás celdas quedan sin relación, vacías). Cada cruce ofrece exactamente cuatro opciones: sin relación, Fuerte, Moderada y Débil, y una celda con valoración muestra su nivel y el valor numérico que le corresponde.
- Cuando el estudiante termina de escribir, sin pulsar ningún botón (en Mtx no hay "Actualizar" ni "Priorizar")
- Entonces se cumple todo lo siguiente:
  - E4 = 10. Los pesos son O1 50.00 %, O2 30.00 % y O3 20.00 %. F108 = 11.40.
  - Resultado por iniciativa:

    | Iniciativa | Fila 108 | Fila 109 | Fila 110 | Suma bruta | Posición |
    |---|---|---|---|---|---|
    | Plan de expansión | 2.70 | 23.68 % | 9 | 27 | 3 |
    | Portal autoservicio | 5.40 | 47.37 % | 9 | 54 | 1 |
    | Capacitación | 3.30 | 28.95 % | 9 | 33 | 2 |

  - Orden de prioridad: 1 Portal autoservicio (47.37 %), 2 Capacitación (28.95 %), 3 Plan de expansión (23.68 %).
  - Las celdas sin relación no suman y no se muestran como 0.
  - La suma bruta (27, 54 y 33) da el mismo orden que la fila 109, y esta prueba lo comprueba.

**Prueba PI.7: Cambiar una importancia recalcula solo**

- Dado el estado de la guía
- Cuando el estudiante cambia la importancia de O1 de 5 a 1
- Entonces E4 = 6; los pesos son 16.67 %, 50.00 % y 33.33 %; F108 = 11.00.

  | Iniciativa | Fila 108 | Fila 109 | Fila 110 | Suma bruta | Posición |
  |---|---|---|---|---|---|
  | Plan de expansión | 4.50 | 40.91 % | 9 | 27 | 1 |
  | Portal autoservicio | 3.00 | 27.27 % | 9 | 18 | 3 |
  | Capacitación | 3.50 | 31.82 % | 9 | 21 | 2 |

  Orden: 1 Plan de expansión, 2 Capacitación, 3 Portal autoservicio.
- Cuando después cambia la importancia de O1 a 2.5 (un decimal)
- Entonces E4 = 7.5; los pesos son 33.33 %, 40.00 % y 26.67 %; F108 = 11.20.

  | Iniciativa | Fila 108 | Fila 109 | Fila 110 | Suma bruta | Posición |
  |---|---|---|---|---|---|
  | Plan de expansión | 3.60 | 32.14 % | 9 | 27 | 2 |
  | Portal autoservicio | 4.20 | 37.50 % | 9 | 31.5 | 1 |
  | Capacitación | 3.40 | 30.36 % | 9 | 25.5 | 3 |

  Orden: 1 Portal autoservicio, 2 Plan de expansión, 3 Capacitación.
- Cuando vuelve a poner 5
- Entonces los resultados son otra vez los de la prueba PI.6.

**Prueba PI.8: Cambiar el valor de un nivel de la escala**

- Dado el estado de la guía
- Cuando el estudiante cambia Fuerte de 9 a 10
- Entonces las tres celdas Fuerte (O1 con I2, O2 con I1, O3 con I3) pasan a mostrar 10 sin que el estudiante las toque, y las dos celdas Débil siguen en 3. E4 = 10 y los pesos no cambian. F108 = 12.40.

  | Iniciativa | Fila 108 | Fila 109 | Fila 110 | Suma bruta | Posición |
  |---|---|---|---|---|---|
  | Plan de expansión | 3.00 | 24.19 % | 10 | 30 | 3 |
  | Portal autoservicio | 5.90 | 47.58 % | 10 | 59 | 1 |
  | Capacitación | 3.50 | 28.23 % | 10 | 35 | 2 |

  Orden: 1 Portal autoservicio, 2 Capacitación, 3 Plan de expansión.
- Cuando Fuerte vuelve a 9 y Débil pasa a 9 (valores repetidos entre niveles)
- Entonces el sistema lo acepta. Las celdas Débil siguen siendo de nivel Débil, aunque ahora muestren 9. F108 = 16.20.

  | Iniciativa | Fila 108 | Fila 109 | Fila 110 | Suma bruta | Posición |
  |---|---|---|---|---|---|
  | Plan de expansión | 2.70 | 16.67 % | 9 | 27 | 3 |
  | Portal autoservicio | 7.20 | 44.44 % | 9 | 72 | 1 |
  | Capacitación | 6.30 | 38.89 % | 9 | 63 | 2 |

  Orden: 1 Portal autoservicio, 2 Capacitación, 3 Plan de expansión.
- Cuando Débil pasa a 0 (es válido; una celda con valor 0 no es una celda vacía)
- Entonces F108 = 9.00.

  | Iniciativa | Fila 108 | Fila 109 | Fila 110 | Suma bruta | Posición |
  |---|---|---|---|---|---|
  | Plan de expansión | 2.70 | 30.00 % | 9 | 27 | 2 |
  | Portal autoservicio | 4.50 | 50.00 % | 9 | 45 | 1 |
  | Capacitación | 1.80 | 20.00 % | 9 | 18 | 3 |

  Orden: 1 Portal autoservicio, 2 Plan de expansión, 3 Capacitación.
- Cuando escribe "abc" en el valor de Moderada
- Entonces el sistema lo rechaza con un mensaje, Moderada conserva 5 y los resultados no cambian.
- Cuando Débil vuelve a 3
- Entonces los resultados son otra vez los de la prueba PI.6: como cada cruce guarda su nivel y no el número, no hubo que volver a valorar nada.

**Prueba PI.9: Empates entre iniciativas**

Parte (i), empate común.

- Dado: dos objetivos, "Objetivo 1" y "Objetivo 2", con importancia 1 cada uno (E4 = 2, pesos 50.00 % y 50.00 %); cuatro iniciativas, "Iniciativa 1" a "Iniciativa 4"; y las valoraciones: Iniciativa 1 con Objetivo 1 Fuerte; Iniciativa 2 con Objetivo 1 Moderada y con Objetivo 2 Moderada; Iniciativa 3 con Objetivo 2 Fuerte; Iniciativa 4 con Objetivo 1 Débil
- Cuando el sistema calcula la Casa
- Entonces F108 = 15.50.

  | Iniciativa | Fila 108 | Fila 109 | Fila 110 | Suma bruta | Posición |
  |---|---|---|---|---|---|
  | Iniciativa 1 | 4.50 | 29.03 % | 9 | 9 | 2 |
  | Iniciativa 2 | 5.00 | 32.26 % | 5 | 10 | 1 |
  | Iniciativa 3 | 4.50 | 29.03 % | 9 | 9 | 2 |
  | Iniciativa 4 | 1.50 | 9.68 % | 3 | 3 | 4 |

  Orden mostrado: 1 Iniciativa 2; 2 Iniciativa 1; 2 Iniciativa 3; 4 Iniciativa 4. No hay posición 3. Las dos empatadas conservan el orden de su número aunque la Iniciativa 2 se interponga entre ellas.

Parte (ii), empate que la coma flotante puede desbaratar.

- Dado: tres objetivos, "Objetivo 1", "Objetivo 2" y "Objetivo 3", con importancias 1, 2 y 6 (E4 = 9; pesos 11.11 %, 22.22 % y 66.67 %); dos iniciativas, "Iniciativa A" e "Iniciativa B"; y las valoraciones: A con Objetivo 1 Fuerte y con Objetivo 2 Débil; B con Objetivo 1 Moderada y con Objetivo 2 Moderada
- Cuando el sistema calcula la Casa
- Entonces en aritmética exacta las dos valen 5 entre 3: F108 = 3.33.

  | Iniciativa | Fila 108 | Fila 109 | Fila 110 | Suma bruta | Posición |
  |---|---|---|---|---|---|
  | Iniciativa A | 1.67 | 50.00 % | 9 | 15 | 1 |
  | Iniciativa B | 1.67 | 50.00 % | 5 | 15 | 1 |

  Orden: 1 Iniciativa A y 1 Iniciativa B, ambas en posición 1, A antes que B. Con aritmética de coma flotante los dos puntajes pueden diferir en el orden de 1e-16 según cómo se sume; por la decisión a (una diferencia menor que 0.000000001 es empate) siguen siendo un empate. La prueba no fija esa diferencia, solo el empate.

**Prueba PI.10: La Casa de 50 por 50**

- Dado 50 objetivos "Objetivo 1" a "Objetivo 50" con importancia 1, 50 iniciativas "Iniciativa 1" a "Iniciativa 50" y las 2 500 celdas valoradas Fuerte (con la escala por defecto)
- Cuando el sistema calcula la Casa
- Entonces se cumple todo lo siguiente:
  - E4 = 50 y el peso de cada objetivo es 2.00 %.
  - La fila 108 de cada iniciativa es 9.00 y F108 = 450.00.
  - La fila 109 de cada iniciativa es 2.00 %, la fila 110 de cada una es 9 y la suma bruta de cada una es 450.
  - Las 50 iniciativas empatan en posición 1 y se listan en orden de número, de la Iniciativa 1 a la 50.
  - En esa Casa, "+" en objetivos o en iniciativas muestra el aviso de máximo de la prueba PI.2 y no agrega nada.
  - La cuadrícula completa se puede recorrer en una sola página y cada celda se identifica por el número y la descripción de su objetivo y de su iniciativa, sin perder la referencia. Cómo se logra se define en el diseño. No hay tiempo de respuesta objetivo, porque no está acordado.

**Prueba PI.11: Sin orden: importancias en cero o sin valoraciones**

- Caso (a). Dado el estado de la guía pero con las tres importancias en 0
- Cuando el sistema calcula la Casa
- Entonces E4 = 0, no se muestran pesos, no se muestra orden de prioridad, se muestra el aviso "Asigne importancia a algún objetivo y valore al menos un cruce para ver el orden" y no se muestra ningún error. Las valoraciones se conservan.
- Caso (b). Dado el estado de la guía pero con las importancias nunca escritas (en blanco, que cuentan como 0)
- Cuando el sistema calcula la Casa
- Entonces el resultado es el mismo del caso (a).
- Caso (c). Dado el estado de la guía pero sin ninguna valoración y con importancias 5, 3 y 2
- Cuando el sistema calcula la Casa
- Entonces E4 = 10, los pesos son 50.00 %, 30.00 % y 20.00 %, no se muestra orden de prioridad, se muestra el mismo aviso y no se muestra ningún error.
- Caso (d). Cuando en el caso (c) el estudiante valora solo O1 con I2 como Fuerte
- Entonces el aviso desaparece. F108 = 4.50.

  | Iniciativa | Fila 108 | Fila 109 | Fila 110 | Suma bruta | Posición |
  |---|---|---|---|---|---|
  | Plan de expansión | 0.00 | 0.00 % | 0 | 0 | 2 |
  | Portal autoservicio | 4.50 | 100.00 % | 9 | 45 | 1 |
  | Capacitación | 0.00 | 0.00 % | 0 | 0 | 2 |

  Orden: 1 Portal autoservicio, 2 Plan de expansión, 2 Capacitación (empatadas en 0.00, decisión a).

No se fija si, en los casos (a) a (c), la interfaz muestra también las filas 108 a 110 con ceros. Si las muestra, valen lo que da el Excel: 0.00 en la fila 108, 0.00 % en la fila 109 y, en la fila 110, el valor máximo asignado (o 0 si no hay valoraciones).

**Prueba PI.12: Objetivo sin descripción**

- Dado: "Objetivo 1" sin descripción y con importancia 1; "Objetivo 2" con descripción "Objetivo B" e importancia 1; tres iniciativas, "Iniciativa A", "Iniciativa B" e "Iniciativa C"; y las valoraciones: Objetivo 2 con A Fuerte y Objetivo 1 con B Fuerte (C sin valoraciones)
- Cuando el sistema calcula la Casa
- Entonces el objetivo sin descripción queda fuera del cálculo y no muestra error. E4 = 1; el Objetivo 1 no muestra peso; el Objetivo 2 muestra 100.00 %; F108 = 9.00.

  | Iniciativa | Fila 108 | Fila 109 | Fila 110 | Posición |
  |---|---|---|---|---|
  | Iniciativa A | 9.00 | 100.00 % | 9 | 1 |
  | Iniciativa B | 0.00 | 0.00 % | no se fija | 2 |
  | Iniciativa C | 0.00 | 0.00 % | 0 | 2 |

  Orden: 1 Iniciativa A, 2 Iniciativa B, 2 Iniciativa C. La valoración del Objetivo 1 con B se conserva aunque no cuente. Para contraste, el Excel da en este caso E4 = 2, fila 108 de A = 4.50, fila 108 de B = 0, F108 = 4.50 y la misma fila 109. Los pesos mostrados suman 100 % en Mtx y no en el Excel.
- Cuando el estudiante escribe "Objetivo A" como descripción del Objetivo 1
- Entonces E4 = 2; los pesos son 50.00 % y 50.00 %; F108 = 9.00.

  | Iniciativa | Fila 108 | Fila 109 | Fila 110 | Posición |
  |---|---|---|---|---|
  | Iniciativa A | 4.50 | 50.00 % | 9 | 1 |
  | Iniciativa B | 4.50 | 50.00 % | 9 | 1 |
  | Iniciativa C | 0.00 | 0.00 % | 0 | 3 |

  Orden: 1 Iniciativa A, 1 Iniciativa B, 3 Iniciativa C.

**Prueba PI.13: Entradas inválidas**

El mecanismo por el cual un valor inválido puede llegar al sistema (un campo numérico, datos guardados alterados) se define en el diseño, como en la prueba RE.10. Esta prueba solo fija la respuesta del sistema si llega.

- Dado el estado de la guía y que la importancia de O2 es −3
- Cuando el sistema calcula la Casa
- Entonces la Casa queda "inválida": se muestra un error que identifica el Objetivo 2 y dice que la importancia debe ser un número mayor o igual que 0; no se calcula nada (sin pesos, sin filas 108 a 110 y sin orden); y el valor −3 se conserva.
- Cuando además la importancia de O3 es el texto "mucha"
- Entonces el mismo error lista los dos objetivos, el 2 y el 3, uno por objetivo.
- Cuando el estudiante corrige las dos importancias (3 y 2)
- Entonces vuelven los resultados de la prueba PI.6, sin pulsar nada.
- Dado el estado de la guía y que la valoración de O1 con I2 tiene un nivel que no es Fuerte, Moderada ni Débil
- Cuando el sistema calcula la Casa
- Entonces la Casa queda "inválida": el error identifica el Objetivo 1 y la Iniciativa 2; no se calcula nada; el dato se conserva. Al restaurar el nivel vuelven los resultados de la prueba PI.6.
- Una importancia 0 no es inválida (prueba PI.11).

**Prueba PI.14: Borrar valoraciones**

- Dado el estado de la guía
- Cuando el estudiante pulsa "Borrar Prioridades" y cancela la confirmación
- Entonces no cambia nada.
- Cuando pulsa "Borrar Prioridades" y confirma
- Entonces las cinco valoraciones quedan vacías. Las descripciones, las importancias (5, 3 y 2), los valores de la escala y las fichas no cambian. La Casa queda "sin orden" con E4 = 10, pesos 50.00 %, 30.00 % y 20.00 %, y el aviso de la prueba PI.11.
- Cuando vuelve a valorar O1 con I2 como Fuerte
- Entonces aparece el orden de la prueba PI.11, caso (d).

**Prueba PI.15: Casa vacía**

Es la lectura del juez del estado "vacía" de la decisión g (J3).

- Dado cada uno de estos casos, por separado: (i) cero objetivos y cero iniciativas; (ii) tres objetivos con descripción e importancia y cero iniciativas; (iii) tres iniciativas con descripción y cero objetivos; (iv) tres objetivos con descripción y tres iniciativas, ninguna con descripción
- Cuando el estudiante abre la Casa
- Entonces la Casa queda "vacía" en los cuatro casos: sin error, sin cálculo, sin orden y sin cuadrícula que valorar, y se indica qué falta (la redacción es del diseño). Los datos escritos se conservan.

### Historia 3: Cronograma y seguimiento

Todas las pruebas de esta historia usan la iniciativa 1 "Plan de expansión", elegida en el selector del cronograma (J1).

**Prueba PI.16: Rango válido de una iniciativa y encabezados de la línea de tiempo**

- Dado que el estudiante elige la iniciativa 1 y escribe fecha inicial 28/12/2026 y fecha final 10/01/2027
- Cuando el sistema arma la línea de tiempo
- Entonces la duración es 14 días y la línea de tiempo tiene 14 columnas. Las fechas se muestran dd/mm/aaaa. Los encabezados son:
  - Año: 2026 abarca las 4 primeras columnas y 2027 las 10 siguientes.
  - Mes: diciembre abarca 4 columnas y enero 10 (el rótulo puede ser nombre o número, según el diseño).
  - Día de la semana, en dos letras, y número del día, columna por columna:

    | Columna | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 |
    |---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
    | Día de la semana | LU | MA | MI | JU | VI | SA | DO | LU | MA | MI | JU | VI | SA | DO |
    | Número del día | 28 | 29 | 30 | 31 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |

  - Los domingos (columnas 7 y 14, o sea 03/01/2027 y 10/01/2027) se distinguen en rojo.
- Cambio de hora. Cuando el rango es del 13/03/2027 al 29/03/2027
- Entonces la duración es 17 días y hay 17 columnas, con números de día del 13 al 29 de marzo. El primer día es SA y los domingos son las columnas 2, 9 y 16 (14, 21 y 28 de marzo). El resultado no depende de la zona horaria de la máquina: ese rango cruza los cambios de hora de Estados Unidos y de Europa. La prueba se repite con la zona horaria de la máquina en America/New_York, Europe/Madrid y Pacific/Auckland.
- Límites. Cuando el rango es del 01/01/2027 al 31/12/2027
- Entonces son 365 días y se acepta (365 columnas).
- Cuando el rango es del 28/02/2028 al 01/03/2028
- Entonces son 3 días (28, 29 y 1, porque 2028 es bisiesto).
- Cuando la fecha inicial es igual a la final
- Entonces la duración es 1 y hay 1 columna.

**Prueba PI.17: Rango no válido y mensajes**

En cada caso, por separado, no se dibuja la línea de tiempo, se muestra el mensaje literal del Excel y no se pierde ninguna fecha ni actividad ya escrita.

- (a) Dado que no hay ninguna iniciativa elegida, entonces se muestra "Seleccione una Iniciativa Estratégica".
- (b) Dado que hay una iniciativa elegida y falta alguna de las dos fechas (o las dos), entonces se muestra "Por favor determine el rango temporal estimado."
- (c) Dado fecha inicial 10/01/2027 y fecha final 05/01/2027, entonces se muestra "La Fecha Inicial es Mayor que la Fecha Final".
- (d) Dado el rango del 01/01/2027 al 01/01/2028 (366 días), entonces se muestra "Esta plantilla solo permite proyectos de hasta 365 dias de duracion."
- (e) Dado el rango del 01/01/2028 al 31/12/2028 (el año bisiesto completo, 366 días), entonces se muestra el mismo mensaje de (d).
- (f) Dado el rango del 01/01/2027 al 31/12/2027 (365 días), entonces se acepta, sin mensaje. Este caso separa el límite exacto.

**Prueba PI.18: Fecha de fin de una actividad y barras**

- Dado el rango de la prueba PI.16 (28/12/2026 al 10/01/2027)
- Cuando el estudiante agrega tres actividades con "+" y escribe sus datos
- Entonces se cumple todo lo siguiente:

  | Actividad | Responsable | Inicio | Duración | Fecha de fin | Barras (columnas) |
  |---|---|---|---|---|---|
  | 1 "Diseño" | Ana | 28/12/2026 | 3 | 30/12/2026 | 1 a 3 |
  | 2 "Desarrollo" | Luis | 31/12/2026 | 5 | 04/01/2027 | 4 a 8 |
  | 3 "Pruebas" | Rosa | 08/01/2027 | 6 | 13/01/2027 | 12 a 14 |

  - La actividad 2 incluye en su barra la columna 7, que es domingo (31/12 al 04/01).
  - Mientras la actividad 3 tiene inicio 08/01/2027 y todavía no tiene duración, su fecha de fin está vacía, no tiene barra y no se muestra error. Cuando el estudiante escribe la duración 6, el fin pasa a 13/01/2027 y las barras ocupan las columnas 12 a 14 (08, 09 y 10 de enero). El 11, 12 y 13 de enero caen fuera de la línea de tiempo y no se dibujan (ver la prueba PI.19).
  - Lo mismo ocurre si una actividad tiene duración y no tiene inicio: fecha de fin vacía y sin barra.
  - La fecha de fin es inicio más duración menos 1, y la barra incluye el día de inicio y el día de fin. Si fuera inicio más duración, la actividad 1 terminaría el 31/12/2026 y la 2 el 05/01/2027.
  - Cada "+" agrega una actividad vacía al final y "−" quita la última, con confirmación.
- Este es el estado de las actividades que usan las pruebas PI.19 a PI.23.

**Prueba PI.19: Fila resumen, fechas fuera del rango y cambio de rango**

- Dado el estado de la prueba PI.18 (tres actividades)
- Cuando el estudiante mira la fila resumen
- Entonces muestra inicio más temprano 28/12/2026 (igual a la fecha inicial de la iniciativa, sin resaltar) y fin más tardío 13/01/2027 (distinto de la fecha final 10/01/2027, resaltado en amarillo). No se muestra error por la actividad 3, que sale del rango.
- Cuando agrega la actividad 4 "Planeación", responsable "Eva", inicio 26/12/2026, duración 4
- Entonces su fecha de fin es 29/12/2026 y solo se dibujan las columnas 1 y 2 (28 y 29 de diciembre). El inicio más temprano de la fila resumen pasa a 26/12/2026 y se resalta, y el fin más tardío sigue en 13/01/2027, resaltado.
- Cuando quita la última actividad con "−" (confirmando)
- Entonces la fila resumen vuelve a la de antes.
- Cuando, con las tres actividades, cambia el rango de la iniciativa a 04/01/2027 al 17/01/2027 (14 días)
- Entonces las tres actividades conservan sus fechas, duraciones y fines (nada se borra ni se modifica) y:
  - La actividad 1 queda sin barra y sin error.
  - La actividad 2 tiene barra solo en la columna 1 (04/01/2027).
  - La actividad 3 tiene barras en las columnas 5 a 10 (08 al 13 de enero).
  - La fila resumen muestra 28/12/2026 y 13/01/2027, ambas resaltadas porque difieren de 04/01/2027 y 17/01/2027.
- Cuando restaura el rango original
- Entonces vuelve a verse lo de la prueba PI.18.

**Prueba PI.20: Actividades 32 a 50, máximo y eliminar todas**

- Dado el rango 01/01/2027 al 31/12/2027 (365 días) y 50 actividades: "Actividad 1" a "Actividad 49" con inicio 01/01/2027 y duración 1, y "Actividad 50" con inicio 15/03/2027 y duración 10
- Cuando el sistema arma el cronograma
- Entonces la actividad 50 tiene fecha de fin 24/03/2027 y barras en las columnas 74 a 83. La fila resumen muestra inicio más temprano 01/01/2027 (sin resaltar) y fin más tardío 24/03/2027 (resaltado). El fin más tardío no se queda en 01/01/2027, que es lo que daría la cobertura de 31 actividades del Excel: esto se aparta del Excel a propósito (punto 6 para el profesor, decisión d).
- Cuando pulsa "+" con 50 actividades
- Entonces se muestra "Se llegó al número máximo de Actividades" y sigue habiendo 50.
- Cuando escribe una duración de 0 o de 2.5 en la actividad 32 y en la 50
- Entonces se rechaza igual que en la actividad 1.
- Cuando pulsa "Eliminar Actividades" y cancela la confirmación
- Entonces siguen las 50.
- Cuando pulsa "Eliminar Actividades" y confirma
- Entonces quedan 0 actividades; el rango y las 365 columnas siguen; la fila resumen queda sin fechas y sin resaltado; y las actividades de otra iniciativa (por ejemplo, la iniciativa 2 con una actividad "Otra") no cambian.

**Prueba PI.21: Duración inválida y seguimiento sin fechas**

- Dado el estado de la prueba PI.18
- Cuando el estudiante escribe en la duración de la actividad 2 los valores 0, −2, 2.5 y el texto "abc", uno por uno
- Entonces cada uno se rechaza con un mensaje, la duración conserva 5, la fecha de fin conserva 04/01/2027 y las barras no cambian.
- Cuando escribe 1
- Entonces la fecha de fin es 31/12/2026 (igual al inicio) y la barra queda solo en la columna 4. Después restaura 5.
- Seguimiento sin fechas. Cuando agrega una actividad 4 nueva (sin inicio ni duración) y abre su "Seguimiento"
- Entonces se muestra "Defina la Fecha de Inicio y/o la Fecha Final" y el seguimiento no se abre. Lo mismo ocurre si la actividad tiene inicio y no tiene duración (sin fecha de fin). Después la quita con "−".

**Prueba PI.22: Seguimiento: acumulado y restante**

- Dado el estado de la prueba PI.18. La pantalla de seguimiento de una actividad muestra la iniciativa, la actividad, su fecha de inicio y su fecha de fin. Cada avance tiene fecha, comentario y % ejecutado (que se escribe como 30 y se lee 30 %).
- Caso A, actividad 2 "Desarrollo" (31/12/2026 al 04/01/2027). Cuando el estudiante registra los avances, en este orden:

  | Renglón | Fecha | Comentario | % ejecutado | % acumulado | % restante |
  |---|---|---|---|---|---|
  | 1 | 01/01/2027 | Primera entrega | 30 | 30.00 % | 70.00 % |
  | 2 | 02/01/2027 | Segunda entrega | 45 | 75.00 % | 25.00 % |
  | 3 | 04/01/2027 | Cierre | 25 | 100.00 % | 0.00 % |

- Entonces se muestran esos acumulados y restantes, sin advertencia.
- Caso B, actividad 1 "Diseño" (28/12/2026 al 30/12/2026), con un % en blanco y fechas desordenadas. Cuando el estudiante registra los avances, en este orden de renglón:

  | Renglón | Fecha | Comentario | % ejecutado | % acumulado | % restante |
  |---|---|---|---|---|---|
  | 1 | 30/12/2026 | Revisión | 20 | 20.00 % | 80.00 % |
  | 2 | 28/12/2026 | Sin dato | en blanco | 20.00 % | 80.00 % |
  | 3 | 29/12/2026 | Entrega | 30 | 50.00 % | 50.00 % |

- Entonces se muestran esos acumulados y restantes. El blanco cuenta como 0 y no rompe los renglones siguientes (el Excel mostraría error en el renglón 3). El acumulado sigue el orden de los renglones: el renglón 3 tiene una fecha anterior a la del renglón 1 y aun así suma después. El comportamiento del blanco es un punto [VERIFICAR] nuevo para el profesor.
- Caso C, actividad 3 "Pruebas" (08/01/2027 al 13/01/2027). Cuando el estudiante registra los avances, en este orden:

  | Renglón | Fecha | Comentario | % ejecutado | % acumulado | % restante |
  |---|---|---|---|---|---|
  | 1 | 09/01/2027 | Primera | 60 | 60.00 % | 40.00 % |
  | 2 | 12/01/2027 | Segunda | 70 | 130.00 % | −30.00 % |

- Entonces se muestra una advertencia visible porque el acumulado pasa de 100 %. No se bloquea, no se topa en 100 % y los datos se conservan (punto 7 para el profesor).

**Prueba PI.23: Reglas de los avances**

- Dado el estado de la prueba PI.22, caso A (actividad 2, del 31/12/2026 al 04/01/2027)
- Cuando el estudiante escribe la fecha de un avance
- Entonces 30/12/2026 y 05/01/2027 se rechazan con "Ingrese Fechas entre los límites de la Fecha de Inicio y la Fecha Final mostrados en la parte superior", y 31/12/2026 y 04/01/2027 se aceptan (los límites cuentan).
- Cuando escribe un % ejecutado de −5 o el texto "abc"
- Entonces se rechaza con un mensaje y se conserva el valor anterior.
- Cuando agrega un cuarto renglón con % ejecutado 0
- Entonces se acepta y no cambia el acumulado: sigue en 100.00 % y el restante en 0.00 %.
- Máximo. Dado que la actividad tiene 20 avances, cuando pulsa "+"
- Entonces no se agrega nada y se muestra un aviso (la redacción es del diseño). Cuando pulsa "−" y confirma, se quita el último.

**Prueba PI.24: Los datos siguen tras recargar**

- Dado el estado de la guía (prueba PI.6) con la ficha del objetivo 2 de la prueba PI.3 (incluido el texto de dos líneas con comillas y apóstrofe), la ficha de la iniciativa 3 de la prueba PI.4, la escala en su valor por defecto, el rango de la prueba PI.16 con las tres actividades de la prueba PI.18, y los avances de la prueba PI.22 (casos A, B y C)
- Cuando el estudiante recarga la página o vuelve a abrir el archivo
- Entonces se cumple todo lo siguiente:
  - Las listas, las fichas (con el salto de línea y los caracteres tal cual), las importancias, las valoraciones con su nivel, los valores de la escala, el rango, las actividades, las fechas y los avances siguen ahí.
  - Todos los resultados de las pruebas PI.6, PI.18 y PI.22 se recalculan idénticos.
  - Las fechas no cambian de día. La prueba se repite con la zona horaria de la máquina en America/New_York, Europe/Madrid y Pacific/Auckland.
  - Los datos inválidos de la prueba PI.13 también se conservan al recargar.
- Esto aplica al módulo el requisito general de guardado automático de la Inception original.

### Pruebas agregadas: casos que la primera versión de esta sección dejó sin cubrir (PI.25 a PI.31)

Las siete pruebas siguientes registran las siete decisiones que el juez tomó, con la aprobación del estudiante, sobre los ítems que "Puntos de esta fase" había dejado como "no cubierto todavía". Cada prueba indica a qué historia pertenece. Usan los mismos datos comunes y los mismos estados de partida que las pruebas PI.1 a PI.24, que no cambian.

**Prueba PI.25: Borrar Linea de Tiempo**

Pertenece a la Historia 3.

- Dado el estado de la prueba PI.18 (iniciativa 1 con rango del 28/12/2026 al 10/01/2027 y tres actividades), los avances de los casos A, B y C de la prueba PI.22, y la iniciativa 2 "Portal autoservicio" con rango del 01/02/2027 al 10/02/2027 y una actividad "Otra" con inicio 01/02/2027 y duración 2
- Cuando el estudiante pulsa "Borrar Linea de Tiempo" con la iniciativa 1 elegida y cancela la confirmación
- Entonces no cambia nada.
- Cuando pulsa "Borrar Linea de Tiempo" y confirma (la confirmación dice "¿Está seguro que desea eliminar la línea de tiempo?")
- Entonces se cumple todo lo siguiente:
  - La fecha inicial y la fecha final de la iniciativa 1 quedan vacías.
  - No se dibuja la línea de tiempo (ni encabezados ni barras) y se muestra "Por favor determine el rango temporal estimado."
  - Las tres actividades conservan descripción, responsable, inicio y duración, y siguen mostrando su fecha de fin (30/12/2026, 04/01/2027 y 13/01/2027).
  - Los avances de los tres casos se conservan.
  - "Seguimiento" de la actividad 2 sigue abriendo, porque depende de las fechas de la actividad y no del rango.
  - La iniciativa 2 conserva su rango y su actividad.
- Cuando el estudiante vuelve a escribir 28/12/2026 y 10/01/2027
- Entonces reaparecen la línea de tiempo de la prueba PI.16 y las barras de la prueba PI.18, sin volver a escribir nada más.
- Cuando, estando borrado el rango, recarga la página
- Entonces el rango de la iniciativa 1 sigue vacío: el borrado se guarda.
- Es el punto 14 para el profesor: en el Excel el botón también vacía las fechas guardadas (leído en el código VBA, no ejecutado).

**Prueba PI.26: Fechas inválidas que llegan guardadas**

Pertenece a la Historia 3.

El mecanismo por el cual un valor inválido puede llegar al sistema se define en el diseño, como en la prueba PI.13. Esta prueba solo fija la respuesta del sistema. En todos los casos el valor se conserva, el error dice dónde está, no se calcula lo que depende de él, sí se calcula lo que no depende, y al restaurar el dato vuelve el resultado de antes sin pulsar nada.

- Dado el estado de la prueba PI.18 con los avances de la prueba PI.22, caso A, en la actividad 2
- Caso (a). Cuando la fecha inicial del rango es "2027-02-30" (un día que no existe) y la fecha final es 10/01/2027
- Entonces no se dibuja la línea de tiempo y se muestra un mensaje que identifica la fecha inicial como no válida (redacción de diseño; no es el mensaje de rango vacío). Las tres actividades, sus fechas de fin y los avances se conservan. Al restaurar 28/12/2026 vuelve la línea de tiempo de la prueba PI.16.
- Caso (b). Cuando la fecha final es el texto "mañana" y la fecha inicial es 28/12/2026
- Entonces ocurre lo mismo que en (a), identificando la fecha final.
- Caso (c). Cuando las dos fechas son inválidas a la vez
- Entonces el mensaje identifica las dos.
- Caso (d). Cuando el inicio de la actividad 2 es "2026-13-01" (mes 13)
- Entonces se cumple todo lo siguiente:
  - La actividad 2 se marca con error y no tiene fecha de fin ni barra.
  - Las actividades 1 y 3 siguen con sus fines (30/12/2026 y 13/01/2027) y sus barras (columnas 1 a 3 y 12 a 14).
  - La fila resumen ignora la actividad 2 y sigue en 28/12/2026 (sin resaltar) y 13/01/2027 (resaltado).
  - "Seguimiento" de la actividad 2 muestra "Defina la Fecha de Inicio y/o la Fecha Final" y no abre; sus avances se conservan.
  - Al restaurar 31/12/2026 vuelve el estado de la prueba PI.18.
- Caso (e). Cuando la duración de la actividad 1 es el texto "dos"
- Entonces la actividad 1 se marca con error, sin fecha de fin ni barra; las actividades 2 y 3 siguen normales; la fila resumen ignora la actividad 1 y pasa a 31/12/2026 (resaltado, porque difiere de 28/12/2026) y 13/01/2027 (resaltado, porque difiere de 10/01/2027). Al restaurar 3 vuelve el estado de la prueba PI.18.
- Caso (f). Cuando la fecha del avance del renglón 2 de la prueba PI.22, caso A, es "2027-02-30"
- Entonces el avance se marca con error de fecha. El acumulado no cambia (30.00 %, 75.00 % y 100.00 %) ni el restante (70.00 %, 25.00 % y 0.00 %). El avance no se rechaza ni se borra.
- Caso (g). Cuando el % ejecutado del renglón 2 de la prueba PI.22, caso A, es el texto "abc"
- Entonces no se calculan el acumulado ni el restante de esa actividad, un error lista el renglón 2 y el valor se conserva. Los avances de las otras actividades no se afectan. Al restaurar 45 vuelven 30.00 %, 75.00 % y 100.00 %.

**Prueba PI.27: Avances que quedan fuera de las fechas de la actividad**

Pertenece a la Historia 3.

- Dado el estado de la prueba PI.22, caso A (actividad 2 "Desarrollo", del 31/12/2026 al 04/01/2027, con avances el 01/01/2027, el 02/01/2027 y el 04/01/2027)
- Cuando el estudiante cambia la duración de la actividad 2 de 5 a 2 (la fecha de fin pasa a 01/01/2027)
- Entonces el cambio se acepta sin confirmación ni bloqueo y los tres avances se conservan. Los avances del 02/01/2027 y del 04/01/2027 se marcan con una advertencia visible porque quedan fuera de las fechas de la actividad, y el del 01/01/2027 no se marca. El acumulado sigue en 30.00 %, 75.00 % y 100.00 %, y el restante en 70.00 %, 25.00 % y 0.00 %.
- Cuando restaura la duración 5
- Entonces desaparecen las marcas.
- Cuando cambia el inicio de la actividad 2 a 02/01/2027 con duración 5 (la fecha de fin pasa a 06/01/2027)
- Entonces solo el avance del 01/01/2027 se marca; los del 02/01/2027 y del 04/01/2027 no, porque los límites cuentan como dentro. Después restaura el inicio 31/12/2026.
- Cuando deja vacía la duración de la actividad 2
- Entonces la fecha de fin queda vacía, "Seguimiento" muestra "Defina la Fecha de Inicio y/o la Fecha Final" y no abre, y los tres avances siguen guardados. Cuando restaura la duración 5, reaparecen con sus datos.
- La validación de la prueba PI.23 sigue rigiendo solo al escribir un avance nuevo: una fecha fuera de las fechas de la actividad se rechaza con "Ingrese Fechas entre los límites de la Fecha de Inicio y la Fecha Final mostrados en la parte superior".

**Prueba PI.28: Iniciativa sin descripción**

Pertenece a la Historia 2.

- Dado el estado de la guía y que el estudiante borra la descripción de la iniciativa 2 (queda vacía)
- Cuando el sistema calcula la Casa
- Entonces la iniciativa 2 no cuenta: queda fuera del cálculo y del orden, no muestra error, y sus dos valoraciones (O1 Fuerte y O2 Débil) se conservan. E4 = 10 y los pesos siguen en 50.00 %, 30.00 % y 20.00 %. F108 = 6.00.

  | Iniciativa | Fila 108 | Fila 109 | Fila 110 | Suma bruta | Posición |
  |---|---|---|---|---|---|
  | Plan de expansión | 2.70 | 45.00 % | 9 | 27 | 2 |
  | Capacitación | 3.30 | 55.00 % | 9 | 33 | 1 |

  Orden: 1 Capacitación (55.00 %), 2 Plan de expansión (45.00 %).
- Para contraste, el Excel da en este caso F108 = 11.40 y fila 109 de 23.68 %, 47.37 % y 28.95 %, porque sus fórmulas de las filas 108 a 110 dependen del número de columna y no de la descripción; y su macro de orden se detiene en la primera descripción en blanco, así que solo listaría Plan de expansión (leído en el código VBA, no ejecutado). Es el punto 15 para el profesor.
- Cuando el estudiante vuelve a escribir "Portal autoservicio"
- Entonces los resultados son otra vez los de la prueba PI.6.

**Prueba PI.29: Descripciones de solo espacios**

Pertenece a la Historia 2.

- Caso (i). Dado el caso de la prueba PI.12 pero con el Objetivo 1 con una descripción de tres espacios (y no en blanco)
- Entonces se trata como un objetivo sin descripción y los resultados son exactamente los de la prueba PI.12 (i): E4 = 1, el Objetivo 1 no muestra peso, el Objetivo 2 muestra 100.00 %, F108 = 9.00 y el orden es 1 Iniciativa A, 2 Iniciativa B, 2 Iniciativa C. Los tres espacios se conservan tal como se escribieron. Para contraste, el Excel daría los resultados de la prueba PI.12 (ii) (E4 = 2, fila 108 de A y de B 4.50, F108 = 9.00), porque la fórmula de su peso trata " " como un objetivo válido.
- Caso (ii). Dado el estado de la guía y que la descripción de la iniciativa 2 pasa a ser dos espacios
- Entonces se trata como una iniciativa sin descripción y los resultados son los de la prueba PI.28.
- Caso (iii). Dado el estado de la guía y que la descripción del objetivo 2 es " Ampliar cobertura " (con un espacio antes y otro después)
- Entonces sí tiene descripción, los resultados son los de la prueba PI.6 y la descripción se conserva con esos espacios.
- Es parte del punto 15 para el profesor.

**Prueba PI.30: Valor de escala vacío**

Pertenece a la Historia 2.

- Caso (i). Dado el estado de la guía, cuando el estudiante deja vacío el valor de Fuerte (borra el 9) y confirma la entrada
- Entonces se rechaza con un mensaje, Fuerte conserva 9 y los resultados son los de la prueba PI.6. Lo mismo ocurre si escribe solo espacios.
- Cuando cancela la entrada sin confirmarla
- Entonces no cambia nada y no se muestra ningún mensaje.
- Caso (ii). Dado el estado de la guía y que el valor de Fuerte llega vacío por datos guardados alterados (el mecanismo es de diseño, como en la prueba PI.13)
- Cuando el sistema calcula la Casa
- Entonces la Casa queda "inválida": el error identifica el nivel Fuerte, no se calcula nada (sin pesos, sin filas 108 a 110 y sin orden) y el valor se conserva. Al restaurar 9 vuelven los resultados de la prueba PI.6.

**Prueba PI.31: "−" sobre un renglón vacío**

Pertenece a la Historia 1.

- Caso (i). Dado el estado de la prueba PI.1 después de pulsar "+" una vez más en objetivos (O1, O2, O3 y un cuarto renglón sin ningún dato), cuando el estudiante pulsa "−"
- Entonces se pide confirmación igual que con un renglón con datos. Si cancela, siguen los cuatro renglones; si confirma, quedan tres (O1, O2 y O3). Lo mismo ocurre en iniciativas.
- Caso (ii). Dado el estado de la guía con la descripción del objetivo 3 borrada, pero con su importancia 2 y su valoración con I3. Como el objetivo 3 no tiene descripción, no cuenta: E4 = 8, los pesos de O1 y O2 son 62.50 % y 37.50 % y F108 = 12.00.
- Cuando pulsa "−" en objetivos
- Entonces se pide confirmación. Si confirma, quedan O1 y O2, la importancia y la valoración del objetivo 3 desaparecen, y los resultados son los de la prueba PI.5, caso B, completos. No se citan aquí las filas 110 antes de quitarlo, porque la valoración conservada del objetivo 3 con I3 no cuenta y ese caso no se fija (como en la prueba PI.12).

### Resumen de la fase

| Prueba | Qué verifica | Estado |
|---|---|---|
| PI.1 | Listas de objetivos y de iniciativas: "+" agrega al final, "−" quita el último con confirmación, renglón vacío permitido | Con prueba concreta |
| PI.2 | Máximo de 50 objetivos y de 50 iniciativas, con sus avisos y límites independientes | Con prueba concreta |
| PI.3 | Ficha del objetivo: tres campos, texto tal como se escribe, "Limpiar Datos" | Con prueba concreta |
| PI.4 | Ficha de la iniciativa: seis campos, elección por número con descripciones repetidas, "Limpiar Datos" | Con prueba concreta |
| PI.5 | Quitar un objetivo o una iniciativa descarta valoraciones, ficha, rango, actividades y avances | Con prueba concreta, verificada por el juez |
| PI.6 | Caso de la guía completo: pesos, filas 108 a 110, suma bruta, posición y orden | Con prueba concreta, verificada por el juez |
| PI.7 | Cambiar una importancia (entera y decimal) recalcula sin pulsar nada | Con prueba concreta, verificada por el juez |
| PI.8 | Cambiar el valor de un nivel de la escala: valores repetidos, cero, no numérico | Con prueba concreta, verificada por el juez |
| PI.9 | Empates: posición compartida que salta, y empate frente a la coma flotante | Con prueba concreta, verificada por el juez |
| PI.10 | La Casa de 50 por 50 | Con prueba concreta, verificada por el juez |
| PI.11 | Sin orden: importancias en cero o sin valoraciones, y aviso | Con prueba concreta, verificada por el juez |
| PI.12 | Objetivo sin descripción excluido del cálculo, pesos que suman 100 % | Con prueba concreta, criterio del juez, pendiente de confirmar con el profesor [VERIFICAR] |
| PI.13 | Entradas inválidas: la Casa queda inválida, se conserva el dato y se recupera al corregir | Con prueba concreta |
| PI.14 | "Borrar Prioridades" | Con prueba concreta |
| PI.15 | Casa vacía en cuatro casos | Con prueba concreta |
| PI.16 | Rango válido, 14 y 17 columnas, encabezados, domingos, 365 días, año bisiesto y cambio de hora | Con prueba concreta, verificada por el juez |
| PI.17 | Rango no válido: cinco mensajes literales y el límite exacto de 365 días | Con prueba concreta, verificada por el juez |
| PI.18 | Fecha de fin como inicio más duración menos 1 y barras | Con prueba concreta, verificada por el juez |
| PI.19 | Fila resumen y resaltado, actividades fuera del rango, cambio de rango sin perder actividades | Con prueba concreta, verificada por el juez |
| PI.20 | 50 actividades, fila resumen sobre las 50, máximo y "Eliminar Actividades" | Con prueba concreta, verificada por el juez |
| PI.21 | Duración inválida y seguimiento sin fechas | Con prueba concreta, verificada por el juez |
| PI.22 | Seguimiento: acumulado, restante, blanco como 0, orden de renglones y más de 100 % | Con prueba concreta, criterio del juez, pendiente de confirmar con el profesor [VERIFICAR] |
| PI.23 | Reglas de los avances: límites de fecha, % inválido, máximo de 20 | Con prueba concreta |
| PI.24 | Los datos siguen al recargar, incluida la independencia de la zona horaria | Con prueba concreta |
| PI.25 | "Borrar Linea de Tiempo": confirmación, rango vaciado y guardado, actividades y avances intactos | Con prueba concreta, criterio del juez, pendiente de confirmar con el profesor [VERIFICAR] |
| PI.26 | Fechas inválidas guardadas: el error se acota a la unidad, la actividad o el avance, y el dato se conserva | Con prueba concreta, verificada por el juez |
| PI.27 | Avances que quedan fuera de las fechas de la actividad: se conservan y se marcan | Con prueba concreta, verificada por el juez |
| PI.28 | Iniciativa sin descripción fuera del cálculo y del orden | Con prueba concreta, criterio del juez, pendiente de confirmar con el profesor [VERIFICAR] |
| PI.29 | Descripciones de solo espacios | Con prueba concreta, criterio del juez, pendiente de confirmar con el profesor [VERIFICAR] |
| PI.30 | Valor de escala vacío: rechazo al escribir y Casa inválida si llega guardado | Con prueba concreta |
| PI.31 | "−" sobre un renglón vacío siempre pide confirmación | Con prueba concreta |

Total: 31 pruebas Given-When-Then.

Puntos de esta fase:

1. **Los siete puntos de desarrollo de la Inception, resueltos por el juez** (aprobados por el estudiante, dueño del proyecto), cada uno con la prueba que lo fija:
   - a. **Desempate.** Las iniciativas con el mismo puntaje conservan el orden de su número y comparten posición: 1, 2, 2, 4 (la siguiente posición salta). Dos puntajes son iguales si su diferencia es menor que 0.000000001. Lo fija la prueba PI.9.
   - b. **Objetivo sin descripción y casos sin orden.** Un objetivo sin descripción se excluye del cálculo y de la suma de importancias, de modo que los pesos mostrados siempre suman 100 %. Esto se aparta del Excel, donde ese objetivo sí suma a E4 y deja el peso de los demás por debajo de 100 %; la fila 109 y el orden salen idénticos y solo cambia la escala de la fila 108. Una importancia en blanco cuenta como 0. Si la suma de importancias es 0, o si no hay ninguna valoración, no se muestra orden de prioridad y se muestra el aviso "Asigne importancia a algún objetivo y valore al menos un cruce para ver el orden". Lo fijan las pruebas PI.11 y PI.12.
   - c. **Avance sin porcentaje y más de 100 %.** Un avance con % en blanco cuenta como 0 y no rompe la cadena (el Excel daría error en los renglones siguientes). El acumulado sigue el orden de los renglones, no el de las fechas. Si el acumulado pasa de 100 % se muestra el valor real con una advertencia visible, sin bloquear ni topar. Lo fijan las pruebas PI.22 y PI.23.
   - d. **Actividades fuera del rango de la iniciativa.** Se permiten fechas de actividades fuera del rango; la fila resumen conserva el resaltado amarillo cuando difiere; solo se dibuja la parte de la barra que cae dentro de la línea de tiempo; cambiar el rango de la iniciativa nunca borra ni modifica actividades. La fila resumen y las validaciones cubren las 50 actividades (corrige la cobertura de 31 del Excel). Lo fijan las pruebas PI.18, PI.19 y PI.20.
   - e. **Fechas.** Se guardan como texto AAAA-MM-DD, se calculan por número de día sin hora ni zona horaria y se muestran dd/mm/aaaa. Un campo de fecha nativo del navegador reemplaza el formulario de calendario del Excel. Lo fijan las pruebas PI.16 y PI.24, que se repiten con varias zonas horarias.
   - f. **Escala.** Cualquier número finito es válido (también 0), se permiten valores repetidos entre niveles, un valor no numérico se rechaza conservando el valor anterior y con un mensaje, y la valoración de cada cruce se guarda como nivel (Fuerte, Moderada, Débil), de modo que cambiar el valor de un nivel actualiza todas sus celdas. Lo fija la prueba PI.8.
   - g. **Estados de la Casa y del cronograma.** La Casa tiene cuatro estados: vacía, sin orden, inválida y completa; los datos escritos siempre se conservan. Una importancia no numérica o negativa, o una valoración fuera de los tres niveles (que solo puede llegar por datos guardados alterados), dejan la Casa en "inválida": se listan los errores por objetivo o por cruce y no se calcula nada. En el cronograma, un rango vacío, invertido o de más de 365 días muestra los mensajes literales del Excel en lugar de la línea de tiempo; una duración no entera o menor que 1 se rechaza. Lo fijan las pruebas PI.13, PI.15, PI.17 y PI.21.
2. **Los once puntos para el profesor de la Inception siguen abiertos.** Ninguno se resuelve en esta fase. Dependen de una elección provisional de las pruebas: el punto 1 (pruebas PI.16 a PI.23, por el selector de iniciativa, J1); el punto 2 (pruebas PI.6 y PI.8, escala 9, 5, 3); el punto 3 (pruebas PI.6 a PI.9, qué puntaje se muestra); el punto 6 (la prueba PI.20 se aparta del Excel a propósito); el punto 7 (prueba PI.22, caso C); el punto 8 (prueba PI.18, inicio más duración menos 1); el punto 9 (prueba PI.21, el seguimiento se abre con un control y no con doble clic); el punto 10 (prueba PI.4, siete preguntas); y el punto 11 (prueba PI.8, cambio de valor de un nivel). Los puntos 4 y 5 siguen abiertos sin cambio.
3. **Nuevos puntos [VERIFICAR] para el profesor.**
   - Punto 12, objetivo sin descripción con importancia. El Excel lo suma a E4 y deja los pesos por debajo de 100 %; Mtx lo excluye (prueba PI.12).
   - Punto 13, avance sin porcentaje en medio de la lista. El Excel da error en los renglones siguientes; Mtx cuenta 0 (prueba PI.22, caso B).
   - Punto 14, "Borrar Linea de Tiempo". En el Excel el botón vacía también la fecha inicial y la fecha final guardadas de la iniciativa, sin tocar sus actividades (leído en el código VBA, no ejecutado); Mtx hace lo mismo, con confirmación (decisión 1 de esta fase y prueba PI.25).
   - Punto 15, qué cuenta como tener descripción. El Excel incluye en el cálculo a una iniciativa sin descripción y corta la lista de orden en la primera descripción en blanco, y trata una descripción de solo espacios como válida en el peso de la Casa pero no en el selector de fichas. Mtx excluye ambas del cálculo y del orden, y los porcentajes de la fila 109 de las demás iniciativas difieren de los del Excel (pruebas PI.28 y PI.29).
4. **Decisiones adicionales y convenciones del juez a confirmar.** Los puntos J1 y J3 son provisionales.
   - J1. El selector de iniciativa del cronograma lista todas las iniciativas con descripción, en orden de número. Es provisional, igual que el orden de la tabla de ranking en la prueba AE.8: el criterio real del Excel vive en una consulta que no se pudo recuperar (punto 1 para el profesor).
   - J2. El cronograma se dibuja solo cuando el rango de la iniciativa es válido. "Crear Línea de Tiempo" no es un paso manual de Mtx. El botón "Borrar Linea de Tiempo" del Excel limpia la línea de tiempo y además vacía la fecha inicial y la fecha final guardadas de la iniciativa, sin tocar sus actividades (la primera versión de este punto decía que solo limpiaba la vista; el evento de cambio de la hoja guarda esas celdas vacías en la base, leído en el código VBA, no ejecutado). En Mtx el botón con ese nombre vacía el rango de la iniciativa elegida, con confirmación (prueba PI.25). Es el punto 14 para el profesor.
   - J3. Lectura del juez del estado "vacía": no hay ningún objetivo con descripción, o no hay ninguna iniciativa con descripción (prueba PI.15). Es provisional.
   - J4. Los botones se llaman como en el Excel cuando la Inception los nombra ("Ver Fichas", "Limpiar Datos", "Borrar Prioridades", "Eliminar Actividades", "Seguimiento"). La redacción exacta de las etiquetas es de diseño.
   - El % ejecutado se escribe como número de porcentaje (30 se lee 30 %), por convención del juez; en el Excel la celda tiene formato de porcentaje.
5. **Redacción y mecanismos que se definen en el diseño.** El texto de los errores de entrada inválida, de la advertencia por pasar de 100 % y del aviso de máximo de avances; el mecanismo por el que llegan datos inválidos; la forma de las celdas de valoración (lista con nombre y número, o solo número); si la Casa sin orden o vacía muestra las filas 108 a 110 en ceros; cómo se identifican las celdas en la Casa de 50 por 50; y cómo se traslada la fecha sugerida del calendario del Excel (el inicio de la iniciativa para la primera actividad, el día siguiente al fin de la anterior para las demás) a un campo de fecha nativo.
6. **Los siete ítems que la primera versión de esta sección dejó sin cubrir, resueltos por el juez y aprobados por el estudiante**, cada uno con la prueba que lo fija:
   - Equivalente de "Borrar Linea de Tiempo": Mtx conserva el botón; con una iniciativa elegida pide confirmación, y al confirmar vacía el rango de esa iniciativa sin tocar actividades, avances ni otras iniciativas. Lo fija la prueba PI.25.
   - Fechas inválidas que lleguen por datos guardados alterados: el valor se conserva, el error dice dónde está y se acota a la unidad, la actividad o el avance afectado. Lo fija la prueba PI.26.
   - Avances que quedan fuera de las fechas de la actividad: se conservan y se marcan con una advertencia, sin bloquear ni pedir confirmación. Lo fija la prueba PI.27.
   - Iniciativa sin descripción: no cuenta, queda fuera del orden y de F108, y sus valoraciones se conservan. Lo fija la prueba PI.28.
   - Descripciones de solo espacios: no son una descripción, y el texto se conserva tal como se escribió. Lo fija la prueba PI.29.
   - Valor de escala vacío: se rechaza como un valor no numérico, y si llega guardado la Casa queda inválida. Lo fija la prueba PI.30.
   - "−" sobre un renglón vacío: siempre pide confirmación, sin excepción. Lo fija la prueba PI.31.
7. **Lo que sigue sin cubrirse a propósito.** "Borrar Linea de Tiempo" con ninguna iniciativa elegida; un valor de escala inválido que ninguna celda usa; descripciones con tabulaciones o saltos de línea; y la importancia que se teclea inválida (si se rechaza al escribir o se acepta y se marca es de diseño; la prueba PI.13 fija solo la respuesta si llega).
8. **Redacción y mecanismos nuevos que se definen en el diseño.** El texto de los mensajes de fecha inválida del rango, de la marca de error de actividad, de la advertencia de avance fuera de las fechas de la actividad, del error de % inválido y del rechazo de un valor de escala vacío; el mecanismo por el que llegan los datos inválidos de las pruebas PI.26 y PI.30; y la forma de marcar visualmente una actividad o un avance con error.

## Elaboration II — Módulo 4: Priorización de Iniciativas

Objetivo de la fase: definir qué suma Priorización de Iniciativas a la arquitectura de seis componentes ya fijada en Elaboration II del Módulo 1, con escenarios y diagramas, sin escribir código. Las fórmulas, los estados, las reglas de validación y las 31 pruebas PI.1 a PI.31 de la Elaboration I de este módulo no se reinterpretan aquí; los componentes solo las aplican. Lo que esta fase no resuelve se marca [VERIFICAR] y se consolida al final.

Principios de la arquitectura: se mantienen los del Módulo 1. La Vista es el único orquestador, el Validador y el Motor de Cálculo no dependen del navegador, y la fuente de verdad es lo que el usuario ingresó: lo derivado se recalcula cuando hace falta y no se guarda. Con dos precisiones propias de este módulo sobre qué es cada cosa. Primera: lo ingresado y por tanto guardado son las descripciones de objetivos e iniciativas; las fichas, con el texto tal como se escribió; la importancia de cada objetivo; la valoración de cada cruce como nivel (Fuerte, Moderada o Débil, nunca como número); los tres valores de la escala; y, por iniciativa, el rango (fecha inicial y final), las actividades (descripción, responsable, inicio y duración) y los avances (fecha, comentario y % ejecutado). Las fechas se guardan como texto AAAA-MM-DD. Segunda: lo derivado y por tanto no guardado son E4, los pesos, las filas 108 a 110, F108, la suma bruta, la posición, el orden de prioridad y el estado de la Casa; la duración del rango, las columnas y los encabezados de la línea de tiempo, la fecha de fin de cada actividad, las barras y la fila resumen con sus resaltados; y el % acumulado, el % restante y las advertencias. La fecha de fin de una actividad nunca se guarda, igual que en el Excel, donde es una fórmula.

Tres precisiones más sobre cómo se validan y se aíslan los errores. Tercera, dos momentos de validación: el principio del Módulo 1 de guardar cada cambio, sea válido o no, sigue valiendo para los datos que, siendo inválidos, dejan una unidad en un estado "inválida" con el dato conservado (pruebas PI.13, PI.26 y PI.30 parte ii). Pero este módulo agrega un momento anterior para los campos que según las pruebas se rechazan al escribir conservando el valor anterior: el valor de la escala (PI.8 y PI.30 parte i), la duración de una actividad (PI.21) y la fecha y el % de un avance (PI.23). Para ellos la Vista pasa el valor escrito al Validador antes de pedir a la Persistencia que guarde; si el Validador lo rechaza, no se guarda nada, el estado guardado no cambia, y la Vista muestra el mensaje y restituye el valor anterior. Los datos que llegan sin pasar por ese camino (un estado guardado alterado, o recuperado al recargar) se conservan, se validan sobre el estado completo y sus errores se listan. Si la importancia que se teclea inválida se rechaza al escribir o se acepta y se marca es de diseño (la prueba PI.13 fija solo la respuesta si llega) y queda [VERIFICAR] para Construction I. Cuarta, unidades de cálculo independientes: hay tres, la Casa (todo el módulo), el cronograma de la iniciativa elegida y el seguimiento de la actividad elegida. Si una unidad no se puede calcular, las otras siguen funcionando: una Casa "inválida" no impide abrir fichas ni cronogramas, y una iniciativa con el rango inválido no impide mostrar la Casa. Dentro de una unidad el patrón varía: la Casa inválida corta todo su cálculo, como en los Módulos 1 y 2, mientras que en el cronograma y el seguimiento el error se acota a la actividad o al avance afectado (PI.26), parecido a cómo el Módulo 3 acota el error a un componente. Quinta, las fechas se calculan por número de día, sin hora ni zona horaria (decisión e de la Elaboration I). Eso vive en el Motor de Cálculo y en el Validador; la Vista solo las muestra dd/mm/aaaa.

### 1. Componentes del framework

No se repite la tabla de los seis componentes del Módulo 1. Solo se agrega lo que Priorización de Iniciativas suma a cada uno.

| Componente | Qué suma Priorización de Iniciativas |
|---|---|
| Vista | Ningún método nuevo. Reutiliza `renderFormulario`, `renderResultados` y `despacharEvento` con un décimo valor de matriz, `"PI"`. Decisión de esta fase: la Casa (cuadrícula coloreada por nivel con sus pesos y el orden de prioridad), las listas, las fichas, la tabla de actividades y la pantalla de seguimiento son todas parte de la Vista, porque la cuadrícula de la Casa es a la vez entrada y salida y no es un gráfico. Las confirmaciones ("−", "Limpiar Datos", "Borrar Prioridades", "Eliminar Actividades" y "Borrar Linea de Tiempo") también las pide la Vista, antes de llamar a la Persistencia. Preguntas abiertas para Construction I: si conviene seguir llamando "matriz" a ese discriminador cuando este módulo tiene tres pantallas y ninguna matriz NxN (es la misma pregunta que dejó el Módulo 3), y si las tres pantallas necesitan funciones de renderizado propias [VERIFICAR]. |
| Validador | Reutiliza `validarRango` donde aplica, pero este módulo necesita reglas que ningún módulo anterior tenía: fecha real del calendario, rango de hasta 365 días y no invertido, duración entera mayor o igual que 1, importancia finita mayor o igual que 0, nivel de valoración entre los tres, valor de escala finito, y fecha de un avance dentro de las fechas de su actividad. Probablemente necesita métodos nuevos; cuáles y con qué firmas se decide en Construction I [VERIFICAR]. También queda [VERIFICAR] si los mensajes literales del Excel de la prueba PI.17 ("Seleccione una Iniciativa Estratégica", "Por favor determine el rango temporal estimado.", "La Fecha Inicial es Mayor que la Fecha Final" y "Esta plantilla solo permite proyectos de hasta 365 dias de duracion.") los produce el Validador o los produce `calcularCronograma` como estado. |
| Motor de Cálculo | Tres métodos nuevos. `calcularCasa(objetivos, iniciativas, valoraciones, escala)` devuelve un `ResultadoCasa` con el estado de la Casa sobre datos ya válidos (sin orden o completa; la Vista decide vacía y el Validador decide inválida, ver la Construction I de este módulo) y, cuando corresponde, E4, los pesos, las filas 108 a 110, F108, la suma bruta, la posición y el orden; aplica la regla "tiene descripción" (PI.12, PI.28 y PI.29), el desempate (PI.9) y el aviso de la prueba PI.11. `calcularCronograma(rango, actividades)` devuelve un `ResultadoCronograma` con el estado del rango (válido, o el mensaje que corresponde), las columnas y sus encabezados, y por actividad su fecha de fin y las columnas de sus barras (solo las que caen dentro de la línea de tiempo), más la fila resumen con sus resaltados (PI.16 a PI.20, PI.25 y PI.26). `calcularSeguimiento(actividad, avances)` devuelve un `ResultadoSeguimiento` con el % acumulado y el % restante de cada renglón, la advertencia por pasar de 100 % y la marca de cada avance fuera de las fechas de la actividad (PI.22, PI.23, PI.26 y PI.27). Preguntas abiertas para Construction I [VERIFICAR]: quién clasifica los cuatro estados de la Casa (`calcularCasa` por sí mismo, como `calcularRadar` clasifica sus componentes, o el Validador detecta "inválida" y la Vista decide "vacía"); quién deja fuera a los objetivos y las iniciativas sin descripción (la Vista pasa solo los que cuentan, o `calcularCasa` los filtra); la forma exacta de los tres resultados; y quién recorta las barras que caen fuera de la línea de tiempo (`calcularCronograma` o `dibujarCronograma`). |
| Motor de Gráficos | Un método nuevo, `dibujarCronograma(resultado)`. Dibuja la línea de tiempo con sus cuatro encabezados (año, mes, día de la semana en dos letras y número del día), los domingos en rojo, las barras de cada actividad y el resaltado amarillo de la fila resumen (PI.16, PI.18 y PI.19). No dibuja la Casa (decisión de la Vista, arriba) ni el seguimiento. Si el rango no es válido no dibuja nada y la Vista muestra el mensaje. |
| Persistencia | Sin cambios en su interfaz. El estado guardado es bastante más grande que el de los módulos anteriores. Riesgo para Construction I [VERIFICAR]: en el máximo teórico de este módulo (50 iniciativas por 50 actividades por 20 avances son 50 000 avances, además de la Casa de 50 por 50) el almacenamiento local del navegador podría llenarse; queda abierto cuánto ocupa el estado en ese máximo, qué ve el estudiante si guardar falla, y cómo se acomodan los datos y si el formato guardado cambia de versión. También queda abierto si la iniciativa elegida en el cronograma y la actividad abierta en el seguimiento forman parte del estado guardado (la prueba PI.24 no lo exige). |
| Exportador | Sin cambios en su firma. Qué contiene el archivo de este módulo queda abierto en el escenario PI-8, y se resuelve, como en el Módulo 3, en Construction II. |

Consecuencia que debe recogerse en Construction I de este módulo: con `"PI"` el discriminador `matriz` pasa a diez valores (los nueve del Módulo 3 más `"PI"`), por lo que la frase de Construction I sobre las siglas quedará desactualizada y pedirá un commit de sincronización en esa fase, igual que cuando se agregaron `"AE"` y `"RADAR"`.

Relación con las pruebas de Elaboration I de este módulo. Se usa una tabla aparte de la del Módulo 1, porque aquí las pruebas se cruzan contra los cuatro métodos nuevos y no contra componentes completos:

| Prueba | Métodos nuevos que la ejercitan | Otros componentes que la ejercitan |
|---|---|---|
| PI.1 | No interviene | Vista (listas, "+", "−", confirmación y máximos) y Persistencia |
| PI.2 | No interviene | Vista (listas, "+", "−", confirmación y máximos) y Persistencia |
| PI.3 | No interviene | Vista (fichas, texto tal cual y "Limpiar Datos") y Persistencia |
| PI.4 | No interviene | Vista (fichas, texto tal cual y "Limpiar Datos") y Persistencia |
| PI.5 | `calcularCasa` | Vista y Persistencia (descarta lo que dependía) |
| PI.6 | `calcularCasa` | Vista |
| PI.7 | `calcularCasa` | Vista |
| PI.8 | `calcularCasa` | Validador (rechazo de "abc") y Vista |
| PI.9 | `calcularCasa` | Vista |
| PI.10 | `calcularCasa` | Vista (cuadrícula de 50 por 50 usable) |
| PI.11 | `calcularCasa` | Vista (aviso) |
| PI.12 | `calcularCasa` | Vista (aviso) |
| PI.13 | `calcularCasa` (estado "inválida") | Validador y Vista |
| PI.14 | `calcularCasa` | Vista (confirmación) y Persistencia |
| PI.15 | `calcularCasa` (estado "vacía") | Vista |
| PI.16 | `calcularCronograma` y `dibujarCronograma` | Vista |
| PI.17 | `calcularCronograma` | Validador (según se decida) y Vista (mensajes) |
| PI.18 | `calcularCronograma` y `dibujarCronograma` | Vista |
| PI.19 | `calcularCronograma` y `dibujarCronograma` | Vista |
| PI.20 | `calcularCronograma` y `dibujarCronograma` | Validador (duración 0 o 2.5 rechazada), Vista (máximo y "Eliminar Actividades") y Persistencia |
| PI.21 | `calcularCronograma` y `dibujarCronograma` (la duración válida 1 recalcula la fecha de fin y la barra) | Validador (duración inválida) y Vista (seguimiento sin fechas) |
| PI.22 | `calcularSeguimiento` | Vista |
| PI.23 | `calcularSeguimiento` (avance con 0) | Validador (límites y %) y Vista (máximo de 20) |
| PI.24 | `calcularCasa`, `calcularCronograma`, `calcularSeguimiento` y `dibujarCronograma` | Persistencia, Validador y Vista |
| PI.25 | `calcularCronograma` (estado sin rango) | Vista (confirmación) y Persistencia |
| PI.26 | `calcularCronograma` y `calcularSeguimiento` | Validador y Vista |
| PI.27 | `calcularSeguimiento` (marca de avance fuera de fechas) | Validador (límites al escribir) y Vista |
| PI.28 | `calcularCasa` | Vista |
| PI.29 | `calcularCasa` | Vista |
| PI.30 | `calcularCasa` (estado "inválida") | Validador (rechazo) y Vista |
| PI.31 | No interviene | Vista (confirmación) y Persistencia |

### 2. Escenarios (plays)

**Escenario PI-1: flujo principal de la Casa**

El estudiante carga objetivos e iniciativas, escribe las importancias 5, 3 y 2 y valora los cinco cruces de la prueba PI.6. Con cada cambio, la Vista pide a la Persistencia que guarde, pasa los datos al Validador, que no encuentra errores, y a `calcularCasa`, que devuelve el estado "completa", E4 = 10, los pesos, las filas 108 a 110, F108 = 11.40 y el orden Portal autoservicio (47.37 %), Capacitación (28.95 %), Plan de expansión (23.68 %). La Vista muestra la cuadrícula, los pesos y el orden; no interviene el Motor de Gráficos. No hay "Actualizar" ni "Priorizar": cambiar una importancia o un valor de la escala sigue el mismo camino (PI.7 y PI.8).
Componentes: Vista, Persistencia, Validador, Motor de Cálculo.
Este escenario cubre las pruebas PI.1 a PI.4 en lo que tienen de listas y fichas, y PI.6 a PI.10 y PI.24 en parte.

**Escenario PI-2: Casa vacía, sin orden o inválida**

La Casa tiene cuatro estados y los datos escritos siempre se conservan. "Vacía": la Vista indica qué falta y no muestra cuadrícula (PI.15). "Sin orden": E4 = 0 o ninguna valoración; se muestran los pesos si E4 > 0, el aviso "Asigne importancia a algún objetivo y valore al menos un cruce para ver el orden" y ningún error (PI.11 y PI.14). "Inválida": importancia no numérica o negativa, nivel fuera de los tres o valor de escala vacío; la Vista lista los errores por objetivo, por cruce o por nivel y no se muestra nada calculado (PI.13 y PI.30 parte ii). Aquí también entran los objetivos y las iniciativas sin descripción, que no cuentan (PI.12, PI.28 y PI.29). Contraste con el Módulo 1: aquí hay cuatro estados y no el par válido o inválido.
Componentes: Vista, Persistencia, Validador, Motor de Cálculo.
Este escenario cubre las pruebas PI.11 a PI.15 y PI.28 a PI.30. [VERIFICAR] quién clasifica los estados (ver Motor de Cálculo).

**Escenario PI-3: entrada rechazada en el momento**

El estudiante escribe "abc" como valor de Moderada (PI.8), deja vacío el de Fuerte (PI.30), escribe 2.5 como duración (PI.21) o −5 como % ejecutado (PI.23). La Vista pasa el valor escrito al Validador antes de pedir a la Persistencia que guarde; el Validador lo rechaza; la Vista muestra el mensaje y restituye el valor anterior. No se guarda nada y no se invoca el Motor de Cálculo. Es el contraste con el principio del Módulo 1 de guardar cada cambio sea válido o no. Cancelar la entrada del valor de la escala no muestra mensaje (PI.30).
Componentes: Vista, Validador.
Este escenario cubre las pruebas PI.8 parte iv, PI.21, PI.23 y PI.30 parte i.

**Escenario PI-4: cronograma de una iniciativa**

El estudiante elige la iniciativa 1 en el selector (lista las iniciativas con descripción, en orden de número, J1), escribe el rango del 28/12/2026 al 10/01/2027 y agrega las actividades de la prueba PI.18. La Vista guarda, pasa los datos al Validador y a `calcularCronograma`, que devuelve 14 columnas con sus encabezados y, por actividad, la fecha de fin y las columnas de las barras: Diseño del 28/12/2026 al 30/12/2026 (columnas 1 a 3), Desarrollo del 31/12/2026 al 04/01/2027 (columnas 4 a 8) y Pruebas del 08/01/2027 al 13/01/2027 (barras en las columnas 12 a 14, porque lo demás cae fuera). La fila resumen muestra 28/12/2026 y 13/01/2027, y el segundo se resalta. `dibujarCronograma` pinta todo eso. Cambiar el rango o una actividad repite el mismo camino; "Crear Línea de Tiempo" no es un paso manual.
Componentes: Vista, Persistencia, Validador, Motor de Cálculo, Motor de Gráficos.
Este escenario cubre las pruebas PI.16 y PI.18 a PI.20, y PI.21 en lo que tiene de fecha de fin y barra.

**Escenario PI-5: rango o fechas no válidos**

Con ninguna iniciativa elegida, rango incompleto, invertido, de más de 365 días (PI.17) o con una fecha guardada que no es un día real (PI.26 casos a, b y c), no se dibuja la línea de tiempo y la Vista muestra el mensaje que corresponde en su lugar; el Motor de Gráficos no dibuja nada. Las actividades, las fechas y los avances escritos no se pierden. Una actividad con inicio o duración inválidos se marca con error, sin fecha de fin ni barra, la fila resumen la ignora y las demás siguen normales (PI.26 casos d y e). Es la diferencia con el Módulo 1: el error se acota a la unidad o a la actividad afectada y no corta todo el módulo.
Componentes: Vista, Persistencia, Validador, Motor de Cálculo.
Este escenario cubre las pruebas PI.17 y PI.26. [VERIFICAR] quién produce los mensajes literales (ver Validador).

**Escenario PI-6: seguimiento de una actividad**

El estudiante pulsa "Seguimiento" en la actividad 2. La Vista consulta al Validador si la actividad tiene inicio y fecha de fin; si no, muestra "Defina la Fecha de Inicio y/o la Fecha Final" y no abre la pantalla (PI.21 y PI.26 caso d). Si la tiene, abre la pantalla con la iniciativa, la actividad y sus fechas. Cada avance que el estudiante escribe pasa por el Validador (fecha dentro de las fechas de la actividad y % válido; si no, ocurre el escenario PI-3), se guarda, y `calcularSeguimiento` devuelve el % acumulado y el % restante de cada renglón: 30.00 %, 75.00 % y 100.00 % con 70.00 %, 25.00 % y 0.00 % en el caso A de la prueba PI.22. Con 60 y 70 el acumulado es 130.00 % y el restante −30.00 %, con una advertencia visible y sin bloquear (caso C). Si el estudiante cambia después las fechas de la actividad, los avances que quedan fuera se marcan y se conservan (PI.27). No interviene el Motor de Gráficos.
Componentes: Vista, Persistencia, Validador, Motor de Cálculo.
Este escenario cubre las pruebas PI.21 a PI.23, PI.26 y PI.27.

**Escenario PI-7: acción que descarta datos, con confirmación**

Las acciones son "−" (siempre, incluso sobre un renglón vacío, PI.31), "Limpiar Datos", "Borrar Prioridades", "Eliminar Actividades" y "Borrar Linea de Tiempo" (PI.25). La Vista pide la confirmación; si se cancela no cambia nada; si se confirma, la Vista pide a la Persistencia que guarde el estado ya reducido (quitar una iniciativa descarta también sus valoraciones, su ficha, su rango, sus actividades y sus avances, PI.5), pasa el estado al Validador y recalcula la unidad afectada. Ejemplo del caso A de la prueba PI.5: al quitar la iniciativa 3, E4 sigue en 10, F108 = 8.10 y el orden es Portal autoservicio (66.67 %), Plan de expansión (33.33 %). Si la acción afecta el cronograma, como "Borrar Linea de Tiempo", el resultado es el estado del escenario PI-5 con rango vacío y el Motor de Gráficos no dibuja la línea de tiempo.
Componentes: Vista, Persistencia, Validador, Motor de Cálculo.
Este escenario cubre las pruebas PI.1, PI.3, PI.4, PI.5, PI.14, PI.20 y PI.23 en lo que tienen de confirmación, y PI.25 y PI.31.

**Escenario PI-8: exportación a Excel**

Con el módulo en cualquier estado, el usuario pulsa "Exportar". La invalidez de este módulo es por unidad y no del módulo entero, así que la Vista muestra los errores de las unidades inválidas y llama igual al Exportador, que escribe el estado real de cada unidad. Qué contiene el archivo queda abierto [VERIFICAR] para Construction II: qué hojas (listas y fichas, la Casa con sus resultados y el orden, un cronograma y un seguimiento por iniciativa y actividad), si se exporta el cronograma de todas las iniciativas o solo el de la elegida, y qué se escribe para una Casa vacía o inválida. Como referencia, el Módulo 3 exporta dos hojas, "Datos" y "Resultados".
Componentes: Vista, Validador, Motor de Cálculo, Exportador.
Este escenario cubre las pruebas: ninguna propia. No hay prueba de aceptación propia del Exportador, igual que en los módulos anteriores.

**Escenario PI-9: recuperación tras recargar**

El estudiante recarga la página con el estado de la prueba PI.24 ya guardado. La Vista pide el estado a la Persistencia, vuelve a llenar listas, fichas, importancias, valoraciones, escala, rango, actividades y avances, y el Validador los revisa. `calcularCasa`, `calcularCronograma` y `calcularSeguimiento` recalculan los mismos resultados de las pruebas PI.6, PI.18 y PI.22, y `dibujarCronograma` vuelve a dibujar la línea de tiempo. Las fechas no cambian de día con ninguna zona horaria. Los datos inválidos de la prueba PI.13 se conservan. Si el almacenamiento está vacío, corrupto o inaccesible, la Persistencia devuelve un estado vacío y la Vista muestra el módulo en blanco. Aplica a este módulo el mismo punto abierto del Módulo 1 (aviso al descartar un estado corrupto).
Componentes: Vista, Persistencia, Validador, Motor de Cálculo, Motor de Gráficos.
Este escenario cubre las pruebas: la PI.24.

Cobertura de componentes por escenario:

| Componente | PI-1 | PI-2 | PI-3 | PI-4 | PI-5 | PI-6 | PI-7 | PI-8 | PI-9 |
|---|---|---|---|---|---|---|---|---|---|
| Vista | sí | sí | sí | sí | sí | sí | sí | sí | sí |
| Validador | sí | sí | sí | sí | sí | sí | sí | sí | sí |
| Motor de Cálculo | sí | sí | no | sí | sí | sí | sí | sí | sí |
| Motor de Gráficos | no | no | no | sí | no | no | no | no | sí |
| Persistencia | sí | sí | no | sí | sí | sí | sí | no | sí |
| Exportador | no | no | no | no | no | no | no | sí | no |

### 3. Diagramas

**Diagrama de clases**

No se crea un diagrama nuevo. Se editó el `classDiagram` de la Elaboration II del Módulo 1 (arriba, en este documento) para agregar `+calcularCasa(objetivos, iniciativas, valoraciones, escala) ResultadoCasa`, `+calcularCronograma(rango, actividades) ResultadoCronograma` y `+calcularSeguimiento(actividad, avances) ResultadoSeguimiento` a `MotorCalculo`, y `+dibujarCronograma(resultado)` a `MotorGraficos`. En la Construction I de este módulo se agregó además `+validarEntrada(campo, valor, contexto) ResultadoEntrada` a `Validador`. Las demás clases y relaciones no cambian.

**Diagrama de secuencia del escenario PI-1: flujo principal de la Casa**

```mermaid
sequenceDiagram
    autonumber
    actor U as Usuario
    participant V as Vista
    participant P as Persistencia
    participant VA as Validador
    participant MC as Motor de Cálculo
    U->>V: valora cruces y escribe importancias
    V->>P: guardar(estado)
    V->>VA: validar(PI, datos)
    VA-->>V: datos válidos
    V->>MC: calcularCasa(objetivos, iniciativas, valoraciones, escala)
    MC-->>V: estado completa, pesos, filas 108 a 110 y orden
    V-->>U: muestra la cuadrícula, los pesos y el orden
```

El Motor de Gráficos no interviene: la Casa es parte de la Vista.

**Diagrama de secuencia del escenario PI-3: entrada rechazada en el momento**

```mermaid
sequenceDiagram
    autonumber
    actor U as Usuario
    participant V as Vista
    participant VA as Validador
    U->>V: escribe un valor que no es válido
    V->>VA: validarEntrada(campo, valor, contexto)
    VA-->>V: rechazado, con el motivo
    V-->>U: muestra el mensaje y restituye el valor anterior
```

La Persistencia no se llama: no se guarda nada y el estado guardado no cambia. Tampoco se llama al Motor de Cálculo.

**Diagrama de secuencia del escenario PI-4: cronograma de una iniciativa**

```mermaid
sequenceDiagram
    autonumber
    actor U as Usuario
    participant V as Vista
    participant P as Persistencia
    participant VA as Validador
    participant MC as Motor de Cálculo
    participant MG as Motor de Gráficos
    U->>V: elige la iniciativa, escribe el rango y las actividades
    V->>P: guardar(estado)
    V->>VA: validar(PI, datos)
    VA-->>V: datos válidos
    V->>MC: calcularCronograma(rango, actividades)
    MC-->>V: columnas, fines y barras por actividad y fila resumen
    V->>MG: dibujarCronograma(resultado)
    MG-->>V: línea de tiempo con barras
    V-->>U: muestra el cronograma
```

**Diagrama de secuencia del escenario PI-6: seguimiento de una actividad**

```mermaid
sequenceDiagram
    autonumber
    actor U as Usuario
    participant V as Vista
    participant P as Persistencia
    participant VA as Validador
    participant MC as Motor de Cálculo
    U->>V: pulsa Seguimiento en una actividad
    V->>VA: validar(PI, fechas de la actividad)
    alt la actividad tiene inicio y fin
        VA-->>V: datos válidos
        V-->>U: abre la pantalla de seguimiento
        U->>V: escribe un avance
        V->>VA: validarEntrada(campo, valor, contexto)
        VA-->>V: avance válido
        V->>P: guardar(estado)
        V->>MC: calcularSeguimiento(actividad, avances)
        MC-->>V: acumulado, restante y advertencias
        V-->>U: muestra los renglones
    else falta inicio o fin
        V-->>U: muestra el aviso Defina la Fecha de Inicio y/o la Fecha Final
    end
```

**Diagrama de secuencia del escenario PI-7: acción que descarta datos, con confirmación**

```mermaid
sequenceDiagram
    autonumber
    actor U as Usuario
    participant V as Vista
    participant P as Persistencia
    participant VA as Validador
    participant MC as Motor de Cálculo
    U->>V: pulsa una acción que descarta datos
    V-->>U: pide confirmación
    alt confirma
        U->>V: confirma
        V->>P: guardar(estado reducido)
        V->>VA: validar(PI, datos)
        VA-->>V: resultado
        V->>MC: recalcula la unidad afectada
        MC-->>V: resultado
        V-->>U: muestra el estado nuevo
    else cancela
        U->>V: cancela
        V-->>U: no cambia nada
    end
```

Los escenarios PI-2, PI-5, PI-8 y PI-9 no tienen diagrama propio. PI-2 sigue la misma secuencia de PI-1 y solo cambia lo que el Motor de Cálculo devuelve (el estado de la Casa) y lo que muestra la Vista. PI-5 sigue la secuencia de PI-4 con otro resultado de `calcularCronograma` (rango no válido o actividad con error) y sin llamar al Motor de Gráficos. PI-8 sigue la misma secuencia del escenario 4 del Módulo 1 y del escenario RE-4 del Módulo 3, con el valor de matriz `"PI"`. PI-9 sigue la misma secuencia del escenario 5 del Módulo 1 y del escenario RE-5 del Módulo 3, con las llamadas `calcularCasa`, `calcularCronograma`, `calcularSeguimiento` y `dibujarCronograma`.

### Puntos nuevos marcados [VERIFICAR] en esta fase

1. Discriminador `matriz`: si se sigue llamando así con el décimo valor `"PI"` o se generaliza el nombre del campo, y si las tres pantallas necesitan funciones de renderizado propias. Se decide en Construction I, junto con la sincronización de la frase de las siglas.
2. Validador: métodos nuevos y firmas, y quién produce los mensajes literales de la prueba PI.17 (el Validador o `calcularCronograma` como estado). Se decide en Construction I.
3. Quién clasifica los cuatro estados de la Casa (vacía, sin orden, inválida y completa) y quién deja fuera a los objetivos y las iniciativas sin descripción. Se decide en Construction I.
4. Forma de `ResultadoCasa`, `ResultadoCronograma` y `ResultadoSeguimiento`, y quién recorta las barras que caen fuera de la línea de tiempo (`calcularCronograma` o `dibujarCronograma`). Se decide en Construction I.
5. Importancia tecleada inválida: rechazo al escribir o aceptación con marca (la prueba PI.13 fija solo la respuesta si llega). Se decide en Construction I.
6. Estado guardado: organización de los datos, versión del formato, capacidad en el máximo teórico y qué ve el estudiante si guardar falla. Se decide en Construction I.
7. Si la iniciativa elegida en el cronograma y la actividad abierta en el seguimiento forman parte del estado guardado. Se decide en Construction I.
8. Contenido del Excel exportado: hojas, cronogramas de todas las iniciativas o solo el de la elegida, y qué se escribe para una Casa vacía o inválida (escenario PI-8). Se decide en Construction II.
9. Redacción de los mensajes y avisos, y aspecto de la cuadrícula de 50 por 50, ya abiertos en la Elaboration I de este módulo (puntos 5 y 8 de "Puntos de esta fase"). Se deciden en el diseño.
10. Siguen abiertos los once puntos para el profesor de la Inception de este módulo y los puntos 12 a 15 de la Elaboration I.
11. El punto abierto de recuperación de sesión del Módulo 1 (aviso al descartar un estado corrupto) aplica también a este módulo.

## Construction I — Módulo 4: Priorización de Iniciativas

Objetivo de la fase: resolver las preguntas que Elaboration II de este módulo dejó abiertas para Construction I, y dejar el esqueleto del proyecto extendido con los stubs de Priorización de Iniciativas, sin comportamiento real. Los cuerpos de los métodos están vacíos o llevan un comentario de marcador de posición. Ninguna lógica de cálculo, validación, graficado ni renderizado se implementa en esta fase, y esta fase no toca `index.html` ni la carpeta `tests`: el esqueleto sigue viviendo dentro de este documento.

### 1. Decisiones de arquitectura

El stack no cambia: archivo único `index.html`, HTML, CSS y JavaScript sin framework ni backend, SVG para los gráficos, SheetJS embebido y localStorage. Se aplica tal cual a este módulo.

Las preguntas abiertas se resuelven con decisiones del juez, aprobadas por el estudiante (dueño del proyecto). Cada fila corresponde a uno de los puntos 1 a 9 de la lista final de [VERIFICAR] de la Elaboration II de este módulo:

| Pregunta abierta en Elaboration II | Decisión |
|---|---|
| D1. ¿Se sigue llamando `matriz` al discriminador, con un décimo valor, o se generaliza el nombre? ¿Las tres pantallas necesitan funciones de renderizado propias? | Se mantiene el nombre, con un valor nuevo, `"PI"`. Renombrarlo tocaría los usos del campo en los nueve módulos y en las pruebas sin beneficio para el usuario, y el campo ya funciona como discriminador de tipo, igual que con Radar. Una sola sección `<section id="matriz-pi" class="matriz" data-matriz="PI" hidden>` con los cuatro contenedores de siempre (`formulario`, `errores`, `resultados` y `grafico`) y un botón en la barra de navegación. Dentro, tres vistas (Casa, Cronograma y Seguimiento), cada una con su función de renderizado propia, porque el renderizado genérico supone un formulario y un resultado por matriz. Por la misma razón `evaluarMatriz` no sirve tal cual: PI lleva su propio evaluador, `evaluarPI`, que devuelve tres evaluaciones independientes (la Casa, el cronograma de la iniciativa elegida y el seguimiento de la actividad elegida), como pide la precisión Cuarta de la Elaboration II. Radar ya hizo un cambio puntual del flujo genérico por la misma razón. Con `"PI"` el discriminador tiene diez valores. |
| D2. ¿Qué métodos nuevos y firmas necesita el Validador, y quién produce los mensajes literales de la prueba PI.17 (el Validador o `calcularCronograma` como estado)? | Dos momentos, dos puertas. Momento de la entrada: un método público nuevo, `validarEntrada(campo, valor, contexto)`, que devuelve un `ResultadoEntrada` con la forma `{ valido, mensaje }`. Cubre los campos que se rechazan al escribir conservando el valor anterior: el valor de la escala, la duración de una actividad, la fecha de un avance y el % ejecutado de un avance (pruebas PI.8, PI.21, PI.23 y PI.30 parte i). El parámetro `campo` toma uno de estos valores: `"escala"`, `"duracion"`, `"fechaAvance"` y `"porcentajeAvance"`. El `contexto` lleva lo que la regla necesita (para `fechaAvance`, el inicio y el fin de la actividad). Las reglas de cada campo son las de esas pruebas y no se reescriben aquí. Momento del estado guardado: un caso `'PI'` en `validar`, con tres auxiliares privadas, `erroresCasa`, `erroresCronograma` y `erroresSeguimiento`, al estilo de `erroresRadar`. `validar('PI', datos)` devuelve `{ valido, errores, detalle }` (forma abajo). Mensajes literales de la prueba PI.17: el Validador produce el texto de lo que es inválido ("La Fecha Inicial es Mayor que la Fecha Final", el límite de 365 días y la fecha que no existe en el calendario). Lo que es ausencia no es error: `calcularCronograma` devuelve el estado `"sinRango"` y la Vista muestra "Por favor determine el rango temporal estimado.". "Seleccione una Iniciativa Estratégica" es un estado de pantalla y le corresponde a la Vista. |
| D3. ¿Quién clasifica los cuatro estados de la Casa (vacía, sin orden, inválida y completa) y quién deja fuera a los objetivos y a las iniciativas sin descripción? | Reparto igual al del flujo genérico y al de Radar. La Vista (dentro de `evaluarPI`) decide "vacía" antes de validar (prueba PI.15: ningún objetivo o ninguna iniciativa con descripción). El Validador decide "inválida" (importancia no numérica o negativa, nivel fuera de los tres, valor de escala vacío; pruebas PI.13 y PI.30 parte ii); si la Casa es inválida, la Vista no llama a `calcularCasa`. `calcularCasa` solo distingue `"sinOrden"` de `"completa"`, sobre datos ya válidos. Esto afina una frase de la Elaboration II que le atribuía los cuatro estados a `calcularCasa`; esa frase estaba marcada [VERIFICAR] precisamente para esto. La regla "tiene descripción" (texto con algo más que espacios, conservado tal como se escribió; pruebas PI.12, PI.28 y PI.29) la aplica `calcularCasa`, que recibe todos los objetivos y todas las iniciativas con su orden original, y no la Vista filtrando antes: así la regla se prueba en el Motor, y los errores y el orden conservan los números que ve el estudiante. El predicado se define una sola vez, como ayudante compartido, `tieneDescripcion(texto)` (función suelta, como `esVacio`), y el Validador lo usa para no validar lo que no cuenta: una importancia inválida en un objetivo sin descripción no es error, porque ese objetivo no cuenta (ninguna prueba lo fija; queda como [VERIFICAR] menor de la fase). |
| D4. ¿Cuál es la forma de `ResultadoCasa`, `ResultadoCronograma` y `ResultadoSeguimiento`, y quién recorta las barras que caen fuera de la línea de tiempo? | Datos planos, sin texto ni decisiones para quien dibuja, como `ResultadoRadar`, y sin redondear (los dos decimales de las pruebas son la forma de mostrar). Las formas están debajo. El recorte de las barras que caen fuera de la línea de tiempo lo hace `calcularCronograma`, no `dibujarCronograma`: es aritmética de intervalos sobre números de día, se prueba sin dibujar nada (las pruebas PI.18 y PI.19 fijan columnas exactas) y `dibujarCronograma` solo pinta lo que recibe, igual que `dibujarRadar` solo recorre su arreglo. Las firmas de Elaboration II de `calcularCasa`, `calcularCronograma` y `calcularSeguimiento` no cambian. A diferencia de `calcularRadar`, no reciben una lista de errores: deciden por sí mismos qué actividad o qué avance no se puede calcular usando los mismos ayudantes puros que el Validador, definidos una sola vez como funciones sueltas: `aDiaNumero(texto)` (convierte AAAA-MM-DD en número de día, o devuelve null si la fecha no existe en el calendario), `esDuracionValida(valor)` (entero mayor o igual que 1) y `esPorcentajeValido(valor)` (número finito mayor o igual que 0; el blanco no es inválido, cuenta como 0, decisión c de la Elaboration I). Así el Validador y el Motor no pueden discrepar. El Motor devuelve estados (códigos), nunca texto. |
| D5. Importancia tecleada inválida: ¿se rechaza al escribir o se acepta con marca? | Se acepta y se marca, no se rechaza al escribir: la importancia se guarda tal como se teclea y, si es inválida, la Casa queda "inválida" con un error por objetivo (prueba PI.13). Razones: es el único camino por el que un usuario normal produce una Casa inválida (las valoraciones se eligen de una lista de tres niveles y el valor vacío de la escala ya se rechaza al escribir), y así la prueba PI.13 se puede ejercitar a mano, como RE.10 en el Módulo 3. Es una diferencia deliberada con el Excel, cuya columna de importancias tiene una regla de validación que rechaza al escribir (decimal mayor o igual que 0); se registra aquí y no se agrega a la lista de puntos para el profesor. El campo de importancia es de texto (`type="text"`, como en Radar) y no numérico del navegador, porque un campo numérico no deja llegar "mucha", que es justo el caso de la prueba PI.13. Los otros cuatro campos (escala, duración, fecha y % de avance) se rechazan al escribir, validados al confirmar el campo (evento `change`) y no tecla por tecla, para no rechazar "2." camino a "2.5". |
| D6. Estado guardado: ¿cómo se organizan los datos, cambia la versión del formato, qué capacidad hay en el máximo teórico y qué pasa si guardar falla? | Misma clave (`mtx.estado`) y misma versión 1: `Persistencia.cargar()` ya completa con vacío lo que falta de un módulo nuevo (así se hizo con AE y con Radar), y subir la versión haría que `esEstadoValido` descartara los datos de los nueve módulos de todos los estudiantes. La forma de `datos.PI` está debajo. Una función `piValido`, como `radarValido`, revisa solo la forma (listas y tipos) y no los rangos, para que los valores inválidos se conserven (pruebas PI.13 y PI.24); si el módulo guardado no tiene forma válida, `cargar` lo reemplaza por `piVacio()`. Capacidad: el máximo teórico (50 iniciativas por 50 actividades por 20 avances, comentarios vacíos) mide unos 3,4 millones de caracteres de JSON, es decir entre 3,3 y 6,5 MiB según el navegador cuente uno o dos bytes por carácter, contra un límite de unos 5 MiB; con comentarios de unos 30 caracteres sube a unos 5 millones de caracteres. No se reestructura para ese máximo; su medición real en el navegador queda como prueba de Construction III [VERIFICAR]. Fallo al guardar: hoy `Persistencia.guardar` devuelve false si falla y la Vista lo ignora. Se agrega un aviso de una línea (redacción provisional: "No se pudo guardar; exporte sus datos antes de cerrar") en una ruta de guardado compartida, `guardarEstado(estado)`, que reemplaza las llamadas directas a `Persistencia.guardar` desde la Vista. Esto toca código de los otros nueve módulos, así que se implementa en Construction II con su propia prueba; en esta fase solo se registra la decisión y se agrega el stub. |
| D7. ¿La iniciativa elegida en el cronograma y la actividad abierta en el seguimiento forman parte del estado guardado? | Se guarda la iniciativa elegida en el cronograma y no la actividad abierta del seguimiento. Ninguna de las dos es un dato ingresado, pero `matrizActiva` ya es precedente de guardar a dónde volver, y el estudiante recupera su trabajo al recargar. La actividad abierta no se guarda: reabrir el seguimiento es un clic desde el cronograma, y guardar menos reduce los casos de índice viejo después de quitar algo con "−". Se guarda como índice (empezando en 0) o `null` en `datos.PI.iniciativaElegida`. Al cargar, `cargar` lo normaliza a `null` si no apunta a una iniciativa con descripción, sin descartar el resto del módulo. |
| ¿Qué contiene el archivo exportado (escenario PI-8)? | No se resuelve en esta fase: sigue abierto para Construction II. |
| Redacción de los mensajes y avisos, y aspecto de la cuadrícula de 50 por 50 | No se resuelven aquí: se deciden en el diseño de Construction II. |

**Forma de `ResultadoCasa`.** Solo existe cuando la Casa no es "vacía" ni "inválida" (ver D3). Describe todos los objetivos y todas las iniciativas en el orden de su lista, y es un objeto con estos campos:

```text
{
  estado: "sinOrden" | "completa",
  e4: número,                 suma de las importancias de los objetivos que cuentan
  pesos: [...],               uno por objetivo, en el orden de la lista, como fracción de 0 a 1; null si el objetivo no cuenta o si e4 es 0
  f108: número,
  iniciativas: [...],         una por iniciativa, en el orden de la lista; null si la iniciativa no cuenta;
                              si cuenta: { fila108, fila109, fila110, sumaBruta, posicion }, con fila109 como fracción de 0 a 1
  orden: [...] | null,        números de iniciativa (empezando en 1) de la posición 1 en adelante; null si estado es "sinOrden"
  aviso: true | false         true cuando estado es "sinOrden" (la Vista muestra el aviso de la prueba PI.11)
}
```

Ejemplo con el caso de la prueba PI.6. El Motor no redondea; las fracciones del ejemplo están a cuatro decimales solo para ser legibles:

```text
{
  estado: "completa",
  e4: 10,
  pesos: [0.5, 0.3, 0.2],
  f108: 11.4,
  iniciativas: [
    { fila108: 2.7, fila109: 0.2368, fila110: 9, sumaBruta: 27, posicion: 3 },   // Plan de expansión
    { fila108: 5.4, fila109: 0.4737, fila110: 9, sumaBruta: 54, posicion: 1 },   // Portal autoservicio
    { fila108: 3.3, fila109: 0.2895, fila110: 9, sumaBruta: 33, posicion: 2 }    // Capacitación
  ],
  orden: [2, 3, 1],           // Portal autoservicio, Capacitación, Plan de expansión
  aviso: false
}
```

La fila 110 de una iniciativa sin valoraciones que cuenten no la fija la prueba PI.12 [VERIFICAR]. Se asume que vale 0, como en el Excel cuando la columna no tiene ninguna valoración.

**Forma de `ResultadoCronograma`.** Describe el cronograma de la iniciativa elegida:

```text
{
  estadoRango: "valido" | "sinRango" | "fechaInicialInvalida" | "fechaFinalInvalida" | "invertido" | "excede365",
  columnas: [...],            vacío si estadoRango no es "valido"; una por día: { fecha: "AAAA-MM-DD", anio, mes, diaSemana, dia, domingo }
  actividades: [...],         una por actividad, en el orden de la lista, calculadas aunque el rango sea inválido:
                              { estado: "completa" | "incompleta" | "invalida", fin: "AAAA-MM-DD" | null, barra: { desde, hasta } | null }
  resumen: { inicio, fin, inicioResaltado, finResaltado }     fechas AAAA-MM-DD o null; los resaltados son false si el rango no es "valido"
}
```

Reglas que acompañan a esa forma:

- **Estados de una actividad.** "completa" requiere inicio válido y duración válida (fin = inicio + duración − 1). "incompleta" es falta de inicio o de duración, sin error, con fin null y sin barra. "invalida" es un inicio o una duración presentes pero no válidos, con fin null y sin barra. La fila resumen ignora las "invalida" igual que ya ignora las incompletas, y las demás actividades siguen normales (prueba PI.26).
- **Barra.** Usa números de columna que empiezan en 1, como las pruebas, y ya viene recortada a la línea de tiempo; es null si no cae ninguna columna. El `fin` se conserva aunque la barra se recorte (prueba PI.18, actividad 3).
- **Fila resumen.** `resumen.inicio` es el inicio más temprano y `resumen.fin` el fin más tardío entre las actividades "completa".

Ejemplo con los casos de las pruebas PI.16, PI.18 y PI.19 (rango del 28/12/2026 al 10/01/2027, 14 columnas, tres actividades). Las fechas del ejemplo se anotan también como dd/mm/aaaa:

```text
{
  estadoRango: "valido",
  columnas: [
    { fecha: "2026-12-28", anio: 2026, mes: 12, diaSemana: "LU", dia: 28, domingo: false },   // 28/12/2026
    { fecha: "2026-12-29", anio: 2026, mes: 12, diaSemana: "MA", dia: 29, domingo: false },   // 29/12/2026
    { fecha: "2026-12-30", anio: 2026, mes: 12, diaSemana: "MI", dia: 30, domingo: false },   // 30/12/2026
    ...                                                                                       // 14 columnas en total
  ],
  actividades: [
    { estado: "completa", fin: "2026-12-30", barra: { desde: 1, hasta: 3 } },     // Diseño: fin 30/12/2026
    { estado: "completa", fin: "2027-01-04", barra: { desde: 4, hasta: 8 } },     // Desarrollo: fin 04/01/2027
    { estado: "completa", fin: "2027-01-13", barra: { desde: 12, hasta: 14 } }    // Pruebas: fin 13/01/2027, recortada a la línea de tiempo
  ],
  resumen: { inicio: "2026-12-28", fin: "2027-01-13", inicioResaltado: false, finResaltado: true }   // 28/12/2026 y 13/01/2027
}
```

**Forma de `ResultadoSeguimiento`.** Describe el seguimiento de la actividad abierta. Los porcentajes están en puntos porcentuales (30 es 30 %), porque así se escriben (convención de la Elaboration I):

```text
{
  estado: "ok" | "invalido" | "sinFechas",
  renglones: [...]            uno por avance, en el orden de la lista: { acumulado, restante, pasaDe100, fueraDeFechas, fechaInvalida }
}
```

Reglas que acompañan a esa forma:

- **Estados.** "sinFechas" cuando la actividad no tiene inicio y fin calculables (la Vista no abre el seguimiento, pruebas PI.21 y PI.26). "invalido" cuando algún % ejecutado de la actividad no es válido: ningún acumulado ni restante se calcula, y son null en todos los renglones. "ok" en los demás casos.
- **Acumulado y restante.** `acumulado` es la suma de los % ejecutados desde el primer renglón hasta este, en el orden de los renglones (el blanco cuenta 0, decisión c de la Elaboration I). `restante` es 100 menos `acumulado`, que puede ser negativo (prueba PI.22, caso C). `pasaDe100` es true en los renglones cuyo acumulado supera 100.
- **Marcas de fecha.** `fueraDeFechas` es true en un avance con fecha válida fuera de las fechas de su actividad (prueba PI.27); `fechaInvalida` es true en un avance con fecha que no existe en el calendario (prueba PI.26). Esos avances no alteran el acumulado, porque las fechas no entran en la suma.

Ejemplo con el caso A de la prueba PI.22 (actividad 2 "Desarrollo", del 31/12/2026 al 04/01/2027, con avances el 01/01/2027, el 02/01/2027 y el 04/01/2027):

```text
{
  estado: "ok",
  renglones: [
    { acumulado: 30,  restante: 70, pasaDe100: false, fueraDeFechas: false, fechaInvalida: false },   // 01/01/2027
    { acumulado: 75,  restante: 25, pasaDe100: false, fueraDeFechas: false, fechaInvalida: false },   // 02/01/2027
    { acumulado: 100, restante: 0,  pasaDe100: false, fueraDeFechas: false, fechaInvalida: false }    // 04/01/2027
  ]
}
```

**Forma de `ResultadoEntrada` y de lo que devuelve `validar('PI', datos)`.** `validarEntrada(campo, valor, contexto)` devuelve un `ResultadoEntrada`:

```text
{ valido: true | false, mensaje: texto | null }       mensaje es null cuando valido es true
```

`validar('PI', datos)` devuelve `{ valido, errores, detalle }`. `errores` son los mensajes (como en las demás matrices) y `detalle` es un arreglo paralelo, una entrada por mensaje, con la forma `{ unidad, objetivo, iniciativa, actividad, avance }`, donde `unidad` es `"casa"`, `"cronograma"` o `"seguimiento"` y los demás campos son la posición en su lista, empezando en 0, o `null` si no aplican. Así un error de una unidad no contamina a las otras. Ejemplo con el caso (g) de la prueba PI.26 (el % ejecutado del renglón 2 de la actividad 2 de la iniciativa 1 es el texto "abc"); el texto del mensaje es de diseño:

```text
{
  valido: false,
  errores: ["<mensaje de diseño>"],
  detalle: [ { unidad: "seguimiento", objetivo: null, iniciativa: 0, actividad: 1, avance: 1 } ]
}
```

**Forma de `estado.datos.PI`.** Es una clave nueva, junto a las otras nueve:

```text
{
  objetivos: [...],           { descripcion, ficha, importancia }
  iniciativas: [...],         { descripcion, ficha, rango: { inicial, final }, actividades: [...] }
                              cada actividad: { descripcion, responsable, inicio, duracion, avances: [...] }
                              cada avance: { fecha, comentario, porcentaje }
  valoraciones: [[...]],      valoraciones[i][j] es el cruce del objetivo i con la iniciativa j: "fuerte" | "moderada" | "debil" | null (el nivel, nunca un número)
  escala: { fuerte, moderada, debil },
  iniciativaElegida: null | índice
}
```

Ejemplo con el estado de la prueba PI.6 (tres objetivos con importancias 5, 3 y 2, tres iniciativas, los cinco cruces valorados y el resto null; las fichas, el rango y las actividades se omiten con "..." porque no aportan):

```text
{
  objetivos: [
    { descripcion: "Reducir tiempo de atención", ficha: ..., importancia: 5 },
    { descripcion: "Ampliar cobertura",          ficha: ..., importancia: 3 },
    { descripcion: "Mejorar clima laboral",      ficha: ..., importancia: 2 }
  ],
  iniciativas: [
    { descripcion: "Plan de expansión",   ficha: ..., rango: ..., actividades: [] },
    { descripcion: "Portal autoservicio", ficha: ..., rango: ..., actividades: [] },
    { descripcion: "Capacitación",        ficha: ..., rango: ..., actividades: [] }
  ],
  valoraciones: [
    [null,     "fuerte", "debil"],     // O1: con I2 Fuerte, con I3 Débil
    ["fuerte", "debil",  null],        // O2: con I1 Fuerte, con I2 Débil
    [null,     null,     "fuerte"]     // O3: con I3 Fuerte
  ],
  escala: { fuerte: 9, moderada: 5, debil: 3 },
  iniciativaElegida: null
}
```

Reglas que acompañan a esa forma:

- **Fechas y textos.** Las fechas son texto AAAA-MM-DD, vacías como "". Las descripciones y las fichas son el texto tal como se escribió. La importancia, la duración, el porcentaje y los valores de la escala son número o texto, tal como llegan del campo, y el Validador y el Motor aceptan los dos (como en Radar).
- **Anidación.** Las actividades y los avances van anidados en su iniciativa y en su actividad, de modo que quitar una iniciativa o una actividad se lleva lo que dependía de ella sin lógica extra (prueba PI.5).
- **Valoraciones.** `valoraciones` tiene una fila por objetivo y cada fila una posición por iniciativa; `piValido` comprueba esas longitudes, y quitar un objetivo o una iniciativa quita también su fila o su posición.
- **Estado limpio.** El estado limpio (prueba PI.1) tiene cero objetivos, cero iniciativas, `valoraciones` vacío, `escala` en sus valores por defecto (fuerte 9, moderada 5, débil 3) e `iniciativaElegida` null.
- **Campos del formulario.** Cada campo usa el mismo patrón `data-campo` que las demás matrices, con la ruta del dato dentro de `datos.PI` y los índices empezando en 0 (por ejemplo `objetivos.0.importancia`, `valoraciones.0.1`, `escala.fuerte`, `iniciativas.0.rango.inicial`, `iniciativas.0.actividades.1.duracion` e `iniciativas.0.actividades.1.avances.1.porcentaje`). La ruta de los campos de las fichas no se deduce de lo decidido, porque la forma interna de `ficha` no está fijada: queda para Construction II [VERIFICAR].
- **Estado guardado anterior.** Un estado guardado sin `datos.PI` no se descarta: se completa con el estado limpio, de modo que los datos de las otras matrices sobreviven a la actualización. Un `datos.PI` guardado con forma dañada se reemplaza por `piVacio()` sin tocar los otros nueve módulos. `iniciativaElegida` se normaliza a `null` si no apunta a una iniciativa con descripción. Además, `"PI"` pasa a ser un valor válido de matriz activa. Con él, el discriminador `matriz` tiene diez valores.
- **Una sola ruta de guardado.** `guardarEstado(estado)` reemplaza las llamadas directas de la Vista a `Persistencia.guardar` y es el único lugar que avisa si guardar falla (D6).

Esta fase agrega un método público al diagrama de clases de Elaboration II, `validarEntrada(campo, valor, contexto)`, y afina la descripción de `calcularCasa` (D3). La edición del diagrama de clases, la descripción de la fila de `calcularCasa` en la Elaboration II, los mensajes de los diagramas de secuencia de los escenarios PI-3 y PI-6, y las frases de las nueve siglas se hicieron en el commit de sincronización que sigue a esta fase, dentro de la misma sesión.

### 2. Esqueleto del proyecto

No hay un bloque de código nuevo. Se extendió el esqueleto de la Construction I del Módulo 1 (arriba, en este documento) agregando solo estos stubs, en el lugar de cada componente que corresponde y con la convención de nombres ya usada (`calcularRadar`, `erroresRadar`, `formularioRadar`, `resultadosRadar`). Cada cuerpo queda vacío con un marcador de posición. `piVacio` y `piValido` no llevan stub: se escriben en Construction II junto con `cargar`, igual que `radarValido`.

| Dónde en el esqueleto | Stub nuevo | Tipo |
|---|---|---|
| `<main>`, después de la sección RADAR | `<section id="matriz-pi" class="matriz" data-matriz="PI" hidden>` con los cuatro contenedores `formulario`, `errores`, `resultados` y `grafico` | Contenedor HTML |
| Antes de `erroresAE` | `tieneDescripcion(texto)`, `aDiaNumero(texto)`, `esDuracionValida(valor)` y `esPorcentajeValido(valor)` | Ayudantes compartidos por el Validador y el Motor de Cálculo (funciones sueltas) |
| Después de `erroresRadar` | `erroresCasa(datos, errores, detalle)`, `erroresCronograma(datos, errores, detalle)` y `erroresSeguimiento(datos, errores, detalle)` | Auxiliares privadas |
| `Validador`, después de `validarCamposVacios` | `validarEntrada(campo, valor, contexto)` | Método público nuevo, agregado al diagrama de clases en el commit de sincronización que sigue a esta fase |
| `MotorCalculo`, después de `calcularRadar` | `calcularCasa(objetivos, iniciativas, valoraciones, escala)`, `calcularCronograma(rango, actividades)` y `calcularSeguimiento(actividad, avances)` | Métodos públicos, ya definidos en Elaboration II |
| `MotorGraficos`, después de `dibujarRadar` | `dibujarCronograma(resultado)` | Método público, ya definido en Elaboration II |
| `Persistencia.cargar` | Solo comentarios: devolver `piVacio()` si el estado guardado no trae `datos.PI` o lo trae dañado, y normalizar `iniciativaElegida` a null, sin cambio de versión | Comentario |
| Antes de `Vista`, después de las auxiliares de Radar | `formularioCasa(datos)`, `resultadosCasa(resultado)`, `formularioCronograma(datos)`, `pantallaSeguimiento(datos, resultado)`, `evaluarPI(estado)` y `guardarEstado(estado)` | Auxiliares privadas |

Lo que no cambia en el esqueleto: los seis objetos y sus firmas públicas, salvo el método nuevo `validarEntrada`. `Vista`, `Persistencia` y `Exportador` no suman ningún método público. Las auxiliares privadas y los ayudantes compartidos son funciones sueltas del script, igual que `erroresAE` y `formularioAE`: no son métodos de los objetos y no modifican sus firmas.

### Puntos nuevos marcados [VERIFICAR] en esta fase

1. Fila 110 de una iniciativa sin valoraciones que cuenten: la prueba PI.12 no la fija. Se asume 0, a confirmar al implementar `calcularCasa`.
2. Importancia inválida en un objetivo sin descripción: se asume que no es error, porque ese objetivo no cuenta (D3). Ninguna prueba lo fija.
3. Forma exacta del `contexto` de `validarEntrada` para cada `campo` y texto de cada mensaje de rechazo: se definen en Construction II, junto con el diseño de los formularios.
4. Redacción del aviso de fallo al guardar: "No se pudo guardar; exporte sus datos antes de cerrar" es provisional (D6). Se implementa en Construction II con su propia prueba.
5. Medición real del almacenamiento en el máximo teórico, en un navegador: queda como prueba de Construction III (D6).
6. Diferencia deliberada con el Excel de D5 (el Excel rechaza la importancia inválida al escribir y Mtx la acepta y la marca): está registrada en la decisión y no es un punto para el profesor.
7. Contenido del archivo exportado (escenario PI-8): sigue abierto para Construction II.
8. Detalles de forma que esta fase no fija: la forma interna de `ficha` (tres textos en el objetivo y seis en la iniciativa), lo que devuelve exactamente `evaluarPI`, y la representación de `mes` y de `diaSemana` en las columnas de `ResultadoCronograma`. Se definen en Construction II.
9. Siguen abiertos los once puntos para el profesor de la Inception de este módulo, los puntos 12 a 15 de la Elaboration I y el punto de recuperación de sesión del Módulo 1 (aviso al descartar un estado corrupto). Ninguno pasa a resuelto en esta fase.

## Construction II — Módulo 4: Priorización de Iniciativas

Objetivo de la fase: implementar el módulo de Priorización de Iniciativas en `index.html`, sobre el esqueleto y las decisiones de la Construction I de este módulo, en nueve commits (el plan nació con siete, pasó a ocho en el Cuarto bloque y a nueve en el Sexto): el Motor de Cálculo; el Validador y la Persistencia; la ruta de guardado compartida; la Vista de la Casa; las fichas de objetivos y de iniciativas; el dibujo del cronograma con `MotorGraficos.dibujarCronograma`; la Vista del Cronograma; la Vista del Seguimiento; y el Exportador. Este primer bloque cubre el Motor de Cálculo. Son funciones puras (reciben datos y devuelven datos, sin DOM, sin almacenamiento y sin reloj), así que se prueban completas con los valores de la Elaboration I antes de que exista una sola pantalla. Todavía ni el Validador ni la Vista conocen "PI": el Motor se prueba solo desde las pruebas automáticas.

### 1. Qué se implementó

| Pieza | Estado |
|---|---|
| Ayudantes compartidos `tieneDescripcion`, `aDiaNumero`, `esDuracionValida` y `esPorcentajeValido` | Implementados en `index.html`, como funciones sueltas antes de `erroresAE`. Los usarán el Validador (siguiente commit) y el Motor de Cálculo. |
| Funciones privadas de apoyo | `esBisiesto`, `deDiaNumero` (inverso de `aDiaNumero`), `aTextoFecha`, `codigoDiaSemana` y `evaluarActividadPI`, junto a los ayudantes. `evaluarActividadPI` es la única función que decide el estado, el día de inicio y el día de fin de una actividad: la usan `calcularCronograma` y `calcularSeguimiento`, para que no puedan discrepar. No son métodos de los seis objetos. |
| Constantes | `TOLERANCIA_EMPATE_PI` y `TOLERANCIA_PASA_DE_100_PI`, junto a `TOLERANCIA_PESOS`; `NIVELES_PI`, `DIAS_SEMANA_PI` y `MAX_DIAS_CRONOGRAMA_PI`, junto a los ayudantes. |
| `MotorCalculo.calcularCasa(objetivos, iniciativas, valoraciones, escala)` | Implementado, después de `calcularRadar`. Devuelve un `ResultadoCasa` con la forma de la Construction I de este módulo. |
| `MotorCalculo.calcularCronograma(rango, actividades)` | Implementado. Devuelve un `ResultadoCronograma`, con las barras ya recortadas a la línea de tiempo. |
| `MotorCalculo.calcularSeguimiento(actividad, avances)` | Implementado. Devuelve un `ResultadoSeguimiento`. |
| Pruebas automáticas | 23 pruebas nuevas en `elaboration1.test.js`: PI.5, PI.6, PI.7, PI.8, PI.9, PI.10, PI.11, PI.12, PI.16, PI.17, PI.18, PI.19, PI.20, PI.21, PI.22, PI.23, PI.25, PI.26, PI.27, PI.28 y PI.29 (la parte del Motor de cada una), más X.8 (los cuatro ayudantes) y X.9 (el Motor no depende de la zona horaria). Las 23 pasan. |

### 2. Criterios aplicados donde las fases anteriores no fijaban un valor

- **Representación de `mes` y `diaSemana`.** `mes` es un número de 1 a 12 (la Vista decide si lo muestra como nombre o como número) y `diaSemana` es el código de dos letras (LU, MA, MI, JU, VI, SA o DO); `domingo` es true cuando es DO. Cierra lo que la Construction I dejó abierto sobre la representación en las columnas.
- **Origen de `aDiaNumero`.** Cuenta días enteros desde 1970-01-01, que vale 0. Se calcula con aritmética de enteros y sin ninguna API de fechas del navegador, porque el resultado no puede depender de la zona horaria de la máquina (prueba PI.16). Solo acepta cuatro dígitos, guion, dos dígitos, guion y dos dígitos, sin espacios, y solo si la fecha existe en el calendario, con años bisiestos (1900 no lo es y 2000 sí). Cualquier otra cosa da null.
- **Lo inválido tiene prioridad sobre lo ausente.** En el rango, una fecha presente e inválida se decide antes que una ausencia: con una fecha en blanco y la otra inválida el estado es el de la inválida, no "sinRango". En la actividad, un inicio o una duración presentes e inválidos hacen que sea "invalida" aunque falte el otro campo; "incompleta" es solo falta de campos sin ningún presente inválido.
- **Las dos fechas del rango inválidas a la vez.** El estado es "fechaInicialInvalida". El mensaje que identifica a las dos lo produce el Validador en el commit siguiente.
- **`posicion` null en "sinOrden".** Cuando no hay orden, `posicion` es null en todas las iniciativas que cuentan, y `orden` es null.
- **Definición de "hay orden".** Hay orden si e4 es mayor que 0 y existe al menos una celda con relación (un nivel reconocido, aunque su valor sea 0) entre un objetivo que cuenta y una iniciativa que cuenta. Las valoraciones de lo que no cuenta se conservan en los datos pero no cuentan para esto.
- **`renglones` vacío en "sinFechas".** Si la actividad no tiene inicio y fin calculables, el Motor no devuelve renglones, aunque la actividad tenga avances guardados; la Vista no abre el seguimiento.
- **Marcas de fecha en "invalido".** Cuando algún porcentaje no es válido, el acumulado y el restante son null en todos los renglones, pero `fueraDeFechas` y `fechaInvalida` sí se calculan, porque no dependen de los porcentajes.
- **Tolerancia de `pasaDe100`.** Un acumulado "pasa de 100" solo si supera 100 por más de 0.000000001, una constante con nombre que absorbe el ruido de la coma flotante al sumar porcentajes decimales.
- **Definición literal de `tieneDescripcion`.** Una cadena con al menos un carácter que no sea espacio, tabulación, salto de línea ni retorno de carro. No recorta ni modifica el texto; null, undefined y los números dan false.
- **`fila110` igual a 0 sin valoraciones que cuenten.** La fila 110 de una iniciativa sin ninguna celda con relación entre lo que cuenta es 0. Con valores de escala negativos, que son números finitos válidos, es el mayor valor entre las celdas con relación.
- **Importancia en blanco igual a 0.** Una importancia en blanco (vacía, null o ausente) vale 0, igual que en la decisión b de la Elaboration I.
- **Duración sin tope.** Una duración entera mayor o igual que 1 es válida sin límite superior; el tope de 365 días es del rango de la iniciativa y no de una actividad.

### 3. Verificación

El comando es `node tests/elaboration1.test.js`. Resultado: 68 de 69 comprobaciones correctas. El único fallo es X.1, que compara las firmas del diagrama de clases con los objetos de `index.html`: su mensaje ya no menciona a `MotorCalculo` y sigue enumerando a `Validador` (falta `validarEntrada`) y a `MotorGraficos` (falta `dibujarCronograma`), que llegan en commits posteriores.

Qué comprueba cada grupo de pruebas nuevas:

- **La Casa (PI.5 a PI.12, PI.28 y PI.29).** Los pesos, las filas 108 a 110, la suma bruta, las posiciones y el orden con los valores de la Elaboration I, incluidos los empates (también el que la coma flotante separa por ruido, del orden de 1e-16), la Casa de 50 por 50, los casos sin orden, los objetivos y las iniciativas sin descripción y las descripciones de solo espacios. PI.6, PI.18 y PI.22 se ejecutan dos veces, con los datos como números y como texto.
- **El cronograma (PI.16 a PI.21, PI.25 y PI.26).** Los seis estados del rango, los encabezados de la línea de tiempo (incluidos el cambio de hora y el año bisiesto), la fecha de fin de cada actividad, las barras recortadas, la fila resumen con sus resaltados, las 50 actividades y las actividades inválidas o incompletas.
- **El seguimiento (PI.22, PI.23 y PI.27).** El acumulado y el restante, el blanco como 0, el orden de los renglones, el acumulado que pasa de 100, los límites de las fechas de la actividad y los avances que quedan fuera.
- **X.8.** Los cuatro ayudantes, con las anclas de `aDiaNumero` (1970-01-01 es 0, 2000-01-01 es 10957 y 2026-12-28 es 20815) y casos límite de cada uno.
- **X.9.** Una segunda copia de la aplicación en la que `Date` lanza una excepción: el Motor produce los mismos resultados que la copia normal para PI.16 (incluido el cambio de hora), PI.18, PI.19, PI.22 caso A y PI.27.

Tres mutaciones, cada una sobre una copia del proyecto completo fuera del repositorio:

- **El fin de una actividad como inicio más duración, sin restar 1:** fallaron 60 comprobaciones en 9 pruebas (PI.18, PI.19, PI.20, PI.21, PI.23, PI.25, PI.26, PI.27 y X.9).
- **El desempate con igualdad exacta, sin tolerancia:** fallaron 2 comprobaciones, las dos en PI.9 (parte ii, el orden y la posición).
- **La barra sin recortar a la línea de tiempo:** fallaron 11 comprobaciones en 5 pruebas (PI.18, PI.19, PI.25, PI.26 y X.9).

Zona horaria: X.9 pasa. Además se repitió la suite completa con la zona horaria del proceso fijada en Nueva York, Madrid y Auckland (verificando en cada corrida el nombre de la zona efectiva y el desfase local del 14/03/2027, que cambió en cada una). En las tres da 68 de 69, con el mismo único fallo en X.1 y con la salida idéntica entre las tres corridas.

### Puntos nuevos marcados [VERIFICAR] en esta fase

1. Rango con una fecha en blanco y otra inválida: se decide por la inválida (el estado es el de la fecha inválida y no "sinRango"). Ninguna prueba lo fija.
2. Actividad con un campo ausente y otro inválido: es "invalida", no "incompleta". Ninguna prueba lo fija.
3. "Hay orden" cuando solo hay valoraciones en objetivos o iniciativas que no cuentan: no hay orden. Ninguna prueba lo fija.
4. `posicion` null en todas las iniciativas cuando el estado es "sinOrden". Ninguna prueba lo fija.
5. `renglones` vacío cuando el estado es "sinFechas", aunque la actividad tenga avances guardados. Ninguna prueba lo fija.
6. Duración sin tope superior: una actividad puede durar más de 365 días. Ninguna prueba lo fija.
7. Una descripción formada solo por espacios no estándar (por ejemplo el espacio de no separación) cuenta como descripción, porque `tieneDescripcion` solo descarta espacio, tabulación, salto de línea y retorno de carro.
8. `fila110` igual a 0 cuando no hay valoraciones que cuenten: confirma la suposición del punto 1 de la Construction I, que sigue [VERIFICAR].

Ninguno de estos puntos es un punto para el profesor y ninguno pasa a resuelto.

### Segundo bloque: el Validador y la Persistencia

Este bloque cubre el Validador de Priorización de Iniciativas (`validarEntrada` y el caso `'PI'` de `validar`) y su Persistencia (`piVacio`, `piValido`, el estado vacío y `cargar`). Incluye también una puerta mínima de PI en la Vista: la sección del marcado, el botón de navegación y una rama provisional de `evaluarMatriz`. Es una corrección del plan de los siete commits: al agregar `"PI"` a `MATRICES`, la rutina de arranque, que recorre `MATRICES` y busca en el marcado la sección de cada valor, fallaba al abrir la aplicación en el navegador, y la suite automática no lo detectaba porque nunca ejecuta el arranque. Nada más de la Vista cambia; el commit 4 reemplaza la rama provisional por `evaluarPI`. Además se factoriza `estadoRangoPI` fuera de `calcularCronograma`, sin cambiar el comportamiento del Motor, para que el Validador y el Motor decidan el rango con la misma función.

#### 1. Qué se implementó

| Pieza | Estado |
|---|---|
| Puerta mínima de PI | `"PI"` es el décimo y último valor de `MATRICES`; hay un botón de navegación después del de RADAR y una sección `matriz-pi` con sus cuatro contenedores vacíos (`formulario`, `errores`, `resultados` y `grafico`); y `evaluarMatriz('PI')` devuelve provisionalmente el estado "vacía" con una línea que dice que la reemplaza `evaluarPI` en el commit 4. Ni `renderFormulario`, ni `renderResultados`, ni `despacharEvento`, ni el CSS, ni el Exportador cambian. |
| `estadoRangoPI` | Función suelta junto a los ayudantes de PI. Decide el estado del rango y los días de cada fecha; `calcularCronograma` la usa en lugar de su decisión en línea y el resto del método no cambia. Las pruebas del Motor del commit 1 siguen dando el mismo resultado. |
| `Validador.validarEntrada(campo, valor, contexto)` | Método público nuevo, después de `validarCamposVacios`. Cubre los campos `"escala"`, `"duracion"`, `"fechaAvance"` y `"porcentajeAvance"`. |
| `validar('PI', datos)` | Caso nuevo con tres auxiliares privadas, `erroresCasa`, `erroresCronograma` y `erroresSeguimiento`, después de `erroresRadar`, más las auxiliares `ETIQUETAS_NIVEL_PI`, `esValorEscalaValido`, `listaPI` y `errorPI` junto a los ayudantes de PI. Devuelve `{ valido, errores, detalle }`; las otras nueve matrices no devuelven `detalle`. |
| Persistencia | `piVacio`, `piValido` e `iniciativaElegidaValida` junto a `radarVacio` y `radarValido`; `estadoVacio` suma `PI`; `cargar` completa o reemplaza `datos.PI` y normaliza `iniciativaElegida`. No cambian `VERSION_ESTADO`, la clave, `esEstadoValido`, `guardar` ni `limpiar`. |
| Pruebas automáticas | 13 pruebas nuevas en `elaboration1.test.js`: PI.1 y PI.24 (Persistencia); PI.8, PI.13, PI.17, PI.21, PI.23, PI.26 y PI.30 (Validador); X.10 (el marcado coincide con `MATRICES`), X.11 (Persistencia de PI), X.12 (el Validador y el Motor no discrepan) y X.13 (refuerzo del Motor). Las 13 pasan. |

#### 2. Criterios aplicados donde las fases anteriores no fijaban un valor

- **La puerta mínima y su razón.** Mientras la Vista no conozca PI, `evaluarMatriz('PI')` devuelve "vacía" sin errores. Así la aplicación abre sin lanzar excepciones con `"PI"` en `MATRICES`, y la prueba X.10 comprueba que cada valor de `MATRICES` tenga su sección, sus cuatro contenedores y su botón, para que ese error no pueda volver sin que la suite lo note.
- **`estadoRangoPI` como única decisión del rango.** Devuelve el estado y los días de cada fecha (null si falta o es inválida). La usan el Motor y el Validador, de modo que no pueden discrepar (D4); X.12 lo comprueba con el producto de seis fechas consigo mismo.
- **Los blancos.** `validarEntrada` acepta el blanco en la duración (la actividad queda incompleta), en la fecha de un avance y en el % ejecutado (cuenta 0), porque ausencia no es invalidez. Rechaza el blanco, y también el texto de solo espacios, en el valor de la escala.
- **130 % se acepta al escribir.** El % ejecutado no tiene tope: la advertencia por pasar de 100 % la muestra el Motor, no el Validador.
- **El contexto de cada campo.** `"escala"` recibe `{ nivel }`, `"fechaAvance"` recibe `{ inicio, fin }` (las fechas de la actividad en AAAA-MM-DD) y `"duracion"` y `"porcentajeAvance"` reciben null. Sin contexto, o con un nivel desconocido, el mensaje de la escala dice "la escala"; sin fechas de actividad, la fecha de un avance se rechaza pidiendo definirlas.
- **El orden de los errores.** Primero todos los de la Casa, luego los del cronograma y al final los del seguimiento; dentro de cada unidad, por iniciativa y luego por posición. En la Casa: las importancias, luego las valoraciones y al final la escala.
- **Solo se valida lo que cuenta.** Un objetivo o una iniciativa cuenta si tiene descripción (`tieneDescripcion`); las importancias, las valoraciones, los rangos y las actividades de lo que no cuenta no se validan. El seguimiento se valida solo en las actividades completas, porque en las demás la pantalla no abre.
- **Los niveles exactos.** Una valoración es válida si es "fuerte", "moderada" o "debil" escritos exactamente así en minúscula, o si está en blanco (sin relación). "Fuerte" con mayúscula y un número son errores.
- **Mensajes literales del Excel y de diseño.** Son literales del Excel "La Fecha Inicial es Mayor que la Fecha Final", "Esta plantilla solo permite proyectos de hasta 365 dias de duracion.", "Defina la Fecha de Inicio y/o la Fecha Final" e "Ingrese Fechas entre los límites de la Fecha de Inicio y la Fecha Final mostrados en la parte superior". Todos los demás mensajes de este bloque son de diseño y se pueden retocar sin tocar las pruebas de la Elaboration I.
- **El mensaje único de las dos fechas inválidas.** Cuando las dos fechas del rango son inválidas, el Validador devuelve un solo mensaje que las identifica a las dos, con el estado "fechaInicialInvalida" del Motor.
- **La forma de `detalle`.** Tiene la forma de D2, `{ unidad, objetivo, iniciativa, actividad, avance }`, con posiciones desde 0 o null. No identifica el nivel de la escala: lo dice el mensaje, y su `detalle` lleva todos los campos en null.
- **Los nombres de los campos de las fichas.** La ficha del objetivo es `{ definicion, medicion, responsables }` y la de la iniciativa `{ porQue, donde, cuando, quien, como, costo }`. Con esto se cierra, para la ficha, el punto 8 de la Construction I; queda abierto lo que devuelve exactamente `evaluarPI`. No hay código que use estos nombres todavía: se fijan en las pruebas y los usará la Vista en el commit 4.
- **Lo que revisa `piValido` y lo que no.** Revisa solo la forma (listas y tipos) y nunca los rangos, para que los valores inválidos se conserven al recargar: que `valoraciones` tenga una fila por objetivo y una posición por iniciativa, que cada celda sea null o texto (cualquier texto), que la escala tenga los tres niveles como número o texto, que las fichas sean objetos con valores de texto y que `iniciativaElegida` sea null o un número. No comprueba los máximos de 50 objetivos, 50 iniciativas, 50 actividades y 20 avances.
- **La normalización de `iniciativaElegida`.** Si `datos.PI` tiene forma válida, `iniciativaElegida` pasa a null cuando no es un entero que apunte a una iniciativa existente con descripción, sin descartar el resto del módulo. Si `datos.PI` falta o está dañado, se reemplaza por `piVacio()` sin tocar los otros módulos.

#### 3. Verificación

La suite se ejecuta con `node` sobre el archivo `elaboration1.test.js` de la carpeta de pruebas. Resultado final: 81 de 82 comprobaciones correctas. El único fallo es X.1, cuyo mensaje ya no menciona al `Validador` ni a `MotorCalculo` y sigue enumerando solo a `MotorGraficos` (falta `dibujarCronograma`), que llega en un commit posterior. Las 68 comprobaciones correctas anteriores siguen correctas.

Qué comprueba cada grupo de pruebas nuevas:

- **PI.1 y PI.24 (Persistencia).** El estado limpio del módulo, y guardar y recargar el estado completo de la guía (con las fichas, el rango, las actividades, los avances, `iniciativaElegida` y `matrizActiva`): los datos vuelven idénticos, con el salto de línea y los caracteres tal cual, y los resultados del Motor y de `validar('PI')` son los mismos; los datos inválidos de PI.13 también se conservan.
- **PI.8, PI.21, PI.23 y PI.30 (`validarEntrada`).** Los mensajes exactos y los casos aceptados y rechazados de la escala, la duración, la fecha de un avance (con los límites incluidos) y el % ejecutado.
- **PI.13, PI.17 y PI.26 (`validar('PI')`).** Los mensajes exactos y el `detalle` de las entradas inválidas de la Casa, del rango y de las actividades y los avances; que corregir el dato devuelve el estado válido; y que lo que no cuenta no se valida.
- **X.10.** Cada valor de `MATRICES` tiene su sección, sus cuatro contenedores y su botón, `MATRICES` tiene 10 valores con `"PI"` al final, y `evaluarMatriz('PI')` devuelve el estado "vacía".
- **X.11.** `cargar` con un estado anterior sin `datos.PI`, con diez daños distintos de `datos.PI`, con seis casos de `iniciativaElegida`, con `matrizActiva` igual a `"PI"` y con una `matrizActiva` desconocida.
- **X.12.** El Validador y el Motor no discrepan: sobre el producto de seis fechas del rango consigo mismo, el producto de las inicios y duraciones de una actividad, y el producto de fechas y % de un avance.
- **X.13.** Tres comportamientos del Motor que el bloque anterior dejó sin prueba: lo inválido gana a lo ausente en el rango y en la actividad, y la tolerancia de `pasaDe100`.

Diez mutaciones, cada una sobre una copia del proyecto completo fuera del repositorio. Todas hicieron fallar comprobaciones nuevas:

- **(a) El límite de 365 días con mayor o igual:** fallaron 7 comprobaciones en 3 pruebas (PI.16, PI.17 y PI.20).
- **(b) Los límites de las fechas de la actividad excluidos en `fechaAvance`:** fallaron 2, en PI.23.
- **(c) El blanco aceptado en `escala`:** fallaron 6 en 2 pruebas (PI.24 y PI.30).
- **(d) `erroresCasa` valida también lo que no cuenta:** fallaron 3, en PI.13.
- **(e) `erroresSeguimiento` valida también las actividades no completas:** fallaron 2, en PI.26.
- **(f) `piValido` sin las dimensiones de `valoraciones`:** fallaron 2, en X.11.
- **(g) `cargar` sin normalizar `iniciativaElegida`:** fallaron 5, en X.11.
- **(h) En `estadoRangoPI`, la ausencia gana a lo inválido:** fallaron 2, en X.13.
- **(i) En `evaluarActividadPI`, "incompleta" gana a "invalida":** fallaron 13 en 3 pruebas (PI.26, X.12 y X.13).
- **(j) `pasaDe100` sin tolerancia:** fallaron 2, en X.13.

Zona horaria: fijar la variable `TZ` desde la consola no surtió efecto en esta máquina (Node siguió mostrando la zona local); se fijó la zona dentro del proceso, antes de cargar la aplicación, y en cada corrida se verificó el nombre de la zona efectiva y el desfase local del 14/03/2027. Con Nueva York, Madrid y Auckland la suite da 81 de 82, con el mismo único fallo en X.1 y con la salida idéntica entre las tres corridas.

#### Puntos nuevos marcados [VERIFICAR] en este bloque

1. Los blancos que `validarEntrada` acepta: duración, fecha de un avance y % ejecutado en blanco. Ninguna prueba de la Elaboration I los fija.
2. Una valoración inválida en una celda de un objetivo o de una iniciativa que no cuenta no es error.
3. Un % ejecutado o una fecha de avance inválidos en una actividad incompleta o inválida no se reportan hasta que la actividad esté completa.
4. Un rango o una actividad inválidos en una iniciativa sin descripción no se reportan.
5. "Fuerte" con mayúscula es un nivel inválido; solo valen los tres niveles en minúscula.
6. `detalle` no identifica el nivel de la escala: solo lo dice el mensaje.
7. `piValido` no comprueba los máximos de 50 objetivos, 50 iniciativas, 50 actividades y 20 avances.
8. El texto del mensaje cuando las dos fechas del rango son inválidas es de diseño.
9. X.13 fija ahora tres comportamientos del Motor que el bloque anterior marcó como sin prueba (lo inválido gana a lo ausente en el rango y en la actividad, y la tolerancia de `pasaDe100`); siguen siendo [VERIFICAR] porque ninguna prueba de la Elaboration I los fija.

Ninguno de estos puntos es un punto para el profesor y ninguno pasa a resuelto.

### Tercer bloque: la ruta de guardado compartida

Este bloque cubre la ruta de guardado compartida `guardarEstado` de la decisión D6 de la Construction I: hasta ahora `Persistencia.guardar` devolvía false si el almacenamiento estaba lleno o bloqueado y la Vista lo ignoraba, así que el estudiante seguía trabajando sin saber que no se guardaba nada. El objetivo es que sepa cuándo no se está guardando su trabajo. Como las cuatro llamadas de la Vista son compartidas por los diez módulos, el cambio alcanza a todos, pero solo en esas cuatro líneas. El bloque incluye también un refuerzo de pruebas del Validador del bloque anterior, sin cambiar su código.

#### 1. Qué se implementó

| Pieza | Estado |
|---|---|
| Aviso en el marcado y su CSS | Un párrafo `aviso-guardado` (con las clases `aviso`, el rol `status` y el atributo `hidden`) dentro del encabezado, después del botón de exportar, y una línea de CSS justo después de la regla de `.aviso` para que ocupe su propia fila. |
| `guardarEstado` y `AVISO_GUARDADO_FALLIDO` | Una constante con el texto provisional del aviso y una función suelta, juntas, antes del comentario de la Vista. `guardarEstado(estado)` llama una vez a `Persistencia.guardar`, deja en el aviso el texto o lo vacía, ajusta su atributo `hidden` y devuelve el resultado del guardado. |
| Los cuatro puntos de llamada | Las cuatro líneas de la Vista que llamaban a `Persistencia.guardar(estado)` ahora llaman a `guardarEstado(estado)`: en `mostrarMatriz`, en la rama de los eventos `input` y `change` de `despacharEvento`, y en los casos `agregar` y `quitar` de `despacharEvento`. |
| Pruebas automáticas | 2 pruebas nuevas en `elaboration1.test.js`: X.14 (la ruta de guardado) y X.15 (el refuerzo del Validador). Las 2 pasan. |

#### 2. Criterios aplicados donde las fases anteriores no fijaban un valor

- **Un solo aviso global en el encabezado.** No va en el contenedor de errores de cada sección porque el recálculo lo borraría: `mostrarErrores` reemplaza el contenido de ese contenedor en cada cambio. El aviso del encabezado sobrevive al recálculo y se ve desde cualquier módulo.
- **El aviso refleja el último guardado.** No hay banderas, temporizadores ni memoria de fallos anteriores: se retira solo cuando un guardado posterior funciona, y reaparece con el mismo texto si vuelve a fallar. El texto no se acumula.
- **Con el almacenamiento bloqueado al abrir, el aviso aparece desde el arranque.** `arrancar` llama a `mostrarMatriz`, que ahora guarda mediante `guardarEstado`; ese estudiante no tendrá persistencia, y es mejor que lo sepa desde el principio.
- **La línea de CSS.** El encabezado es un contenedor flexible que puede envolver; la regla le da al aviso toda la anchura de su fila, para que quede bajo la navegación y no en medio de los botones.
- **`guardarEstado` devuelve el resultado de `Persistencia.guardar`.** No comprueba que el elemento exista (el marcado lo garantiza y la prueba X.14 lo comprueba) y no modifica el estado. Su parámetro se llama `estado`, como en la tabla de stubs de la Construction I, y sombrea a propósito a la variable del módulo del mismo nombre.
- **`Persistencia.guardar` no cambia.** Sigue devolviendo false cuando falla y no lanza ninguna excepción; `cargar` y `limpiar` tampoco cambian.
- **Cómo se prueba sin navegador.** X.14 carga el script con un almacenamiento simulado que falla a voluntad y asigna un `document` simulado después de cargar el script (así la rutina de arranque no corre). Los cuatro puntos de llamada y el marcado se comprueban leyendo el código, porque la suite nunca ejecuta el arranque ni los eventos de la Vista.
- **Qué fija X.15.** Tres comportamientos del Validador que ninguna prueba fijaba: una iniciativa sin descripción no valida su rango, sus actividades ni sus avances; la columna de valoraciones de una iniciativa sin descripción no se valida; y los números de los mensajes, con sus posiciones de `detalle`, son los de la posición en la lista y no los de la posición entre los elementos que cuentan.

#### 3. Verificación

La suite se ejecuta con `node` sobre el archivo `elaboration1.test.js` de la carpeta de pruebas. Resultado final: 83 de 84 comprobaciones correctas. El único fallo es X.1, con el mismo mensaje de antes: enumera solo a `MotorGraficos` (falta `dibujarCronograma`). Las 81 comprobaciones correctas anteriores siguen correctas.

- **X.14.** Con el almacenamiento fallando, `guardarEstado` devuelve false, muestra el aviso con el texto exacto y no lo acumula en una segunda llamada, y no guarda ninguna clave; cuando guardar funciona devuelve true, retira el aviso, guarda el estado completo y no lo modifica; si vuelve a fallar, el aviso reaparece. Además comprueba por lectura que el aviso está una vez en el encabezado, que `Persistencia.guardar(` aparece una sola vez en el script, dentro de `guardarEstado`, y que hay al menos cuatro llamadas a `guardarEstado(estado);`.
- **X.15.** Una iniciativa sin descripción no produce ningún error aunque tenga un rango invertido, un inicio inválido, un % inválido y un nivel inválido en su columna (con la descripción de vuelta, aparecen exactamente esos cuatro errores en su orden), y con un objetivo y una iniciativa sin descripción, los seis errores de los demás elementos llevan los números y las posiciones de la lista.

Diecisiete mutaciones (la (a) repetida para cada una de las cuatro llamadas, y de la (b) a la (n)), cada una sobre una copia del proyecto completo fuera del repositorio. Todas hicieron fallar comprobaciones nuevas:

- **(a) Una de las cuatro llamadas vuelve a `Persistencia.guardar(estado);`:** fallaron 3 comprobaciones con `mostrarMatriz`, 2 con la rama de `input` y `change`, 2 con `agregar` y 2 con `quitar`, todas en X.14.
- **(b) Se borra la llamada del caso `quitar`:** falló 1, en X.14.
- **(c) No muestra el aviso cuando el guardado falla:** fallaron 3, en X.14.
- **(d) No oculta el aviso cuando el guardado funciona:** falló 1, en X.14.
- **(e) No devuelve nada:** fallaron 4, en X.14.
- **(f) El texto del aviso termina con un punto:** fallaron 3, en X.14.
- **(g) El texto se acumula:** falló 1, en X.14.
- **(h) El elemento pierde el atributo `hidden`:** fallaron 2, en X.14.
- **(i) El elemento queda fuera del encabezado:** falló 1, en X.14.
- **(j) `guardarEstado` cambia `matrizActiva` antes de guardar:** fallaron 2, en X.14.
- **(k) `erroresCronograma` no omite las iniciativas sin descripción:** fallaron 6, en X.15.
- **(l) `erroresSeguimiento` no las omite:** fallaron 6, en X.15.
- **(m) `erroresCasa` no omite sus columnas de valoraciones:** fallaron 9 en 2 pruebas (PI.13 con 3 y X.15 con 6).
- **(n) `erroresCronograma` numera entre las que cuentan:** fallaron 2, en X.15.

Zona horaria: fijar la variable `TZ` desde la consola no surtió efecto en esta máquina; se fijó la zona dentro del proceso, antes de cargar la aplicación, y en cada corrida se verificó el nombre de la zona efectiva y el desfase local del 14/03/2027. Con Nueva York, Madrid y Auckland la suite da 83 de 84, con el mismo único fallo en X.1 y con la salida idéntica entre las tres corridas.

#### Puntos nuevos marcados [VERIFICAR] en este bloque

1. La redacción del aviso sigue provisional, y la indicación "exporte sus datos" es limitada: el botón de exportar exporta solo la matriz activa y está deshabilitado en GE.
2. El aviso aparece al abrir la aplicación si el almacenamiento está bloqueado, porque el arranque también guarda.
3. El aviso se retira en el siguiente guardado que funciona, sin recordar fallos anteriores.
4. El aviso cubre solo el fallo al guardar y no el estado dañado que se descarta al cargar, cuyo punto del Módulo 1 sigue abierto.
5. Los cuatro puntos de llamada se comprueban leyendo el código y no ejecutando la Vista, porque la suite nunca ejecuta el arranque ni los eventos.
6. X.15 fija ahora tres comportamientos del Validador que el bloque anterior dejó sin prueba (lo que no cuenta en las iniciativas, la columna de valoraciones de una iniciativa sin descripción y la numeración por posición de la lista), que siguen siendo [VERIFICAR] porque ninguna prueba de la Elaboration I los fija.

Ninguno de estos puntos es un punto para el profesor y ninguno pasa a resuelto.

### Cuarto bloque: la Vista de la Casa

Este bloque cubre la Vista de la Casa: las listas de objetivos y de iniciativas con sus importancias, la escala de valoración, la cuadrícula de cruces, "Borrar Prioridades", los resultados con el orden de prioridad y la evaluación por unidades `evaluarPI`, que reemplaza a la evaluación provisional de la sección PI. Con él, el estudiante ya puede capturar y leer la Casa en el navegador. El plan de la Construction II pasa de siete a ocho commits: la Casa y las fichas juntas eran demasiado para una entrega que el juez pueda verificar de verdad, de modo que las fichas de objetivos e iniciativas, el selector de iniciativa por número y "Limpiar Datos" pasan al commit 5, y los demás se renumeran: cronograma 6, seguimiento 7 y exportador 8. La línea del objetivo de esta sección que dice "siete commits" no se modifica; este bloque deja constancia del cambio.

#### 1. Qué se implementó

| Pieza | Estado |
|---|---|
| Evaluación de la Casa y `evaluarPI` | `evaluarCasaPI` clasifica la Casa en "vacia", "invalida" u "ok" (la Vista decide vacía antes de validar, el Validador decide inválida con los errores de la unidad "casa", y el Motor calcula el resto). `evaluarPI(estado)` devuelve `{ casa }` y `evaluarMatriz('PI')` devuelve la evaluación de la Casa; la evaluación provisional desaparece. |
| Acciones | `accionPI` aplica "+", "−" y "Borrar Prioridades" sobre los datos y devuelve qué ocurrió; `confirmarAccion` es el único lugar que usa el diálogo nativo del navegador y las demás funciones reciben su respuesta inyectada. Las constantes de máximos, mensajes y confirmaciones, y las funciones `objetivoNuevoPI` e `iniciativaNuevaPI`, acompañan a las acciones. |
| Escritura de campos | `escribirCampoPI` escribe un campo de la Casa: el valor de la escala pasa por el Validador y se guarda como texto sin espacios en los extremos; descripciones, importancias y cruces se guardan tal como llegan. |
| Formulario | `formularioCasa` construye las listas de objetivos y de iniciativas, la escala, la cuadrícula de cruces (`rejillaCasa` y `celdaCasa`), el botón "Borrar Prioridades", las tres zonas de mensaje y el aviso de lo que falta. |
| Resultados | `resultadosCasa` construye el total de importancias, la tabla de objetivos con su peso y, cuando hay orden, las tablas de iniciativas (filas 108 a 110) y de orden de prioridad; sin orden, el aviso. |
| Sincronización y mensajes | `sincronizarCasaPI`, `marcarInvalidoPI`, `limpiarMensajesPI`, `mostrarMensajePI` y `ejecutarAccionPI` dejan la pantalla al día sin redibujar el formulario al escribir, marcan lo inválido, muestran los mensajes junto a su zona y devuelven el foco al botón pulsado. |
| CSS | Un bloque al final de los estilos: la cuadrícula en su propio recuadro con desplazamiento y encabezados fijos, las descripciones largas cortadas con puntos suspensivos, los cruces valorados resaltados y la marca de campos inválidos. |
| Cableado en la Vista y exportar | Casos nuevos de PI en `renderFormulario` y `renderResultados`; la llamada a `sincronizarCasaPI` en `actualizarMatriz`; un bloque de PI en la rama de los eventos `input` y `change` de `despacharEvento`; las rutas de PI en los casos `agregar` y `quitar` y el caso `borrarPrioridades`; y el botón de exportar deshabilitado en PI. |
| Pruebas automáticas | 6 pruebas nuevas en `elaboration1.test.js`: X.16 (acciones), X.17 (escritura de campos), X.18 (evaluación de la Casa), X.19 (formulario), X.20 (resultados) y X.21 (el código). Las 6 pasan. X.10 cambia en dos líneas. |

#### 2. Criterios aplicados donde las fases anteriores no fijaban un valor

- **La Casa es la primera unidad de `evaluarPI`.** `evaluarMatriz('PI')` devuelve la evaluación de la Casa y `actualizarMatriz` la trata como a cualquier otra matriz; el cronograma y el seguimiento se suman como unidades independientes en los commits siguientes (D1).
- **El formulario solo se redibuja con "+", "−" y "Borrar Prioridades".** Escribir en un campo o elegir un nivel nunca lo redibuja: así el cursor no se pierde mientras el estudiante teclea. La pantalla se mantiene al día con `sincronizarCasaPI`, que solo toca atributos y texto de nodos que ya existen. Los resultados sí se redibujan completos en cada cambio, como en los demás módulos.
- **El diálogo de confirmación vive en una sola función.** `confirmarAccion` es la única que abre el diálogo nativo; el resto recibe la respuesta ya resuelta como una función inyectada, de modo que la suite prueba las acciones sin navegador.
- **Los mensajes salen junto a su zona.** Hay un nodo de mensaje oculto por zona (objetivos, iniciativas y escala) para el máximo de una lista y el rechazo de un valor de la escala; el siguiente evento de la Casa lo borra. Los errores de una Casa inválida siguen saliendo por el contenedor de errores de la sección.
- **Un selector por cruce.** Cada cruce tiene cuatro opciones: "Sin relación" y los tres niveles, que muestran entre paréntesis el valor vigente de la escala, de modo que cambiar la escala cambia lo que muestran todos los cruces sin volver a valorar. El estado guarda el nivel y nunca el número; "sin relación" se guarda como null.
- **Lo que no cuenta se ve.** Un objetivo o una iniciativa sin descripción sigue apareciendo en las listas y en la cuadrícula, con su encabezado atenuado y marcado "(sin descripción)" y sus cruces deshabilitados; conserva lo que ya tenía valorado. No cuenta en el cálculo ni aparece en las tablas de resultados.
- **Tres estados de pantalla.** Casa vacía: se oculta la cuadrícula y aparece un párrafo que dice qué falta; el contenedor de resultados muestra la pista que ya usan todas las matrices cuando no hay resultado. Casa sin orden: el total de importancias y la tabla de objetivos, con el aviso de la prueba PI.11 debajo, sin tablas de iniciativas ni de orden. Casa completa: las tres tablas.
- **La importancia inválida se acepta y se marca.** Se guarda tal como se escribe y la Casa queda inválida con un error por objetivo (D5); nunca se rechaza. El valor de un nivel de la escala solo se valida y se escribe al confirmar el campo (`change`), no tecla por tecla (`input`); se guarda como texto sin espacios en los extremos y, si el Validador lo rechaza, no se escribe nada, se muestra el mensaje junto a la escala y el campo recupera el valor anterior.
- **El botón de exportar queda deshabilitado en PI** hasta el commit 8.
- **El foco vuelve al botón pulsado.** Después de redibujar por "+", "−" o "Borrar Prioridades", si el botón sigue habilitado.
- **El cambio de plan.** La Construction II pasa de siete a ocho commits; las fichas, el selector de iniciativa y "Limpiar Datos" son ahora el commit 5.

#### 3. Verificación

La suite se ejecuta con `node` sobre el archivo `elaboration1.test.js` de la carpeta de pruebas. Resultado final: 89 de 90 comprobaciones correctas. El único fallo es X.1, con el mismo mensaje de antes: enumera solo a `MotorGraficos` (falta `dibujarCronograma`), que llega en el commit 6. Las 83 comprobaciones correctas anteriores siguen correctas (X.10 con su aserción actualizada, descrita abajo).

- **X.16.** `accionPI`: "+" y "−" con confirmación, quitar siempre el último incluso vacío, los máximos de 50, quitar una iniciativa o un objetivo descarta su columna o su fila (casos A y B de PI.5), `iniciativaElegida` a null cuando deja de existir, y "Borrar Prioridades" con y sin confirmación.
- **X.17.** `escribirCampoPI`: el valor de la escala con rechazo, texto y signo, los cruces vacíos como null, y las descripciones e importancias tal como llegan, con los resultados numéricos de PI.7 y PI.8.
- **X.18.** `evaluarCasaPI`: los cuatro casos de Casa vacía, vacía antes de validar, sin orden, inválida (importancia, nivel y escala), lo que no cuenta, y que los errores del cronograma y del seguimiento no son de la Casa.
- **X.19.** `formularioCasa`: campos, cruces con sus cuatro opciones y su opción elegida, botones, zonas de mensaje, encabezados, lo que no cuenta, el nivel alterado, el estado sin datos, la Casa de 50 por 50 (2 500 cruces) y las reglas de CSS de la cuadrícula.
- **X.20.** `resultadosCasa`: las tres tablas con los valores de PI.6, PI.7, PI.9, PI.11 y PI.12, los empates y el aviso sin orden.
- **X.21.** Por lectura del código: una sola llamada al diálogo nativo dentro de `confirmarAccion`, el cableado exactamente una vez y el botón de exportar deshabilitado en PI.
- **Modificación de X.10.** Es la única prueba existente que cambia: el comentario y la aserción sobre `evaluarMatriz('PI')`, que antes esperaba la evaluación provisional `{ estado: 'vacia', errores: [] }` y ahora espera `{ estado: 'vacia', errores: [], detalle: [], faltantes: ['objetivos', 'iniciativas'] }`, porque la evaluación provisional que fijaba deja de existir.

Treinta y una mutaciones, cada una sobre una copia del proyecto completo fuera del repositorio. Todas hicieron fallar comprobaciones nuevas:

- **Acciones (X.16):** el máximo de objetivos en 51 (4 comprobaciones); "−" sin confirmación (9); "−" que ignora la respuesta (7); "−" que quita el primero (37); "−" de objetivos que no quita su fila (4); "−" de iniciativas que no quita su columna (11); "+" de objetivos sin su fila (4); "+" de iniciativas sin su columna (6); "Borrar Prioridades" sin confirmación (3); "Borrar Prioridades" que vacía la cuadrícula (1); `iniciativaElegida` sin normalizar al quitar (2); y "−" sobre una lista vacía que pide confirmación (1).
- **Escritura (X.17):** la escala sin pasar por el Validador (21); sin recortar los espacios (1); guardada como número (2); un cruce vacío guardado como cadena vacía (2); la importancia inválida rechazada (3); y la descripción recortada al escribirla (2).
- **Evaluación (X.10, X.18 y X.20):** vacía decidida con `every` en lugar de `some` (5, repartidas en X.10, X.18 y X.20); vacía decidida después de validar (1); y sin filtrar los errores por la unidad "casa" (2).
- **Formulario (X.19) y resultados (X.20):** la celda sin la opción elegida (2); la celda deshabilitada solo por el objetivo (1); un nivel alterado que deja la primera opción elegida (1); la tabla de objetivos con los que no tienen descripción (1); las otras tablas mostradas sin orden (1); los números con dos decimales (22, repartidas en X.17, X.19 y X.20); y la tabla de orden en el orden de la lista (4).
- **Código (X.21):** un segundo uso del diálogo nativo (1); el botón de exportar habilitado en PI (1); y `actualizarMatriz` sin llamar a `sincronizarCasaPI` (1).

Zona horaria: fijar la variable `TZ` desde la consola no surtió efecto en esta máquina; se fijó la zona dentro del proceso, antes de cargar la aplicación, y en cada corrida se verificó el nombre de la zona efectiva y el desfase local del 14/03/2027. Con Nueva York, Madrid y Auckland la suite da 89 de 90, con el mismo único fallo en X.1 y con la salida idéntica entre las tres corridas.

#### Puntos nuevos marcados [VERIFICAR] en este bloque

1. La redacción de las tres confirmaciones y de los tres textos de lo que falta sigue provisional.
2. Con la Casa sin orden no se muestran las filas 108 a 110, solo el total de importancias, los objetivos y el aviso.
3. Los cruces de objetivos o iniciativas sin descripción quedan deshabilitados pero visibles y conservan su valoración.
4. La opción sin relación se llama "Sin relación" y las otras muestran el valor de la escala entre paréntesis.
5. El tiempo de respuesta con la cuadrícula en su máximo de 50 por 50 no tiene un objetivo acordado y su medición en un navegador real está pendiente del juez.
6. Un mensaje de máximo o de rechazo permanece hasta el siguiente evento de la Casa y no se borra al cambiar de sección.
7. El diálogo de confirmación es el nativo del navegador, que puede estar bloqueado por la configuración de quien usa la aplicación, y entonces las acciones que piden confirmación no se ejecutan.
8. La suite no ejecuta los eventos ni la sincronización de la pantalla, solo las funciones de datos y los constructores de nodos, y el resto se comprueba leyendo el código y en un navegador.
9. Las fichas de objetivos e iniciativas existen en el estado pero todavía no tienen pantalla (commit 5).
10. Con la Casa vacía una importancia inválida no se marca ni produce error, porque la Casa se decide vacía antes de validar.
11. El valor de la escala se guarda como texto y no como número.

Ninguno de estos puntos es un punto para el profesor y ninguno pasa a resuelto.

### Quinto bloque: las fichas de objetivos y de iniciativas

Este bloque cubre las fichas de la Casa: la ficha de cada objetivo (definición, medición y responsables), la ficha de cada iniciativa (las seis preguntas), el selector por número bajo cada lista, el botón "Limpiar Datos" y el rótulo que sigue a la descripción. Con él, el estudiante ya puede completar la ficha de cada objetivo y de cada iniciativa en el navegador. El plan sigue siendo de ocho commits y quedan el cronograma (commit 6), el seguimiento (commit 7) y el exportador (commit 8). El bloque incluye además un refuerzo de pruebas para un hueco que el juez encontró en el commit 4: X.17 escribía los datos de la Casa sin pasar por `evaluarCasaPI`, de modo que ninguna prueba detectaba que la evaluación ignorara la escala guardada en el estado; la prueba nueva X.25 cierra ese hueco.

#### 1. Qué se implementó

| Pieza | Estado |
|---|---|
| Constantes | `FICHAS_PI` reúne por lista el prefijo, el título, la etiqueta del selector, el texto de "sin elegir", la confirmación y los campos con sus etiquetas, en el orden de la ficha de la Construction I. `fichaElegidaPI` guarda, por lista, el renglón elegido en la pantalla; no se guarda en el estado. |
| Limpieza de la ficha | `limpiarFichaPI(pi, lista, indice, confirmar)` devuelve "borrado", "cancelado" o "desconocida". Sustituye la ficha del renglón por una en blanco de la forma canónica y no toca la descripción, la importancia, el rango, las actividades ni las valoraciones. |
| Selector y elección vigente | `grupoFichaPI` construye la ficha de una lista: título, selector por número con una opción "sin elegir" y el cuerpo del renglón elegido, oculto si no hay ninguno; con la lista vacía no devuelve nada, pero normaliza antes la elección. `fichaVigentePI` es el único lugar que normaliza la elección. `rotuloFichaPI` da el rótulo, por ejemplo "Objetivo 2: Ampliar cobertura" o "Objetivo 2 (sin descripción)". |
| Cuerpo de la ficha | `nodosCuerpoFichaPI` construye el rótulo, una `textarea` por pregunta con el texto guardado como contenido y el botón "Limpiar Datos" con la lista a la que pertenece. |
| Cambio en `formularioCasa` | Cada grupo (objetivos e iniciativas) termina con la ficha de su lista, después de la zona de mensaje. |
| Sincronización y acciones de pantalla | `sincronizarFichasPI` reescribe los rótulos del selector y el de la ficha abierta sin crear ni quitar nodos; `elegirFichaPI` cambia el cuerpo de la ficha; `ejecutarLimpiarFichaPI` confirma, limpia, guarda, dibuja de nuevo solo el cuerpo y devuelve el foco al botón. |
| Cableado en la Vista | La llamada a `sincronizarFichasPI` en `actualizarMatriz`; el bloque del selector al comienzo de la rama de los eventos `input` y `change` de `despacharEvento`; la guarda que evita recalcular la Casa al escribir en una ficha; y el caso `limpiarFicha` del `switch` de acciones. |
| CSS | Un bloque de seis reglas después de la marca de campos inválidos: el recuadro de la ficha, su título, el rótulo, cada campo, la etiqueta y la `textarea` ajustada al ancho. |
| Cinco líneas reescritas del script | La segunda línea del comentario del separador de la sección PI, el comentario de `formularioCasa`, las dos líneas `mensaje('objetivos')` y `mensaje('iniciativas')` (que ahora llevan coma) y la llamada `actualizarMatriz(matriz);` del bloque PI (que ahora lleva la guarda). |
| Pruebas automáticas | 4 pruebas nuevas en `elaboration1.test.js`: X.22 (etiquetas y limpieza), X.23 (la ficha en pantalla), X.24 (el código) y X.25 (refuerzo de la evaluación). Las 4 pasan. Cambian cinco líneas de pruebas existentes: la línea 3 (el comentario de cabecera) y las cuatro definiciones de selectores de X.19. Resultado final: 93 de 94, con X.1 como único fallo. |

#### 2. Criterios aplicados donde las fases anteriores no fijaban un valor

- **La ficha va bajo su lista y siempre está a la vista.** No hay botón "Ver Fichas": basta elegir el renglón en el selector para ver su ficha.
- **Se puede elegir cualquier renglón.** Un renglón sin descripción se ofrece como "(sin descripción)" en el selector y en el rótulo, y su ficha se puede completar igual.
- **La elección no se guarda.** Al recargar vuelve a "sin elegir", y no es `iniciativaElegida`, que es la del cronograma y llega con el commit 6.
- **La elección se normaliza en un solo lugar.** `fichaVigentePI` devuelve el renglón elegido o null; si el renglón ya no existe, la variable vuelve a null, de modo que agregar otro renglón después no hace reaparecer la ficha. Esto incluye la lista que se queda sin renglones: `grupoFichaPI` normaliza la elección antes de devolver vacío, de modo que el primer renglón agregado después tampoco reabre la ficha. La lectura del propio commit encontró ese caso y se corrigió dentro del mismo commit.
- **Los textos son `textarea` y se guardan tal como se escriben.** No se recortan ni se sustituye ningún carácter, y se leen y se escriben como contenido, nunca como atributo `value`.
- **Escribir en una ficha guarda y no recalcula la Casa.** Las fichas no entran en ningún cálculo. Todo evento de la sección PI borra los mensajes de la Casa, incluido escribir en una ficha, elegir un renglón y limpiarla.
- **"Limpiar Datos" existe una vez por ficha abierta.** Siempre pide confirmación, aunque la ficha ya esté vacía, y sustituye la ficha por una en blanco.
- **Una Casa vacía o inválida no impide las fichas.** Las fichas se dibujan en cuanto hay renglones en la lista, sin depender del estado de la Casa.
- **Los rótulos siguen a la descripción sin redibujar nada.** Al escribir una descripción cambian el texto de la opción del selector y el rótulo de la ficha abierta; no se crean ni se quitan nodos, de modo que el cursor no se pierde.
- **El selector, el cuerpo y "Limpiar Datos" no redibujan el formulario.** Elegir un renglón cambia solo el cuerpo de esa ficha, y limpiar la ficha dibuja de nuevo solo su cuerpo; el formulario completo sigue redibujándose solo con "+", "−" y "Borrar Prioridades".
- **Cuatro líneas de X.19 cambian.** X.19 contaba como cruces todos los `select` del formulario; con las fichas aparecen dos `select` más que no son cruces. Las definiciones `selects`, `selectsH`, `selectsK` y `selectsG` ahora cuentan solo los `select` que tienen `data-campo`, que son los de los cruces. No cambia lo que X.19 comprueba.
- **El refuerzo X.25.** La prueba compara los resultados de `evaluarCasaPI` con los de PI.7 y PI.8 después de cambiar la escala y las importancias en el estado, de modo que una evaluación que ignore la escala guardada o la importancia guardada falla.

#### 3. Verificación

La suite se ejecuta con `node` sobre el archivo `elaboration1.test.js` de la carpeta de pruebas. Resultado final: 93 de 94 comprobaciones correctas. El único fallo es X.1, con el mismo mensaje de antes: enumera solo a `MotorGraficos` (falta `dibujarCronograma`), que llega en el commit 6. Las 89 comprobaciones correctas anteriores siguen correctas con el mismo texto.

- **X.22.** Las etiquetas y las confirmaciones de `FICHAS_PI`, los textos de ficha escritos con `escribirCampoPI` y guardados tal como llegan, que las fichas no entran en los cálculos, y `limpiarFichaPI` con sus tres resultados, el renglón elegido y los bordes.
- **X.23.** Los rótulos, la normalización de `fichaVigentePI`, el grupo y el cuerpo de la ficha en nodos, las descripciones repetidas, el renglón sin descripción, la integración en `formularioCasa`, los 51 elementos del selector con 50 renglones y que una lista que se vacía no deja su elección guardada.
- **X.24.** Por lectura del código: el cableado exactamente una vez, la escritura en una ficha sin recalcular ni redibujar, las acciones de ficha sin `renderFormulario`, las reglas de CSS y que el comentario anterior de `formularioCasa` ya no existe.
- **X.25.** `evaluarCasaPI` con la escala y las importancias guardadas en el estado, contra las tablas de PI.7 y PI.8.
- **Modificación de pruebas existentes.** Cinco líneas: la línea 3, que solo agrega "; fichas: X.22 a X.25" al comentario de cabecera, y las cuatro definiciones de selectores de X.19, descritas arriba. Ninguna aserción existente cambia.

Cuarenta y cinco mutaciones, cada una sobre una copia del proyecto completo fuera del repositorio: las 39 de la lista (a a am), cinco variantes que cubren la segunda mitad de las mutaciones x, y, aa, ab y ac, y la mutación (an), que devuelve `grupoFichaPI` al orden anterior. Todas hicieron fallar comprobaciones nuevas, sin tocar las anteriores salvo X.19 y X.21 donde se indica:

- **Limpieza (X.22):** sin confirmación (11 comprobaciones); limpia aunque se cancele (6); limpia siempre el renglón 0 (2); vacía también la descripción (3); sustituye el elemento completo (3); acepta un índice igual a la cantidad (1); acepta un índice como texto (1); vacía cada clave en vez de reemplazar (1); pide la confirmación de la otra lista (2); cualquier respuesta no nula como sí (6); `escribirCampoPI` que recorta (1); `escribirCampoPI` que sustituye saltos de línea y comillas (2); y un texto de confirmación cambiado (1).
- **Elección vigente y selector (X.23):** sin reiniciar la variable (10); índice igual a la cantidad (8); índice como texto (2); una sola variable para las dos listas (4); la descripción como value de las opciones (6); solo los renglones con descripción (3); sin marcar `selected` (3); selector con la lista vacía (4 en X.23 y 1 en X.19); `grupoFichaPI` que devuelve null con la lista vacía antes de normalizar la elección (4, que son las cuatro comprobaciones de la subprueba 10, dos por lista); cuerpo visible sin elección (5); textos del renglón 0 (11); texto en el atributo value (11); `rotuloFichaPI` sin recortar (1) o sin "(sin descripción)" (2); botón omitido (2) o con la lista equivocada (1); campos deshabilitados (1); ficha de iniciativas ausente de `formularioCasa` (3); ficha antes de los botones de su grupo (1); campos en otro orden (1 en X.22 y 5 en X.23); la etiqueta de un campo del objetivo cambiada (mutación x: 1 en X.22 y 1 en X.23); y la pregunta de la ficha de la iniciativa cambiada (mutación ac: 1 en X.22 y 1 en X.23).
- **Código (X.21 y X.24):** el bloque PI que recalcula siempre (1); que redibuja el formulario (1); `elegirFichaPI` que redibuja (1) o que no pasa por `fichaVigentePI` (1); `ejecutarLimpiarFichaPI` que no guarda (1) o que redibuja (1); `actualizarMatriz` sin llamar a `sincronizarFichasPI` (1); el caso `limpiarFicha` ausente (2); y un segundo uso del diálogo nativo (1 en X.21 y 1 en X.24).
- **Refuerzo (X.25):** `evaluarCasaPI` que calcula con 9, 5 y 3 fijos en vez de la escala del estado hizo fallar 31 comprobaciones de X.25 y ninguna de las pruebas anteriores.

Zona horaria: fijar la variable `TZ` desde la consola no surtió efecto en esta máquina; se fijó la zona dentro del proceso, antes de cargar la aplicación, y en cada corrida se verificó el nombre de la zona efectiva y el desfase local del 14/03/2027. Con Nueva York (240), Madrid (−60) y Auckland (−780) la suite da 93 de 94, con el mismo único fallo en X.1.

#### Puntos nuevos marcados [VERIFICAR] en este bloque

1. Las seis preguntas de la ficha de la iniciativa y los textos de las dos confirmaciones son redacción de diseño, porque el VUP no registra el texto literal de las preguntas del Excel para la iniciativa.
2. No existe el botón "Ver Fichas" del Excel: la ficha está siempre a la vista bajo su lista.
3. Se puede elegir un renglón sin descripción, a diferencia del Excel, que busca la ficha por el texto de la descripción.
4. La ficha elegida no se guarda y vuelve a "sin elegir" al recargar; no es `iniciativaElegida`, que llega con el cronograma (commit 6).
5. "Limpiar Datos" pide confirmación aunque la ficha ya esté vacía y sustituye la ficha por una en blanco, de modo que una clave ajena a la forma canónica desaparece.
6. Elegir una ficha o limpiarla borra los mensajes de la Casa, igual que escribir en un campo.
7. Un texto muy largo en las fichas cuenta contra el almacenamiento del navegador y la medición con 50 objetivos y 50 iniciativas con las fichas llenas está pendiente de la Construction III.
8. La suite no ejecuta los eventos ni la sincronización de la pantalla, solo las funciones de datos, los constructores de nodos y el texto del script, y el resto se comprueba leyendo el código y en un navegador.
9. El rango, las actividades y los avances de la iniciativa existen en el estado pero todavía no tienen pantalla (commit 6).

Ninguno de estos puntos es un punto para el profesor y ninguno pasa a resuelto.

### Sexto bloque: el dibujo del cronograma

Este bloque cubre el dibujo del cronograma: con él existe `MotorGraficos.dibujarCronograma`, que recibe un `ResultadoCronograma` ya calculado por `calcularCronograma` y dibuja su diagrama de Gantt en SVG dentro del contenedor gráfico de la sección PI. Todavía no está conectado a ninguna pantalla: nada lo llama, y la Vista que lo hará es el commit 7. Con él la prueba X.1 pasa, porque `dibujarCronograma` era el único método que le faltaba al código, y la suite queda completa en verde. El plan de la Construction II pasa de ocho commits a nueve: el cronograma se separa en este dibujo (commit 6), que es una función pura que solo genera SVG, y la Vista del Cronograma (commit 7), con el selector de iniciativa, el rango, las actividades, los mensajes y el cableado del dibujo; después vienen el seguimiento (commit 8) y el exportador (commit 9). Por eso las menciones del Quinto bloque a "commit 6" para la pantalla del cronograma y para la iniciativa elegida deben leerse ahora como commit 7, y la mención al exportador como commit 9.

#### 1. Qué se implementó

| Pieza | Estado |
|---|---|
| Ayudantes | `MESES_CORTOS_PI` (los doce nombres de mes con tres letras, en una línea después de `DIAS_SEMANA_PI`) y `aFechaPantallaPI` (corta un texto AAAA-MM-DD ya válido y lo devuelve como dd/mm/aaaa, sin `Date` y sin depender de la zona horaria; va después de `codigoDiaSemana`). |
| Dibujo | `dibujarCronograma(resultado)`, método nuevo de `MotorGraficos` después de `dibujarRadar`. Con un rango que no es "valido" deja vacío el contenedor de la sección PI y termina. Si no, dibuja un único `svg` con el resumen, la rejilla, las filas de actividades (rótulo "Actividad n" y barra con su texto emergente) y la cabecera de cinco filas (esquina, tramos de año, tramos de mes, día de la semana y número del día). Mide 140 px de rótulos más 28 px por columna (mínimo 440 px de ancho) y 110 px de cabecera más 22 px por actividad de alto. |
| CSS | Un bloque de ocho líneas después de las reglas de las fichas: el desplazamiento horizontal del contenedor de PI, el ancho libre del `svg` del cronograma y los colores de las celdas, los domingos, el resaltado del resumen, las barras y los rótulos con error. |
| Pruebas automáticas | 3 pruebas nuevas en `elaboration1.test.js`: X.26 (estructura con 14 columnas), X.27 (recortes, resumen, 365 columnas con 50 actividades, errores y rango no válido) y X.28 (bordes de los encabezados, fechas, CSS y código). Las 3 pasan. Cambia una línea de pruebas existentes: la línea 3 (el comentario de cabecera). Resultado final: 97 de 97, con X.1 en verde. |

#### 2. Criterios aplicados donde las fases anteriores no fijaban un valor

- **El dibujo solo pinta y no decide nada.** Las barras ya vienen recortadas a la línea de tiempo por `calcularCronograma` (D4 de la Construction I), igual que el estado de cada actividad y los resaltados del resumen; el dibujo no valida fechas, no recorta y no genera mensajes.
- **Un rango no válido deja el contenedor vacío.** El mensaje de rango no válido lo mostrará la Vista del Cronograma en el commit 7.
- **La geometría es fija.** Columna de día de 28 px, fila de 22 px, columna de rótulos de 140 px, cabecera de cinco filas (110 px) y ancho mínimo de 440 px para que el resumen quepa aunque el rango tenga un solo día.
- **Los encabezados de año y de mes se combinan por tramos de columnas consecutivas.** El mes se escribe con tres letras y el año con cuatro cifras si su tramo abarca dos o más columnas y con las dos últimas si abarca una sola. Los rótulos se alinean al inicio de su tramo, no centrados, para que con 365 columnas el año se vea al abrir el dibujo.
- **Los domingos van en rojo.** Tanto el código del día de la semana como el número del día.
- **Cada barra es un rectángulo rojo** con 3 px de margen arriba y abajo, de la columna desde a la columna hasta, con un texto emergente "Actividad n: termina el dd/mm/aaaa" tomado de la fecha de fin, que nunca se recorta.
- **Cada actividad tiene su fila y su rótulo "Actividad n" por posición,** aunque no tenga barra (incompleta, inválida o fuera del rango). El rótulo de una actividad inválida lleva además " (error)" y un color propio.
- **El resumen es una sola línea sobre los encabezados** ("Inicio más temprano:" y "Fin más tardío:" con su fecha). Una fecha lleva fondo amarillo solo si su resaltado es true. Sin ninguna actividad con fechas dice "Sin actividades con fechas." y no resalta nada.
- **Las fechas se muestran como dd/mm/aaaa por corte de texto,** sin `Date` y sin depender de la zona horaria.
- **El contenedor se desplaza en horizontal y el `svg` tiene ancho fijo.** Con 365 columnas el dibujo mide 10360 px; la regla `.grafico svg.cronograma` anula el `max-width: 100%` de `.grafico svg` solo para el cronograma.
- **Orden de los nodos.** Toda la rejilla se dibuja antes que cualquier barra, para que no las cruce, y cada rectángulo amarillo se dibuja antes del texto de su fecha, para que no lo tape.
- **Ninguna pantalla lo llama todavía.** No hay ninguna llamada al dibujo en la Vista; la prueba X.28 comprueba que el texto del script no contiene ninguna.

#### 3. Verificación

La suite se ejecuta con `node` sobre el archivo `elaboration1.test.js` de la carpeta de pruebas. Resultado final: 97 de 97 comprobaciones correctas, sin ningún fallo. X.1, que fallaba desde el commit 1 porque faltaba `dibujarCronograma`, pasa. Las 93 comprobaciones correctas anteriores siguen correctas con el mismo texto.

- **X.26.** La estructura del SVG del caso de PI.18 (28/12/2026 al 10/01/2027, tres actividades): la raíz y sus atributos, las 33 celdas, los 39 textos, las tres barras, el único resaltado, las 19 líneas de la rejilla, el orden de los nodos y que dibujar de nuevo deja un solo hijo.
- **X.27.** El recorte de las barras en PI.19 con una cuarta actividad y con otro rango, que solo se resalta lo que difiere del rango, 365 columnas con 50 actividades (PI.20) y sin actividades, la actividad inválida y la incompleta (PI.26) y seis rangos no válidos (PI.17), que dejan el contenedor sin hijos.
- **X.28.** Los tramos de año y de mes en los bordes (una columna, cambio de año, dos columnas, año bisiesto y el cambio de hora de marzo de 2027), `aFechaPantallaPI` y `MESES_CORTOS_PI`, las ocho líneas de CSS exactamente una vez cada una, y que el código no contiene ninguna llamada al dibujo ni `Date` en el cuerpo del método ni en `aFechaPantallaPI`.
- **Modificación de pruebas existentes.** Una línea: la línea 3, que solo agrega "; cronograma: X.26 a X.28" al comentario de cabecera. Ninguna aserción existente cambia.

Cuarenta y siete mutaciones, cada una sobre una copia del proyecto completo fuera del repositorio. Todas hicieron fallar comprobaciones nuevas y ninguna impidió que el script cargara:

- **Medidas:** ancho de columna 27 (19 comprobaciones: 5 en X.26, 7 en X.27 y 7 en X.28); columna de rótulos de 110 (20: 5, 7 y 8); alto de fila 20 (15: 5, 8 y 2); cabecera de cuatro filas (13: 4 y 9); sin ancho mínimo (1, en X.28); ancho mínimo 420 (1, en X.28); y verticales de la rejilla desde y 0 (1, en X.26).
- **Barras:** una columna a la derecha (4: 1 y 3); una columna menos de ancho (4: 1 y 3); sin margen vertical (4: 1 y 3); sin texto emergente (2: 1 y 1); emergente sin pasar por `aFechaPantallaPI` (5: 1 y 4); y omitir las barras cuya columna inicial pasa de 14 (2, en X.27).
- **Domingos y rótulos:** ningún domingo en rojo (4: 1, 1 y 2); rojo solo en el código del día (4: 1, 1 y 2); rojo en los sábados (3: 1 y 2); domingos sin la clase base (4: 1, 1 y 2); rótulos desde 0 (4: 1 y 3); inválida sin "(error)" (1, en X.27); e inválida sin su clase de color (1, en X.27).
- **Encabezados:** año de cuatro cifras desde tres columnas (1, en X.28); año sin combinar (5: 4 y 1); mes sin combinar (10: 4, 3 y 3); año de una columna con cuatro cifras (2, en X.28); año y mes centrados (5: 1 y 4); sin la última columna (9: 4, 1 y 4); sin la celda de la esquina (3: 2 y 1); y un nombre de mes mal escrito (2: 1 y 1).
- **Resumen y rango:** amarillo del inicio decidido con el resaltado del fin (3: 1 y 2); amarillo del fin siempre (2, en X.27); texto de "sin actividades" cambiado (1, en X.27); resumen siempre en "Sin actividades con fechas." (13: 4 y 9); amarillo del inicio después de su fecha (1, en X.27) y el del fin (2: 1 y 1); un rango no válido que no termina antes de dibujar (6, en X.27); y el dibujo en el contenedor de otra matriz (1, en X.26).
- **Rejilla y svg:** falta la última vertical (3: 2 y 1); rejilla después de las barras (1, en X.26); svg sin la clase `cronograma` (1, en X.26); y svg sin `width` ni `height` (6: 1, 3 y 2).
- **Código:** `aFechaPantallaPI` con día y mes invertidos (14: 3, 10 y 1); `aFechaPantallaPI` con `Date` (1, en X.28); el cuerpo del método con `new Date` (1, en X.28); y una llamada al dibujo desde `actualizarMatriz` (1, en X.28).
- **CSS:** sin la regla `.grafico svg.cronograma` (1, en X.28); sin la regla `#matriz-pi .grafico` (1, en X.28); y otro color de resaltado (1, en X.28).

Zona horaria: fijar la variable `TZ` desde la consola no surtió efecto en esta máquina; se fijó la zona dentro del proceso, antes de cargar la aplicación, y en cada corrida se verificó el nombre de la zona efectiva y el desfase local del 14/03/2027. Con Nueva York (240), Madrid (−60) y Auckland (−780) la suite da 97 de 97.

#### Puntos nuevos marcados [VERIFICAR] en este bloque

1. Los rótulos de las filas son "Actividad n" por posición porque el `ResultadoCronograma` no trae descripciones, mientras que el Excel muestra la descripción en la misma hoja; la Vista del Cronograma (commit 7) decide cómo ve el estudiante la descripción junto a cada fila.
2. El año y el mes se rotulan al inicio de su tramo y no centrados, para que con 365 columnas el año se vea al abrir el dibujo; es una diferencia de presentación con las celdas combinadas del Excel.
3. El mes se abrevia con tres letras (PI.16 deja libre nombre o número) y el año se escribe con dos cifras cuando su tramo es de una sola columna.
4. Los colores (barras y domingos en rojo, resumen en amarillo) y las medidas (28 px, 22 px, 140 px, 440 px) son de diseño: no vienen del Excel ni del VUP.
5. Con 365 columnas el dibujo mide 10360 px de ancho y se desplaza en horizontal dentro de su contenedor, y los rótulos de las filas y el resumen se desplazan con él y no quedan fijos; si eso resulta incómodo se decide en la Construction III.
6. El resumen usa posiciones fijas pensadas para una tipografía común; con otra, una fecha podría ocupar más que su recuadro amarillo de 76 px, y se verifica en un navegador.
7. La suite comprueba la estructura del SVG con un DOM simulado (coordenadas, textos, clases y orden), no cómo se ve en pantalla, que se verifica en un navegador real.
8. El dibujo todavía no está conectado a ninguna pantalla: llega con la Vista del Cronograma (commit 7).

Ninguno de estos puntos es un punto para el profesor y ninguno pasa a resuelto.

### Séptimo bloque: la Vista del Cronograma

Este bloque cubre la Vista del Cronograma: un selector de iniciativa, el rango temporal estimado, la tabla de actividades con su fecha de fin calculada, los mensajes de ausencia y de error, los botones "+", "−", "Eliminar Actividades" y "Borrar Linea de Tiempo" con sus confirmaciones, y el cableado que dibuja el diagrama. Con él la sección PI tiene dos pantallas, Casa y Cronograma, con un subnav de dos botones, y el dibujo del Sexto bloque ya está conectado a la pantalla. Quedan para los dos últimos commits el seguimiento (commit 8) y el exportador (commit 9). Este commit resuelve los puntos [VERIFICAR] 1 y 8 del Sexto bloque: el 1, porque la tabla de actividades hace de leyenda de los rótulos "Actividad n" del diagrama, y el 8, porque el dibujo ya tiene quien lo llame.

#### 1. Qué se implementó

| Pieza | Estado |
|---|---|
| Constantes y funciones puras | Seis constantes (`MAXIMO_ACTIVIDADES_PI`, `MENSAJE_MAXIMO_ACTIVIDADES_PI`, `MENSAJES_ESTADO_CRONOGRAMA_PI`, `CONFIRMACIONES_CRONOGRAMA_PI`, `RUTA_DURACION_PI` y `estadoPantallaPI`) y seis funciones puras: `actividadNuevaPI`, `iniciativaElegidaVigentePI` (la única que decide si la elegida cuenta), `iniciativasConDescripcionPI`, `accionCronogramaPI` (las cuatro acciones sobre la iniciativa elegida, con la confirmación inyectada), `evaluarCronogramaPI` (estado, mensaje, errores acotados a la iniciativa elegida y resultado del Motor, siempre calculado) y `modeloCronogramaPI` (duración, fechas de fin en dd/mm/aaaa y marcas de error). Van en una zona nueva después de `evaluarPI`. |
| Constructores de nodos | `formularioCronograma` (selector, mensajes, rango, tabla de actividades y botones, ya al día al construirse), `formularioPI` (el subnav y los dos grupos de pantalla) y `estadoPantallaPI`. Van después de `formularioCasa`. |
| Funciones de la Vista | Siete funciones después de `ejecutarLimpiarFichaPI`: `sincronizarCronogramaPI` (la única que pinta el diagrama y la única dueña del contenedor gráfico de PI), `sincronizarPantallaPI`, `mostrarPantallaPI`, `reconstruirCronogramaPI`, `elegirIniciativaCronogramaPI`, `ejecutarAccionCronogramaPI` y `alEscribirCronogramaPI`. |
| Cambios a código existente | Once líneas del script, en siete lugares: el comentario de zona de la Casa; el comentario de `escribirCampoPI` (tres líneas) con el bloque nuevo que valida la duración; las dos líneas de `evaluarPI`, que ahora devuelve `{ casa, cronograma }`; las dos líneas de `actualizarMatriz` que vaciaban el gráfico, que ahora excluyen a PI, y la llamada nueva a `sincronizarPantallaPI`; el comentario de `mostrarMatriz`, que ahora dice commit 9; el caso 'PI' de `renderFormulario`, que ahora llama a `formularioPI`; y la zona del mensaje de rechazo en `despacharEvento`. `despacharEvento` gana además el bloque del selector, el guardia de la duración, la llamada a `alEscribirCronogramaPI` y los casos 'pantallaPI' y de las cuatro acciones. |
| CSS | Un bloque de siete líneas después del bloque del cronograma: el subnav y su botón activo, la lista roja de errores, las etiquetas del rango, el ancho del campo de duración y el Fin de cada actividad. |
| Pruebas automáticas | 6 pruebas nuevas en `elaboration1.test.js`: X.29 (acciones), X.30 (escritura), X.31 (evaluación), X.32 (modelo), X.33 (formularios) y X.34 (el código). Las 6 pasan. Cuatro cambios a pruebas existentes: la línea 3, la cadena de X.21, la descripción de X.28 y el ítem 8 de X.28; y una aserción nueva en X.28 (la rejilla sin actividades). Resultado final: 103 de 103. |

#### 2. Criterios aplicados donde las fases anteriores no fijaban un valor

- **La sección PI se divide en dos pantallas con un subnav.** La pantalla activa no se guarda: vive en `estadoPantallaPI`, se conserva mientras la página siga abierta y al recargar se abre la Casa. El Seguimiento será una tercera pantalla que se abre desde una actividad, no una pestaña.
- **Qué se oculta en cada pantalla.** Con la Casa activa se ven el formulario de la Casa, los errores y los resultados, y el contenedor gráfico está oculto. Con el Cronograma activo se ve la pantalla del cronograma y el gráfico, y los errores y resultados de la Casa están ocultos. Se oculta con el atributo hidden.
- **El selector lista las iniciativas con descripción, en orden de número.** El rótulo es "Iniciativa n: descripción" con el número de la lista completa. Una elegida que pierde su descripción se trata como no elegida sin borrar el índice guardado, y la regla vive en una sola función.
- **Los mensajes de ausencia salen en un párrafo amarillo** con los literales del Excel, y **los errores del Validador salen en una lista roja**, acotados a la iniciativa elegida: no entran los de la Casa, los del seguimiento ni los de otras iniciativas.
- **El rango son dos campos de fecha nativos** que guardan el texto tal como llegan y, cuando el rango es válido, muestran "Duración: n días". Un campo con una fecha inválida guardada se marca con aria-invalid.
- **El cronograma se calcula aunque el rango no sea válido,** de modo que las fechas de fin de las actividades se conservan (PI.25 y PI.26). Con un rango no válido no se dibuja nada.
- **"Borrar Linea de Tiempo" siempre pide confirmación,** también con el rango ya vacío. Solo vacía el rango de la iniciativa elegida y no existe sin iniciativa elegida.
- **"+ Agregar actividad" tiene un máximo de 50** con el literal del Excel, y no se deshabilita: el máximo se avisa al pulsarlo.
- **"− Quitar la última actividad" y "Eliminar Actividades" siempre piden confirmación** (la primera también con la última actividad en blanco) y se deshabilitan con 0 actividades. Ninguna toca el rango ni otras iniciativas.
- **La duración se rechaza al confirmar el campo.** Un 0, un negativo, un decimal o un texto se rechazan con el mensaje del Validador, el campo recupera su valor anterior y el mensaje sale junto a la tabla. En blanco se acepta.
- **La descripción y el responsable de una actividad solo se guardan.** Las fechas de inicio y la duración recalculan el Fin y redibujan el diagrama.
- **El diagrama se calcula y se pinta solo con la pantalla Cronograma activa,** desde una única función, que es la única dueña del contenedor gráfico de PI; por eso `actualizarMatriz` deja de vaciar ese contenedor para PI.
- **Los rótulos del diagrama siguen siendo "Actividad n"** y la tabla de actividades es su leyenda.
- **`evaluarPI` devuelve `{ casa, cronograma }`** como dos unidades independientes (D1).
- **No hay fecha sugerida ni botón de Seguimiento.** Mtx no propone fechas de inicio y el seguimiento llega en el commit 8.

#### 3. Verificación

La suite se ejecuta con `node` sobre el archivo `elaboration1.test.js` de la carpeta de pruebas. Resultado final: 103 de 103 comprobaciones correctas, sin ningún fallo.

- **X.29.** Las constantes, `actividadNuevaPI`, `iniciativasConDescripcionPI`, `iniciativaElegidaVigentePI` y las cuatro acciones de `accionCronogramaPI` con sus confirmaciones, el máximo de 50, lo que no se toca y las acciones sin iniciativa vigente o desconocidas.
- **X.30.** La ruta de la duración, los valores que se rechazan y los que se aceptan (incluido el caso de 50 actividades) y que el rango, las fechas y los textos se guardan tal como llegan.
- **X.31.** La evaluación de la iniciativa elegida: sin iniciativa, sin rango, rango no válido, PI.18, PI.26 a, b, c, d y e, solo los errores de la iniciativa elegida y las unidades independientes de `evaluarPI`.
- **X.32.** El modelo: la duración en singular y en plural, las fechas de fin en dd/mm/aaaa, las marcas de fecha inválida y el caso de 50 actividades.
- **X.33.** Los nodos del formulario con el DOM simulado: opciones del selector, mensaje, errores, campos del rango, tabla, botones, marcas, que nada choca con la Casa ni con las reglas CSS y el subnav con sus dos grupos.
- **X.34.** Por lectura del código: los literales una sola vez, la única llamada al dibujo, el cableado, el orden dentro de `despacharEvento`, los cuerpos de las funciones de pantalla, los 21 nombres nuevos, el CSS y que el marcado no cambia.
- **Modificación de pruebas existentes.** Cuatro líneas: la línea 3, que agrega "; vista del cronograma: X.29 a X.34" al comentario de cabecera; la cadena de X.21, que ahora busca `formularioPI`; la descripción de X.28, que ahora dice que el código tiene una sola llamada al dibujo; y el ítem 8 de X.28, que ahora espera una llamada y no ninguna. Además X.28 gana una aserción nueva: sin actividades, la rejilla del cuerpo mide el ancho de las columnas y no el del svg. Cubre una mutación que sobrevivió en la verificación del commit 6.

Ochenta y dos mutaciones, cada una sobre una copia del proyecto completo fuera del repositorio. Una sobrevivió, la de "Borrar Linea de Tiempo" deshabilitado con el rango vacío (bb); se agregó la aserción que faltaba a X.33 y quedó muerta con 1 comprobación. Las otras 81 hicieron fallar comprobaciones nuevas o existentes y ninguna impidió que el script cargara:

- **Acciones (X.29):** máximo de 51 (3 comprobaciones); tope con `>` (2); agregar sin devolver nunca el máximo (2); "−" sin confirmación (7); "−" que acepta cualquier respuesta (4); "−" que quita la primera (2); "−" con 0 que confirma (1); eliminar sin confirmación (3); eliminar que vacía el rango (1); eliminar que vacía todas las iniciativas (1); borrar sin confirmación (3); borrar sin confirmación con el rango vacío (1); borrar solo la fecha inicial (2); borrar que vacía las actividades (1); borrar que pone la iniciativa elegida en null (2); acción desconocida decidida después de mirar la iniciativa (9); acciones sin iniciativa que actúan sobre la 0 (12); actividad nueva que comparte sus avances (2); y una palabra cambiada en la confirmación de borrar (3: 2 en X.29 y 1 en X.34).
- **Iniciativa vigente:** acepta una sin descripción (6: 5 en X.29 y 1 en X.31); no exige un índice entero (5: 1 en X.18, X.29, X.31, X.32 y X.33); acepta un índice igual a la cantidad (1); pone null en la elegida cuando no es vigente (11: 10 y 1); y cuenta una descripción de espacios (4: 3 en X.29 y 1 en X.33).
- **Escritura (X.30):** la duración sin pasar por el Validador (22); guardada recortada (1); la ruta sin ancla inicial (1) o final (2); la ruta que acepta cualquier campo de actividad (8); el rechazo que devuelve aceptado (11); y el rechazo de una fecha de rango inexistente (6).
- **Evaluación (X.31 y X.34):** siempre la iniciativa 0 (2); errores de todas las iniciativas (3); errores de la Casa (1); "sinRango" clasificado como no válido (6: 4 en X.31, 1 en X.32 y 1 en X.33); "excede365" como ok (3: 2 y 1); resultado null con "sinRango" (3) o con rango no válido (3); `evaluarPI` solo con la Casa (3: 2 en X.31 y 1 en X.34); y la elección leída sin la regla de vigencia (1).
- **Modelo (X.32 y X.33):** la duración con una columna menos (6: 5 y 1); "1 días" (1); la duración con un rango no válido (7: 5 y 2); el fin en AAAA-MM-DD (10: 6 y 4); `inicioInvalido` nunca true (2: 1 y 1); y el fin de la actividad siguiente (12: 7 y 5).
- **Formulario (X.33):** opciones en orden inverso (3); valores desde 1 (3); sin la opción en blanco (3); sin `selected` (1); campos del rango de tipo texto (1); el Fin como input (1); "−" y "Eliminar" sin deshabilitar (1); "Borrar" deshabilitado con el rango vacío (1, tras agregar la aserción); los dos botones del subnav activos (2); la clase errores en el contenedor del cronograma (4); la fecha inicial inválida sin marca (2); la tabla sin la columna Fin (1); los grupos de pantalla invertidos (2); y el mensaje de estado con data-mensaje (1).
- **Cableado y código (X.21, X.24, X.28 y X.34):** una segunda llamada al dibujo (2: 1 en X.28 y 1 en X.34); `actualizarMatriz` que vacía el gráfico de PI en la rama else if (1) y en la de no ok (1); elegir iniciativa sin guardar (1); la acción del cronograma sin guardar (1); un segundo uso del diálogo nativo (3: 1 en X.21, X.24 y X.34); `alEscribirCronogramaPI` que recalcula la Casa (1); sin el guardia de input de la duración (2); `sincronizarCronogramaPI` que reconstruye el formulario (1); `mostrarPantallaPI` que guarda (1); sin cablear "Borrar Linea de Tiempo" (1); la zona del rechazo siempre en la escala (1); `sincronizarPantallaPI` sin tocar los resultados (1) o sin escribir aria-current (1); y el comentario viejo de `evaluarPI` restaurado (1).
- **CSS:** sin el comentario del bloque (2); y sin cada una de las seis reglas (1 cada una).

Zona horaria: fijar la variable `TZ` desde la consola no surtió efecto en esta máquina; se fijó la zona dentro del proceso, antes de cargar la aplicación, y en cada corrida se verificó el nombre de la zona efectiva y el desfase local del 14/03/2027. Con Nueva York (240), Madrid (−60) y Auckland (−780) la suite da 103 de 103.

#### Puntos nuevos marcados [VERIFICAR] en este bloque

1. La pantalla activa de PI no se guarda: se conserva mientras la página siga abierta y al recargar se abre la Casa.
2. Los textos del subnav, los títulos, la ayuda, las etiquetas y las dos confirmaciones de "−" y de "Eliminar Actividades" son de redacción provisional de diseño; los literales del Excel son los de PI.17, PI.20 y PI.25.
3. Los campos de fecha son nativos: el navegador los muestra en el formato de su idioma mientras la fecha de fin y el diagrama usan siempre dd/mm/aaaa; una fecha guardada que no existe (por ejemplo 2027-02-30) se ve vacía en el campo nativo pero se marca como no válida y se conserva; y mientras el estudiante teclea un año a medias el campo puede entregar fechas válidas pasajeras que muestren un error por un instante.
4. Mtx no sugiere la fecha de inicio de una actividad nueva (el Excel propone el inicio de la iniciativa para la primera y el día siguiente al fin de la anterior para las demás; punto 5 de Elaboration I).
5. El diagrama conserva los rótulos "Actividad n" y la tabla de arriba hace de leyenda.
6. Una iniciativa elegida sin descripción se trata como no elegida sin borrar el índice guardado, y vuelve a estar elegida si recupera su descripción.
7. "Borrar Linea de Tiempo" pide confirmación también con el rango vacío; "−" la pide también con la última actividad en blanco; "Eliminar Actividades" la pide salvo con 0 actividades.
8. La duración se valida al confirmar el campo y el resto de los campos se guardan al escribir; descripción y responsable solo guardan.
9. El diagrama solo se pinta con la pantalla Cronograma activa: tras recargar la página hay que abrir la pestaña para verlo.
10. Todavía no hay botón de Seguimiento en las actividades: quedan pendientes para el commit 8 la segunda mitad de PI.21, la cláusula de Seguimiento de PI.25, PI.26 d (su parte de Seguimiento), PI.26 f y g, y PI.27.
11. La suite comprueba la estructura de las pantallas con un DOM simulado y el cableado por lectura del código, no ejecuta eventos; lo que ocurre en pantalla lo verifica el juez en un navegador real.
12. El rendimiento con 50 actividades y 365 columnas no se midió: cada cambio de fecha redibuja el diagrama completo, hasta dos veces porque el campo nativo dispara input y change.

Ninguno de estos puntos es un punto nuevo para el profesor, ninguno pasa a resuelto, y el 4 repite lo ya anotado en Elaboration I.

### Octavo bloque: la Vista del Seguimiento

Este bloque cubre la Vista del Seguimiento: la tercera pantalla de la sección PI, que muestra los avances de una actividad en una tabla (fecha, comentario y % ejecutado se escriben; % acumulado, % restante y avisos se calculan), con los botones "+ Agregar avance", "− Quitar el último avance" y "Volver al cronograma". Con él la sección PI tiene tres pantallas, Casa, Cronograma y Seguimiento; esta última se abre desde un botón en la última columna de la tabla de actividades y no tiene pestaña propia en el subnav. Queda para el último commit el exportador (commit 9). Este commit resuelve lo que el punto [VERIFICAR] 10 del Séptimo bloque dejó pendiente para él: la segunda mitad de PI.21, la cláusula de Seguimiento de PI.25, PI.26 d (su parte de Seguimiento), PI.26 f y g, y PI.27. También cierra el punto [VERIFICAR] 12 del Séptimo bloque con las cifras de rendimiento que midió el juez, que se anotan más abajo.

#### 1. Qué se implementó

| Pieza | Estado |
|---|---|
| Constantes y funciones puras | Seis constantes (`MAXIMO_AVANCES_PI`, `MENSAJE_MAXIMO_AVANCES_PI`, `CONFIRMACION_QUITAR_AVANCE_PI`, `TEXTOS_SEGUIMIENTO_PI`, `RUTA_FECHA_AVANCE_PI` y `RUTA_PORCENTAJE_AVANCE_PI`) y siete funciones puras: `avanceNuevoPI`, `actividadSeguimientoVigentePI` (decide si el seguimiento de una actividad se puede abrir), `accionSeguimientoPI` (agregar y quitar el último avance, con la confirmación inyectada), `evaluarSeguimientoPI` (el único lugar que pide el cálculo al Motor, con los errores acotados a la actividad abierta), `porcentajeSeguimientoPI`, `modeloSeguimientoPI` (cifras, avisos y marcas por avance) y `pestanaActivaPI`. Van en una zona nueva después de `modeloCronogramaPI`. |
| Constructores de nodos | `formularioSeguimiento` (la pantalla, ya al día al construirse) y los cambios a `formularioCronograma` (la séptima columna "Seguimiento" y la clase de la tabla), `formularioPI` (el cuarto nodo, el grupo del seguimiento, y la pestaña marcada con `pestanaActivaPI`) y `estadoPantallaPI` (gana el campo `actividad`). |
| Funciones de la Vista | Siete funciones después de `alEscribirCronogramaPI`: `sincronizarSeguimientoPI`, `abrirSeguimientoPI`, `cerrarSeguimientoPI`, `reconstruirSeguimientoPI`, `ejecutarAccionSeguimientoPI`, `alEscribirSeguimientoPI` y `restaurarFechaAvancePI`. |
| Cambios a código existente | Diecinueve líneas eliminadas del script: el comentario de zona de la Casa; las tres del comentario de `escribirCampoPI`, que ahora valida también la fecha y el % de un avance; las tres de `evaluarPI`, que ahora devuelve `{ casa, cronograma, seguimiento }` y recibe el índice de la actividad abierta; las dos de `estadoPantallaPI`; la del Fin y la de la llamada a `tabla` en `formularioCronograma`; las tres de `formularioPI`; las dos del comentario y la de `aria-current` de `sincronizarPantallaPI`, que además oculta el grupo nuevo y vuelve sola al cronograma si la actividad deja de ser vigente; la del mensaje de rechazo en `despacharEvento`, que ahora distingue la zona de los avances; y la lista de eventos de `arrancar`, que gana `focusout`. `despacharEvento` gana además el manejo de `focusout`, los guardias de la fecha y del % y de la fecha a medias, el bloque de la fecha rechazada, la llamada a `alEscribirSeguimientoPI` y los casos nuevos del `switch`; `mostrarPantallaPI` pone la actividad en null. |
| CSS | Un bloque de siete líneas después del bloque del cronograma: el ancho de los campos de texto de las dos tablas, el del campo del %, las cifras, los avisos y los datos de la actividad. |
| Pruebas automáticas | 5 pruebas nuevas en `elaboration1.test.js`: X.35 (puras), X.36 (escritura), X.37 (pantalla), X.38 (recarga) y X.39 (el código). Las 5 pasan. Cambian nueve líneas de pruebas existentes: la línea 3, una de X.31, cuatro de X.33 y tres de X.34. Resultado final: 108 de 108. |

#### 2. Criterios aplicados donde las fases anteriores no fijaban un valor

- **El Seguimiento es una tercera pantalla, no una pestaña.** Se abre con un botón "Seguimiento" en la última columna de la tabla de actividades del cronograma, y con ella abierta el subnav deja marcado Cronograma.
- **La pantalla y la actividad abierta no se guardan.** Viven en `estadoPantallaPI` y al recargar se abre la Casa. Todo cambio de pantalla hecho con `mostrarPantallaPI` pone la actividad en null.
- **La pantalla solo se abre con una actividad completa.** Depende de las fechas de la actividad y no del rango de la iniciativa (PI.25). Si la actividad es incompleta, no cambia nada y el literal del Excel sale junto a la tabla de actividades.
- **El botón existe en todas las filas,** también en las de una actividad incompleta; el aviso sale al pulsarlo.
- **La tabla de avances tiene siete columnas:** N.º, Fecha, Comentario, % ejecutado, % acumulado, % restante y Avisos. La fecha es un campo nativo cuyos atributos min y max son las fechas de la actividad, solo como ayuda visual: lo que decide si se acepta es el Validador.
- **El % ejecutado se escribe como número de porcentaje** (30 significa 30 %), y acepta cualquier número mayor o igual que 0.
- **El acumulado y el restante los calcula el Motor en el orden de los renglones,** no en el orden de las fechas (PI.22, caso B). Salen con dos decimales y " %", los negativos con el signo "−", y con "Sin calcular" cuando algún % no es válido (PI.26 g).
- **Los tres avisos no bloquean nada:** una fecha que no existe en el calendario, una fecha fuera de las fechas de la actividad y un acumulado mayor que 100 %. Una fecha que queda fuera porque se cambió el inicio o la duración en el cronograma se conserva y avisa (PI.27).
- **"+ Agregar avance" tiene un máximo de 20** con su mensaje junto a la tabla, y nunca se deshabilita.
- **"− Quitar el último avance" siempre pide confirmación** (también con el último avance en blanco) y se deshabilita con 0 avances.
- **El % ejecutado se valida solo al confirmar el campo.** Un valor rechazado no se escribe, el campo recupera su valor anterior y el mensaje del Validador sale junto a la tabla; el blanco se acepta.
- **La fecha del avance se valida al confirmar el campo,** contra las fechas de la actividad. Una fecha rechazada no se escribe, pero se queda en el campo, marcada, hasta que este pierde el foco: al teclear el año, el campo nativo entrega fechas a medias (0002, 0020, 0202, 2027) y restaurar en cada rechazo borraría lo que se está tecleando. Un campo con un segmento sin completar se ignora, y al perder el foco el campo se reconcilia con el modelo.
- **El comentario solo se guarda,** en los eventos input y change, tal como llega; no valida ni recalcula nada.
- **Hay un único lugar que pide el cálculo al Motor,** `evaluarSeguimientoPI`, y los errores de la pantalla se acotan a la actividad abierta: no entran los de la Casa, los del cronograma ni los de otras actividades.
- **El seguimiento se sincroniza sin redibujar la tabla,** para no perder el cursor; la tabla se dibuja de nuevo solo al abrir la pantalla y cuando cambia la cantidad de renglones.
- **`evaluarPI` devuelve `{ casa, cronograma, seguimiento }`** como tres unidades independientes (D1); el seguimiento es el de la actividad abierta y queda cerrado si no se indica ninguna.
- **Las dos reglas CSS de ancho** (los campos de texto de la tabla de actividades y de la de avances) existen para que la columna nueva no estire la página.
- **No hay gráfico del seguimiento ni exportación,** y tampoco fecha sugerida para los avances nuevos.

#### 3. Verificación

La suite se ejecuta con `node` sobre el archivo `elaboration1.test.js` de la carpeta de pruebas. Resultado final: 108 de 108 comprobaciones correctas, sin ningún fallo.

- **X.35.** Las constantes, `avanceNuevoPI`, `pestanaActivaPI` y `porcentajeSeguimientoPI`; la actividad vigente en todos sus bordes; las acciones de agregar y quitar con sus confirmaciones, el máximo y los casos sin actividad o desconocidos; la evaluación con los casos A, B y C de PI.22, PI.26 f y g y los errores acotados a cada actividad; el modelo con los avisos de PI.27; y las tres unidades de `evaluarPI`.
- **X.36.** Las dos rutas de escritura; la fecha contra las fechas de la actividad de su ruta (PI.23), las fechas que no existen y la actividad incompleta; el % ejecutado rechazado o tal como llega; el comentario; y que una escritura cambia solo su campo.
- **X.37.** Los nodos de la pantalla con el DOM simulado (casos A, B y C, sin avances, con 20, PI.26 f y g, PI.27), que nada choca con la Casa ni con las reglas CSS, la columna nueva de la tabla de actividades y el subnav con sus tres grupos.
- **X.38.** Que los avances siguen tras recargar, que la pantalla y la actividad abierta no se guardan, que el seguimiento se recalcula idéntico y que los datos inválidos de PI.26 se conservan.
- **X.39.** Por lectura del código: los literales una sola vez, un solo cálculo del seguimiento, el cableado y su orden dentro de `despacharEvento`, los cuerpos de las funciones de pantalla, los 21 nombres nuevos, el CSS y que el marcado no cambia.
- **Modificación de pruebas existentes.** Nueve líneas: la línea 3, que agrega "; vista del seguimiento: X.35 a X.39" al comentario de cabecera; en X.31, las claves de `evaluarPI`, que ahora incluyen el seguimiento; en X.33, los encabezados de la tabla de actividades, la lista de botones (tres botones "Seguimiento" más), la lista de acciones permitidas y el número de nodos de `formularioPI`, que pasa de tres a cuatro; y en X.34, el mensaje de rechazo con la zona de los avances, el retorno de `evaluarPI` y la lista de comentarios desactualizados (la frase "commit 8 de la Construction II del Módulo 4" encabeza ahora, con razón, la zona del seguimiento). Ninguna descripción de las líneas de la suite cambia.

Ochenta y cuatro mutaciones más una variante, cada una sobre una copia del proyecto completo fuera del repositorio. Todas hicieron fallar comprobaciones nuevas o existentes, salvo la variante, que es equivalente (ver al final), y ninguna impidió que el script cargara. Hubo que ajustar dos mutaciones del script de comprobación (el ancla de la mutación n y el orden de la mutación v), no el código ni las pruebas; para que la mutación bp (abrir aunque la actividad no sea vigente) muriera se agregó a X.39 la comprobación de la línea completa de la guarda:

- **Acciones (X.35):** máximo de 21 (2 comprobaciones); tope con `>` (1); agregar sin devolver nunca el máximo (1); "−" sin confirmación (7); "−" que acepta cualquier respuesta (4); "−" que quita el primero (1); "−" con 0 que confirma (1); acción desconocida decidida después de mirar la actividad (3); acciones sin actividad vigente que actúan sobre la 0 (12); avance nuevo con porcentaje 0 (3); una palabra cambiada en la confirmación (3: 2 en X.35 y 1 en X.39); y las acciones sobre la iniciativa 0 (1).
- **Actividad vigente:** sin exigir que sea completa (7); sin exigir un índice entero (4: 1 en X.31, X.33, X.35 y X.37); índice igual a la cantidad (1); leída sin la regla de la iniciativa elegida (1); y exigiendo además un rango válido (5).
- **Evaluación:** errores de otras actividades (6: 4 en X.35 y 2 en X.38); errores de otras iniciativas (1); estado siempre ok (1); `evaluarPI` sin el seguimiento (6: 1 en X.31, X.34 y X.38, 2 en X.35 y 1 en X.39); y el comentario viejo de `evaluarPI` restaurado (1).
- **Modelo y formato (X.35, X.37 y X.39):** una segunda llamada al cálculo (1); los avisos con el del acumulado primero (3: 2 y 1); el signo menos ASCII (5: 4 y 1); "Sin calcular" con formato de porcentaje (2); porcentaje con un decimal (1); el signo en −0.001 (1); el inicio en AAAA-MM-DD (6: 4 y 2); `porcentajeInvalido` nunca true (2); los límites con fin igual al inicio (6: 4 y 2); el restante que muestra el acumulado (12: 7 y 5); sin el aviso de más de 100 % (5: 3 y 2); sin el aviso de fuera de fechas (4: 3 y 1); y `fechaInvalida` siempre false (3: 2 y 1).
- **Escritura (X.36):** la fecha sin pasar por el Validador (15); los límites siempre null (11); los límites de la actividad 0 (11); el % sin pasar por el Validador (8); la ruta de la fecha sin ancla inicial (1) o final (1); la ruta del % sin ancla final (1); la ruta del % que acepta cualquier campo (14); y el rechazo de la fecha que devuelve aceptado (9).
- **Formulario (X.33, X.37 y X.39):** el botón solo con fin calculado (1); la tabla de actividades sin la columna (2: 1 y 1); el subnav que marca el seguimiento (1); "−" sin deshabilitar con 0 (1); min y max invertidos (2); el % de tipo número (1); la clase errores en el contenedor del seguimiento (7); el grupo del seguimiento nunca oculto (3: 2 y 1); la fecha inválida sin marca (1); "+" deshabilitado con 20 (1); los avisos unidos sin espacio (1); y el mensaje de avances con data-cronograma (6).
- **Cableado y código (X.21, X.24, X.34 y X.39):** sin el guardia de input de la fecha y el % (2); sin el guardia de badInput (2); sin `focusout` en `arrancar` (1); `restaurarFechaAvancePI` sin badInput (1) o sin data-rechazada (1); la fecha rechazada restaurada de inmediato (2); la zona del rechazo siempre en las actividades (1); `alEscribirSeguimientoPI` que recalcula la Casa (1) o que sincroniza con el comentario (1); `ejecutarAccionSeguimientoPI` sin guardar (1) o sin reconstruir la tabla (1); `mostrarPantallaPI` sin poner la actividad en null (1); `abrirSeguimientoPI` sin limpiar los mensajes (1) o que abre aunque la actividad no sea vigente (1); `sincronizarPantallaPI` sin volver con la evaluación cerrada (1); `sincronizarSeguimientoPI` que reconstruye el formulario (1) o que no quita data-rechazada (1); `cerrarSeguimientoPI` sin devolver el foco (1); el máximo sin su mensaje (1); un segundo uso del diálogo nativo (3: 1 en X.21, X.24 y X.39); y `estadoPantallaPI` que empieza con la actividad 0 (1).
- **CSS:** sin el comentario del bloque (2); y sin cada una de las seis reglas (1 cada una).
- **Variante equivalente:** intercambiar el orden de los avisos "la fecha no existe en el calendario" y "la fecha queda fuera de las fechas de la actividad" no cambia nada observable, porque una fecha inexistente nunca está además fuera de las fechas de la actividad (el Motor no las puede marcar a la vez); por eso sobrevive y no hay aserción que la mate. Los avisos que sí pueden coincidir en un renglón son esos dos con el del acumulado, y su orden con el acumulado sí está fijado y verificado.

Zona horaria: fijar la variable `TZ` desde la consola no surtió efecto en esta máquina; se fijó la zona dentro del proceso, antes de cargar la aplicación, y en cada corrida se verificó el nombre de la zona efectiva y el desfase local del 14/03/2027. Con Nueva York (240), Madrid (−60) y Auckland (−780) la suite da 108 de 108.

#### Puntos nuevos marcados [VERIFICAR] en este bloque

1. El botón "Seguimiento" está en la última columna de la tabla de actividades del cronograma; el Excel abre el seguimiento desde la actividad y dónde va el botón en Mtx es de diseño (punto 9 para el profesor).
2. Los textos de la pantalla (la ayuda, los títulos, las etiquetas, los tres avisos, "Todavía no hay avances.", "Sin calcular", el mensaje de máximo de avances y la confirmación de "− Quitar el último avance") son de redacción provisional de diseño; el literal del Excel es el de PI.21 y PI.26 d.
3. El máximo de 20 avances por actividad y su mensaje son de diseño (el Excel no fija el máximo de avances en las pruebas; PI.23 fija solo que se avisa).
4. El % ejecutado se escribe como número de porcentaje (30 significa 30 %) y acepta cualquier número mayor o igual que 0, también mayor que 100, con un aviso.
5. La fecha de un avance se valida al confirmar el campo contra las fechas de la actividad; una fecha rechazada se queda en el campo, marcada, hasta que este pierde el foco, porque el campo nativo entrega fechas a medias mientras se teclea el año; los atributos min y max del calendario son solo una ayuda visual del navegador.
6. Con el teclado no se puede dejar en blanco una fecha de avance ya escrita: vaciar todos los segmentos del campo no dispara ningún evento y al salir recupera la fecha guardada; la fecha en blanco sí se acepta si llega por escribirCampoPI.
7. Los campos de fecha son nativos y se comportan como el navegador decida; la suite no los ejecuta y el comportamiento descrito se comprobó solo en Chromium (no se probó en Firefox ni en Safari).
8. Un avance cuya fecha cae fuera de las fechas de la actividad, porque se cambió el inicio o la duración en el cronograma, no se rechaza ni se borra: se conserva y avisa.
9. El seguimiento no se dibuja en ningún gráfico: Mtx no tiene un gráfico de seguimiento definido en las pruebas.
10. El rendimiento: el juez midió en Chromium, sobre el commit 86e7e88, con 365 columnas y 50 actividades, que `sincronizarCronogramaPI` tarda entre 8 y 9 ms de mediana en 50 repeticiones, entre 18 y 22 ms si se fuerza el cálculo de la distribución de la página y entre 24 y 36 ms en la primera llamada; es una medida del juez y no de la suite. Este commit no agrega ningún dibujo, y la cifra cierra el punto 12 del Séptimo bloque.
11. La suite comprueba la estructura de la pantalla con un DOM simulado y el cableado por lectura del código, no ejecuta eventos; lo que ocurre en pantalla lo verifica el juez en un navegador real.

Ninguno es un punto nuevo para el profesor salvo el 1, que es el punto 9 para el profesor; el 4 repite lo ya anotado en Elaboration I (convención del juez sobre el % ejecutado).

### Noveno bloque: el Exportador de PI

Este bloque cubre el Exportador de PI: con él el botón "Exportar a Excel" de la barra superior queda habilitado en PI y escribe "Mtx-PI.xlsx" con las hojas "Datos" y "Resultados", desde cualquiera de las tres pantallas de la sección. Resuelve el escenario PI-8 y el punto 8 de los puntos nuevos de la Elaboration II, repetido en el punto 7 de los de la Construction I (el contenido del Excel exportado), que estaba abierto para esta fase. No cambia el Motor, el Validador, la Persistencia, el dibujo ni la firma de `Exportador.exportarXLSX`. Es el último de los nueve commits previstos para la Construction II; queda para la Construction III lo que corresponde a esa fase (las pruebas de aceptación sobre la aplicación completa, la medición real y el despliegue).

#### 1. Qué se implementó

| Pieza | Estado |
|---|---|
| Constantes y funciones puras | Dos constantes (`MENSAJES_EXPORTAR_PI` y `ETIQUETAS_EXPORTAR_PI`) y cuatro funciones puras: `evaluarExportacionPI` (reúne lo que se exporta con una sola validación y evalúa cada iniciativa con descripción como si fuera la elegida), `apilarBloquesPI` (apila los bloques de una hoja), `hojasExportacionPI` (arma las filas de "Datos" y de "Resultados") y `mensajeExportarConErroresPI` (el aviso que nombra las partes con errores). Van en una zona nueva después de `pestanaActivaPI`. |
| Cableado | `exportarPI` (después de `exportarActiva`), la rama de PI de `exportarActiva`, el caso 'PI' de `hojasExportacion`, el botón de exportar habilitado en PI y un párrafo estático para el aviso en el marcado de la sección PI (`data-mensaje="exportar"`). |
| Parámetro opcional | `evaluarCasaPI`, `evaluarCronogramaPI` y `evaluarSeguimientoPI` ganan un último parámetro, `validacionHecha`: si se pasa, lo usan; si no, validan como siempre. Las pantallas no pasan nada y no cambian. |
| Cambios a código existente | Ocho líneas eliminadas del script: las tres firmas y las tres líneas de la validación de los evaluadores, y el comentario y la línea del botón de exportar de `mostrarMatriz`. |
| CSS | Ninguno. |
| Pruebas automáticas | 2 pruebas nuevas en `elaboration1.test.js`: X.40 (las hojas del libro) y X.41 (el código). Las 2 pasan. Cambian tres líneas de pruebas existentes (la línea 3 y dos de X.21) y se insertan tres líneas nuevas que cierran dos huecos del commit 8 (una en X.37 y dos en X.39). Resultado final: 110 de 110. |

#### 2. Criterios aplicados donde las fases anteriores no fijaban un valor

- **El libro tiene dos hojas, "Datos" y "Resultados",** hechas de bloques apilados: una fila con el título, una fila de encabezado y las filas de datos; una fila vacía entre un bloque y el siguiente; y un bloque sin filas se omite entero.
- **"Datos" es el respaldo completo de lo escrito,** también lo que no cuenta (las iniciativas y los objetivos sin descripción, con sus actividades y avances), y **"Resultados" trae lo que el módulo calcula,** solo para lo que cuenta: la Casa con su orden de prioridad, el cronograma de cada iniciativa, el seguimiento de cada actividad y los errores del Validador.
- **Se exportan todas las iniciativas con descripción y no solo la elegida,** y cada una se evalúa como si fuera la elegida, con los mismos evaluadores que usan las pantallas, de modo que el archivo dice lo mismo que dice la pantalla.
- **Las fechas salen como texto dd/mm/aaaa,** armado sin `Date`, así que no dependen de la zona horaria.
- **Los pesos y la fila 109 salen en puntos porcentuales** (23.684211 y no 0.23684211) y todas las cifras calculadas con seis decimales como máximo, de modo que 0.1 más 0.2 sale 0.3.
- **Un valor tecleado que no es número o fecha sale como el texto tecleado,** nunca como NaN ni como celda de error; lo que el Motor no puede calcular sale en blanco; y el libro solo contiene celdas de texto y de número.
- **Solo se bloquea el módulo vacío.** Cualquier otro estado se exporta como está (PI-8): una Casa vacía, inválida o sin orden, un cronograma o un seguimiento con errores. Los errores del Validador salen en el bloque "Errores" de "Resultados".
- **El aviso sale en un párrafo estático de la sección,** visible en las tres pantallas, porque la caja roja solo se ve en la Casa; la exportación de PI nunca escribe en ella y nunca usa `Vista.mostrarErrores`.
- **Los tres avisos** son el del módulo vacío, el de un fallo al escribir el archivo (con el motivo) y el de un archivo exportado con partes con errores, que nombra las partes.
- **El aviso lo limpia la siguiente exportación** y cualquier acción de PI que limpie mensajes, por ejemplo cambiar de pantalla.
- **La exportación valida una sola vez** y pasa esa validación a los tres evaluadores mediante el último parámetro opcional; el Motor se llama desde los mismos sitios de siempre, una sola vez cada cálculo.
- **El botón de la barra superior es el mismo de los demás módulos** y solo queda deshabilitado en GE; no hay un botón propio de PI.
- **Exportar no guarda ni cambia datos,** y no hay hojas por iniciativa, gráfico ni fórmulas vivas en el libro.

#### 3. Verificación

La suite se ejecuta con `node` sobre el archivo `elaboration1.test.js` de la carpeta de pruebas. Resultado final: 110 de 110 comprobaciones correctas, sin ningún fallo.

- **X.40.** Las hojas en memoria, leídas con la copia de SheetJS embebida: el caso guía completo (PI.6, PI.18 y PI.22) fila por fila, la Casa sin orden, vacía e inválida, los datos inválidos de PI.26 (duración, % y fecha tecleados y los errores del Validador en su bloque), una iniciativa sin descripción, la única llamada a `Validador.validar` y la coincidencia con lo que muestran las pantallas, los tres evaluadores con la validación hecha, el módulo vacío y las partes con errores, `apilarBloquesPI`, las cifras sin el ruido de la coma flotante, PI.27, los objetivos sin descripción y la falta de la librería.
- **X.41.** Por lectura del código: el botón y la rama de `exportarActiva`, el cuerpo de `exportarPI`, el párrafo del aviso en el marcado, una sola validación y ninguna llamada nueva al Motor, el caso 'PI' de `hojasExportacion`, los siete nombres nuevos y los literales, la ausencia de CSS, y el comportamiento de `exportarPI` y `exportarActiva` sobre una sección simulada (módulo vacío, válido, con errores en las tres partes, el aviso que se limpia, el fallo al escribir y la exportación desde `exportarActiva`).
- **Modificación de pruebas existentes.** Tres líneas eliminadas: la línea 3, que agrega "; exportador de PI: X.40 y X.41" al comentario de cabecera; la descripción de X.21, que ahora dice "habilitado" en lugar de "deshabilitado"; y el fragmento de X.21 que comprueba la línea del botón, que ahora termina en `matriz === 'GE'`. Tres líneas insertadas, sin eliminar nada: una en X.37 (ninguno de los tres botones "Seguimiento" está deshabilitado, tampoco el de la actividad incompleta) y dos en X.39 (`sincronizarSeguimientoPI` marca dos campos por renglón y usa `renglon.fechaInvalida` y `renglon.porcentajeInvalido`). Esas tres cierran dos huecos que el juez encontró en el commit 8 con sus mutaciones; pasan también contra el commit 8.

Cuarenta y cinco mutaciones, cada una sobre una copia del proyecto completo fuera del repositorio. Todas hicieron fallar comprobaciones nuevas o existentes y ninguna sobrevivió ni impidió que el script cargara:

- **Botón, rama y marcado:** el botón deshabilitado en PI (2 comprobaciones: 1 en X.21 y 1 en X.41); `exportarActiva` sin la rama de PI (3, en X.41); `hojasExportacion` sin el caso 'PI' (7: 1 en X.40 y 6 en X.41); el nombre del archivo cambiado (9: 2 en X.4, 2 en X.6, 2 en X.7, 1 en X.40 y 2 en X.41); sin el párrafo del aviso (2, en X.41) y sin su atributo hidden (1, en X.41).
- **Una sola validación:** los tres evaluadores que ignoran `validacionHecha` (2: 1 en X.40 y 1 en X.41); solo `evaluarCasaPI` que la ignora (2: 1 y 1); y `evaluarExportacionPI` que valida dos veces (3: 1 y 2).
- **Cifras y formato:** pesos y fila 109 como fracción (3, en X.40); cifras con dos decimales (1); las fechas de los datos en AAAA-MM-DD (8); un valor tecleado que sale como NaN (5); `texto` que recorta y pasa a mayúsculas (6); las fechas calculadas sin formato (3); la importancia en blanco sin pasar por 0 (1); y el acumulado y el restante sin redondear (1).
- **Bloques:** `apilarBloquesPI` que no omite los bloques sin filas (8) o que no deja la fila vacía entre bloques (5); sin el bloque "Escala" (2); el bloque "Iniciativa elegida" siempre con la iniciativa 1 (2); sin el bloque "Errores" (2); "Inicio" y "Duración (días)" intercambiadas (2); y "Costo" con la respuesta de "Cómo" (1). Todas en X.40.
- **Qué se exporta:** solo la iniciativa elegida evaluada (4); la iniciativa elegida cambiada en lugar de usar una copia (6); el seguimiento de una actividad no completa (1); los objetivos sin descripción en "Resultados" (1); sin la fila "Aviso" (1) o con la suma F108 en la Casa sin orden (1); el orden de prioridad con el número en lugar de la posición (1); sin el aviso de fuera de fechas (1); los errores sin la iniciativa (1); la duración del rango también con un rango no válido (3); la Casa vacía sin "Falta completar" (3: 2 en X.40 y 1 en X.41); el solo objetivos que cuenta como vacío (1); y la etiqueta del seguimiento inválido cambiada por "Sin calcular" (3: 1 en X.39, 1 en X.40 y 1 en X.41).
- **Avisos y `exportarPI`:** `partesConErrores` en otro orden (2: 1 en X.40 y 1 en X.41); otro separador en el aviso (2: 1 y 1); una sola parte con la unión de varias (1, en X.40); `exportarPI` que no limpia el aviso (4, en X.41); que usa la caja roja para el módulo vacío (4); que nunca avisa de las partes con errores (4); que no escribe el archivo cuando hay errores (2); y el aviso de fallo sin el motivo (1).

Zona horaria: fijar la variable `TZ` desde la consola no surtió efecto en esta máquina; se fijó la zona dentro del proceso, antes de cargar la aplicación, y en cada corrida se verificó el nombre de la zona efectiva y el desfase local del 14/03/2027. Con Nueva York (240), Madrid (−60), Auckland (−780) y Lima (300) la suite da 110 de 110.

#### Puntos nuevos marcados [VERIFICAR] en este bloque

1. Qué contiene el archivo exportado (escenario PI-8 y punto 8 de la Elaboration II): dos hojas con los bloques descritos arriba es una decisión de diseño; el Excel del profesor no define un archivo exportado; es un punto para el profesor.
2. Los textos (los tres avisos, las etiquetas de estados y de partes, los títulos de los bloques y los encabezados de las columnas) son de redacción provisional de diseño; los literales del Excel que ya existían se reutilizan.
3. Se exportan todas las iniciativas con descripción y no solo la elegida, y "Datos" incluye también lo que no cuenta (iniciativas y objetivos sin descripción).
4. En PI el aviso de la exportación sale en un párrafo estático de la sección y no en la caja de errores, y PI exporta aunque haya errores; PI-8 dice que la Vista muestra los errores de las unidades inválidas: cada pantalla ya muestra los suyos y la hoja "Resultados" los lista todos.
5. Los pesos y la fila 109 salen en puntos porcentuales y las fechas como texto dd/mm/aaaa, no como fechas de Excel, así que el libro no ordena ni filtra por fecha.
6. El rendimiento: el juez midió (no la suite), con el máximo teórico de datos (50 objetivos, 50 iniciativas, 50 actividades por iniciativa y 20 avances por actividad), que `Validador.validar` tarda unos 100 ms por llamada, que `evaluarExportacionPI` con una sola validación tarda unos 350 ms, armar las hojas unos 500 ms y `Exportador.exportarXLSX` completo (las hojas y el libro) unos 1600 ms en Node, y que en Chromium la descarga termina en unos 3 s.
7. La suite comprueba las hojas en memoria con la librería de Excel y la escritura del archivo reemplazada; que el archivo se descargue lo verifica el juez en un navegador real, y no se abrió con Excel de escritorio ni se probó en Firefox ni en Safari.

Ninguno es un punto nuevo para el profesor salvo el 1.

## Construction III — Módulo 4: Priorización de Iniciativas

Objetivo de la fase: dejar el módulo de Priorización de Iniciativas verificado en el navegador real y listo para la Transición. Cubre lo que la Construction II dejó pendiente: la medición real del almacenamiento en el máximo teórico y con las fichas llenas, la decisión sobre el desplazamiento horizontal del cronograma de 365 columnas, el archivo `Mtx-PI.xlsx` abierto en un programa de hojas de cálculo y los navegadores distintos de Chromium; un plan de pruebas manual que una persona pueda seguir con el navegador, el mouse y el teclado; y la corrección de lo que esa verificación encuentre. Esta sección se abre con un commit de pruebas automáticas que no cambia la aplicación, el de este primer bloque.

### Primer bloque: el cierre de los huecos de cobertura del Exportador de PI

Este bloque agrega la prueba X.42 y corrige una línea de este documento; no cambia `index.html`. Al verificar el commit 9, el juez aplicó 83 mutaciones propias al código del Exportador de PI: las 45 de su prompt, ancladas de nuevo al texto del commit, y 38 que escribió al leer la implementación. De ellas, 75 murieron y 8 sobrevivieron. El juez comprobó a mano que el código hace lo que la especificación pide en esos 8 puntos, y los mismos 8 sobrevivían con su propia suite de referencia, de modo que eran un hueco de las pruebas que se especificaron y no un incumplimiento del commit. Lo que faltaba era que una prueba los fijara: una regresión futura, como el cambio de redacción de una etiqueta o quitar un recorte, habría pasado con la suite en verde.

#### 1. Qué se implementó

| Pieza | Estado |
|---|---|
| Prueba nueva | X.42 y sus dos ayudantes, `estadoEtiquetasCronogramaPI` y `estadoDescripcionesConEspaciosPI`. Fija tres cosas: las etiquetas del estado del rango y de las actividades en "Resultados"; que "Datos" conserva las descripciones tal como se escribieron mientras "Resultados" las recorta (caso guía de PI.6); y lo que falta en una Casa vacía. |
| Pruebas existentes | Una línea cambiada, la 3 (el comentario de cabecera, que ahora cita también X.42). Las 110 pruebas anteriores no cambian. |
| Aplicación | Ningún cambio: `index.html` es idéntico byte a byte al del commit 9 (SHA-256 `dd86f4addb08c561572f9edc6e69cb97a3ba5e0f5a48a53a867547b26a2690fa`). |
| Este documento | La línea de objetivo de la Construction II del Módulo 4, que decía siete commits y ahora dice nueve con su lista real, y esta sección. |

#### 2. Verificación

La suite se ejecuta con `node` sobre el archivo `elaboration1.test.js` de la carpeta de pruebas. Resultado final: 111 de 111 comprobaciones correctas, sin ningún fallo. Las 110 pruebas anteriores no cambiaron.

Ocho mutaciones, cada una sobre una copia del proyecto completo fuera del repositorio, con el texto original del código presente exactamente una vez. Las ocho dieron MUERTA; en cada una falló una sola aserción, de X.42, y ninguna otra prueba:

| Hueco | Mutación | Aserción de X.42 que falla |
|---|---|---|
| H1 | el separador de "Falta completar" pasa de ", " a " y " | Casa vacía sin objetivos ni iniciativas |
| H2 | "Excede 365 días" pasa a "Excede 365" | estado del rango de cada iniciativa |
| H3 | la descripción de la iniciativa en "Orden de prioridad" sin recortar | Resultados con las descripciones recortadas |
| H4 | la descripción del objetivo en "Objetivos" de "Resultados" sin recortar | Resultados con las descripciones recortadas |
| H5 | la descripción de la iniciativa en "Iniciativas" de "Resultados" sin recortar | Resultados con las descripciones recortadas |
| H6 | "Fecha inicial inválida" pasa a "Inicial inválida" | estado del rango de cada iniciativa |
| H7 | "Fecha final inválida" pasa a "Final inválida" | estado del rango de cada iniciativa |
| H8 | "Incompleta" pasa a "Parcial" | estado de cada actividad |

Zona horaria: fijar la variable `TZ` desde la consola no surtió efecto en esta máquina; se fijó la zona dentro del proceso, antes de cargar la aplicación, y en cada corrida se verificó el nombre de la zona efectiva y el desfase local del 14/03/2027. Con Nueva York (240), Madrid (−60), Auckland (−780) y Lima (300) la suite da 111 de 111.

#### Puntos nuevos marcados [VERIFICAR] en este bloque

Ninguno.

### Segundo bloque: el plan de pruebas manual de Priorización de Iniciativas

Este bloque agrega un plan de pruebas manual para el módulo PI, pensado para que una persona lo siga con el navegador real, el mouse y el teclado. No escribe ni modifica código de la aplicación ni de las pruebas automáticas. Cubre lo que la Construction II dejó pendiente en este módulo: la medición real del almacenamiento y de los tiempos con el máximo teórico y con las fichas llenas, la decisión sobre el cronograma de 365 columnas, el archivo `Mtx-PI.xlsx` abierto en un programa de hojas de cálculo, y Edge y Firefox. Lo que es propiedad del archivo completo (abre sin instalar, no pide red, funciona sin conexión, archivo descargado de internet) ya está en el bloque 5 de la Construction III del Módulo 1 y no se repite.

Estado del plan: ningún caso ha sido ejecutado por una persona, por eso todas las casillas "¿Pasó?" están en blanco. Los textos, las cifras y las posiciones de "Resultado esperado" los midió el juez recorriendo los mismos pasos sobre `index.html` en un Chromium 141 controlado por Playwright, sin ventana visible, en un contenedor Linux con configuración regional es-PE y zona horaria America/Lima, con una ventana de 1366 por 768 salvo que un caso diga otra. Usó eventos reales del DOM (clics, escritura con teclas reales, la tecla Tab, F5, el botón de exportar y scripts de consola) sobre una copia servida desde un servidor temporal fuera del repositorio. Los textos salen del DOM, la geometría del diagrama sale de los elementos SVG, y el contenido del archivo exportado sale del libro que genera SheetJS, leído antes de que el navegador lo descargue. Todas las cifras de la Casa (pesos, filas 108 a 110, suma bruta y posiciones) las recalculó el juez aparte con un script independiente del Motor de Cálculo, y coinciden con lo que mostró la aplicación. Eso no reemplaza la ejecución real. Lo que la simulación no pudo reproducir queda marcado en cada caso: el aspecto del mouse y de los diálogos, el calendario desplegable de los campos de fecha, la sensación de comodidad al escribir, Edge, Firefox, la apertura en un programa de hojas de cálculo y la escala de pantalla de Windows.

#### 0. Convenciones propias de Priorización de Iniciativas

Valen las convenciones de la sección 0 de la Construction III del Módulo 1 (abrir la aplicación, cómo leer los resultados, el aviso ámbar y el recuadro rojo de errores, y la casilla "¿Pasó?") y las de la sección 0 de la Construction III del Módulo 3 (el reinicio de datos, la carga de un conjunto escribiendo y con un script de consola). Se agregan o se precisan estas:

- **Reinicio de datos (RD):** el mismo de siempre: F12, pestaña "Consola", escribir `localStorage.removeItem('mtx.estado'); location.reload()` y pulsar Enter. Después de un RD se abre en BCG. Si el navegador pide escribir `allow pasting` para pegar un script, hágalo.
- **Las tres pantallas:** la sección PI tiene dos botones, "Casa" y "Cronograma". El Seguimiento no tiene botón propio: se abre con el botón "Seguimiento" de cada fila de la tabla de actividades del Cronograma y se cierra con "Volver al cronograma". La pantalla activa y la ficha abierta no se guardan: después de F5 la sección PI abre en la Casa y sin ficha abierta. Lo que sí se guarda es la iniciativa elegida en el Cronograma. Si se pasa a otra sección y se vuelve a PI sin recargar, la pantalla activa y la ficha abierta se conservan.
- **Estado limpio de PI:** el de CP-131. En la Casa: sin objetivos ni iniciativas, la escala en Fuerte 9, Moderada 5 y Débil 3, y en resultados "Complete o corrija los datos para ver el resultado.".
- **Cuándo se aplica cada campo:** la importancia, las descripciones, el responsable y el comentario se aplican mientras se escribe. La duración, el % ejecutado y el valor de un nivel de la escala se aplican al salir del campo (con Tab o con un clic fuera); mientras tanto no cambia ningún resultado. Un campo de fecha, incluida la fecha de un avance, se aplica en cuanto la fecha está completa. Si la fecha de un avance queda fuera de los límites de la actividad, se rechaza: el campo queda marcado en rojo y aparece un aviso mientras tiene el foco, y al salir del campo recupera la fecha guardada y el aviso se queda.
- **Cómo se escribe una fecha:** los campos de fecha son los del navegador. Se escribe en el orden en que el campo muestra sus partes (día, mes y año en un navegador en español) o se elige en el calendario. Mientras se escribe el año de una fecha del rango puede aparecer un instante el mensaje "La Fecha Inicial es Mayor que la Fecha Final"; desaparece al completar la fecha. En la fecha de un avance pasa algo parecido: mientras se escribe el año puede verse un instante el aviso "Ingrese Fechas entre los límites de la Fecha de Inicio y la Fecha Final mostrados en la parte superior" con el campo en rojo, y ambos desaparecen si la fecha final está dentro de los límites. En Chrome y Edge, después de escribir el año el primer Tab lleva al ícono del calendario y el foco sigue dentro del campo; para salir de una fecha pulse Tab dos veces o haga clic fuera. Las fechas de este plan se escriben dd/mm/aaaa.
- **Diálogos de confirmación:** los nueve que tiene el módulo son diálogos del navegador, con "Aceptar" y "Cancelar" (o sus equivalentes). Cada caso que los usa cita el texto. Cancelar deja todo exactamente como estaba. Su aspecto no se pudo simular.
- **Renglón sin descripción:** un objetivo o una iniciativa sin descripción, o con solo espacios, no cuenta en el cálculo y se rotula "(sin descripción)" en los selectores y los encabezados de la rejilla; su fila o columna de cruces queda deshabilitada pero conserva lo valorado.
- **Cómo leer las cifras:** las tablas de resultados muestran dos decimales; los porcentajes llevan " %" y las columnas "Valor máximo asignado (fila 110)" y "Suma bruta" salen sin ceros de más (9, 27, 31.5). El signo menos de un número negativo es "−" (U+2212), el mismo de los botones "−".
- **Orden de prioridad:** la posición 1 es la de mayor porcentaje. Las iniciativas empatadas comparten posición y la siguiente salta (1, 1, 3).
- **Diagrama del cronograma:** una columna por día, desde la Fecha Inicial hasta la Final; arriba el año y el mes de cada tramo, y debajo la letra del día de la semana (LU, MA, MI, JU, VI, SA, DO) con su número, con los domingos en rojo. Cada actividad es una fila de nombre "Actividad <n>" con una barra roja entre su inicio y su fin, recortada a los límites del rango. Una actividad fuera del rango no dibuja barra. Las posiciones de las barras se dan como números de columna contados desde 1 en la Fecha Inicial. Encima del diagrama hay una fila resumen con "Inicio más temprano:" y "Fin más tardío:" y sus fechas; cada fecha se resalta en amarillo cuando es distinta de la del extremo del rango que le corresponde (la primera, de la Fecha Inicial; la segunda, de la Fecha Final).
- **Cómo cargar los datos:** hay tres formas. Escribir en los campos (procedimientos CA-G, CA-C y CA-A, abajo), que es lo que hace una persona; pegar un script en la consola (SC), que sirve para llegar rápido a un estado; y, solo en los casos de rendimiento, el generador SC-GEN. Los casos dicen cuál usar.
- **Fecha de los scripts:** los datos de prueba usan fechas de 2026 y 2027 escritas a mano; no dependen de la fecha de hoy ni de la zona horaria del equipo.

#### 1. Datos de prueba

**D-PI1: la Casa del caso guía (prueba PI.6)**, con tres objetivos, tres iniciativas y cinco cruces valorados:

| Objetivo | Importancia | Plan de expansión | Portal autoservicio | Capacitación |
|---|---|---|---|---|
| 1 Reducir tiempo de atención | 5 | sin relación | Fuerte | Débil |
| 2 Ampliar cobertura | 3 | Fuerte | Débil | sin relación |
| 3 Mejorar clima laboral | 2 | sin relación | sin relación | Fuerte |

Con la escala por defecto (Fuerte 9, Moderada 5, Débil 3) el resultado esperado es: total de importancias (E4) 10 y suma de los puntajes ponderados (F108) 11.40; pesos 50.00 %, 30.00 % y 20.00 %; y, por iniciativa, puntaje ponderado (fila 108), porcentaje (fila 109), valor máximo asignado (fila 110), suma bruta y posición:

| Iniciativa | Fila 108 | Fila 109 | Fila 110 | Suma bruta | Posición |
|---|---|---|---|---|---|
| 1 Plan de expansión | 2.70 | 23.68 % | 9 | 27 | 3 |
| 2 Portal autoservicio | 5.40 | 47.37 % | 9 | 54 | 1 |
| 3 Capacitación | 3.30 | 28.95 % | 9 | 33 | 2 |

El orden de prioridad es: 1, Portal autoservicio, 47.37 %; 2, Capacitación, 28.95 %; 3, Plan de expansión, 23.68 %.

**D-PI2: el cronograma de la iniciativa 1 (pruebas PI.16 y PI.18)**: la iniciativa "Plan de expansión" con rango del 28/12/2026 al 10/01/2027 (14 días) y tres actividades:

| N.º | Actividad | Responsable | Inicio | Duración (días) | Fin esperado | Barra (columnas del diagrama) |
|---|---|---|---|---|---|---|
| 1 | Diseño | Ana | 28/12/2026 | 3 | 30/12/2026 | 1 a 3 |
| 2 | Desarrollo | Luis | 31/12/2026 | 5 | 04/01/2027 | 4 a 8 |
| 3 | Pruebas | Rosa | 08/01/2027 | 6 | 13/01/2027 | 12 a 14 (la actividad termina tres días después del rango y la barra se recorta en el borde) |

Fila resumen esperada: "Inicio más temprano: 28/12/2026" sin resaltar y "Fin más tardío: 13/01/2027" resaltado en amarillo.

**D-PI3: los avances de las tres actividades (prueba PI.22)**, en el orden Fecha, Comentario, % ejecutado:

| Caso | Actividad | Avances | % acumulado esperado | % restante esperado |
|---|---|---|---|---|
| A | 2 Desarrollo | 01/01/2027 "Primera entrega" 30; 02/01/2027 "Segunda entrega" 45; 04/01/2027 "Cierre" 25 | 30.00 %, 75.00 %, 100.00 % | 70.00 %, 25.00 %, 0.00 % |
| B | 1 Diseño | 30/12/2026 "Revisión" 20; 28/12/2026 "Sin dato" (el % en blanco); 29/12/2026 "Entrega" 30 | 20.00 %, 20.00 %, 50.00 % | 80.00 %, 80.00 %, 50.00 % |
| C | 3 Pruebas | 09/01/2027 "Primera" 60; 12/01/2027 "Segunda" 70 | 60.00 %, 130.00 % | 40.00 %, −30.00 % (con el aviso "El acumulado pasa de 100 %." en el renglón 2) |

El caso B muestra tres cosas a la vez: los renglones se acumulan en el orden en que están y no en el de las fechas, un % en blanco cuenta como 0, y por eso el renglón 2 repite el 20.00 %.

**D-PI4: el caso completo.** D-PI1, más la ficha del objetivo 2 (Definición "Llegar a más clientes" y, en una segunda línea, "Sin perder calidad"; Medición "Número de sucursales") y la ficha de la iniciativa 3 (¿Por qué se va a hacer?: "Para elevar el clima laboral"; ¿Cuánto va a costar?: "S/ 12000"), más D-PI2, más los avances de D-PI3, más la iniciativa 2 "Portal autoservicio" con rango del 01/02/2027 al 10/02/2027 y una actividad "Otra" sin responsable, con inicio 01/02/2027 y duración 2, y la iniciativa 1 como iniciativa elegida del Cronograma. Es el estado que exporta CP-176 a CP-181.

**Cargar D-PI1 escribiendo (procedimiento CA-G), partiendo de un RD:**

1. Pulse "PI" en la navegación.
2. Pulse "+ Agregar objetivo" tres veces y "+ Agregar iniciativa" tres veces.
3. Haga clic en la descripción del objetivo 1 y escriba "Reducir tiempo de atención"; pulse Tab, escriba su importancia 5 y pulse Tab; siga con "Ampliar cobertura" y 3, y con "Mejorar clima laboral" y 2.
4. Haga clic en la descripción de la iniciativa 1 y escriba "Plan de expansión"; pulse Tab y escriba "Portal autoservicio"; pulse Tab y escriba "Capacitación".
5. En la rejilla "Valoración de los cruces" elija con el mouse, en cada celda, el nivel de la tabla de D-PI1 (la fila es el objetivo y la columna la iniciativa).

**Cargar D-PI2 escribiendo (procedimiento CA-C), partiendo de D-PI1 cargado:**

1. Pulse "Cronograma" y, en el selector "Iniciativa:", elija "Iniciativa 1: Plan de expansión".
2. En "Fecha Inicial" escriba 28/12/2026 y en "Fecha Final" escriba 10/01/2027 (entre una fecha y la siguiente, dos Tab en Chrome y Edge o un clic en el otro campo).
3. Pulse "+ Agregar actividad" tres veces.
4. En cada fila escriba la actividad, el responsable, el inicio y la duración de la tabla de D-PI2, y pulse Tab después de la duración (la duración se aplica al salir del campo). Después de escribir cada fecha, salga del campo con dos Tab en Chrome y Edge o con un clic en el campo siguiente.

**Cargar D-PI3 escribiendo (procedimiento CA-A), partiendo de D-PI2 cargado:** en la fila de la actividad pulse "Seguimiento"; pulse "+ Agregar avance" tantas veces como avances tenga el caso; escriba en cada renglón la fecha (en Chrome y Edge, pulse Tab dos veces después del año o haga clic en el comentario), el comentario y el % ejecutado (pulse Tab después del %); y pulse "Volver al cronograma".

**Cargar un estado con un script de consola (SC), partiendo de un RD.** Todos los scripts de consola siguen este patrón: leen lo guardado, reemplazan los datos de PI, guardan y recargan; `Persistencia` es una variable global de la aplicación.

SC-1 carga D-PI4 completo:

```javascript
(() => {
  const pi = {"objetivos":[{"descripcion":"Reducir tiempo de atención","ficha":{"definicion":"","medicion":"","responsables":""},"importancia":"5"},{"descripcion":"Ampliar cobertura","ficha":{"definicion":"Llegar a más clientes\nSin perder calidad","medicion":"Número de sucursales","responsables":""},"importancia":"3"},{"descripcion":"Mejorar clima laboral","ficha":{"definicion":"","medicion":"","responsables":""},"importancia":"2"}],"iniciativas":[{"descripcion":"Plan de expansión","ficha":{"porQue":"","donde":"","cuando":"","quien":"","como":"","costo":""},"rango":{"inicial":"2026-12-28","final":"2027-01-10"},"actividades":[{"descripcion":"Diseño","responsable":"Ana","inicio":"2026-12-28","duracion":"3","avances":[{"fecha":"2026-12-30","comentario":"Revisión","porcentaje":"20"},{"fecha":"2026-12-28","comentario":"Sin dato","porcentaje":""},{"fecha":"2026-12-29","comentario":"Entrega","porcentaje":"30"}]},{"descripcion":"Desarrollo","responsable":"Luis","inicio":"2026-12-31","duracion":"5","avances":[{"fecha":"2027-01-01","comentario":"Primera entrega","porcentaje":"30"},{"fecha":"2027-01-02","comentario":"Segunda entrega","porcentaje":"45"},{"fecha":"2027-01-04","comentario":"Cierre","porcentaje":"25"}]},{"descripcion":"Pruebas","responsable":"Rosa","inicio":"2027-01-08","duracion":"6","avances":[{"fecha":"2027-01-09","comentario":"Primera","porcentaje":"60"},{"fecha":"2027-01-12","comentario":"Segunda","porcentaje":"70"}]}]},{"descripcion":"Portal autoservicio","ficha":{"porQue":"","donde":"","cuando":"","quien":"","como":"","costo":""},"rango":{"inicial":"2027-02-01","final":"2027-02-10"},"actividades":[{"descripcion":"Otra","responsable":"","inicio":"2027-02-01","duracion":"2","avances":[]}]},{"descripcion":"Capacitación","ficha":{"porQue":"Para elevar el clima laboral","donde":"","cuando":"","quien":"","como":"","costo":"S/ 12000"},"rango":{"inicial":"","final":""},"actividades":[]}],"valoraciones":[[null,"fuerte","debil"],["fuerte","debil",null],[null,null,"fuerte"]],"escala":{"fuerte":9,"moderada":5,"debil":3},"iniciativaElegida":0};
  const guardado = Persistencia.cargar();
  guardado.matrizActiva = 'PI';
  guardado.datos.PI = pi;
  console.log('Guardado:', Persistencia.guardar(guardado));
  location.reload();
})();
```

Después de SC-1 la consola imprime `Guardado: true` y la página se recarga en la Casa de PI.

SC-6 carga una iniciativa con 50 actividades (prueba PI.20). Es el mismo patrón con una Casa mínima (un objetivo, una iniciativa y un cruce valorado), el rango del 01/01/2027 al 31/12/2027, las actividades 1 a 49 con inicio 01/01/2027 y duración 1, y la actividad 50, "Actividad 50", con inicio 15/03/2027 y duración 10:

```javascript
(() => {
  const vacia = { definicion: '', medicion: '', responsables: '' };
  const fichaIni = { porQue: '', donde: '', cuando: '', quien: '', como: '', costo: '' };
  const actividades = Array.from({ length: 50 }, (_, k) => k < 49
    ? { descripcion: 'Actividad ' + (k + 1), responsable: '', inicio: '2027-01-01', duracion: '1', avances: [] }
    : { descripcion: 'Actividad 50', responsable: '', inicio: '2027-03-15', duracion: '10', avances: [] });
  const pi = {
    objetivos: [{ descripcion: 'Reducir tiempo de atención', ficha: vacia, importancia: '5' }],
    iniciativas: [{ descripcion: 'Plan de expansión', ficha: fichaIni, rango: { inicial: '2027-01-01', final: '2027-12-31' }, actividades }],
    valoraciones: [['fuerte']],
    escala: { fuerte: 9, moderada: 5, debil: 3 },
    iniciativaElegida: 0
  };
  const guardado = Persistencia.cargar();
  guardado.matrizActiva = 'PI';
  guardado.datos.PI = pi;
  console.log('Guardado:', Persistencia.guardar(guardado));
  location.reload();
})();
```

SC-FI deja guardadas tres fechas que no existen en el calendario. Se pega con D-PI4 ya cargado (SC-1):

```javascript
(() => {
  const guardado = Persistencia.cargar();
  const pi = guardado.datos.PI;
  pi.iniciativas[0].rango.inicial = '2027-02-30';
  pi.iniciativas[0].actividades[1].inicio = 'abc';
  pi.iniciativas[0].actividades[0].avances[0].fecha = '2026-13-01';
  console.log('Guardado:', Persistencia.guardar(guardado));
  location.reload();
})();
```

SC-PCT deja guardado un % ejecutado que no es un número (el del avance 2 de la actividad 2). Se pega con D-PI4 ya cargado (SC-1):

```javascript
(() => {
  const guardado = Persistencia.cargar();
  const pi = guardado.datos.PI;
  pi.iniciativas[0].actividades[1].avances[1].porcentaje = 'abc';
  console.log('Guardado:', Persistencia.guardar(guardado));
  location.reload();
})();
```

SC-ESC deja guardado un valor de la escala que no es un número. Se pega con D-PI4 ya cargado (SC-1):

```javascript
(() => {
  const guardado = Persistencia.cargar();
  guardado.datos.PI.escala.fuerte = 'abc';
  console.log('Guardado:', Persistencia.guardar(guardado));
  location.reload();
})();
```

SC-D deja guardado un estado de PI dañado (los datos que no tienen la forma esperada):

```javascript
(() => {
  const guardado = Persistencia.cargar();
  guardado.matrizActiva = 'PI';
  guardado.datos.PI = { objetivos: 'x', iniciativas: 5 };
  console.log('Guardado:', Persistencia.guardar(guardado));
  location.reload();
})();
```

SQ llena el almacenamiento del navegador hasta que ya no cabe nada más, para provocar el aviso de guardado fallido (CP-175). Debe pegarse con algún dato de PI cargado (por ejemplo D-PI4). Tarda unos segundos y no recarga la página. Para deshacerlo, SQ-LIBERA:

```javascript
(() => {
  let n = 0;
  const llenar = (tam) => { try { while (true) { localStorage.setItem('relleno' + (n++), 'x'.repeat(tam)); } } catch (e) { n--; } };
  llenar(1000000); llenar(10000); llenar(100); llenar(1);
  console.log('claves de relleno:', n);
})();
```

```javascript
Object.keys(localStorage).filter((k) => k.startsWith('relleno')).forEach((k) => localStorage.removeItem(k));
```

SC-GEN genera un estado de PI de cualquier tamaño, para los casos de rendimiento (CP-149, CP-182 a CP-184). Se cambia solo la línea `const N = ...`; el resto no se toca. El estado resultante tiene la forma `{ objetivos, iniciativas, valoraciones, escala, iniciativaElegida }`, con cruces repartidos entre Fuerte, Moderada, Débil y sin relación, y cada iniciativa con el rango de `N.rango` días desde el 01/01/2027:

```javascript
(() => {
  const N = { objetivos: 10, iniciativas: 10, actividades: 10, avances: 5, comentario: 30, ficha: 200, rango: 365 };
  const dia = (k) => new Date(Date.UTC(2027, 0, 1) + k * 86400000).toISOString().slice(0, 10);
  const txt = (n, s) => (n === 0 ? '' : (s + ' ').repeat(Math.ceil(n / (s.length + 1))).slice(0, n));
  const fo = () => ({ definicion: txt(N.ficha, 'definicion'), medicion: txt(N.ficha, 'medicion'), responsables: txt(N.ficha, 'responsables') });
  const fi = () => ({ porQue: txt(N.ficha, 'porque'), donde: txt(N.ficha, 'donde'), cuando: txt(N.ficha, 'cuando'), quien: txt(N.ficha, 'quien'), como: txt(N.ficha, 'como'), costo: txt(N.ficha, 'costo') });
  const objetivos = Array.from({ length: N.objetivos }, (_, o) => ({ descripcion: 'Objetivo ' + (o + 1) + ' de ejemplo', ficha: fo(), importancia: 1 + (o % 5) }));
  const iniciativas = Array.from({ length: N.iniciativas }, (_, i) => ({
    descripcion: 'Iniciativa ' + (i + 1) + ' de ejemplo', ficha: fi(), rango: { inicial: dia(0), final: dia(N.rango - 1) },
    actividades: Array.from({ length: N.actividades }, (_, a) => {
      const inicio = (a * 7) % Math.max(1, N.rango - 31), duracion = 1 + (a % 30);
      return { descripcion: 'Actividad ' + (a + 1), responsable: 'Resp ' + (a % 7), inicio: dia(inicio), duracion,
        avances: Array.from({ length: N.avances }, (_, v) => ({ fecha: dia(inicio + (v % duracion)), comentario: txt(N.comentario, 'avance'), porcentaje: 4 })) };
    })
  }));
  const niveles = ['fuerte', 'moderada', 'debil', null];
  const pi = { objetivos, iniciativas, valoraciones: objetivos.map((_, o) => iniciativas.map((__, i) => niveles[(o + i) % 4])), escala: { fuerte: 9, moderada: 5, debil: 3 }, iniciativaElegida: 0 };
  const guardado = Persistencia.cargar();
  guardado.matrizActiva = 'PI';
  guardado.datos.PI = pi;
  console.log('Guardado:', Persistencia.guardar(guardado), '| caracteres del estado:', JSON.stringify(guardado).length);
  location.reload();
})();
```

Los cinco estados de rendimiento y sus parámetros de `N` (el tamaño del estado guardado es el que imprime la consola):

| Nombre | Parámetros de N | Caracteres del estado (medidos) |
|---|---|---|
| REALISTA | objetivos 10, iniciativas 10, actividades 10, avances 5, comentario 30, ficha 200, rango 365 | 75 621 |
| UNA_LLENA | objetivos 3, iniciativas 3, actividades 50, avances 20, comentario 30, ficha 200, rango 365 | unos 275 300 |
| CASA_50 | objetivos 50, iniciativas 50, actividades 0, avances 0, comentario 0, ficha 0, rango 30 | el de CP-149 |
| MAXIMO_VACIO | objetivos 50, iniciativas 50, actividades 50, avances 20, comentario 0, ficha 0, rango 365 | unos 2 991 000 |
| MAXIMO | objetivos 50, iniciativas 50, actividades 50, avances 20, comentario 30, ficha 200, rango 365 | 4 581 331 |

**Calibración de la máquina (para comparar con las mediciones del juez, CP-182).** Pegar en la consola; devuelve cuánto tarda esta máquina en convertir a texto y de vuelta un arreglo de 50 000 avances, el mayor que cabe en el almacenamiento:

```javascript
(() => { const o = Array.from({ length: 50000 }, (_, i) => ({ fecha: '2027-01-0' + (i % 9 + 1), comentario: 'x'.repeat(30), porcentaje: 4 })); const med = (f) => { const t = []; for (let k = 0; k < 5; k++) { const a = performance.now(); f(); t.push(performance.now() - a); } t.sort((x, y) => x - y); return Math.round(t[2]); }; const s = JSON.stringify(o); return { caracteres: s.length, stringify_ms: med(() => JSON.stringify(o)), parse_ms: med(() => JSON.parse(s)) }; })()
```

En la máquina del juez devolvió 4 200 001 caracteres, `stringify_ms` entre 13 y 14 y `parse_ms` entre 9 y 10.

#### 2. Registro de ejecución propio

Se completa antes de empezar. Es adicional al registro de la sección 0 de la Construction III del Módulo 1, que sigue valiendo para los datos del equipo. Aquí se anotan el navegador de cada caso y la pantalla, porque los casos de rendimiento dependen del equipo, y CP-185 y CP-186 se hacen en navegadores distintos del resto.

| Dato | Valor |
|---|---|
| Persona que ejecuta | |
| Fecha | |
| Equipo y versión de Windows | |
| Procesador y memoria del equipo | |
| Resolución de la pantalla (por ejemplo 1920 por 1080) | |
| Escala de pantalla de Windows (100 %, 125 %, 150 %...) | |
| Programa de hojas de cálculo y versión (CP-176 a CP-181) | |
| Ruta del archivo `index.html` probado | |
| Resultado de la calibración de CP-182 (`stringify_ms` y `parse_ms`) | |
| Resultado global | |

| Casos | Navegador, versión y tamaño de la ventana | Observaciones |
|---|---|---|
| CP-131 a CP-181 | | |
| CP-182 a CP-184 | | |
| CP-185 (Edge) | | |
| CP-186 (Firefox) | | |

En los casos de rendimiento (CP-149 y CP-182 a CP-184) anote además lo que la persona percibe: si espera al cargar, al escribir o al exportar, y cuánto. Para medir un tiempo sin instrumentos, cuente en voz alta o use el cronómetro del teléfono; la precisión que se pide es de décimas de segundo.

#### 3. Casos de prueba (CP-131 a CP-186)

Los casos continúan la numeración del Módulo 3 (CP-78 a CP-130). Cada caso parte de un RD, salvo que su precondición diga otra cosa, y comprueba una sola cosa. Los casos de disposición y de medición suponen una ventana de 1366 por 768 salvo que digan otro tamaño. Cuando un caso dice "cargue D-PI1" se refiere a cargarlo escribiendo (CA-G) y, cuando dice "cargue D-PI4", a pegar SC-1; si un caso admite el procedimiento de escritura y el script, lo dice. [AGREGADO en la Construction II, commit 6, 2026-12-11: los casos CP-176 a CP-181 se leen con el formato nuevo del Exportador (dos decimales por columna, colores y anchos); ver la nota "Cómo leer CP-176 a CP-181 con el formato nuevo" en la subsección "Commit 6: cierre de la Construction II" de la Construction II del requisito transversal de formato de las exportaciones]

| N.º | Origen | Precondición | Pasos | Resultado esperado | ¿Pasó? |
|---|---|---|---|---|---|
| CP-131 | Estado limpio (navegación y Casa vacía) | RD. | 1. Observe la navegación al abrir.<br>2. Pulse "PI".<br>3. Lea la sección de arriba abajo.<br>4. Observe el botón "Exportar a Excel". | Hay diez botones en la navegación: BCG, EFI, EFE, MPC, PEYEA, MIE, GE, AE, RADAR y PI, y al abrir está resaltado BCG. Al pulsar PI queda resaltado ese botón y se ve la sección con el título "PI", los botones "Casa" (activo) y "Cronograma" y el texto de ayuda: "Priorización de Iniciativas (La Casa). Escriba los objetivos con su importancia (un número mayor o igual que 0) y las iniciativas. Después valore cada cruce entre un objetivo y una iniciativa como Fuerte, Moderada o Débil, o déjelo sin relación. El orden de prioridad sale solo. Un objetivo o una iniciativa sin descripción no cuenta en el cálculo, pero conserva sus valoraciones." Debajo, "Objetivos" con "Todavía no hay objetivos." y los botones "+ Agregar objetivo" y "− Quitar el último objetivo" (este deshabilitado); "Iniciativas" con "Todavía no hay iniciativas." y los botones "+ Agregar iniciativa" y "− Quitar la última iniciativa" (este deshabilitado); y "Escala de valoración" con la nota "Número que vale cada nivel. Se aplica al salir del campo; un valor que no es un número se rechaza." y tres campos: Fuerte 9, Moderada 5 y Débil 3. Después, el texto "Escriba la descripción de al menos un objetivo y de al menos una iniciativa para valorar los cruces." y, en la zona de resultados, "Complete o corrija los datos para ver el resultado." No se ven la rejilla de cruces, el botón "Borrar Prioridades" ni ninguna ficha. "Exportar a Excel" está habilitado. | ☐ Sí<br>☐ No |
| CP-132 | Exportación con el módulo vacío | RD. PI visible. | 1. Pulse "Exportar a Excel".<br>2. Revise la zona de descargas del navegador.<br>3. Pulse "Cronograma" y repita el paso 1. | En los dos casos aparece dentro de la sección PI un aviso ámbar con el texto "Complete los datos antes de exportar." y no se descarga ningún archivo. | ☐ Sí<br>☐ No |
| CP-133 | Pruebas PI.1 y PI.31 (listas con "+" y "−", confirmación y renglón en blanco) | RD. PI visible. | 1. Pulse "+ Agregar objetivo" tres veces y escriba A, B y C en las descripciones.<br>2. Pulse "− Quitar el último objetivo" y en el diálogo pulse Cancelar.<br>3. Pulse de nuevo "− Quitar el último objetivo" y acepte.<br>4. Pulse "+ Agregar objetivo" (queda un renglón en blanco) y luego "− Quitar el último objetivo".<br>5. Repita los pasos 1 a 3 con "+ Agregar iniciativa" y "− Quitar la última iniciativa". | Cada "+" agrega un renglón al final con su número y sus campos vacíos. Paso 2: el diálogo dice "¿Está seguro que desea quitar el último objetivo? Se perderán su importancia, su ficha y sus valoraciones."; al cancelar siguen los tres objetivos, A, B y C. Paso 3: al aceptar quedan A y B. Paso 4: el diálogo se pide también con el renglón en blanco, y al aceptar quedan A y B. Con las iniciativas el diálogo dice "¿Está seguro que desea quitar la última iniciativa? Se perderán su ficha, su rango, sus actividades, sus avances y sus valoraciones." y todo se comporta igual. Con la lista vacía el botón "−" está deshabilitado. Después de pulsar un "+" el foco sigue en ese botón. | ☐ Sí<br>☐ No |
| CP-134 | Prueba PI.2 (máximo de 50 objetivos y de 50 iniciativas, límites independientes) | RD. PI visible. | 1. Pulse "+ Agregar objetivo" 50 veces. Con el botón enfocado sirve mantener pulsada la tecla Enter, porque el foco no sale del botón.<br>2. Pulse una vez más.<br>3. Pulse "+ Agregar iniciativa" 50 veces y una más.<br>4. Pulse "− Quitar el último objetivo" y acepte. | Con 50 objetivos, la pulsación 51 no agrega nada y aparece el aviso "Se llegó al número máximo de Objetivos". Hay exactamente 50 renglones. El límite de las iniciativas es independiente: con los 50 objetivos todavía se agregan 50 iniciativas, y la pulsación 51 no agrega nada y muestra "Se llegó al número máximo de Iniciativas". Al quitar un objetivo desde 50, el aviso de los objetivos desaparece y quedan 49. | ☐ Sí<br>☐ No |
| CP-135 | Prueba PI.3 (ficha del objetivo: tres textos tal como se escriben y "Limpiar Datos") | RD. PI visible. | 1. Agregue dos objetivos y escriba "Reducir tiempo de atención" (importancia 5) y "Ampliar cobertura" (importancia 3).<br>2. En "Objetivo de la ficha: " elija "Objetivo 2: Ampliar cobertura".<br>3. En el primer campo escriba "Llegar a más clientes", pulse Enter y escriba "Sin perder calidad". En el segundo escriba "Número de sucursales". Deje vacío el tercero.<br>4. Pulse F5, pulse "PI" si hace falta y elija otra vez el objetivo 2 en el selector.<br>5. Pulse "Limpiar Datos" y en el diálogo pulse Cancelar; pulse "Limpiar Datos" de nuevo y acepte. | Antes de elegir, el selector dice "Elija un objetivo" y no se ve ningún campo. Paso 2: aparece el rótulo "Objetivo 2: Ampliar cobertura", tres campos con las preguntas "Definición del objetivo (aclarar el objetivo buscado): ¿qué quiero realmente conseguir?", "Conceptualizar la medición: ¿qué necesito asegurar?" y "Responsable(s) del objetivo", y el botón "Limpiar Datos". Paso 3: lo escrito se conserva tal cual, con su salto de línea. Paso 4: después de F5 la ficha vuelve cerrada ("Elija un objetivo"); al elegir el objetivo 2 sus textos están como se escribieron, el primero en dos líneas. Paso 5: el diálogo dice "¿Está seguro que desea limpiar los datos de la ficha del objetivo? Se vaciarán sus tres textos; la descripción, la importancia y las valoraciones no cambian."; al cancelar los textos siguen; al aceptar los tres campos quedan vacíos y la descripción "Ampliar cobertura" y la importancia 3 no cambian. | ☐ Sí<br>☐ No |
| CP-136 | Prueba PI.4 (ficha de la iniciativa, elección por número con descripciones repetidas) | RD. PI visible. | 1. Agregue tres iniciativas y escriba "Plan", "Plan" y "Capacitación".<br>2. Abra el selector "Iniciativa de la ficha: " y lea sus opciones.<br>3. Elija "Iniciativa 2: Plan" y escriba "Porque sí" en la primera pregunta.<br>4. Elija "Iniciativa 1: Plan" y luego otra vez "Iniciativa 2: Plan".<br>5. Pulse "Limpiar Datos" y acepte. | Las opciones son "Elija una iniciativa", "Iniciativa 1: Plan", "Iniciativa 2: Plan" e "Iniciativa 3: Capacitación": las dos iniciativas con el mismo nombre se distinguen por el número. Al elegir la 2 aparecen el rótulo "Iniciativa 2: Plan", seis preguntas en este orden: "¿Por qué se va a hacer?", "¿Dónde se va a hacer?", "¿Cuándo se va a hacer?", "¿Quién lo va a hacer?", "¿Cómo se va a hacer?" y "¿Cuánto va a costar?", y el botón "Limpiar Datos". El "Porque sí" queda solo en la iniciativa 2: la iniciativa 1 muestra sus seis campos vacíos. El diálogo del paso 5 dice "¿Está seguro que desea limpiar los datos de la ficha de la iniciativa? Se vaciarán sus seis textos; la descripción, el rango, las actividades, los avances y las valoraciones no cambian." y al aceptar los seis campos quedan vacíos. | ☐ Sí<br>☐ No |
| CP-137 | Prueba PI.5 (quitar un renglón descarta lo que dependía de él) | RD. D-PI4 cargado (SC-1). PI visible, en la Casa. | 1. Anote el total de importancias y el orden de prioridad.<br>2. Pulse "− Quitar el último objetivo" y acepte.<br>3. Pulse "+ Agregar objetivo" y mire la fila O3 de la rejilla.<br>4. Pulse "− Quitar la última iniciativa" y acepte.<br>5. Pulse "+ Agregar iniciativa", elija la iniciativa 3 en "Iniciativa de la ficha: " y mire sus seis campos.<br>6. Pulse "Cronograma" y abra el selector "Iniciativa:". | Paso 1: "Total de importancias (E4): 10. Suma de los puntajes ponderados (F108): 11.40." y el orden Portal autoservicio, Capacitación, Plan de expansión (D-PI1). Paso 2: se pierde el objetivo "Mejorar clima laboral" y con él su valoración: "Total de importancias (E4): 8. Suma de los puntajes ponderados (F108): 12.00."; pesos 62.50 % y 37.50 %; Plan de expansión 3.38, 28.13 %, 9, 27, posición 2; Portal autoservicio 6.75, 56.25 %, 9, 54, posición 1; Capacitación 1.88, 15.63 %, 3, 15, posición 3. Paso 3: el objetivo nuevo sale "O3 (sin descripción)" con sus tres cruces deshabilitados y vacíos; los resultados no cambian. Paso 4: se pierden la iniciativa "Capacitación", su ficha y su columna de valoraciones: "Suma de los puntajes ponderados (F108): 10.13."; Plan de expansión 3.38, 33.33 %, posición 2; Portal autoservicio 6.75, 66.67 %, posición 1. Paso 5: la iniciativa nueva tiene sus seis campos vacíos (no hereda el "Para elevar el clima laboral" ni el "S/ 12000"). Paso 6: el selector ofrece solo "Seleccione una Iniciativa Estratégica", "Iniciativa 1: Plan de expansión" e "Iniciativa 2: Portal autoservicio". | ☐ Sí<br>☐ No |
| CP-138 | Prueba PI.6 (caso de la guía completo) | RD. | 1. Cargue D-PI1 con CA-G.<br>2. Lea la rejilla de cruces.<br>3. Lea los resultados. | Sin recuadro rojo y sin aviso. La rejilla "Valoración de los cruces" trae la esquina "Objetivo ↓ Iniciativa →", las columnas "I1 Plan de expansión", "I2 Portal autoservicio" e "I3 Capacitación", las filas "O1 Reducir tiempo de atención", "O2 Ampliar cobertura" y "O3 Mejorar clima laboral", y en cada cruce un selector con las opciones "Sin relación", "Fuerte (9)", "Moderada (5)" y "Débil (3)". Los resultados son los de D-PI1: "Total de importancias (E4): 10. Suma de los puntajes ponderados (F108): 11.40."; pesos 50.00 %, 30.00 % y 20.00 %; Plan de expansión 2.70, 23.68 %, 9, 27, posición 3; Portal autoservicio 5.40, 47.37 %, 9, 54, posición 1; Capacitación 3.30, 28.95 %, 9, 33, posición 2; y el orden de prioridad Portal autoservicio 47.37 %, Capacitación 28.95 % y Plan de expansión 23.68 %. | ☐ Sí<br>☐ No |
| CP-139 | Prueba PI.7 (cambiar una importancia recalcula sin pulsar nada) | D-PI1 cargado. | 1. Seleccione la importancia del objetivo 1 (5), escriba 1 y no pulse nada más.<br>2. Observe los resultados.<br>3. Cambie la importancia a 2,5 (con coma) y observe. | Con 1: "Total de importancias (E4): 6. Suma de los puntajes ponderados (F108): 11.00."; pesos 16.67 %, 50.00 % y 33.33 %; Plan de expansión 4.50, 40.91 %, 9, 27, posición 1; Portal autoservicio 3.00, 27.27 %, 9, 18, posición 3; Capacitación 3.50, 31.82 %, 9, 21, posición 2; el orden es Plan de expansión, Capacitación y Portal autoservicio. Con 2,5: "Total de importancias (E4): 7.5. Suma de los puntajes ponderados (F108): 11.20."; pesos 33.33 %, 40.00 % y 26.67 %; Plan de expansión 3.60, 32.14 %, 9, 27, posición 2; Portal autoservicio 4.20, 37.50 %, 9, 31.5, posición 1; Capacitación 3.40, 30.36 %, 9, 25.5, posición 3. El resultado cambia mientras se escribe, sin salir del campo. | ☐ Sí<br>☐ No |
| CP-140 | Prueba PI.8 (cambiar el valor de un nivel de la escala) | D-PI1 cargado. | 1. En el campo de Fuerte (escala) seleccione el 9, escriba 10 y no salga del campo.<br>2. Pulse Tab.<br>3. Escriba abc en Fuerte y pulse Tab.<br>4. Borre el contenido de Fuerte y pulse Tab.<br>5. Escriba 9 en Fuerte y pulse Tab; escriba 0 en Débil y pulse Tab; escriba 9 en Moderada y pulse Tab. | Paso 1: los resultados no cambian mientras el campo tiene el foco. Paso 2: se aplica el 10: las opciones de los cruces dicen "Fuerte (10)"; "Total de importancias (E4): 10. Suma de los puntajes ponderados (F108): 12.40."; Plan de expansión 3.00, 24.19 %, 10, 30, posición 3; Portal autoservicio 5.90, 47.58 %, 10, 59, posición 1; Capacitación 3.50, 28.23 %, 10, 35, posición 2. Pasos 3 y 4: aparece el aviso "El valor de Fuerte debe ser un número.", el campo vuelve a mostrar 10 y los resultados no cambian. Paso 5: con Fuerte 9 vuelven los resultados de D-PI1; con Débil 0 (un cero es válido) la opción dice "Débil (0)" y "Suma de los puntajes ponderados (F108): 9.00."; con Moderada igual a Fuerte (un valor repetido es válido) la opción dice "Moderada (9)" y no aparece ningún aviso. | ☐ Sí<br>☐ No |
| CP-141 | Prueba PI.13 (importancia inválida: se conserva lo escrito y se recupera al corregir) | D-PI1 cargado. | 1. Escriba abc en la importancia del objetivo 2.<br>2. Escriba -1.<br>3. Escriba 3. | Con abc y con -1: un recuadro rojo con una sola línea, "Objetivo 2: la importancia debe ser un número mayor o igual que 0."; la zona de resultados dice "Complete o corrija los datos para ver el resultado." en lugar de las tablas; el campo conserva lo escrito y la rejilla de cruces sigue a la vista. Con 3: desaparece el recuadro y vuelven los resultados de D-PI1. | ☐ Sí<br>☐ No |
| CP-142 | Prueba PI.9 (empate: posición compartida que salta) | RD. | 1. Agregue dos objetivos, "Obj A" y "Obj B", los dos con importancia 1, y tres iniciativas, "Ini X", "Ini Y" e "Ini Z".<br>2. Valore Obj A con Ini X: Fuerte; Obj B con Ini Y: Fuerte; Obj A con Ini Z: Débil. | "Total de importancias (E4): 2. Suma de los puntajes ponderados (F108): 10.50."; pesos 50.00 % y 50.00 %; Ini X 4.50, 42.86 %, 9, 9, posición 1; Ini Y 4.50, 42.86 %, 9, 9, posición 1; Ini Z 1.50, 14.29 %, 3, 3, posición 3. El orden de prioridad lista 1, N.º 1, Ini X, 42.86 %; 1, N.º 2, Ini Y, 42.86 %; y 3, N.º 3, Ini Z, 14.29 % (la posición salta de 1 a 3). | ☐ Sí<br>☐ No |
| CP-143 | Prueba PI.11 (sin orden: importancias en cero o sin valoraciones, y su aviso) | RD. | 1. Agregue dos objetivos, "Obj A" y "Obj B", y déjeles la importancia vacía o en 0; agregue dos iniciativas, "Ini X" e "Ini Y"; valore Obj A con Ini X: Fuerte.<br>2. Escriba importancia 2 en Obj A y 3 en Obj B.<br>3. Cambie el cruce de Obj A con Ini X a "Sin relación". | Paso 1: "Total de importancias (E4): 0." sin la suma de F108; la tabla de objetivos lista los dos con importancia 0 y el peso en blanco; no hay tablas de iniciativas ni de orden y aparece el aviso "Asigne importancia a algún objetivo y valore al menos un cruce para ver el orden" (sin punto final). Paso 2: con una importancia y un cruce, desaparece el aviso y se muestran los resultados completos. Paso 3: "Total de importancias (E4): 5."; pesos 40.00 % y 60.00 %; vuelve el mismo aviso y no se muestran las iniciativas. | ☐ Sí<br>☐ No |
| CP-144 | Prueba PI.15 (Casa vacía en cuatro casos) | RD. | 1. Pulse "+ Agregar objetivo" sin escribir nada y lea el texto que está debajo de la escala.<br>2. Escriba "Reducir tiempo de atención" en su descripción y vuelva a leerlo.<br>3. Pulse "+ Agregar iniciativa" y vuelva a leerlo.<br>4. Escriba "Plan de expansión" en su descripción.<br>5. Haga un RD, agregue solo una iniciativa y escriba su descripción. | Paso 1: "Escriba la descripción de al menos un objetivo y de al menos una iniciativa para valorar los cruces." y, en resultados, "Complete o corrija los datos para ver el resultado.". Paso 2: "Escriba la descripción de al menos una iniciativa para valorar los cruces.". Paso 3: sigue el mismo texto (la iniciativa nueva no tiene descripción). Paso 4: desaparece el texto, aparecen la rejilla de cruces y "Borrar Prioridades", y los resultados dicen "Total de importancias (E4): 0.", con el objetivo y su importancia 0 y el aviso "Asigne importancia a algún objetivo y valore al menos un cruce para ver el orden". Paso 5: "Escriba la descripción de al menos un objetivo para valorar los cruces.". | ☐ Sí<br>☐ No |
| CP-145 | Prueba PI.12 (objetivo sin descripción: excluido del cálculo, conserva sus valoraciones) | RD. | 1. Agregue tres objetivos, "Obj A", "Obj B" y "Obj C", los tres con importancia 5, y dos iniciativas, "Ini X" e "Ini Y".<br>2. Valore Obj A con Ini X: Fuerte; Obj B con Ini X: Fuerte; Obj C con Ini Y: Fuerte.<br>3. Anote los resultados.<br>4. Borre la descripción de "Obj B".<br>5. Vuelva a escribir "Obj B". | Paso 3: "Total de importancias (E4): 15. Suma de los puntajes ponderados (F108): 9.00."; pesos 33.33 % cada uno; Ini X 6.00, 66.67 %, 9, 90, posición 1; Ini Y 3.00, 33.33 %, 9, 45, posición 2. Paso 4: el objetivo se rotula "O2 (sin descripción)" en la rejilla y sus cruces quedan deshabilitados pero conservan su valor; "Total de importancias (E4): 10."; la tabla de objetivos lista solo Obj A y Obj C, con 50.00 % cada uno; Ini X 4.50, 50.00 %, 9, 45 e Ini Y 4.50, 50.00 %, 9, 45, las dos en posición 1. Paso 5: vuelven exactamente los resultados del paso 3. | ☐ Sí<br>☐ No |
| CP-146 | Prueba PI.28 (iniciativa sin descripción: fuera del cálculo y del orden) | RD. | 1. Agregue dos objetivos, "Obj A" y "Obj B", con importancia 5 cada uno, y tres iniciativas, "Ini X", "Ini Y" e "Ini Z".<br>2. Valore Obj A con Ini X: Fuerte; Obj A con Ini Y: Fuerte; Obj B con Ini Z: Moderada.<br>3. Anote los resultados.<br>4. Borre la descripción de "Ini Y".<br>5. Vuelva a escribir "Ini Y". | Paso 3: "Total de importancias (E4): 10. Suma de los puntajes ponderados (F108): 11.50."; Ini X 4.50, 39.13 %, 9, 45, posición 1; Ini Y 4.50, 39.13 %, 9, 45, posición 1; Ini Z 2.50, 21.74 %, 5, 25, posición 3. Paso 4: la columna se rotula "I2 (sin descripción)" y sus cruces quedan deshabilitados pero conservan su valor; "Suma de los puntajes ponderados (F108): 7.00."; las tablas de iniciativas y de orden listan solo Ini X (4.50, 64.29 %, 9, 45, posición 1) e Ini Z (2.50, 35.71 %, 5, 25, posición 2), con N.º 1 y 3: el N.º 2 no aparece. Paso 5: vuelven exactamente los resultados del paso 3. | ☐ Sí<br>☐ No |
| CP-147 | Prueba PI.29 (descripciones de solo espacios) | RD. | 1. Agregue dos objetivos, "Obj A" y "Obj B", con importancia 5 cada uno, y dos iniciativas, "Ini X" e "Ini Y".<br>2. Valore Obj A con Ini X: Fuerte; Obj B con Ini X: Moderada; Obj B con Ini Y: Débil.<br>3. Reemplace la descripción de "Obj B" por tres espacios y la de "Ini Y" por dos espacios. | Se tratan como descripciones en blanco: la rejilla rotula "O2 (sin descripción)" e "I2 (sin descripción)"; "Total de importancias (E4): 5. Suma de los puntajes ponderados (F108): 9.00."; solo Obj A, con 100.00 %; solo Ini X, con 9.00, 100.00 %, 9, 45, posición 1; sin ningún mensaje de error. | ☐ Sí<br>☐ No |
| CP-148 | Prueba PI.14 ("Borrar Prioridades") | D-PI1 cargado. | 1. Pulse "Borrar Prioridades" y en el diálogo pulse Cancelar.<br>2. Pulse otra vez "Borrar Prioridades" y acepte. | El diálogo dice "¿Está seguro que desea borrar todas las valoraciones? Las descripciones, las importancias y la escala no cambian."; al cancelar no cambia nada. Al aceptar, los nueve cruces quedan en "Sin relación"; los resultados dicen "Total de importancias (E4): 10." con los pesos 50.00 %, 30.00 % y 20.00 %, sin la suma de F108, y aparece el aviso "Asigne importancia a algún objetivo y valore al menos un cruce para ver el orden"; las descripciones, las importancias y la escala siguen igual. | ☐ Sí<br>☐ No |
| CP-149 | Prueba PI.10 (la Casa de 50 por 50) y medición | RD. Ventana de 1366 por 768. | 1. Cargue CASA_50 con SC-GEN.<br>2. Pulse "PI" y baje hasta "Valoración de los cruces".<br>3. Desplace la rejilla a la derecha y hacia abajo con la rueda del mouse y con la barra de desplazamiento.<br>4. Deje el cursor un momento sobre una celda del centro.<br>5. Escriba una letra en la descripción de un objetivo y observe si la página responde sin demora. | La rejilla está dentro de su propio recuadro, con desplazamiento en las dos direcciones, y 50 por 50 selectores (2500). La fila de encabezados y la primera columna se quedan fijas a la vista mientras se desplaza la rejilla. Los encabezados de columna dicen "I1 Iniciativa 1 de ejemplo" hasta "I50 Iniciativa 50 de ejemplo". El texto emergente de una celda nombra su fila y su columna, por ejemplo "Objetivo 25 (Objetivo 25 de ejemplo) con Iniciativa 37 (Iniciativa 37 de ejemplo)". En la medición del juez (1366 por 768) el recuadro de la rejilla mide unos 958 por 576 px y la tabla unos 8004 por 1534 px; el ancho no cambia: el contenedor principal mide 1024 px (64rem) y la sección PI, 992 px. No hay un criterio de tiempo acordado: anote lo que percibe al abrir la Casa, al escribir y al desplazar la rejilla; las mediciones del juez con el máximo teórico están en la sección 5 y en CP-183. | ☐ Sí<br>☐ No |
| CP-150 | Escenario de cronograma sin iniciativa y selector (PI.16, PI.17) | RD. D-PI1 cargado (CA-G) y una cuarta iniciativa agregada con "+ Agregar iniciativa" sin descripción. Casa visible. | 1. Pulse "Cronograma".<br>2. Lea la pantalla y abra el selector "Iniciativa:". | Se ve el texto de ayuda: "Cronograma de la iniciativa. Elija una iniciativa, indique su rango temporal estimado y registre sus actividades con su fecha de inicio y su duración en días. La fecha de fin se calcula sola y el diagrama se dibuja debajo.", el selector "Iniciativa:" y el mensaje "Seleccione una Iniciativa Estratégica". No hay rango, ni actividades, ni diagrama. El selector ofrece "Seleccione una Iniciativa Estratégica", "Iniciativa 1: Plan de expansión", "Iniciativa 2: Portal autoservicio" e "Iniciativa 3: Capacitación"; la cuarta, que no tiene descripción, no aparece. Al elegir la 1, el mensaje pasa a "Por favor determine el rango temporal estimado." y aparecen "Rango temporal estimado" (con "Fecha Inicial", "Fecha Final" y "Borrar Linea de Tiempo") y "Actividades" con "Todavía no hay actividades." y los botones "+ Agregar actividad", "− Quitar la última actividad" y "Eliminar Actividades" (estos dos últimos deshabilitados). | ☐ Sí<br>☐ No |
| CP-151 | Prueba PI.16 (rango válido y encabezados del diagrama) | D-PI1 cargado. Cronograma visible con la iniciativa 1 elegida. | 1. En "Fecha Inicial" escriba 28/12/2026 y en "Fecha Final" escriba 10/01/2027.<br>2. Lea el texto de duración y el diagrama. | Debajo de las fechas dice "Duración: 14 días". El diagrama tiene 14 columnas. Arriba figuran los años "2026" y "2027" y los meses "Dic" (4 columnas) y "Ene" (10 columnas); debajo, los días con su letra: LU 28, MA 29, MI 30, JU 31, VI 1, SA 2, DO 3, LU 4, MA 5, MI 6, JU 7, VI 8, SA 9 y DO 10, con los domingos (3 y 10) en rojo. Como no hay actividades, el diagrama dice "Sin actividades con fechas.". No aparece ningún mensaje de error. | ☐ Sí<br>☐ No |
| CP-152 | Prueba PI.17 (rango no válido y el límite exacto de 365 días) | D-PI1 cargado. Cronograma visible con la iniciativa 1 elegida y sin rango. | 1. Escriba solo la Fecha Inicial 28/12/2026.<br>2. Escriba como Fecha Final 27/12/2026.<br>3. Cambie la Fecha Final a 28/12/2027.<br>4. Cambie la Fecha Final a 27/12/2027.<br>5. Cambie la Fecha Final a 28/12/2026. | Paso 1: "Por favor determine el rango temporal estimado." y ni duración ni diagrama. Paso 2: aparece, encima de "Rango temporal estimado", el mensaje "La Fecha Inicial es Mayor que la Fecha Final"; no hay duración ni diagrama. Paso 3 (366 días contando los dos extremos): el mensaje "Esta plantilla solo permite proyectos de hasta 365 dias de duracion." y ni duración ni diagrama. Paso 4 (365 días): desaparece el mensaje, dice "Duración: 365 días" y se dibuja el diagrama de 365 columnas. Paso 5 (un solo día): "Duración: 1 día" y un diagrama de una columna. Mientras se escribe el año de una fecha puede verse un instante el mensaje del paso 2; desaparece al completar la fecha. | ☐ Sí<br>☐ No |
| CP-153 | Prueba PI.16 (cambio de mes, año bisiesto y fin de mes) | D-PI1 cargado. Cronograma visible con la iniciativa 1 elegida. | 1. Escriba como rango 27/02/2028 y 02/03/2028 y lea el diagrama.<br>2. Escriba como rango 31/10/2026 y 03/11/2026 y lea el diagrama. | Rango 1: "Duración: 5 días", los meses "Feb" y "Mar", y los días DO 27, LU 28, MA 29, MI 1 y JU 2 (2028 es bisiesto: existe el 29 de febrero). Rango 2: "Duración: 4 días", los meses "Oct" y "Nov", y los días SA 31, DO 1, LU 2 y MA 3. El resultado es el mismo en cualquier zona horaria del equipo. | ☐ Sí<br>☐ No |
| CP-154 | Prueba PI.18 (fecha de fin y barras) | D-PI1 cargado. | 1. Cargue D-PI2 con CA-C.<br>2. Lea la columna "Fin" de la tabla de actividades.<br>3. Lea el diagrama y la fila resumen. | Los encabezados de la tabla son N.º, Actividad, Responsable, Inicio, Duración (días), Fin y Seguimiento. Los fines son 30/12/2026, 04/01/2027 y 13/01/2027. El diagrama tiene tres filas, "Actividad 1", "Actividad 2" y "Actividad 3", con una barra roja cada una: la primera cubre las columnas 1 a 3 (28, 29 y 30 de diciembre), la segunda las columnas 4 a 8 (31 de diciembre al 4 de enero) y la tercera las columnas 12 a 14 (8 al 10 de enero; la actividad sigue hasta el 13 de enero y la barra se corta en el borde del rango). La fila resumen dice "Inicio más temprano: 28/12/2026", sin resaltar, y "Fin más tardío: 13/01/2027", resaltado en amarillo, porque es distinto del 10/01/2027 del rango. | ☐ Sí<br>☐ No |
| CP-155 | Prueba PI.21 (duración inválida) | D-PI2 cargado. | 1. En la duración de "Desarrollo" (5) escriba 0 y pulse Tab.<br>2. Repita con -2, con 2.5 y con abc.<br>3. Escriba 1 y pulse Tab.<br>4. Vuelva a escribir 5 y pulse Tab.<br>5. Borre la duración y pulse Tab. | Pasos 1 y 2: aparece debajo de la tabla de actividades el aviso "La duración debe ser un número entero mayor o igual que 1.", el campo vuelve a mostrar 5 y el fin de Desarrollo sigue siendo 04/01/2027. Paso 3: la duración 1 se acepta y recalcula: el fin pasa a 31/12/2026 y la barra de Desarrollo ocupa solo la columna 4. Paso 4: vuelve el fin 04/01/2027 y la barra de las columnas 4 a 8. Paso 5: una duración vacía se acepta sin aviso: la celda "Fin" queda en blanco y la actividad no dibuja barra. | ☐ Sí<br>☐ No |
| CP-156 | Prueba PI.19 (fila resumen y resaltado) | D-PI2 cargado. | 1. Pulse "+ Agregar actividad" y escriba "Planeación", responsable "Eva", inicio 26/12/2026 y duración 4 (pulse Tab).<br>2. Lea la fila de la actividad 4, el diagrama y la fila resumen. | El fin de "Planeación" es 29/12/2026 y su barra, "Actividad 4", cubre las columnas 1 y 2 (28 y 29 de diciembre; la actividad empieza dos días antes del rango y la barra se corta en el borde). La fila resumen dice "Inicio más temprano: 26/12/2026" y "Fin más tardío: 13/01/2027", las dos resaltadas en amarillo porque ninguna coincide con las fechas del rango. Cada fecha cabe dentro de su recuadro amarillo (en la medición, 69 px de texto en un recuadro de 76 px, con la tipografía del navegador de la medición); con otra tipografía el ancho cambia, y es una observación si una fecha se sale del recuadro. | ☐ Sí<br>☐ No |
| CP-157 | Prueba PI.19 (cambio de rango sin perder actividades) | D-PI2 cargado (sin la actividad 4 de CP-156). | 1. Cambie el rango a 04/01/2027 y 17/01/2027.<br>2. Lea la tabla y el diagrama.<br>3. Vuelva a escribir el rango 28/12/2026 y 10/01/2027. | Con el rango nuevo, "Duración: 14 días", las tres actividades siguen en la tabla con sus mismos fines (30/12/2026, 04/01/2027 y 13/01/2027). "Actividad 1" no dibuja barra (termina antes del rango), "Actividad 2" dibuja la columna 1 (4 de enero) y "Actividad 3" las columnas 5 a 10 (8 al 13 de enero). La fila resumen resalta sus dos fechas. Al volver al rango original, las barras son otra vez las de CP-154. | ☐ Sí<br>☐ No |
| CP-158 | Prueba PI.20 (máximo de 50 actividades) | RD. | 1. Pegue SC-6.<br>2. Pulse "PI" y "Cronograma".<br>3. Pulse "+ Agregar actividad".<br>4. Lea la actividad 50 y la fila resumen.<br>5. Pulse "− Quitar la última actividad" y acepte. | Después de SC-6 la consola imprime `Guardado: true`. Con la iniciativa 1 elegida dice "Duración: 365 días" y la tabla tiene 50 actividades. Paso 3: no agrega ninguna y aparece el aviso "Se llegó al número máximo de Actividades". La actividad 50, "Actividad 50", con inicio 15/03/2027 y duración 10, termina el 24/03/2027 y su barra cubre las columnas 74 a 83. La fila resumen dice "Inicio más temprano: 01/01/2027", sin resaltar, y "Fin más tardío: 24/03/2027", resaltado. Paso 5: el diálogo dice "¿Está seguro que desea quitar la última actividad? Se perderán también sus avances."; al aceptar quedan 49 y el aviso desaparece. | ☐ Sí<br>☐ No |
| CP-159 | Pruebas PI.20 y PI.25 ("Eliminar Actividades" y "Borrar Linea de Tiempo") | D-PI4 cargado (SC-1). Cronograma visible con la iniciativa 1 elegida. | 1. Pulse "Borrar Linea de Tiempo" y en el diálogo pulse Cancelar.<br>2. Pulse otra vez "Borrar Linea de Tiempo" y acepte.<br>3. Escriba de nuevo el rango 28/12/2026 y 10/01/2027.<br>4. Pulse "Eliminar Actividades" y en el diálogo pulse Cancelar; pulse otra vez y acepte. | Paso 1: el diálogo dice "¿Está seguro que desea eliminar la línea de tiempo?"; al cancelar no cambia nada. Paso 2: al aceptar se vacían las dos fechas, desaparecen la duración y el diagrama, aparece "Por favor determine el rango temporal estimado." y las tres actividades siguen en la tabla, con sus inicios, duraciones y fines (30/12/2026, 04/01/2027 y 13/01/2027). Paso 3: vuelven el diagrama y las barras de CP-154; los avances de las tres actividades siguen guardados: el Seguimiento de la actividad 1, de la 2 y de la 3 muestra 3, 3 y 2 renglones. Paso 4: el diálogo dice "¿Está seguro que desea eliminar todas las actividades de la iniciativa? Se perderán también sus avances."; al cancelar no cambia nada; al aceptar la tabla dice "Todavía no hay actividades.", el rango y "Duración: 14 días" siguen, y el diagrama dice "Sin actividades con fechas.". | ☐ Sí<br>☐ No |
| CP-160 | Prueba PI.26 (fechas guardadas que no existen: el error se acota a su unidad) | D-PI4 cargado (SC-1), y después SC-FI. | 1. Pulse "PI" si hace falta y lea la Casa.<br>2. Pulse "Cronograma" y lea la pantalla; fíjese en los campos de fecha que quedaron vacíos.<br>3. Pulse "Seguimiento" en la actividad 1. | Paso 1: la Casa muestra los resultados de D-PI1 sin ningún error (el error de una unidad no contamina a las otras). Paso 2: con la iniciativa 1 elegida aparecen dos mensajes, "Iniciativa 1: La Fecha Inicial no es una fecha válida." e "Iniciativa 1, Actividad 2: la fecha de inicio no es una fecha válida."; el campo "Fecha Inicial" y el inicio de la actividad 2 se ven vacíos y marcados como inválidos; no hay duración ni diagrama; las actividades 1 y 3 conservan sus fines, 30/12/2026 y 13/01/2027, y la actividad 2 queda sin fin. Paso 3: el Seguimiento abre, pero se trata en CP-170. Los datos guardados no se modifican al mostrar los errores. | ☐ Sí<br>☐ No |
| CP-161 | Decisión del juez y medición (cronograma de 365 columnas) | RD. Ventana de 1366 por 768; repetir con 1920 por 1080. | 1. Pegue SC-6 y pulse "PI" y "Cronograma".<br>2. Mire el ancho del diagrama y la barra de desplazamiento horizontal.<br>3. Desplace el diagrama a la derecha con la barra y con Shift más la rueda; fíjese en los nombres "Actividad 1", "Actividad 2"... de la izquierda y en las fechas de arriba.<br>4. Pulse Tab desde el último campo de la tabla de actividades hasta que el foco llegue al diagrama y pulse la flecha derecha varias veces, y las teclas Inicio y Fin.<br>5. Repita con un rango de 14 días (CP-151). | Con 365 días el diagrama mide unos 10 360 px de ancho (140 px de rótulos más 28 px por día) y el recuadro visible mide unos 958 px en las dos ventanas, de modo que hace falta desplazar horizontalmente. Los nombres de las actividades y los encabezados de fechas no quedan fijos: se van con el desplazamiento. El diagrama recibe el foco con la tecla Tab (en la medición, un recuadro desplazable enfocable) y cada pulsación de la flecha derecha lo desplaza unos 40 px; las teclas Inicio y Fin no lo desplazan en horizontal. Con 14 días el diagrama mide unos 532 px y cabe sin desplazamiento (cabe hasta 29 días). Esto es una observación y no un fallo: el juez decidió dejar el diagrama así, sin columnas fijas ni cambios de tamaño. Anote la comodidad de recorrerlo. | ☐ Sí<br>☐ No |
| CP-162 | Pruebas PI.21 y PI.22 (abrir el Seguimiento, volver, y actividad sin fechas) | D-PI2 cargado (CA-C). | 1. Pulse "Seguimiento" en la fila de "Desarrollo".<br>2. Lea la pantalla.<br>3. Pulse "Volver al cronograma".<br>4. Pulse "+ Agregar actividad" y luego "Seguimiento" en la fila nueva. | Paso 2: se ve la pantalla del Seguimiento: el texto "Seguimiento de la actividad. Registre cada avance con su fecha, un comentario y el % ejecutado en ese avance (30 significa 30 %). El % acumulado y el % restante se calculan solos, en el orden de los renglones.", el botón "Volver al cronograma", los datos "Iniciativa 1: Plan de expansión", "Actividad 2: Desarrollo", "Fecha de inicio: 31/12/2026" y "Fecha de fin: 04/01/2027", y "Avances" con "Todavía no hay avances." y los botones "+ Agregar avance" y "− Quitar el último avance" (este deshabilitado). Paso 3: vuelve el Cronograma con el mismo contenido. Paso 4: la actividad nueva no tiene fechas, así que el Seguimiento no se abre y aparece debajo de la tabla de actividades el aviso "Defina la Fecha de Inicio y/o la Fecha Final". | ☐ Sí<br>☐ No |
| CP-163 | Prueba PI.22, caso A (acumulado y restante) | D-PI2 cargado. | 1. Abra el Seguimiento de "Desarrollo".<br>2. Pulse "+ Agregar avance" tres veces.<br>3. Cargue D-PI3, caso A, con CA-A: fecha, comentario y % de cada renglón, con Tab después del %. | La tabla tiene los encabezados N.º, Fecha, Comentario, % ejecutado, % acumulado, % restante y Avisos. Después de salir del campo del %, cada renglón calcula: % acumulado 30.00 %, 75.00 % y 100.00 %; % restante 70.00 %, 25.00 % y 0.00 %. No hay avisos ni errores. | ☐ Sí<br>☐ No |
| CP-164 | Prueba PI.22, caso B (orden de los renglones y % en blanco) | D-PI2 cargado. | 1. Abra el Seguimiento de "Diseño".<br>2. Agregue tres avances y cargue D-PI3, caso B, con CA-A (deje en blanco el % del renglón 2). | % acumulado 20.00 %, 20.00 % y 50.00 %; % restante 80.00 %, 80.00 % y 50.00 %. Los renglones se acumulan en el orden en que están (la fecha del renglón 2, 28/12/2026, es anterior a la del 1, 30/12/2026, y no cambia nada) y un % en blanco cuenta como 0. Sin avisos. | ☐ Sí<br>☐ No |
| CP-165 | Prueba PI.22, caso C (más de 100 %) | D-PI2 cargado. | 1. Abra el Seguimiento de "Pruebas".<br>2. Agregue dos avances y cargue D-PI3, caso C, con CA-A. | % acumulado 60.00 % y 130.00 %; % restante 40.00 % y −30.00 % (con el signo "−"). El renglón 2 muestra en "Avisos" el texto "El acumulado pasa de 100 %." y el renglón 1 no muestra ningún aviso. Las cifras se calculan igual: el aviso no impide guardar nada. | ☐ Sí<br>☐ No |
| CP-166 | Prueba PI.23 (límites de la fecha de un avance) | D-PI2 con el caso A cargado. Seguimiento de "Desarrollo" visible (del 31/12/2026 al 04/01/2027). | 1. En el renglón 1 escriba la fecha 30/12/2026 y, sin salir del campo, observe el campo y el aviso; después pulse Tab dos veces (en Chrome y Edge el primer Tab lleva al ícono del calendario) y observe de nuevo.<br>2. Repita con 05/01/2027.<br>3. Repita con 31/12/2026.<br>4. Repita con 04/01/2027.<br>5. Vuelva a escribir 01/01/2027. | Pasos 1 y 2: aparece el aviso "Ingrese Fechas entre los límites de la Fecha de Inicio y la Fecha Final mostrados en la parte superior". Mientras el campo tiene el foco queda marcado en rojo; al salir, recupera la fecha guardada (01/01/2027) y el aviso se queda; los demás renglones no cambian. Pasos 3 y 4 (las dos fechas límite están permitidas): la fecha se acepta y se guarda. Paso 5: vuelve la fecha original. La fecha de un avance se aplica en cuanto está completa; mientras se escribe el año puede verse un instante el aviso con el campo en rojo, y solo la restauración de una fecha rechazada ocurre al salir del campo. | ☐ Sí<br>☐ No |
| CP-167 | Prueba PI.23 (el % ejecutado) | D-PI2 con el caso A cargado. Seguimiento de "Desarrollo" visible. | 1. En el % del renglón 1 (30) escriba -5 y pulse Tab.<br>2. Repita con abc.<br>3. Pulse "+ Agregar avance", escriba la fecha 04/01/2027, el comentario "Extra" y 0 como % y pulse Tab. | Pasos 1 y 2: aparece el aviso "El % ejecutado debe ser un número mayor o igual que 0.", el campo vuelve a mostrar 30 y las cifras de los tres renglones no cambian (30.00 %, 75.00 % y 100.00 %). Paso 3: el 0 se acepta; el renglón 4 queda con % acumulado 100.00 % y % restante 0.00 %. | ☐ Sí<br>☐ No |
| CP-168 | Prueba PI.23 (máximo de 20 avances) | D-PI2 cargado. Seguimiento de "Desarrollo" visible, sin avances. | 1. Pulse "+ Agregar avance" 20 veces.<br>2. Pulse una vez más.<br>3. Pulse "− Quitar el último avance" y acepte. | Con 20 renglones, la pulsación 21 no agrega nada y aparece el aviso "Se llegó al número máximo de Avances". El diálogo del paso 3 dice "¿Está seguro que desea quitar el último avance?" y, al aceptar, quedan 19 renglones. | ☐ Sí<br>☐ No |
| CP-169 | Prueba PI.27 (avances que quedan fuera de las fechas de la actividad) | D-PI2 con el caso A cargado. Cronograma visible. | 1. Cambie la duración de "Desarrollo" de 5 a 2 y pulse Tab; abra su Seguimiento.<br>2. Vuelva al Cronograma, ponga otra vez la duración 5 y abra el Seguimiento.<br>3. Vuelva al Cronograma y cambie el inicio de "Desarrollo" a 02/01/2027; abra el Seguimiento. | Paso 1: la actividad termina el 01/01/2027; los renglones 2 y 3 (02/01/2027 y 04/01/2027) muestran en "Avisos" el texto "La fecha queda fuera de las fechas de la actividad." y el renglón 1 no; los avances no se borran y el acumulado sigue en 30.00 %, 75.00 % y 100.00 %. Paso 2: los avisos desaparecen. Paso 3: la actividad va del 02/01/2027 al 06/01/2027 y solo el renglón 1 (01/01/2027) queda marcado con ese aviso. | ☐ Sí<br>☐ No |
| CP-170 | Pruebas PI.26, partes f y g, y PI.30 (fecha, % y valor de escala inválidos que llegan guardados) | D-PI4 cargado (SC-1), y después SC-FI. Para la segunda parte, de nuevo SC-1 y después SC-PCT. Para la tercera, de nuevo SC-1 y después SC-ESC. | 1. Con SC-FI, abra el Seguimiento de la actividad 1 ("Diseño").<br>2. Con SC-1 y SC-PCT, abra el Seguimiento de la actividad 2 ("Desarrollo").<br>3. En esta segunda parte, pulse "Cronograma" y "Casa" y lea sus mensajes.<br>4. Con SC-1 y SC-ESC, pulse "PI" y lea la Casa. | Paso 1: se ve el error "Iniciativa 1, Actividad 1, Avance 1: la fecha no existe en el calendario."; el campo de fecha del renglón 1 aparece vacío y marcado como inválido, y su aviso dice "La fecha no existe en el calendario."; las cifras no cambian: renglones con % acumulado 20.00 %, 20.00 % y 50.00 % y % restante 80.00 %, 80.00 % y 50.00 %. Paso 2: el error es "Iniciativa 1, Actividad 2, Avance 2: el % ejecutado debe ser un número mayor o igual que 0."; el campo del % del renglón 2 muestra abc marcado como inválido, y los tres renglones muestran "Sin calcular" en % acumulado y en % restante. Paso 3: el Cronograma y la Casa no muestran ningún error. Paso 4: la Casa muestra el recuadro rojo con "Escala, nivel Fuerte: el valor debe ser un número." y, en resultados, "Complete o corrija los datos para ver el resultado."; el campo de Fuerte muestra abc y las opciones de los cruces dicen "Fuerte" (sin cifra), "Moderada (5)" y "Débil (3)". | ☐ Sí<br>☐ No |
| CP-171 | Prueba PI.24 (los datos siguen al recargar; la pantalla y la ficha no) | RD. D-PI4 cargado (SC-1). | 1. En la Casa elija el objetivo 2 en "Objetivo de la ficha: ".<br>2. Pulse "Cronograma" (la iniciativa 1 ya está elegida) y "Seguimiento" en la actividad 2.<br>3. Pulse F5.<br>4. Revise la Casa, el Cronograma y el Seguimiento de la actividad 2. | Después de F5 la aplicación abre en PI, en la Casa, con la ficha cerrada ("Elija un objetivo") y sin Seguimiento abierto: ni la pantalla ni la ficha elegida se guardan. Los datos son los mismos: la Casa muestra los resultados de D-PI1; el Cronograma tiene la iniciativa 1 elegida, con su rango del 28/12/2026 al 10/01/2027, sus tres actividades y su diagrama; el Seguimiento de "Desarrollo" tiene sus tres avances, con % acumulado 30.00 %, 75.00 % y 100.00 %. La iniciativa elegida del Cronograma sí se guarda. | ☐ Sí<br>☐ No |
| CP-172 | Prueba PI.24 (pasar a otra sección y volver, sin recargar) | RD. D-PI4 cargado (SC-1). | 1. En la Casa elija el objetivo 2 en la ficha.<br>2. Pulse "Cronograma".<br>3. Pulse "BCG" y después "PI".<br>4. Pulse "Casa". | Al volver a PI aparece la pantalla en que se dejó, el Cronograma, con la iniciativa 1 y su diagrama. Al pulsar "Casa", la ficha del objetivo 2 sigue abierta con sus textos. No se pierde nada de lo escrito. | ☐ Sí<br>☐ No |
| CP-173 | Escenario de reinicio de datos (RD) con datos de PI | D-PI4 cargado (SC-1). | 1. Haga un RD.<br>2. Pulse "PI". | Después del RD se abre BCG. En PI se ve el estado limpio de CP-131: sin objetivos ni iniciativas y la escala en 9, 5 y 3. | ☐ Sí<br>☐ No |
| CP-174 | Estado de PI dañado en el almacenamiento | RD. | 1. Pegue SC-D.<br>2. Observe la página recargada y pulse "PI".<br>3. Abra la consola (F12) y busque errores en rojo. | La página carga con normalidad y PI se muestra en el estado limpio de CP-131: el estado dañado se reemplaza sin mensaje. La consola no muestra errores de la aplicación (un aviso sobre el archivo `favicon.ico`, si aparece, no cuenta). | ☐ Sí<br>☐ No |
| CP-175 | Guardado fallido por falta de espacio (aviso ámbar) | RD. D-PI4 cargado (SC-1). | 1. Pegue SQ y espere a que imprima las claves de relleno.<br>2. En la Casa, al final de la descripción del objetivo 1, escriba " ampliado con un texto un poco más largo para pasar el límite".<br>3. Pulse "Exportar a Excel".<br>4. Pegue SQ-LIBERA, haga clic al final de la descripción del objetivo 1 y escriba un carácter más.<br>5. Pulse F5. | Paso 2: aparece un aviso ámbar con el texto "No se pudo guardar; exporte sus datos antes de cerrar"; la pantalla conserva lo que se escribió, pero lo guardado deja de crecer: es la última versión que cupo (unos pocos caracteres del texto nuevo como máximo). Paso 3: la exportación funciona y descarga `Mtx-PI.xlsx` con lo que está en pantalla. Paso 4: el aviso desaparece y se guarda todo el texto que está en pantalla. Paso 5: el texto guardado sigue ahí. Si se pulsa F5 mientras el aviso está visible, lo no guardado se pierde. El límite del almacenamiento depende del navegador (en la medición, unos 5,24 millones de caracteres en Chromium); SQ lo llena hasta el límite, así que no depende del tamaño de PI. | ☐ Sí<br>☐ No |
| CP-176 | Exportación del caso completo: nombre, hojas y pantalla de origen | RD. D-PI4 cargado (SC-1). Programa de hojas de cálculo disponible. | 1. En la Casa pulse "Exportar a Excel".<br>2. Revise el nombre del archivo descargado y ábralo.<br>3. Pulse "Cronograma" y exporte de nuevo.<br>4. Abra el Seguimiento de "Desarrollo" y exporte de nuevo.<br>5. Compare los tres archivos. | No aparece ningún aviso en pantalla. El archivo se llama `Mtx-PI.xlsx` (Windows le agrega "(1)" y "(2)" a las copias siguientes), tiene dos hojas, "Datos" y "Resultados", en ese orden, y abre sin pedir reparaciones. Los tres archivos tienen exactamente el mismo contenido: el archivo no depende de la pantalla desde la que se exporta. | ☐ Sí<br>☐ No |
| CP-177 | Contenido de la hoja "Datos" (estado completo) | Archivo de CP-176 abierto en la hoja "Datos". | 1. Revise la hoja de arriba abajo, bloque por bloque. | La hoja ocupa de A1 a J45. Los bloques, con su título en la columna A, son: "Objetivos" (fila 1; encabezados N.º, Objetivo, Importancia, Definición, Medición y Responsable(s) en la fila 2; tres objetivos en las filas 3 a 5, y el objetivo 2 con "Llegar a más clientes" y "Sin perder calidad" en dos líneas de la misma celda y "Número de sucursales"); "Iniciativas" (fila 7; encabezados N.º, Iniciativa, Por qué, Dónde, Cuándo, Quién, Cómo, Costo, Inicio del rango y Fin del rango en la fila 8; la iniciativa 1 con 28/12/2026 y 10/01/2027, la 2 con 01/02/2027 y 10/02/2027 y la 3 con "Para elevar el clima laboral" en Por qué y "S/ 12000" en Costo, en las filas 9 a 11); "Valoraciones" (fila 13; la fila 14 trae "Objetivo", "I1 Plan de expansión", "I2 Portal autoservicio" e "I3 Capacitación"; las filas 15 a 17 traen "O1 Reducir tiempo de atención" con Fuerte en I2 y Débil en I3, "O2 Ampliar cobertura" con Fuerte en I1 y Débil en I2, y "O3 Mejorar clima laboral" con Fuerte en I3, y el resto en blanco); "Escala" (fila 19; Nivel y Valor en la fila 20; Fuerte 9, Moderada 5 y Débil 3 en las filas 21 a 23); "Iniciativa elegida" (fila 25; "Iniciativa" en la fila 26 y "Iniciativa 1: Plan de expansión" en la 27); "Actividades" (fila 29; encabezados Iniciativa, N.º, Actividad, Responsable, Inicio y Duración (días) en la fila 30; cuatro actividades en las filas 31 a 34: Diseño, Desarrollo y Pruebas de la iniciativa 1 con sus responsables, inicios (28/12/2026, 31/12/2026 y 08/01/2027) y duraciones (3, 5 y 6), y "Otra" de la iniciativa 2, sin responsable, con 01/02/2027 y 2); y "Avances" (fila 36; encabezados Iniciativa, Actividad, N.º, Fecha, Comentario y % ejecutado en la fila 37; ocho avances en las filas 38 a 45, por ejemplo la fila 38 con "Actividad 1: Diseño", 1, 30/12/2026, "Revisión" y 20, y la fila 39 con el % en blanco). | ☐ Sí<br>☐ No |
| CP-178 | Contenido de la hoja "Resultados" (estado completo) | Archivo de CP-176 abierto en la hoja "Resultados". | 1. Revise la hoja de arriba abajo, bloque por bloque. | La hoja ocupa de A1 a I47. Los bloques son: "Casa" (fila 1; la fila 3 dice "Estado" y "Completa"; la 4, "Total de importancias (E4)" y 10; la 5, "Suma de los puntajes ponderados (F108)" y 11.4); "Objetivos" (fila 7; encabezados N.º, Objetivo, Importancia y Peso (%); filas 9 a 11 con pesos 50, 30 y 20); "Iniciativas" (fila 13; encabezados N.º, Iniciativa, Puntaje ponderado (fila 108), Porcentaje (fila 109, %), Valor máximo asignado (fila 110), Suma bruta y Posición; filas 15 a 17: Plan de expansión 2.7, 23.684211, 9, 27, 3; Portal autoservicio 5.4, 47.368421, 9, 54, 1; Capacitación 3.3, 28.947368, 9, 33, 2); "Orden de prioridad" (fila 19; encabezados Posición, N.º, Iniciativa y Porcentaje (%); filas 21 a 23: 1, 2, Portal autoservicio, 47.368421; 2, 3, Capacitación, 28.947368; 3, 1, Plan de expansión, 23.684211); "Cronograma por iniciativa" (fila 25; encabezados Iniciativa, Estado del rango, Duración (días), Inicio más temprano y Fin más tardío; fila 27: "Iniciativa 1: Plan de expansión", Válido, 14, 28/12/2026 y 13/01/2027; fila 28: "Iniciativa 2: Portal autoservicio", Válido, 10, 01/02/2027 y 02/02/2027; fila 29: "Iniciativa 3: Capacitación" y Sin rango); "Cronograma por actividad" (fila 31; encabezados Iniciativa, Actividad, Estado y Fecha de fin; filas 33 a 36, todas Completa, con fines 30/12/2026, 04/01/2027, 13/01/2027 y 02/02/2027); y "Seguimiento" (fila 38; encabezados Iniciativa, Actividad, Estado del seguimiento, N.º, Fecha, % ejecutado, % acumulado, % restante y Avisos en la fila 39; ocho renglones en las filas 40 a 47, todos Calculado; el último, la fila 47, dice "Actividad 3: Pruebas", 2, 12/01/2027, 70, 130, −30 y "El acumulado pasa de 100 %."). No hay un bloque "Errores". | ☐ Sí<br>☐ No |
| CP-179 | Tipos de celda del archivo (números, fechas como texto y porcentajes) | Archivo de CP-176 abierto. | 1. En "Datos", seleccione las importancias (C3 a C5) y mire la suma en la barra de estado.<br>2. Mire cómo se muestran las fechas de inicio y fin del rango (I9 y J9).<br>3. En "Resultados", mire los pesos (D9 a D11) y los porcentajes de las iniciativas (D15 a D17).<br>4. Mire el −30 de H47 y el 11.4 de B5. | Las importancias son números (la suma es 10) y también lo son las duraciones, las posiciones y todas las cifras de "Resultados". Las fechas son texto en formato dd/mm/aaaa, no fechas de Excel: no se pueden restar ni ordenar como fechas. Los porcentajes son números en unidades de porcentaje (50, 23.684211), no fracciones (0.5, 0.2368), y las celdas no llevan formato de porcentaje. Los estados (Completa, Válido, Calculado) son texto y las celdas sin dato están vacías, no con texto en blanco. Anote cómo muestra Excel cada una de esas celdas (alineación, formato, cualquier indicador de error en una esquina de la celda): eso no se pudo simular. | ☐ Sí<br>☐ No |
| CP-180 | Exportar con datos con errores | RD. D-PI4 cargado (SC-1). Programa de hojas de cálculo disponible. | 1. En la Casa escriba abc en la importancia del objetivo 2 y exporte.<br>2. Abra el archivo y revise "Datos" (C4) y "Resultados".<br>3. Escriba 3 en la importancia. En el Cronograma escriba como Fecha Final 20/12/2026 y exporte de nuevo.<br>4. Abra el archivo y revise "Resultados". | Paso 1: el archivo se descarga y aparece el aviso "El archivo se exportó, pero hay datos con errores en: Casa. La hoja Resultados muestra el estado de cada parte." Paso 2: en "Datos", C4 conserva abc como texto; en "Resultados", el bloque Casa trae solo "Estado" e "Inválida" (sin cifras ni tablas) y, al final de la hoja, un bloque "Errores" con los encabezados Parte, Iniciativa y Error, y la fila "Casa", vacío y "Objetivo 2: la importancia debe ser un número mayor o igual que 0.". Paso 3 y 4: el aviso dice "El archivo se exportó, pero hay datos con errores en: Cronograma. La hoja Resultados muestra el estado de cada parte."; en "Cronograma por iniciativa", la iniciativa 1 tiene Estado del rango "Invertido" y la duración en blanco, y el bloque "Errores" trae "Cronograma", "Iniciativa 1: Plan de expansión" y "La Fecha Inicial es Mayor que la Fecha Final". | ☐ Sí<br>☐ No |
| CP-181 | Exportar una Casa incompleta | RD. Programa de hojas de cálculo disponible. | 1. Pulse "+ Agregar objetivo", escriba "Reducir tiempo de atención" e importancia 5.<br>2. Pulse "Exportar a Excel" y abra el archivo. | El archivo se descarga sin ningún aviso (hay un objetivo, así que el módulo no está vacío). En "Resultados", el bloque Casa dice "Estado" y "Vacía" y, en la fila siguiente, "Falta completar" e "Iniciativas". En "Datos" están el objetivo 1 y la escala (Fuerte 9, Moderada 5 y Débil 3). | ☐ Sí<br>☐ No |
| CP-182 | Medición: calibración de la máquina y estado realista | RD. Ventana de 1366 por 768. | 1. Pegue la calibración en la consola y anote `stringify_ms` y `parse_ms`.<br>2. Pegue SC-GEN con REALISTA; anote los caracteres del estado y cuánto espera hasta ver la página.<br>3. En la Casa escriba una letra en la descripción de un objetivo.<br>4. En el Cronograma (iniciativa 1) cambie la duración de una actividad y pulse Tab.<br>5. Pulse "Exportar a Excel" y anote cuánto tarda y cuánto pesa el archivo. | En la medición del juez (otra máquina, que dio `stringify_ms` de 13 a 14 y `parse_ms` de 9 a 10): la consola imprime `Guardado: true` y 75621 caracteres; la página recargada está lista en unos 120 ms; una letra en la Casa se aplica en unos 3 ms y se ve en unos 32 ms; el cambio de duración se aplica en unos 12 ms; exportar tarda unos 144 ms y el archivo pesa 410 484 bytes (el tamaño exacto varía unos cientos de bytes entre corridas). No hay un criterio de tiempo acordado: anote si espera en algún paso. | ☐ Sí<br>☐ No |
| CP-183 | Medición: el máximo teórico con las fichas llenas | RD. Ventana de 1366 por 768. | 1. Pegue SC-GEN con MAXIMO (50 objetivos, 50 iniciativas, 50 actividades, 20 avances, comentario de 30 caracteres y fichas de 200).<br>2. Anote cuánto espera hasta ver la página y cuántos caracteres imprime la consola.<br>3. Pulse "PI" y anote cuánto tarda en aparecer la Casa.<br>4. Escriba una letra en la descripción de un objetivo y cambie un cruce.<br>5. En el Cronograma cambie la duración de una actividad.<br>6. Abra el Seguimiento de la actividad 50 y cambie el % de un avance. | La consola imprime `Guardado: true` y 4581331 caracteres (el 87 % del límite medido en Chromium, de unos 5,24 millones). En la medición del juez (Chromium 141 sin ventana, 1280 por 900): la recarga tarda unos 460 ms; la Casa aparece en unos 440 ms; una letra en la Casa se aplica en unos 75 ms y se ve en unos 130 ms; un cruce, unos 70 y 115 ms; abrir el Cronograma, unos 215 ms (el diagrama dibuja 2059 elementos y mide 10 360 por 1210 px); cambiar la duración, unos 160 ms y 200 ms en pantalla; abrir el Seguimiento, unos 145 ms; un % del Seguimiento, unos 115 ms y 140 ms. La memoria de la página es de unos 227 MB. Las cifras varían entre corridas; sirven como orden de magnitud. No hay un criterio de tiempo acordado: anote si espera en algún paso. | ☐ Sí<br>☐ No |
| CP-184 | Medición: exportar con el máximo teórico | MAXIMO cargado (CP-183). Programa de hojas de cálculo disponible. | 1. Pulse "Exportar a Excel" y anote cuánto tarda hasta que aparece la descarga.<br>2. Revise el tamaño del archivo.<br>3. Abra el archivo en el programa de hojas de cálculo y anote cuánto tarda en abrir. | En la medición del juez la descarga aparece en unos 3,7 a 3,8 segundos (la página no responde durante ese tiempo) y el archivo pesa 33 999 449 bytes (unos 34 MB; el tamaño exacto varía unos cientos de bytes entre corridas). Abrirlo en el programa de hojas de cálculo no se pudo simular. No hay un criterio de tiempo acordado: anote la experiencia. | ☐ Sí<br>☐ No |
| CP-185 | Navegador: Edge | Windows con Edge. Misma copia local de `index.html`. RD en Edge. Ventana de al menos 1366 px de ancho. | 1. Abra `index.html` con Edge.<br>2. Cargue D-PI1 con CA-G y repita lo de CP-138.<br>3. Cargue D-PI4 con SC-1 y repita lo de CP-151 (el campo de fecha), CP-154, CP-163, CP-171 y CP-176.<br>4. Escriba una fecha de rango, una de inicio de actividad y una de avance con el teclado y con el calendario. | Se cumple lo esperado en CP-138, CP-151, CP-154, CP-163, CP-171 y CP-176: mismos resultados de la Casa, mismo diagrama con sus barras, mismo acumulado y mismo archivo. Los campos de fecha son los del navegador: anote cómo se escriben y qué calendario despliegan. Sin mensajes de error en la consola. Anote el navegador y la versión en el registro. | ☐ Sí<br>☐ No |
| CP-186 | Navegador: Firefox | Windows con Firefox. Misma copia local de `index.html`. RD en Firefox. Ventana de al menos 1366 px de ancho. | 1. Abra `index.html` con Firefox.<br>2. Cargue D-PI1 con CA-G y repita lo de CP-138.<br>3. Cargue D-PI4 con SC-1 y repita lo de CP-151, CP-154, CP-163, CP-171 y CP-176.<br>4. Escriba las tres clases de fecha como en CP-185. | Se cumple lo esperado en CP-138, CP-151, CP-154, CP-163, CP-171 y CP-176, igual que en CP-185. Anote el navegador y la versión en el registro. | ☐ Sí<br>☐ No |
#### 4. Resumen de cobertura

| Bloque | Casos | Rango |
|---|---|---|
| A. Estado limpio, listas y fichas | 7 | CP-131 a CP-137 |
| B. Casa: cálculo y variantes | 12 | CP-138 a CP-149 |
| C. Cronograma | 12 | CP-150 a CP-161 |
| D. Seguimiento | 9 | CP-162 a CP-170 |
| E. Recarga, persistencia y guardado | 5 | CP-171 a CP-175 |
| F. Exportación | 6 | CP-176 a CP-181 |
| G. Rendimiento | 3 | CP-182 a CP-184 |
| H. Edge y Firefox | 2 | CP-185 y CP-186 |
| Total | 56 | CP-131 a CP-186 |

Lo que la Construction II dejó pendiente para esta fase y dónde se cubre:

| Pendiente de Construction II | Casos |
|---|---|
| Medición real del almacenamiento en el máximo teórico, en un navegador (decisión D6 de la Construction I) y con las fichas llenas | CP-175, CP-183 y la sección 5 |
| Aviso de guardado fallido ("No se pudo guardar; exporte sus datos antes de cerrar") en un navegador real | CP-175 |
| Rendimiento con el máximo teórico: cargar, escribir, recalcular y exportar | CP-149, CP-182 a CP-184 |
| Desplazamiento horizontal del cronograma de 365 columnas | CP-161 |
| Resumen del cronograma con otra tipografía (cada fecha dentro de su recuadro amarillo) | CP-156 |
| Campos de fecha nativos en navegadores distintos de Chromium | CP-185, CP-186 |
| Apertura de `Mtx-PI.xlsx` en un programa de hojas de cálculo, con datos completos, con errores y con una Casa incompleta | CP-176 a CP-181 |
| Edge y Firefox | CP-185, CP-186 |
| Archivo descargado de internet | CP-50 a CP-52 del Módulo 1 (a nivel de archivo; no se repite para PI) |

Pendientes que este plan no puede cubrir, declarados aparte: un criterio de tiempo aceptable para cargar, escribir y exportar con el máximo teórico, y un criterio de comodidad para la rejilla de 50 por 50 y para el cronograma de 365 columnas (nunca se acordaron con el profesor, por eso los casos de medición solo anotan la experiencia); el uso desde un celular y desde Safari (no hay requisito); la comparación del archivo exportado con uno equivalente del profesor (la estructura de las hojas la fijó el juez y no existe un archivo de referencia); y la comparación de los textos de los diálogos y de los avisos con el Excel del profesor más allá de los literales que ya fijan las pruebas PI.2, PI.3, PI.11 y PI.17 (el resto es redacción de diseño).

Las pruebas PI.1 a PI.31 de Elaboration I, que `tests/elaboration1.test.js` ya verifica sin pantalla, se cubren aquí en lo que tienen de visible: PI.1 y PI.31 en CP-133; PI.2 en CP-134; PI.3 en CP-135; PI.4 en CP-136; PI.5 en CP-137; PI.6 en CP-138; PI.7 en CP-139; PI.8 en CP-140; PI.9 en CP-142; PI.10 en CP-149; PI.11 en CP-143; PI.12 en CP-145; PI.13 en CP-141; PI.14 en CP-148; PI.15 en CP-131 y CP-144; PI.16 en CP-151 y CP-153; PI.17 en CP-150 y CP-152; PI.18 en CP-154; PI.19 en CP-156 y CP-157; PI.20 en CP-158 y CP-159; PI.21 en CP-155 y CP-162; PI.22 en CP-163 a CP-165; PI.23 en CP-166 a CP-168; PI.24 en CP-153, CP-171 y CP-172; PI.25 en CP-159; PI.26 en CP-160 y CP-170; PI.27 en CP-169; PI.28 en CP-146; PI.29 en CP-147; y PI.30 en CP-140 y CP-170. No se escribió ningún caso para funcionalidad que no existe: no hay hojas por iniciativa, gráfico en el Excel ni versión para celular.

#### 5. Mediciones del juez

Las cifras de esta sección las midió el juez en un Chromium 141 controlado por Playwright, sin ventana visible, en un contenedor Linux, con una ventana de 1280 por 900 (salvo la geometría de la Casa de 50 por 50, que se midió a 1366 por 768). No son resultados de la suite ni de una persona, y otra máquina dará otras cifras: sirven como orden de magnitud y como referencia para comparar con CP-182 a CP-184. El tamaño exacto de un archivo exportado varía unos cientos de bytes entre corridas. Cada tiempo se da como lo que tarda en aplicarse el cambio y, entre paréntesis, hasta que se ve en pantalla.

| Estado (SC-GEN) | Caracteres del estado | Recarga | Una letra en la Casa | Duración en el Cronograma | Exportar | Archivo |
|---|---|---|---|---|---|---|
| REALISTA | 75 621 | 120 ms | 2,7 ms (31,5 ms) | 11,8 ms | 144 ms | 410 484 bytes |
| UNA_LLENA | unos 275 300 | no se midió | no se midió | no se midió | 273 ms | 1 989 692 bytes |
| MAXIMO_VACIO | unos 2 991 000 (57 % del límite) | unos 500 ms | 70 ms (127 ms) | 166 ms (199 ms) | 3 801 ms | 30 752 209 bytes; memoria de la página 204 MB |
| MAXIMO | 4 581 331 (87 % del límite) | 464 ms | 75 ms (131 ms) | 162 ms (200 ms) | de 3 669 a 3 841 ms | 33 999 449 bytes; memoria de la página 227 MB |

Otras mediciones, en el mismo Chromium:

- **Límite del almacenamiento.** El navegador dejó de aceptar datos al llegar a unos 5,24 millones de caracteres (5 242 873 en la última corrida). Con SQ lleno, escribir en un campo muestra el aviso ámbar "No se pudo guardar; exporte sus datos antes de cerrar", la pantalla conserva lo escrito y lo guardado deja de crecer; quitar el relleno y escribir un carácter más oculta el aviso y guarda. Con el máximo teórico (MAXIMO) el estado ocupa el 87 % de ese límite y cabe.
- **Casa de 50 por 50 (1366 por 768).** Recuadro de la rejilla de 958 por 576 px, tabla de 8004 por 1534 px, 2500 selectores, encabezados y primera columna fijos con un desfase de 1 px al desplazar. El contenedor principal mide 1024 px de ancho (64rem) y la sección PI, 992 px, a 1366 y a 1920 px de ventana.
- **Cronograma de 365 días.** El diagrama mide 140 px más 28 px por día: 532 px con 14 días, 2660 px con 90 días y 10 360 px con 365 días; el recuadro visible mide 958 px a 1366 y a 1920 de ventana, así que cabe sin desplazamiento hasta 29 días. Los nombres de las filas y las fechas no quedan fijos. El recuadro recibe el foco con Tab y la flecha derecha lo desplaza 40 px por pulsación; Inicio y Fin no lo desplazan en horizontal.
- **Calibración.** Con un arreglo de 50 000 avances (4 200 001 caracteres), convertir a texto tardó de 13 a 14 ms y de texto de vuelta de 9 a 10 ms en la máquina del juez.

Decisiones del juez al preparar este plan (aprobadas por la persona que lo encarga): el diagrama del cronograma de 365 columnas queda como está, sin columnas fijas ni cambios de tamaño, y se documenta en CP-161; y no se cambia nada en el rendimiento ni en el guardado, porque con el máximo teórico el estado ocupa el 87 % del límite medido, la aplicación responde en décimas de segundo y la única espera larga es la de exportar el máximo (unos 3,7 a 3,8 segundos).

Observaciones al preparar el plan (no se cambió código ni pruebas):

1. **Campos de fecha.** Son los del navegador. El orden en que se escriben las partes sigue el idioma del navegador (día, mes y año en español), y mientras se escribe el año de una fecha del rango puede verse un instante el mensaje "La Fecha Inicial es Mayor que la Fecha Final". La fecha de un avance se aplica en cuanto está completa, así que mientras se escribe el año también puede verse un instante su aviso ("Ingrese Fechas entre los límites de la Fecha de Inicio y la Fecha Final mostrados en la parte superior") con el campo en rojo, y ambos desaparecen si la fecha final es válida; si se rechaza, el campo queda marcado en rojo mientras tiene el foco, recupera la fecha guardada al salir y el aviso se queda. En Chrome y Edge, el primer Tab después del año lleva al ícono del calendario: para salir del campo hay que pulsar Tab dos veces o hacer clic fuera.
2. **Qué no se guarda.** La pantalla activa y la ficha elegida se pierden al recargar con F5; la iniciativa elegida del Cronograma sí se guarda. Pasar a otra sección y volver no las pierde.
3. **Renglones sin descripción.** Un objetivo o una iniciativa en blanco, o de solo espacios, queda fuera del cálculo y de las tablas de resultados pero conserva sus valoraciones, su ficha y su rango, y vuelve al cálculo al escribirle una descripción (CP-145 a CP-147). Es criterio del juez, pendiente de confirmar con el profesor desde Elaboration I.
4. **Exportar bloquea la página.** Con el máximo teórico el archivo pesa unos 34 MB y la página no responde durante unos 3,7 a 3,8 segundos; con un estado realista (10 por 10 por 10) tarda 144 ms (CP-182 a CP-184).
5. **Los diálogos.** Los nueve diálogos de confirmación son diálogos nativos del navegador: sus textos están verificados, su aspecto y su botón predeterminado dependen del navegador y no se pudieron simular.
6. **Un mensaje de consola que no es de la aplicación.** Si `index.html` se sirve desde un servidor, el navegador pide `favicon.ico` y la consola muestra un error 404; no es un error de la aplicación y el juez lo dejó fuera de sus conteos.

#### Puntos nuevos marcados [VERIFICAR] en este bloque

1. **Criterios de usabilidad y de rendimiento no acordados.** Ningún criterio de tiempo (cargar, escribir, exportar con el máximo teórico) ni de comodidad (la rejilla de 50 por 50, el cronograma de 365 columnas) se acordó con el profesor. CP-149, CP-161 y CP-182 a CP-184 solo anotan la experiencia.
2. **Quién ejecuta este plan, con qué frecuencia y cómo se registran los fallos:** igual que el punto 5 de la Construction III del Módulo 1. Ningún caso de este bloque ha sido ejecutado por una persona; faltan sobre todo Edge, Firefox y la apertura de `Mtx-PI.xlsx` en un programa de hojas de cálculo.
3. **Cronograma de 365 columnas.** Decidido por el juez: queda sin columnas fijas ni cambios de tamaño (CP-161). Si el curso necesita proyectos de un año y el desplazamiento resulta incómodo en la práctica, se retoma; no hace falta confirmarlo con el profesor.
4. **Exportar el máximo teórico tarda unos 3,7 a 3,8 segundos y pesa unos 34 MB.** Decidido por el juez: no se cambia. Es un valor extremo que ningún uso real del curso debería alcanzar.
5. **Uso en celular y en Safari.** Mientras no haya requisito no hay casos.
6. Siguen abiertos los puntos de las fases anteriores de este módulo, entre ellos el de los renglones sin descripción (CP-145 a CP-147) y el contenido del archivo exportado (CP-176 a CP-181).

### Tercer bloque: la ejecución del plan por el juez y la corrección de su redacción

Este bloque no escribe ni modifica código de la aplicación ni de las pruebas automáticas. Registra que el juez ejecutó en un navegador real los casos del plan que se pueden ejecutar sin una persona y corrige las redacciones del plan que esa ejecución mostró inexactas. Es el tercer paso del plan acordado para la Construction III del Módulo 4 (medir, escribir el plan, ejecutarlo, publicar). El plan sigue sin ser ejecutado por una persona: las casillas "¿Pasó?" quedan en blanco.

#### 1. Cómo se ejecutó

El juez ejecutó los 53 casos de CP-131 a CP-183 en el mismo Chromium 141 controlado por Playwright de la sección 5 del Segundo bloque (sin ventana visible, contenedor Linux, configuración regional es-PE, zona horaria America/Lima y ventana de 1366 por 768), sobre una copia de `index.html` servida desde un servidor temporal fuera del repositorio. Siguió los pasos de cada fila con eventos reales del DOM (clics, escritura con teclas reales, la tecla Tab, F5, el botón de exportar y scripts de consola). Para cada caso comparó de forma automática cada texto entre comillas, cada cifra con dos decimales y cada porcentaje de la columna "Resultado esperado" con lo que la aplicación mostró en pantalla, en los diálogos, en la consola y en los archivos exportados, que leyó con la librería SheetJS. La geometría de CP-149 y de CP-161 se repitió con una ventana de 1920 por 1080. CP-184 se cubrió, en lo que se puede medir, con la exportación del máximo teórico que cierra la ejecución de CP-183.

#### 2. Resultado

Los 53 casos reproducen el resultado esperado del plan. Todos los textos, las cifras y las posiciones aparecieron, no hubo errores de JavaScript ni excepciones, los diálogos de confirmación dijeron lo que el plan cita y el único error de consola fue el 404 de `favicon.ico` (observación 6 de la sección 5 del Segundo bloque). Las únicas diferencias de contenido fueron las tres redacciones del plan que se corrigen en el apartado 3.

Las mediciones coinciden con la sección 5 en orden de magnitud. La Casa de 50 por 50 tiene 2500 selectores y una tabla de 8004 por 1534 px, con un recuadro de rejilla de 958 por 576 px a 1366 por 768 y de 958 por 810 px a 1920 por 1080. El diagrama de 365 días mide 10 360 px y su recuadro 958 px en ambas ventanas. En esta corrida la calibración dio `stringify_ms` 15 y `parse_ms` 10. Con el estado realista (75 621 caracteres), la recarga tardó 341 ms con la automatización, una letra en la Casa 56 ms y un cambio de duración 77 ms, medidos con el clic incluido, y exportar tardó 111 ms (144 ms en la sección 5). Con el máximo teórico (4 581 331 caracteres), exportar tardó de 3,4 a 3,7 segundos (de 3,7 a 3,8 en la sección 5) y los demás tiempos de CP-183 quedaron en el mismo orden de magnitud que los de la sección 5. Los archivos pesaron de 410 304 a 410 307 bytes con el estado realista y de 33 998 864 a 33 998 909 bytes con el máximo, unos cientos de bytes menos que los de la sección 5.

#### 3. Correcciones a la redacción del plan

La ejecución mostró tres redacciones del Segundo bloque que no coincidían con lo que hace la aplicación. Se corrigieron en este bloque; el resto del plan no cambió.

1. **F-1: el ancho de la sección.** CP-149 y la sección 5 decían que la sección mide 1024 px (64rem). Esa medida es la del contenedor principal; la sección PI mide 992 px, a 1366 y a 1920 px de ventana. Se corrigieron CP-149 y la sección 5.
2. **F-2: cuándo se aplica la fecha de un avance y cómo se sale de un campo de fecha.** El plan decía que la fecha de un avance se aplica al salir del campo. Se aplica en cuanto está completa, como las demás fechas: mientras se escribe el año se evalúan los valores intermedios (por ejemplo 0002, 0020 y 0202), por lo que puede verse un instante el aviso y el campo en rojo, que desaparecen si la fecha final está dentro de los límites. Si se rechaza, el campo sigue en rojo mientras tiene el foco, recupera la fecha guardada al salir y el aviso se queda, como decía el plan. Además, en Chrome y Edge el primer Tab después del año lleva al ícono del calendario y el foco sigue dentro del campo; con un solo Tab, una fecha rechazada no recupera la fecha guardada y una persona habría marcado "No" en CP-166 sin que hubiera un defecto. Se corrigieron las convenciones "Cuándo se aplica cada campo" y "Cómo se escribe una fecha", los procedimientos CA-C (pasos 2 y 4) y CA-A, los pasos y el resultado esperado de CP-166 y la observación 1 de la sección 5.
3. **F-3: el tamaño exacto de los archivos.** La sección 5, CP-182 y CP-184 daban el tamaño del archivo exportado como una cifra exacta, y en otras corridas varía unos cientos de bytes. Se conservaron las cifras de la medición del juez y se agregó que el tamaño exacto varía entre corridas.

#### 4. Lo que sigue sin ejecutarse

No se pudo ejecutar, o no se puede simular, lo siguiente: abrir `Mtx-PI.xlsx` en un programa de hojas de cálculo y ver cómo muestra las celdas, la suma de la barra de estado, las fechas y los porcentajes (CP-176 a CP-181, en particular CP-179; el contenido del archivo sí se leyó con SheetJS y coincide con el plan); CP-185 en Edge y CP-186 en Firefox; el desplazamiento del diagrama con Shift y la rueda del mouse (CP-161); el aspecto de los diálogos del navegador y del selector de calendario; y la comodidad de uso de la rejilla de 50 por 50 y del cronograma de 365 columnas. Esos casos conservan su casilla "¿Pasó?" en blanco.

#### Puntos nuevos marcados [VERIFICAR] en este bloque

1. **El primer Tab de un campo de fecha en Edge.** Que el primer Tab después del año lleve al ícono del calendario sin salir del campo se comprobó en Chromium 141; para Edge se infiere porque comparte el motor y se confirma en CP-185. Firefox puede comportarse distinto (CP-186).
2. **Ejecución por una persona.** Sigue vigente el punto 2 de los puntos nuevos del Segundo bloque: ningún caso ha sido ejecutado por una persona, y faltan sobre todo Edge, Firefox y la apertura de `Mtx-PI.xlsx` en un programa de hojas de cálculo.

## Transition — Módulo 4: Priorización de Iniciativas

Objetivo de la fase: publicar el módulo de Priorización de Iniciativas, verificarlo en su dirección real y cerrar el ciclo VUP de este módulo. El resumen del código y la lista consolidada de [VERIFICAR] para el profesor no se repiten aquí: se actualizaron dentro del "## Transition" del Módulo 1, partes 3 y 4, porque describen el archivo completo. Esta fase no cambió `index.html` ni `tests/`, y no resolvió ningún punto [VERIFICAR]: solo publica, registra lo que se ejecutó del plan de pruebas y enumera.

### 1. Configuración de despliegue

No hay nada nuevo que configurar. El sitio de GitHub Pages ya existe (ver la parte 1 del Transition del Módulo 1: URL https://gerson-chumpitaz.github.io/mtx/, rama `master`, carpeta raíz, publicación por rama, HTTPS forzado) y se vuelve a publicar solo con cada `git push` a `master`.

Lo que se hizo en este módulo, con la fuente de cada dato:

1. El 2026-12-07 Gerson ejecutó en PowerShell, en la carpeta del repositorio, el push de los commits del módulo:

```powershell
git push origin refs/heads/master:refs/heads/master
```

   La salida fue `28f8121..86d32b0  master -> master`, con 95 objetos escritos (402,91 KiB). Subieron los 22 commits del Módulo 4, desde `54916b4` (la Inception) hasta `86d32b0` (el tercer commit de la Construction III); la lista sale de `git log --oneline 28f8121..86d32b0`, que Claude Code recorrió el 2026-12-09 y que da 22 líneas. Fuente: la salida que Gerson pegó en el chat del juez.
2. El juez confirmó después que `git ls-remote origin refs/heads/master` devuelve `86d32b09d7740078b02769ac2c33391b6354e2dc` y que, tras un `git fetch`, `origin/master` es igual a `HEAD` (0 commits por publicar). Fuente: el juez. Claude Code comprobó lo mismo en local al empezar esta fase, sin repetir el `git fetch`: `origin/master` y `HEAD` apuntaban a ese commit.
3. Archivo servido. El juez, desde el navegador integrado de la aplicación de escritorio (Chromium), pidió con `fetch` sin caché `/mtx/` y `/mtx/index.html` en https://gerson-chumpitaz.github.io/mtx/. Las dos respuestas fueron HTTP 200, 1 189 674 bytes y SHA-256 `dd86f4addb08c561572f9edc6e69cb97a3ba5e0f5a48a53a867547b26a2690fa`, igual al de `index.html` en el repositorio. Fuente: el juez.
4. Estado de la construcción de Pages. El juez no pudo leerlo: la API de GitHub respondió 404 sin sesión y el proxy de su entorno bloquea `gh api` y la descarga desde github.io. Claude Code lo leyó el 2026-12-09, solo en lectura, con la cuenta `gerson-chumpitaz` ya autenticada en `gh`:

```bash
gh api repos/gerson-chumpitaz/mtx/pages/builds/latest
```

   La respuesta trajo `status` = `built` y `commit` = `86d32b09d7740078b02769ac2c33391b6354e2dc`, con `duration` = 32055 (milisegundos, unos 32 segundos), `created_at` = `2026-12-07T23:53:45Z` y `updated_at` = `2026-12-07T23:54:17Z`. Además descargó en bruto https://gerson-chumpitaz.github.io/mtx/index.html con `curl` (HTTP 200, 1 189 674 bytes, SHA-256 `dd86f4addb08c561572f9edc6e69cb97a3ba5e0f5a48a53a867547b26a2690fa`) y lo comparó con `cmp` contra `git show a73a27d:index.html`: son idénticos byte a byte. `a73a27d` es el último commit que modificó `index.html`. Fuente: medido por Claude Code.

Los commits de documentación de esta fase solo cambian `VUP.md`: al subirlos Pages vuelve a publicar, con el mismo `index.html`. `VUP.md` y `tests/elaboration1.test.js` también quedan servidos en la misma dirección, como ya advertía el Módulo 1.

### 2. Resultado de la verificación en la URL real

El 2026-12-07 el juez abrió https://gerson-chumpitaz.github.io/mtx/ en el navegador integrado de la aplicación de escritorio (Chromium); la página tenía el título "Mtx". Antes de empezar, el navegador tenía un estado guardado de 1725 caracteres: el juez lo respaldó y lo restauró al terminar. Cargó el caso completo (D-PI4) con un script de consola y no con el teclado. Estas comprobaciones las hizo el juez; Claude Code no las repitió.

| Comprobación | Resultado |
|---|---|
| 1. Navegación | Están los botones BCG, EFI, EFE, MPC, PEYEA, MIE, GE, AE, RADAR y PI, y el botón "Exportar a Excel". |
| 2. Carga del caso completo (D-PI4) | Con el mismo procedimiento que SC-1 de la Construction III (`Persistencia.cargar`, `datos.PI`, `Persistencia.guardar` y recarga), la aplicación abre en PI, en la Casa, con tres objetivos de importancia 5, 3 y 2 y sin el recuadro de "Hay campos vacíos". |
| 3. Casa | "Total de importancias (E4): 10." y "Suma de los puntajes ponderados (F108): 11.40." Plan de expansión: 2.70, 23.68 %, 9, 27 y posición 3. Portal autoservicio: 5.40, 47.37 %, 9, 54 y posición 1. Capacitación: 3.30. Orden de prioridad: Portal autoservicio 47.37 %, Capacitación 28.95 % y Plan de expansión 23.68 %. Las cifras coinciden con las esperadas de D-PI1 (comparación de Claude Code). |
| 4. Cronograma | Tras pulsar "Cronograma": "Duración: 14 días", rango 2026-12-28 a 2027-01-10 en los campos, un `svg` con el diagrama (56 elementos `rect` y `line`) y las actividades Diseño, Desarrollo y Pruebas en la tabla. |
| 5. Exportación | Se interceptó la creación del archivo sin descargarlo. Nombre `Mtx-PI.xlsx`, 30 906 bytes, leído con SheetJS (la versión embebida): hojas "Datos" (A1:J45) y "Resultados" (A1:I47). En "Datos": C3 5, C4 3, C5 2, D4 "Llegar a más clientes" y "Sin perder calidad" en dos líneas, I9 "28/12/2026", J9 "10/01/2027", H11 "S/ 12000" y A27 "Iniciativa 1: Plan de expansión". En "Resultados": B3 "Completa", B4 10, B5 11.4, D9 50, D15 23.684211, G16 1, B27 "Válido", C27 14, D27 "28/12/2026", E27 "13/01/2027", B29 "Sin rango", H47 `-30` e I47 "El acumulado pasa de 100 %."; sin bloque "Errores" (A49 vacía). No apareció ningún aviso de exportación. Las celdas citadas coinciden con lo que describen CP-177 y CP-178 (comparación de Claude Code con el texto de los casos). |
| 6. Estado final | El juez restauró `mtx.estado` al valor que tenía el navegador antes de la prueba. |

Qué no se verificó: no se midieron los errores de consola, las solicitudes de red, los anchos ni la disposición, la persistencia tras recargar, el Seguimiento, los avisos, las otras nueve secciones ni la comparación con otros navegadores. Los datos se cargaron con un script de consola y no con el teclado. La URL real no se abrió en Edge, Chrome ni Firefox por separado ni en un teléfono. La exportación se validó leyendo el archivo con SheetJS al interceptar su creación, no abriéndolo en un programa de hojas de cálculo, y no se descargó ningún archivo. El estado de la construcción de Pages, que el juez no pudo leer, lo leyó Claude Code el 2026-12-09 (parte 1, punto 4).

### 3. Ejecución parcial del plan de pruebas (CP-176 a CP-186)

El plan de pruebas manual de la Construction III (CP-131 a CP-186) está pensado para que una persona lo siga con el navegador, el mouse y el teclado. Esta parte registra lo que Gerson ejecutó de CP-176 a CP-186 y lo que el juez comprobó en los archivos que Gerson le envió. Cada dato lleva su fuente: lo que Gerson reportó se escribe como reportado, y el contenido de los archivos lo comprobó el juez.

| Caso | Quién y cómo | Resultado | Lo que falta |
|---|---|---|---|
| CP-176 | Gerson, el 2026-12-03, en Edge (la misma sesión de CP-185): exportó desde la Casa, el Cronograma y el Seguimiento y obtuvo tres archivos (`Mtx-PI.xlsx` y sus copias numeradas). El juez los leyó. | Los tres archivos son idénticos byte por byte (30 906 bytes, SHA-256 `a34f475e41f0a4d9b53f95f983e64224f4a6395f122c3e711cecd36dac27e860`) e idénticos a una exportación del mismo estado hecha por el juez en Chromium. Tienen las hojas "Datos" (A1:J45, 150 celdas) y "Resultados" (A1:I47, 185 celdas), en ese orden. | El Sí o No de Gerson y si Excel mostró un mensaje de reparación al habilitar la edición (no lo mencionó). |
| CP-177 y CP-178 | El juez comparó el contenido del archivo de CP-176 con lo que describen los dos casos. | Coincide. Las celdas clave están en la comprobación 5 de la parte 2. | El Sí o No de Gerson para cada caso y la revisión por hoja en Excel, de la que solo consta el reporte general del 2026-12-09. |
| CP-179 | Nadie: no hay veredicto de Gerson. | Sin resultado. | El Sí o No de Gerson y las anotaciones celda por celda (alineación, D4, triángulos verdes, suma 10, H47 y B5), de las que solo consta que dijo "no hubo errores grandes" el 2026-12-09. El caso también pide mirar las fechas de I9 y J9, los pesos y los porcentajes de las iniciativas, que no estaban entre los detalles que el juez le listó. |
| CP-180 | Gerson, el 2026-12-07: exportó con datos erróneos y envió al juez dos archivos y dos capturas. El juez los leyó. Los archivos y las capturas no están en el repositorio y las capturas no muestran el navegador. | Paso 1 (importancia `abc` en el objetivo 2): la captura muestra el campo en rojo y el aviso "El archivo se exportó, pero hay datos con errores en: Casa. La hoja Resultados muestra el estado de cada parte." En `CP180_paso1.xlsx` (28 677 bytes, SHA-256 `a6ef92b433f423fa0385baf3dd9bb3e3cba03fc9cfdaaccc49b3aec6560e347d`), "Datos" difiere del caso completo solo en C4, que conserva `abc` como texto; en "Resultados" (A1:I31), Casa trae solo "Estado" "Inválida" y, al final, el bloque "Errores" con Parte, Iniciativa y Error y la fila "Casa", vacío y "Objetivo 2: la importancia debe ser un número mayor o igual que 0."; los demás bloques salen calculados. Pasos 3 y 4 (importancia 3 y Fecha Final 20/12/2026): la captura muestra el aviso "El archivo se exportó, pero hay datos con errores en: Cronograma. La hoja Resultados muestra el estado de cada parte." y el recuadro rojo "La Fecha Inicial es Mayor que la Fecha Final". En `CP180_paso3.xlsx` (31 261 bytes, SHA-256 `514d6acce18ffca872a5b858fad854d56273445a5d37df427a36bff037ca2e26`), "Datos" difiere solo en J9 ("20/12/2026") y "Resultados" (A1:I51) difiere en nueve celdas: B27 "Invertido", C27 en blanco y el bloque "Errores" en A49:C51 con "Cronograma", "Iniciativa 1: Plan de expansión" y "La Fecha Inicial es Mayor que la Fecha Final". Claude Code comparó estas descripciones con el resultado esperado de CP-180 y no encontró diferencias. | El Sí o No de Gerson, el navegador de estas exportaciones (no consta) y la revisión por archivo en Excel, de la que solo consta el reporte general del 2026-12-09. |
| CP-181 | Gerson exportó una Casa con un solo objetivo ("Reducir tiempo de atención", importancia 5) y envió `CP181.xlsx` (17 779 bytes, SHA-256 `588d0bd79a778d75a0f1a2fbf4af5c8a239d694caeb84ff8087ac64432a3e9bd`). El juez lo leyó. El archivo no está en el repositorio. | "Datos" (A1:F9) trae el objetivo 1 y la escala (Fuerte 9, Moderada 5, Débil 3); "Resultados" (A1:B4) trae "Estado" "Vacía" y, debajo, "Falta completar" "Iniciativas". Claude Code comparó esa descripción con el resultado esperado de CP-181 y no encontró diferencias. Gerson reportó el 2026-12-09 que en pantalla no apareció ningún aviso, como el caso exige. | Si la página abrió en BCG tras el reinicio de datos, que Gerson no reportó; el Sí o No de Gerson y la revisión por archivo en Excel. |
| CP-185 (Edge) | Gerson, el 2026-12-03, en Edge 158.0.4370.45 (compilación oficial, 64 bits), con la copia local de `index.html` abierta con `file://`. Es el relato de Gerson, sin capturas ni registro en el repositorio. El juez lo registró como Sí en esa conversación. | Gerson reportó: la página abrió en BCG; el caso guía D-PI1 escrito a mano (CP-138) sin ninguna queja; los puntos 1 a 4 de la parte con D-PI4 y SC-1 (la Casa y la exportación, el Cronograma con CP-154 y CP-151, el Seguimiento con CP-163 y la recarga con CP-171) correctos; y los tres puntos de fechas (rango, inicio de actividad y avance, escritas con el teclado y con el calendario) "sin novedad". | Cómo se escriben las partes de la fecha y qué calendario despliega Edge, que Gerson no reportó. Sobre a dónde va el foco con el primer Tab después de escribir el año y si la consola quedó sin mensajes en rojo, Gerson dijo el 2026-12-09 que no entendía esos dos detalles; preguntado a qué se refería su frase "todo salió cómo tu mencionaste, no hubo errores grandes", respondió "ambos" (Excel y Edge), y esa frase no confirma ni el foco con el primer Tab ni la consola; el juez recomendó dejarlos como no comprobados en Edge e inferidos de Chromium 141, y Gerson no respondió a esa recomendación. |
| CP-186 (Firefox) | Nadie: el 2026-12-03 Gerson decidió no ejecutarlo, porque según él Firefox es poco usado en Perú, donde se usan sobre todo Chrome y Edge. | No ejecutado. | Todo el caso. Queda como límite conocido. |

**Reporte de Gerson del 2026-12-09.** Gerson dijo que los archivos abren con Vista protegida. El juez (no Gerson) explicó que eso es normal en Excel con archivos descargados de internet; importa que al habilitar la edición no salga un mensaje de reparación, y Gerson no mencionó ninguno. El criterio sobre la Vista protegida lo introdujo el juez y no figura en el plan de pruebas. De los detalles que el juez le listó, Gerson escribió "todo salió cómo tu mencionaste, no hubo errores grandes", sin Sí o No por caso, sin notas celda por celda y sin distinguir entre CP-176 y CP-181; esa frase no descarta diferencias menores. De CP-181 dijo que con un solo objetivo no sale ningún aviso; no reportó si la página abrió en BCG tras el reinicio de datos. De los dos detalles de Edge dijo que no los entendía; el juez recomendó dejarlos como no comprobados en Edge e inferidos de Chromium 141, y Gerson no respondió. Preguntado a qué se refería su frase "todo salió cómo tu mencionaste, no hubo errores grandes" (a Excel, a Edge o a ambos), respondió "ambos", así que de Edge reportó que todo salió como se describía y sin errores grandes; esa frase no confirma a dónde va el foco con el primer Tab ni la consola, y el punto 1 de los puntos nuevos de la parte 3 (Edge, CP-185) sigue abierto.

Ningún caso de CP-131 a CP-186 fue ejecutado completo por una persona. Lo que hizo Gerson es lo descrito en las filas de CP-176, CP-180, CP-181 y CP-185, y el contenido de los archivos lo comprobó el juez. Dentro de CP-185 Gerson repitió en Edge partes de CP-138, CP-151, CP-154, CP-163, CP-171 y CP-176, pero eso no cuenta como la ejecución de esos casos. El "Registro de ejecución propio" de la Construction III y las casillas "¿Pasó?" siguen en blanco, porque son del ejecutor: los resultados parciales se registran solo aquí.

#### Puntos nuevos marcados [VERIFICAR] en esta fase

1. **[VERIFICAR] Edge (CP-185): lo que Gerson no reportó y dijo no entender.** Gerson reportó todo correcto y "sin novedad" en las fechas, pero no dijo cómo se escriben las partes de la fecha ni qué calendario despliega Edge. Sobre a dónde va el foco con el primer Tab después de escribir el año y si la consola quedó sin mensajes en rojo, dijo el 2026-12-09 que no entendía esos dos detalles; preguntado a qué se refería su frase "todo salió cómo tu mencionaste, no hubo errores grandes", respondió "ambos" (Excel y Edge), y esa frase no confirma ni el foco con el primer Tab ni la consola; el juez le recomendó dejarlos registrados como no comprobados en Edge e inferidos de Chromium 141 (mismo motor), y Gerson no respondió a esa recomendación. El punto 1 de los puntos nuevos del Tercer bloque de la Construction III (que el primer Tab lleve al ícono del calendario sin salir del campo, inferido para Edge a partir de Chromium 141) sigue sin confirmarse. El Sí del juez se apoya solo en el relato de Gerson.
2. **[VERIFICAR] Excel (CP-176 a CP-181, en particular CP-179).** Consta, por lo que Gerson dijo en el chat el 2026-12-09, que los archivos abren en Vista protegida, lo que es normal en Excel con archivos descargados de internet y no es un defecto del archivo (explicación del juez), y que de los detalles que el juez le listó (alineación, celda D4 en dos líneas, triángulos verdes, suma 10 de C3 a C5, H47 y B5) escribió "todo salió cómo tu mencionaste, no hubo errores grandes", sin más detalle, sin distinguir entre CP-176 y CP-181 y sin afirmar que no hubiera diferencias menores. Falta el Sí o No de Gerson para cada caso, sus anotaciones celda por celda y si Excel mostró un mensaje de reparación al habilitar la edición, que no mencionó. El contenido de los archivos lo comprobó el juez leyéndolos; cómo los muestra Excel solo consta por ese reporte general.
3. **[VERIFICAR] Navegador y registro de las exportaciones de CP-180 y CP-181.** Los archivos y las capturas que Gerson envió por el chat no están en el repositorio, y las capturas no muestran el navegador: el navegador de esas exportaciones no consta. Los tamaños y los SHA-256 de los tres archivos quedan en la tabla para poder cotejarlos si se conservan.
4. **[VERIFICAR] CP-181: BCG tras el reinicio de datos y redacción del paso 1.** Consta, por lo que Gerson dijo el 2026-12-09, que en pantalla no apareció ningún aviso, como el caso exige. Gerson no reportó si la página abrió en BCG tras el reinicio de datos. Además, el paso 1 de CP-181 no dice que haya que pulsar "PI" después del RD, y la convención de RD de este plan dice que después de un RD se abre en BCG (la de la sección 0 de la Construction III del Módulo 2, que el plan hereda, dice lo mismo). La redacción del caso podría corregirse; no se aplica en esta fase.
5. **[VERIFICAR] Firefox (CP-186) no se ejecutó.** Gerson decidió no ejecutarlo; queda como límite conocido. En este documento no consta ninguna prueba de PI en Firefox, y el comportamiento de los campos de fecha nativos allí sigue sin comprobarse (el punto 1 del Tercer bloque de la Construction III ya lo anticipaba como posible diferencia). Toca el punto de la parte 4 del Transition del Módulo 1 sobre los navegadores y las versiones mínimas que el curso debe soportar.

Ningún punto queda resuelto por completo; del punto 4 consta el aviso en pantalla y solo eso.

### 4. Requisito nuevo transversal: formato de los archivos de Excel exportados

El 2026-12-07 Gerson dijo que el archivo exportado es "muy seco" y que conviene añadirle color o formato de tabla. El juez analizó la causa y las opciones, y Gerson decidió dejarlo como requisito nuevo para después de publicar el Módulo 4, sin mezclarlo con su cierre. Esta fase solo lo registra: no cambia `index.html`, `tests/` ni el Exportador.

Hechos medidos por el juez con la librería embebida (SheetJS comunitaria 0.20.3, en `<script id="sheetjs">`); Claude Code no los reprodujo:

- Las exportaciones actuales no traen anchos de columna, alturas de fila, celdas combinadas ni estilos.
- La librería escribe anchos (`!cols`), alturas (`!rows`), celdas combinadas (`!merges`) y filtros (`!autofilter`). Ignora rellenos, fuentes y bordes de celda y no inmoviliza paneles: el archivo no trae `<pane>` y `styles.xml` queda con los estilos por defecto.
- Cada hoja apila varios bloques, cada uno con su fila de título y su fila de encabezados. Por eso una tabla formal de Excel encaja mal y encajan mejor franjas de color por bloque (solo PI; las demás matrices tienen de 1 a 3 bloques sin fila de título).
- Hay dos niveles de solución. Nivel 1, con la librería actual: anchos de columna y alturas de fila ajustados a cada bloque, para que los encabezados y los textos largos se lean sin cortarse. Nivel 2: color y negrita en los encabezados, franjas de color en los títulos de cada bloque, bordes, texto ajustado (por ejemplo la celda D4 de dos líneas) y paneles inmovilizados; exige una librería que escriba estilos o modificar el XML del archivo.
- El peso que añadiría a `index.html` una librería de estilos no se midió; hay que medirlo antes de elegir.
- Por qué después: el Exportador lo comparten los cuatro módulos, y cambiarlo obligaría a rehacer sus pruebas automáticas y los casos CP-176 a CP-181, además de retrasar la publicación.

Siguiente paso acordado: una Elaboration corta con Gerson para definir el aspecto (colores, qué se resalta, anchos) y luego un solo cambio para los cuatro módulos. No se tomó ninguna decisión de diseño. La Elaboration se hizo el 2026-12-09 y su registro está en la sección "Elaboration del requisito transversal: formato de las exportaciones a Excel", al final de este documento.

Puntos de este requisito, decididos el 2026-12-09:

1. **Decidido el 2026-12-09. Nivel de solución y librería.** Qué nivel se elige (1 o 2) y, si es el 2, con qué librería o con qué modificación del XML. El peso que esa librería añadiría a `index.html` no se midió. Gerson eligió el nivel 2 sin paneles inmovilizados, con la librería `xlsx-js-style` 1.2.0, y el peso real sigue sin medirse (solo hay la estimación del juez), como consta en D2 y D3 de la sección "Elaboration del requisito transversal: formato de las exportaciones a Excel", al final de este documento.
2. **Decidido el 2026-12-09. Aspecto del archivo.** Los colores, qué se resalta y los anchos. No hay ninguna decisión de diseño. Esa última frase describe el 2026-12-07: el aspecto se decidió el 2026-12-09 y consta en la sección "Elaboration del requisito transversal: formato de las exportaciones a Excel", al final de este documento, con colores, medidas y textos de estado provisionales (D4).

### 5. Reflexión

Preguntas de VUP para responder a mano. No las respondió la IA.

**1. ¿Qué fue lo más importante de la especificación?**

Respuesta:

**2. ¿Qué harías distinto?**

Respuesta:

**3. ¿Qué te sorprendió de cómo la IA implementó los requisitos?**

Respuesta:

**4. ¿Cómo ayudó tener un plan de pruebas claro?**

Respuesta:

**5. ¿Qué agregarías si siguieras desarrollando el proyecto?**

Respuesta:

## Elaboration del requisito transversal: formato de las exportaciones a Excel

Objetivo de la fase: registrar lo que el juez dialogó con Gerson el 2026-12-09 sobre el requisito nuevo transversal "formato de las exportaciones a Excel", que la parte 4 del Transition del Módulo 4 dejó sin decisiones. Esta Elaboration solo registra: no cambia `index.html` ni `tests/`, no toca el plan de pruebas CP-131 a CP-186, no diseña código, funciones ni nombres de la API de estilos (eso es de la Construction) y las mediciones son del juez: Claude Code solo las registra. Cada hecho lleva su fuente: Gerson, si lo decidió o aprobó en el chat, o el juez, si lo decidió, lo midió o lo recuerda. Los colores, las medidas y los textos de estado son provisionales.

### Decisiones

Las decisiones D1 a D6 y D8 las tomó o aprobó Gerson en el chat el 2026-12-09; D7 la tomó el juez.

- **D1. Color por parte del módulo** (Gerson). En PI, la parte Casa (bloques Casa, Objetivos, Iniciativas, Valoraciones, Escala y Orden de prioridad) va en azul; la parte Cronograma (Iniciativa elegida, Actividades, Cronograma por iniciativa y Cronograma por actividad) en verde; la parte Seguimiento (Avances y Seguimiento) en naranja; Errores siempre en rojo. Es igual en las hojas "Datos" y "Resultados". PI apila hasta 7 bloques en "Datos" y hasta 8 en "Resultados": la función que los apila omite los bloques sin filas (`index.html`, líneas 2708 a 2718), de modo que Errores solo aparece cuando hay errores y un caso incompleto omite otros.
- **D2. Qué resaltar** (Gerson marcó las cuatro opciones). Estados y errores con relleno de color; totales y diagnósticos en negrita con borde; el primer lugar del orden de prioridad (en PI y en MPC); anchos de columna ajustados con texto ajustado en las celdas largas. Gerson marcó también "paneles inmovilizados", pero eligió después la librería de D3, que no los escribe, aceptando renunciar a ellos: no entran en este trabajo.
- **D3. Librería** (Gerson eligió; el juez midió). `xlsx-js-style` 1.2.0 (SheetJS Community 0.18.5 más estilos básicos, licencia Apache-2.0): su archivo `dist/xlsx.min.js` pesa 425 017 bytes, frente a los 952 205 bytes de SheetJS 0.20.3 embebido hoy (líneas 238 a 268 de `index.html`). El juez estima que `index.html` pasaría de 1 189 674 bytes a unos 662 000; es un cálculo, no una medida. Descartada: ExcelJS 4.4.0 (863 KB en su versión mínima sin polyfills, escribe paneles inmovilizados, pero obliga a reescribir todo el Exportador).
- **D4. Aspecto base** (aprobado por Gerson con una maqueta renderizada con LibreOffice; el .xlsx y las imágenes están en el chat, no en el repositorio). Valores provisionales de la maqueta: título de parte, relleno oscuro con texto blanco en negrita (azul 1F4E79, verde 548235, naranja C55A11, rojo C00000); encabezado de columnas, relleno claro con negrita y borde inferior grueso del color de la parte (DDEBF7, E2EFDA, FCE4D6, FFC7CE); filas de Errores con relleno FDECEC; estados: verde C6EFCE con texto 006100 (Completa, Válido, Calculado), rojo FFC7CE con texto 9C0006 (Inválida, Inválido, Invertido) y amarillo FFEB9C con texto 9C5700 (Vacía, Incompleta, Sin rango, Sin orden); totales en negrita con relleno claro y borde superior grueso; primer lugar con relleno FFE699 y texto 7F6000 en negrita; bordes finos BFBFBF; anchos de columna entre 10 y 46 caracteres según el texto más largo más 3; bandas de título de 22 puntos de alto, combinadas a lo ancho de su bloque.
- **D5. Las demás matrices exportables** (Gerson; eligió "sin agregar filas"). BCG, EFI, EFE, MPC, PEYEA, MIE, AE y RADAR: no se agregan filas ni columnas, así cada dato queda en la celda de hoy. El encabezado de cada tabla va en azul oscuro con texto blanco; un segundo cuadro con encabezado (el ranking de MPC) va en verde; las líneas de total, diagnóstico y cuadrante van en negrita con borde; los estados y el primer lugar llevan su color. GE queda fuera: su matriz está pendiente y el botón de exportar está deshabilitado (`index.html`, líneas 861, 3236 y 3309).
- **D6. Decimales** (Gerson). Se aplica formato de dos decimales a las celdas con valor no entero, y el valor guardado conserva toda su precisión; los enteros no llevan decimales. Es solo presentación. La pantalla de Mtx ya muestra dos decimales. [PRECISADO en la Construction II, commit 5, 2026-12-11: la regla de formato pasó de "solo los no enteros" a "todo el grupo si alguno no es entero"; ver el commit 5]
- **D7. Alineación** (decisión del juez, no consultada a Gerson). Las columnas N.º y de posición se centran, porque en la maqueta los números quedaban pegados al texto vecino.
- **D8. Orden** (el juez lo propuso y Gerson aprobó el plan). Este trabajo va antes del Módulo 5, para que el Exportador del Módulo 5 nazca con la capa de estilos.

### Mediciones y límites

- **M1. Prueba de concepto del juez** con `xlsx-js-style` 1.2.0; Claude Code no la reprodujo. Escribe rellenos, fuentes, bordes, texto ajustado, anchos, alturas, celdas combinadas y formato de número; no escribe paneles inmovilizados (ni con `!freeze` ni con `!views`). Una celda con estilo y sin valor no se escribe, así que el color de celdas vacías solo se logra con celdas combinadas (como las bandas de título de PI) o con una cadena vacía, que sería "texto en blanco" y contradice la regla de CP-179 de que las celdas sin dato están vacías.
- **M2. La maqueta no se abrió en Excel de escritorio** (constancia del juez).
- **M3. Una frase de la parte 4 del Transition del Módulo 4 vale solo para PI** (constancia del juez). La parte 4 dice que "cada hoja apila varios bloques, cada uno con su fila de título". Es cierto solo de PI. Las otras ocho matrices tienen de 1 a 3 bloques sin fila de título (`index.html`, función `hojasExportacion`, líneas 1892 a 1979).
- **Corrección de M3 a la parte 4.** En la viñeta "Cada hoja apila varios bloques..." de esa parte se agregó "(solo PI; las demás matrices tienen de 1 a 3 bloques sin fila de título)". No se cambió nada más de esa viñeta.
- **M4. Recuerdo del juez, no verificado.** Las correcciones de seguridad de SheetJS posteriores a 0.18.5 que el juez conoce son sobre la lectura de archivos, que Mtx no hace. [PENDIENTE VERIFICAR]
- **M5. En PI, la función que apila los bloques omite los que no tienen filas** (constancia del juez, leída en el código de `index.html`, líneas 2708 a 2718). La maqueta se hizo con un caso completo; la posición de cada bloque cambia según el caso.

### Pruebas nuevas

Son condiciones que la Construction debe probar y casos para una persona; esta Elaboration no define código. Los casos CP-187 a CP-194 continúan la numeración del Módulo 4 (CP-131 a CP-186), no cambian ningún caso existente y no figuran en el resumen de cobertura de la Construction III (56 casos), que no se tocó.

Pruebas automáticas:

| Prueba | Qué comprueba |
|---|---|
| FE.1. Valores intactos | En las nueve matrices exportables y en casos completo, incompleto e inválido, los valores y tipos de celda del libro escrito y vuelto a leer coinciden con los de `hojasExportacion`. [CORREGIDO en la Construction I, 2026-12-10: solo RADAR y PI tienen casos incompleto e inválido que lleguen al Exportador; en las demás matrices solo hay casos válidos] |
| FE.2. Celdas vacías | Las celdas sin dato siguen vacías, sin cadenas en blanco. |
| FE.3. Sin filas ni columnas nuevas | El rango (por ejemplo A1:J45 y A1:I47 en PI) de cada hoja de cada matriz es el mismo que hoy. |
| FE.4. Mapa de estilos | Una función pura recibe la matriz y las hojas y devuelve el estilo de cada celda sin usar la librería; se prueba que PI usa los cuatro colores por parte, que Errores va en rojo y que las demás matrices usan azul y verde según D5. Se prueba también con un caso incompleto, en el que faltan bloques. |
| FE.5. Estados | Cada texto de estado recibe el color que le corresponde (D4) y ningún otro texto lo recibe. |
| FE.6. Totales y primer lugar | Las líneas de total, diagnóstico y cuadrante llevan negrita y borde; la fila de posición 1 del orden de prioridad (PI y MPC) lleva el relleno de primer lugar. |
| FE.7. Decimales | Toda celda con valor no entero lleva formato de dos decimales y conserva su valor completo; los enteros no llevan formato de decimales. [PRECISADO en la Construction II, commit 6, 2026-12-11: la regla de formato pasó de "solo los no enteros" a "todo el grupo si alguno no es entero", ver el commit 5] |
| FE.8. Anchos y combinadas | Cada columna mide entre 10 y 46 caracteres; en PI las bandas de título están combinadas a lo ancho de su bloque; en las demás matrices no hay celdas combinadas. Se prueba también con un caso incompleto, en el que faltan bloques. |
| FE.9. Alineación | Las columnas N.º y de posición están centradas. |
| FE.10. Tecleados no finitos | Un valor tecleado que `Number()` vuelve infinito (por ejemplo 401 dígitos) se escribe en Datos como el texto tecleado y no como número; uno finito de 308 dígitos sigue siendo número. [AGREGADO en la Construction II, commit 3, 2026-12-10] |
| FE.11. RADAR no finito | Una calificación de 401 dígitos con estado ok sale en Datos como el texto tecleado y las otras 55 no cambian. [AGREGADO en la Construction II, commit 3, 2026-12-10] |
| FE.12. Guardián | Una función recorre las filas de Datos y de Resultados de las nueve matrices y reemplaza en sitio todo número no finito por su texto ("Infinity", "-Infinity" o "NaN"), sin tocar números finitos, textos, null, booleanos ni la propiedad `bloques` de PI, y sin cambiar los datos ni el resultado. [AGREGADO en la Construction II, commit 3, 2026-12-10] [ACTUALIZADO en la Construction II, commit 7, 2026-12-11: el hueco lo cierra la prueba X.79; la suite pasa a 175] |
| FE.13. Ida y vuelta | Esos libros, escritos y releídos, traen las celdas de texto como tipo s, ninguna celda de error y el mismo rango. [AGREGADO en la Construction II, commit 3, 2026-12-10] |
| FE.14. Barrido | Un barrido con semilla fija de PI y BCG con valores normales y extremos no produce celdas no finitas, de error ni de texto vacío, y en PI toda celda lleva estilo y ninguna combinada es de una celda ni se solapa. [AGREGADO en la Construction II, commit 3, 2026-12-10] |
| FE.15. Barrido de las otras ocho | Un barrido con semilla fija de BCG, EFI, EFE, MPC, PEYEA, MIE, AE y RADAR, con valores normales y de borde y con nombres iguales a etiquetas y a estados, cumple por posición todas las reglas de estilo de las otras ocho matrices: encabezados, líneas de resumen, primer lugar, color de estado solo en la columna Estado de RADAR, formato de decimales, anchos y ninguna celda vacía con estilo. [AGREGADO en la Construction II, commit 4, 2026-12-11] |
| FE.16. Decimales por columna | En las nueve matrices, dentro de un grupo de números (una columna del cuerpo de una tabla o de un bloque, o una columna de las líneas de resumen sueltas), si alguno no es entero todos llevan el formato 0.00 y conservan su valor; si todos son enteros ninguno lo lleva. Los encabezados, los textos y las celdas sin valor nunca lo llevan, y el ancho de la columna sigue el texto que se ve. [AGREGADO en la Construction II, commit 5, 2026-12-11] |
| FE.17. Casos CP-176 a CP-181 | El Exportador sigue cumpliendo lo que describen CP-176 a CP-181: el libro del caso completo de PI (nombre, hojas, rangos, celdas, valores y tipos) y los de los casos con errores y con la Casa incompleta coinciden con el texto de esos casos, con valores transcritos a mano del texto y no del código. Pruebas X.76 y X.77. [AGREGADO en la Construction II, commit 6, 2026-12-11] |

Casos manuales:

| N.º | Origen | Precondición | Pasos | Resultado esperado | ¿Pasó? |
|---|---|---|---|---|---|
| CP-187 | Apertura en Excel de las nueve matrices exportables (D3 y M2) | RD. Un caso completo cargado en cada una de las nueve matrices exportables (BCG, EFI, EFE, MPC, PEYEA, MIE, AE, RADAR y PI). Excel de escritorio disponible. | 1. En cada matriz pulse "Exportar a Excel".<br>2. Abra cada archivo descargado en Excel.<br>3. Si aparece la Vista protegida, pulse "Habilitar edición". | Cada archivo se abre sin mensaje de reparación tras "Habilitar edición" (la Vista protegida es normal). | ☐ Sí<br>☐ No |
| CP-188 | Bandas de color de la hoja "Resultados" de PI (D1 y D4) | RD. D-PI4 cargado (SC-1). Para la banda roja, un caso que tenga un error, como el de CP-180. Excel de escritorio disponible. | 1. Exporte PI y abra la hoja "Resultados".<br>2. Mire la banda de título de cada bloque.<br>3. Exporte el caso con un error y mire el bloque "Errores". | Las bandas son azules (Casa, Objetivos, Iniciativas, Orden de prioridad), verdes (Cronograma por iniciativa y Cronograma por actividad), naranja (Seguimiento) y roja (Errores), cada una a todo lo ancho de su bloque. | ☐ Sí<br>☐ No |
| CP-189 | Bandas de color y texto ajustado de la hoja "Datos" de PI (D1 y D4) | RD. D-PI4 cargado (SC-1). Excel de escritorio disponible. | 1. Exporte PI y abra la hoja "Datos".<br>2. Mire los siete bloques de arriba abajo.<br>3. Mire la celda D4 y los textos largos. | Los siete bloques llevan el color de su parte: Objetivos, Iniciativas, Valoraciones y Escala en azul; Iniciativa elegida y Actividades en verde; Avances en naranja. La celda D4 se ve en dos líneas y ningún texto aparece cortado. | ☐ Sí<br>☐ No |
| CP-190 | Estados con color (D2 y D4) | RD. D-PI4 cargado (SC-1). Para el rojo, el caso de CP-180. Excel de escritorio disponible. | 1. Exporte el caso completo y mire los estados de la hoja "Resultados".<br>2. Exporte el caso de CP-180 y mire el estado de la parte con el error. | Completa, Válido y Calculado en verde; Sin rango en amarillo; Inválida en rojo (caso de CP-180). | ☐ Sí<br>☐ No |
| CP-191 | Totales y primer lugar (D2 y D4) | RD. D-PI4 cargado (SC-1). Excel de escritorio disponible. | 1. Exporte PI y abra la hoja "Resultados".<br>2. Mire "Total de importancias" y "Suma de los puntajes ponderados".<br>3. Mire el bloque "Orden de prioridad". | "Total de importancias" y "Suma de los puntajes ponderados" en negrita con borde; la fila de posición 1 del orden de prioridad en dorado. | ☐ Sí<br>☐ No |
| CP-192 | Dos decimales con el valor completo (D6) | RD. D-PI4 cargado (SC-1). Excel de escritorio disponible. | 1. Exporte PI y abra la hoja "Resultados".<br>2. Mire el 47.368421 y el 11.4 de B5.<br>3. Seleccione cada una de esas celdas y mire la barra de fórmulas.<br>4. Mire las cifras enteras.<br>5. Seleccione varias celdas con decimales y mire la suma en la barra de estado. | 47.368421 se ve 47.37 y 11.4 se ve 11.40 (D16 y B5 de Resultados); la barra de fórmulas muestra el valor completo; en la guía D-PI4 llevan el formato de dos decimales once celdas de Resultados: B4 (el 10 se ve 10.00, porque comparte columna con el 11.4), B5, C15 a C17 (2.70, 5.40 y 3.30), D15 a D17 (23.68, 47.37 y 28.95) y D21 a D23 (47.37, 28.95 y 23.68); los demás números, enteros en columnas sin decimales (importancias 5, 3 y 2; pesos 50, 30 y 20; valor máximo, suma bruta, posiciones, duraciones y porcentajes del seguimiento), se ven sin decimales, y la hoja Datos no lleva ningún formato de decimales; la suma de D21 a D23 en la barra de estado es exacta (100). [CORREGIDO en la Construction II, commit 6, 2026-12-11: antes decía "47.368421 se ve 47.37 y 11.4 se ve 11.40; la barra de fórmulas muestra el valor completo; los enteros no llevan decimales; la suma de la barra de estado es exacta"; las celdas se midieron en memoria, no en Excel [VERIFICAR]] | ☐ Sí<br>☐ No |
| CP-193 | Las otras ocho matrices (D5) | RD. Un caso completo cargado en cada una de BCG, EFI, EFE, MPC, PEYEA, MIE, AE y RADAR. Excel de escritorio disponible. | 1. Exporte cada matriz y abra el archivo.<br>2. Mire el encabezado de la tabla, las líneas de total y de diagnóstico y la celda A1. | Cada matriz sale como lo describe la tabla "Referencia de CP-193", debajo de esta tabla: encabezado en azul oscuro con texto blanco (el del ranking de MPC, en verde); líneas de resumen (totales, diagnósticos, cortes, cuadrante, celda y zona) en negrita con borde; columnas con dos decimales cuando alguna de sus cifras no es entera; primer lugar del ranking de MPC en dorado; colores de estado en la columna Estado de RADAR; A1 sigue siendo la primera celda del encabezado (no hay fila agregada). [CORREGIDO en la Construction II, commit 6, 2026-12-11: antes decía "El encabezado va en azul oscuro con texto blanco; los totales y diagnósticos, en negrita con borde; A1 sigue siendo la primera celda del encabezado (no hay fila agregada)"] | ☐ Sí<br>☐ No |
| CP-194 | Anchos y paneles (D2 y D4) | Archivos de CP-187 abiertos en Excel. | 1. En cada archivo recorra las hojas y mire las columnas.<br>2. Desplace la hoja hacia abajo y hacia la derecha. | Ningún texto aparece cortado ni se ve "####". No hay paneles inmovilizados: al desplazarse, la primera fila y la primera columna se mueven como las demás (decisión de D2). | ☐ Sí<br>☐ No |

**Referencia de CP-193.** Lo que el código escribe en el archivo de cada una de las ocho matrices con el caso de ejemplo que usa el plan de su módulo (CP-41, CP-40, CP-42, CP-43, CP-44, CP-45, CP-74 y CP-122, confirmados leyendo esos casos). Salió de exportar cada caso con el estado y la evaluación reales, en memoria, y leer el libro; no se abrió en Excel. [VERIFICAR] Convenciones: encabezado azul oscuro es el relleno 1F4E79 con texto blanco y negrita; una línea de resumen va con relleno claro DDEBF7, negrita y borde superior grueso; "con 0.00" quiere decir que la celda lleva el formato de dos decimales (su columna, o su grupo, tiene algún número no entero) y conserva su valor completo; las celdas de texto y las vacías nunca lo llevan. [AGREGADO en la Construction II, commit 6, 2026-12-11]

| Matriz y caso de ejemplo | Encabezado | Líneas de resumen (hoja "Resultados") | Celdas con 0.00 | Enteras clave sin formato | Colores especiales |
|---|---|---|---|---|---|
| BCG, CP-41 (D1: A, B, C y D) | Azul oscuro: A1 a E1 en Datos y A1 a D1 en Resultados | A7 y B7: "Total ingresos" 1000; A8 y B8: "Total utilidades" 200 | Datos D2 a D5 (Participación relativa: 1.80, 0.40, 1.50 y 0.30) | Datos B, C y E (ingresos, utilidades y crecimiento); Resultados C y D (50, 30, 15 y 5; 50, 15, 30 y 5); B7 (1000) y B8 (200) | Ninguno |
| EFI, CP-40 (D2, seis factores) | Azul oscuro: A1 a D1 en Datos y A1 a E1 en Resultados | A9 y B9: "Suma de pesos" 1; A10 y B10: "Total EFI" 2.45; A11 y B11: "Diagnóstico" "Posición interna débil" | Datos C2 a C7 (pesos); Resultados C2 a C7 (pesos), E2 a E7 (ponderados 0.80, 0.60, 0.25, 0.40, 0.30 y 0.10), B9 (1.00) y B10 (2.45) | Clasificación: Datos D2 a D7 y Resultados D2 a D7 (4, 4, 1, 2, 3 y 1) | Ninguno |
| EFE, CP-42 (D3, seis factores) | Azul oscuro, como EFI | A9 y B9: "Suma de pesos" 1; A10 y B10: "Total EFE" 2.9; A11 y B11: "Diagnóstico" con el texto largo | Datos C2 a C7; Resultados C2 a C7, E2 a E7 (1.00, 0.60, 0.75, 0.30, 0.20 y 0.05), B9 (1.00) y B10 (2.90) | Clasificación: Datos D2 a D7 y Resultados D2 a D7 (4, 3, 3, 2, 2 y 1) | Ninguno |
| MPC, CP-43 (D4, tres empresas, cuatro factores) | Azul oscuro: A1 a E1 en Datos y en la primera tabla de Resultados; el encabezado del ranking (A8 a C8) va en verde 548235 con texto blanco | Fila 6, "Total" (A6 a E6): 1, 3, 3.1 y 2.9 en B6, C6, D6 y E6 | Datos B2 a B5 (pesos); Resultados B2 a E5 (pesos y ponderados), B6 a E6 (1.00, 3.00, 3.10 y 2.90) y B9 a B11 (Total del ranking: 3.10, 3.00 y 2.90) | Datos C2 a E5 (calificaciones); Resultados C9 a C11 (Posición 1, 2 y 3, centrada) | Ranking con encabezado verde; fila de primer lugar (A9 a C9, "Competidor A" 3.10 y 1) con relleno FFE699, texto 7F6000 y negrita |
| PEYEA, CP-44 (D5, caso 4.1) | Azul oscuro: A1 a C1 en Datos y A1 a B1 en Resultados | A7 y B7: "X (VC + FI)" 2; A8 y B8: "Y (EE + FF)" 1; A9 y B9: "Cuadrante" "Agresivo" | Ninguna (todos los números son enteros) | Todas: valores de Datos (5, 4, 4, 3 ...), promedios 4, 4, -2 y -3, X 2 e Y 1 | Ninguno |
| MIE, CP-45 (EFI de D2 y EFE de D3) | Azul oscuro: A1 y B1 en Datos ("Dato", "Valor") y en Resultados ("Resultado", "Valor") | A4 y B4: "Celda" "V"; A5 y B5: "Zona" "Retener y mantener" | Datos B2 (2.45) y B3 (2.90) | Ninguna: Resultados solo trae texto | Ninguno |
| AE, CP-74 (D-AE1 con marcas SÍ, NO, SÍ y SÍ) | Azul oscuro: A1 a E1 en Datos y A1 a G1 en Resultados | A7 y B7: "Corte Y" 4; A8 y B8: "Corte X" 4 | Resultados E2 a F5 (Proyección x: 3.50, 0.00, -0.50 y -3.00; Proyección y: 4.95, 0.00, 0.71 y 4.24) | Datos B2 a E5 (calificaciones); Resultados B2 a C5 (Motricidad 8, 7, 1 y 2; Dependencia 1, 7, 2 y 8) y los cortes B7 y B8 (4 y 4) | Ninguno |
| RADAR, CP-122 (D-RA2, 14 componentes completos) | Azul oscuro: A1 a E1 en Datos y en Resultados | Ninguna | Resultados E2 a E15 (Puntaje: 2.00, 0.75, 4.25, 2.60, 1.25, 2.33, 4.75, 0.25, 3.00, 1.75, 4.50, 0.50, 2.75 y 1.50) | Datos E2 a E57 (calificaciones 0 a 5) | Columna Estado (D2 a D15, todos "Completo"): relleno C6EFCE y texto 006100; Incompleto y Vacío en amarillo FFEB9C y texto 9C5700, e Inválido en rojo FFC7CE y texto 9C0006 (con otros datos) |

Notas de la tabla: EFI y EFE se armaron en el orden de creación que describen CP-40 y CP-42 (F1, F2, D1, D2, F3 y D3; O1, O2, A1, A2, O3 y A3); PEYEA usa los valores del caso 4.1 de D5 y los nombres "Factor n" que da el Exportador, porque CP-44 no los nombra; MIE se armó con EFI de D2 y EFE de D3. En todas, A1 es la primera celda del encabezado y no se agregó ninguna fila ni columna.

### Fases siguientes

Cada paso espera la confirmación de Gerson antes del siguiente.

1. **Paso 1. Elaboration** (esta sección). Checkpoint: el juez verifica la entrega antes de que Gerson haga el push.
2. **Paso 2. Construction I: cambio de librería sin tocar el aspecto.** Incluye una prueba automática de que los valores exportados no cambian en ninguna matriz. Checkpoint: el juez mide el tamaño real de `index.html`, y Gerson abre un archivo en Excel para confirmar que no pide reparación.
3. **Paso 3. Construction II: estilos.** Los estilos de PI y luego los de las otras ocho matrices, con sus pruebas. Checkpoint: la confirmación de Gerson. [HECHO el commit 6, 2026-12-11: la Construction II del requisito está completa; queda la Transition]
4. **Paso 4. Transition.** Gerson abre las exportaciones en Excel, el juez las verifica en un navegador real y Gerson hace el push solo cuando el juez lo autoriza.

Los casos CP-176 a CP-181 y las pruebas automáticas del Exportador se vuelven a ejecutar al terminar la Construction II. [ACTUALIZADO en la Construction II, commit 6, 2026-12-11: las pruebas automáticas se volvieron a ejecutar (suite de 174) y los casos se re-ejecutaron en memoria hasta donde se puede; la ejecución en Excel queda para la Transition; ver el commit 6]

### Puntos [VERIFICAR] de este requisito

1. **[VERIFICAR] Excel de escritorio con los archivos de la nueva librería.** No probado: la apertura sin reparación, los colores, el texto ajustado, los dos decimales y las celdas combinadas. Se verifica en la Construction I y en la Transition. [ACTUALIZADO en la Construction II, commit 6, 2026-12-11: el juez abrió archivos en Excel de escritorio (22 exportados en el commit 4 y seis de los 27 del commit 5), sin aviso de reparación y con el aspecto esperado; medido por el juez y no reproducido por Claude Code; ver H4 del commit 6]
2. **[VERIFICAR] Versión base 0.18.5 frente a 0.20.3.** Lo de M4 es recuerdo del juez [PENDIENTE VERIFICAR]; la fuente y la comprobación de integridad del archivo que se incrustará se fijan en la Construction I.
3. **[VERIFICAR] Peso real de `index.html` tras el cambio.** Solo hay la estimación de D3.
4. **[VERIFICAR] Colores, medidas y lista de textos de estado.** Son provisionales (los de D4); la lista exacta de textos de estado de cada matriz se toma del Exportador en la Construction II. [ATENDIDO para PI en la Construction II, commit 2, 2026-12-10: la lista de textos de estado de PI se tomó de `ETIQUETAS_EXPORTAR_PI` y quedó en la tabla del commit 2; los colores y las medidas siguen siendo provisionales y las otras ocho matrices siguen sin estilos hasta el commit siguiente.] [ATENDIDO para las otras ocho matrices en la Construction II, commit 4, 2026-12-11: las ocho llevan estilos; la lista de textos de estado de RADAR (Completo, Incompleto, Vacío e Inválido) se midió en la instantánea y en el cálculo, y los colores y las medidas siguen siendo provisionales.]
5. **[VERIFICAR] Paneles inmovilizados.** Descartados por la librería de D3: Gerson aceptó renunciar a ellos en este trabajo (D2). Si el curso los necesita, exigirían ExcelJS o modificar el XML; sobre eso no hay decisión.
6. **[VERIFICAR] GE: sin exportación.** Queda fuera hasta que exista la matriz.

## Construction I del requisito transversal: formato de las exportaciones a Excel

Objetivo de la fase: cambiar la librería de hojas de cálculo embebida por una que escribe estilos, sin cambiar lo que se ve ni lo que se exporta. Esta fase no agrega estilos, anchos ni colores y no toca `hojasExportacion`, `Exportador` ni nada de `index.html` fuera del script con id `sheetjs`. Las mediciones son de Claude Code, hechas el 2026-12-10 con las herramientas de la sesión; los datos de la librería que el juez dio antes de empezar (nombre, versión, tamaño y SHA-256 de `dist/xlsx.min.js`, integrity y shasum del tarball, banner, bytes no ASCII, ausencia de `</script`, `XLSX.version` y `XLSX.style_version`) se compararon con lo medido y coinciden; el resto de los valores de esta sección son mediciones propias.

### Qué hizo cada commit

- **Commit 1 (`8519c20`, no publicado).** Solo pruebas. `tests/instantanea_exportacion.js` arma 26 casos por el camino real de la aplicación y `tests/instantanea_exportacion.json` guarda, de cada hoja, el rango `!ref`, cada celda existente (dirección, tipo, valor y formato si existe), las demás propiedades que empiezan con `!`, el orden de las hojas y el nombre de archivo: 4 694 celdas, 456 931 bytes, SHA-256 `364bfa9fee1585c050162601460d6a8ec3c49f85eb3af9061153d827674c14cd`. Agregó las comprobaciones X.43 a X.47 y la suite pasó de 111 a 141 con SheetJS 0.20.3.
- **Commit 2 (este).** Reemplaza SheetJS 0.20.3 por xlsx-js-style 1.2.0 en el script `sheetjs`, agrega al generador la ida y vuelta (escribir el libro y volver a leerlo), agrega las pruebas X.48 a X.50, cambia la comprobación de versión de X.4 y corrige el comentario "22 casos" a "26 casos" en el bloque X.43 a X.47. No regenera el JSON de la instantánea.

### Paso A: la ida y vuelta con SheetJS 0.20.3, antes de tocar `index.html`

La función `generarInstantaneaArchivo` de `tests/instantanea_exportacion.js` escribe cada uno de los 26 casos con `XLSX.write` (`bookType: 'xlsx'`), lo vuelve a leer con `XLSX.read` de la misma librería y lo serializa con el mismo serializador. Probé los tipos `binary` y `array` dentro del contexto vm: los dos funcionan y los dos dieron **0 diferencias en 4 694 celdas** frente a `tests/instantanea_exportacion.json`, con los rangos `!ref` y las propiedades `!` incluidos. Por eso las pruebas X.48 a X.50 se escriben contra el JSON existente y no hizo falta un segundo archivo (`tests/instantanea_archivo.json`). Las pruebas usan el tipo `binary`.

### La librería incrustada: procedencia y verificaciones

Se obtuvo con `npm pack xlsx-js-style@1.2.0` en una carpeta temporal nueva fuera del repositorio, sin `package.json` ni `node_modules` en el repositorio. Los valores que había dado el juez (tamaño y SHA-256 del archivo, integrity y shasum del tarball, banner, bytes no ASCII, `</script` y versiones) coinciden con lo medido; las demás filas son mediciones de esta fase.

| Qué se midió | Valor |
|---|---|
| Tarball `xlsx-js-style-1.2.0.tgz` | 942 393 bytes |
| shasum (SHA-1) del tarball, calculado sobre el archivo | `58455f2fd3c5e22807c2841f5b0631a07098b719` |
| integrity (SHA-512) del tarball, calculado sobre el archivo | `sha512-DDT4FXFSWfT4DXMSok/m3TvmP1gvO3dn0Eu/c+eXHW5Kzmp7IczNkxg/iEPnImbG9X0Vb8QhROda5eatSR/97Q==` |
| `dist/xlsx.min.js`, tamaño | 425 017 bytes |
| `dist/xlsx.min.js`, SHA-256 | `af16b32bf790003c0a6bc912c70706396ec495cf64dfa144c607e7b705bd12c0` |
| Líneas del archivo | 3, cada una terminada en salto de línea: el banner, el código y `//# sourceMappingURL=xlsx.min.js.map` |
| Banner | `xlsx-js-style 1.2.0-beta @ 2022-04-05T01:40:40.843Z`, aunque el paquete es 1.2.0 |
| Bytes no ASCII | 767; el archivo se decodifica como UTF-8 válido |
| Cadenas `</script` dentro del archivo | 0 |
| `XLSX.version` y `XLSX.style_version` al cargarlo en un contexto vm | `"0.18.5"` y `"1.2.0"` |
| Aviso de derechos dentro de `xlsx.min.js` | ninguno; solo el banner |
| `LICENSE` del paquete | 11 355 bytes, Apache-2.0, "Copyright (C) 2012-present SheetJS LLC"; `package.json` declara `"license": "Apache-2.0"` |

Lo que se incrustó: el contenido del script `sheetjs` ahora es un comentario de procedencia de 12 líneas (1 192 bytes) y las dos primeras líneas de `dist/xlsx.min.js`, sin la tercera (la del mapa de fuente) y sin ninguna otra modificación. El script conserva su id y sus etiquetas. Todo el texto de `index.html` anterior a la etiqueta de apertura del script `sheetjs` y posterior a su cierre quedó byte por byte igual: SHA-256 del texto anterior `7a03f8b8a3386f817e8dada092ec58cc3784efdcd42374c1a0548c3ac9f5382c` y del posterior `b07d480aedd6903bf07fe81275d448d6785929de44f5216bb53aadbe4b354195`, iguales en HEAD y después del cambio. El SHA-256 del código incrustado (`1148841e4349d9faed31de694003fd696fb34a249e9d0db53985da57c83b9fae`) es el de las dos primeras líneas de `dist/xlsx.min.js`. [CORREGIDO en la Construction II, 2026-12-10: entre `/*` y `*/` hay 1 190 bytes; los 1 192 incluyen los dos saltos de línea que rodean el comentario (el que sigue a la etiqueta de apertura y el que sigue a `*/`). Medido sobre el bloque `sheetjs` de HEAD.]

### Tamaño de `index.html`

| | Bytes |
|---|---|
| Antes (HEAD, commit 1) | 1 189 674 |
| Después | 663 676 |
| Diferencia | menos 525 998 (44,2 %) |

El bloque del script `sheetjs`, de la etiqueta de apertura a la de cierre, pasó de 952 202 a 426 204 bytes. D3 de la Elaboration daba 952 205 bytes para el SheetJS embebido y estimaba "unos 662 000" para `index.html`; antes de esta fase el juez precisó la estimación en 662 000 a 663 000. Lo medido es 3 bytes menos en el bloque anterior (no se investigó de dónde sale la diferencia) y 676 bytes más que el extremo alto de la estimación (1 676 más que 662 000); el comentario de procedencia nuevo mide 1 192 bytes. El bloque ocupa ahora las líneas 238 a 253 (antes 238 a 268), por eso lo que sigue se desplazó 15 líneas. [CORREGIDO en la Construction II, 2026-12-10: la diferencia de 3 bytes sí se investigó. Los 952 205 bytes de D3 son las líneas 238 a 268 de `index.html` con su sangría de dos espacios y su salto de línea final; los 952 202 son de etiqueta a etiqueta; los 3 bytes son esa sangría y ese salto. Medido sobre `git show 8519c20:index.html`. Y el comentario de procedencia mide 1 190 bytes entre `/*` y `*/`; los 1 192 de este párrafo incluyen los dos saltos de línea que lo rodean.]

### Pruebas

- **X.4 (modificada).** Ahora exige `XLSX.version` `"0.18.5"` y `XLSX.style_version` `"1.2.0"`, con mensaje en español. Es la única prueba existente cuyo comportamiento cambió; el comentario del bloque X.43 a X.47 pasó de "22 casos" a "26 casos".
- **X.48 (FE.1).** Escribe cada uno de los 26 casos, lo vuelve a leer y compara tipo y valor de cada celda con el JSON de la instantánea.
- **X.49 (FE.2).** Las celdas sin dato no existen tras la ida y vuelta (ninguna celda del libro leído que el JSON no tenga) y ninguna celda de texto tiene valor vacío.
- **X.50 (FE.3).** El rango `!ref` de cada hoja de cada caso es el del JSON, con una comprobación explícita de que la guía D-PI4 mide A1:J45 en "Datos" y A1:I47 en "Resultados". Compara también las demás propiedades que empiezan con `!`.
- **Resultado.** Con la librería nueva y el JSON sin regenerar, las comprobaciones X.43 a X.47 pasan sin cambios (la regla de esta fase era detenerse y reportar cualquier diferencia, y no hubo ninguna), y la suite da 144 de 144. Justo después de cambiar la librería y antes de tocar las pruebas, la suite daba 140 de 141 y la única que fallaba era X.4, por la comprobación de versión.
- **Verificación por acción** (copias temporales fuera del repositorio): un valor cambiado en el JSON hace fallar X.48 y nombra la celda (BCG, guía 1.1, hoja Datos, B2: se esperaba 501 y salió 500); una celda quitada del JSON hace fallar X.49 (EFI, guía 2.1, hoja Resultados, B10: se esperaba ninguna celda y salió el 2.45); una celda de texto vacía escrita por el Exportador (copia de `index.html` con las marcas "SÍ" de AE cambiadas por cadenas vacías) hace fallar X.49; un rango cambiado en el JSON hace fallar X.50 (BCG, hoja Datos, A1:F5 frente a A1:E5; y D-PI4, hoja Resultados, A1:I48 frente a A1:I47).

### Corrección de FE.1

La Elaboration pedía FE.1 "en las nueve matrices exportables y en casos completo, incompleto e inválido". No se puede cumplir: BCG, EFI, EFE, MPC, PEYEA, MIE y AE solo exportan con datos válidos, y de RADAR y PI solo RADAR y PI tienen casos incompleto e inválido que lleguen al Exportador. La instantánea ya cubre exactamente los casos alcanzables. A la fila FE.1 de la tabla de pruebas nuevas se le conservó el texto original y se le agregó un marcador "[CORREGIDO en la Construction I, 2026-12-10: ...]".

### Hallazgo existente que no se corrige aquí

En `hojasExportacion`, una variable de AE sin marca (`null`) escribe una cadena vacía en la columna Marca de Resultados: una celda de texto vacía, el defecto que CP-179 y X.45 rechazan. Reproducción hecha con la librería nueva: AE con las cuatro variables de la prueba X.6 y ninguna marca llega al Exportador con estado "ok", la hoja Resultados mide A1:G8 y las celdas G2, G3, G4 y G5 salen como `{"v":"","t":"s"}`. El juez la había reproducido antes (celdas G2 y G3 de Resultados, según su constancia; no se repitió con la librería anterior). La instantánea no incluye ese caso. Propuesta: corregirlo como primer commit de la Construction II, de modo que una variable sin marca no escriba ninguna celda, y agregar entonces el caso a la instantánea. [RESUELTO en la Construction II, 2026-12-10: corregido en el commit 1 de la Construction II, que escribe `null` en lugar de la cadena vacía y agrega los dos casos a la instantánea. Ver la sección "Construction II del requisito transversal".]

### Lo que no se cambió

- **El comentario de `index.html` "Exportador (SheetJS Community Edition, embebido arriba)"** (línea 1889 en HEAD, línea 1874 después del cambio) queda como está: esta fase solo puede tocar el script `sheetjs`. Ahora es inexacto, porque la librería embebida es xlsx-js-style 1.2.0 (base SheetJS Community 0.18.5); se corrige en la Construction II. [RESUELTO en la Construction II, 2026-12-10: el comentario ahora dice "Exportador (xlsx-js-style 1.2.0, base SheetJS Community Edition 0.18.5, embebida arriba)".]
- El título de la prueba X.4 sigue diciendo "con SheetJS embebido". [RESUELTO en la Construction II, 2026-12-10: el título ahora es "Exportador: genera las hojas "Datos" y "Resultados" con la librería embebida (xlsx-js-style)" y el comentario previo a X.4 ya no nombra a SheetJS.]
- `tests/instantanea_exportacion.json`, `hojasExportacion` y `Exportador`.

### Puntos [VERIFICAR] de esta fase

1. **[VERIFICAR] Banner "1.2.0-beta".** La primera línea de `dist/xlsx.min.js` dice `xlsx-js-style 1.2.0-beta @ 2022-04-05T01:40:40.843Z`, aunque el paquete es 1.2.0 y su `package.json` también. Se registró en el comentario de procedencia y no se corrigió.
2. **[VERIFICAR] Correcciones de seguridad posteriores a SheetJS 0.18.5.** Son del recuerdo del juez, no comprobadas, y conciernen a la lectura de archivos, que Mtx no hace. [PENDIENTE VERIFICAR]
3. **[VERIFICAR] Excel de escritorio.** Falta abrir un archivo exportado con la librería nueva en Excel de escritorio: lo hace Gerson tras la verificación del juez.
4. **[VERIFICAR] El escritor en un navegador real.** X.48 a X.50 escriben y leen con la misma librería dentro de Node; no se probó todavía la descarga ni la escritura en un navegador real: lo hace el juez.
5. De la lista de la Elaboration, el punto 2 (fuente e integridad de la librería) y el punto 3 (peso real de `index.html`) quedan atendidos con las tablas de esta sección; los demás siguen abiertos.

## Construction II del requisito transversal: formato de las exportaciones a Excel

Objetivo de esta fase: agregar el formato (estilos, anchos y colores) a las exportaciones sin cambiar los valores que se escriben. El commit 1 no agrega ningún estilo: corrige un defecto del Exportador de AE y lo deja vigilado por la instantánea. Las mediciones son de Claude Code, hechas el 2026-12-10 con las herramientas de la sesión.

**Nota sobre el plan de la fase.** El plan de la Construction II pasó de cuatro a cinco commits. El commit 1 (arreglo de AE sin marca y vigilancia en la instantánea) y el commit 2 (capa de estilos de PI) están hechos. El commit 3 corrige los números no finitos, un defecto que ya existía y que el juez reprodujo. El commit 4 aplica los estilos a las otras ocho matrices. El commit 5 reúne las pruebas finales y el registro. El texto de "Fases siguientes" de la Elaboration no se cambió. [HECHO el commit 4, 2026-12-11: los estilos de las otras ocho matrices están aplicados; queda el commit 5.] [CAMBIO en el commit 5, 2026-12-11: el plan pasó de cinco a seis commits; el commit 5 aplica los decimales por columna y el commit 6 reúne las pruebas finales y el registro] [HECHO el commit 6, 2026-12-11: la Construction II del requisito está completa; queda la Transition]

### Commit 1: arreglo de AE sin marca y vigilancia en la instantánea

**El defecto y su corrección.** En `hojasExportacion`, rama AE, la columna Marca de la hoja Resultados se armaba con `v.marca === 'SI' ? 'SÍ' : (v.marca === 'NO' ? 'NO' : '')`. Una variable sin marca (`null`, el estado normal hasta que el usuario elige SÍ o NO) escribía una cadena vacía, y `aoa_to_sheet` la convertía en una celda de texto con valor vacío, que CP-179 y la prueba X.45 rechazan. Ahora la expresión termina en `null`: la celda no existe. Es el único cambio de lógica de `index.html` (línea 1930); el otro es el comentario de la línea 1874, que ahora dice "Exportador (xlsx-js-style 1.2.0, base SheetJS Community Edition 0.18.5, embebida arriba)". Con `null` y no con `undefined`: se comprobó ejecutando contra el script `sheetjs` embebido que `aoa_to_sheet([['a'], ['x', null]])` mide A1:B2 y con `undefined` mide A1:A2, y que `aoa_to_sheet([['a'], [null]])` mide A1:A2 y con `undefined` mide A1. Con `null` el rango se conserva y la celda no existe; con `undefined` el rango podía encogerse.

**Los dos casos nuevos de la instantánea.** Se agregan en una tercera lista del generador (`CASOS_AE_SIN_MARCA`) que se procesa después de los de PI, de modo que los 26 casos anteriores conservan su orden y sus números X.43.1 a X.43.26. Los dos usan las cuatro variables V1 a V4 y la matriz de la prueba X.6, por el camino real (`evaluarMatriz` y `Exportador.exportarXLSX`).

| Prueba | Caso | Marcas | Resultados | Columna G de Resultados |
|---|---|---|---|---|
| X.43.27 | AE, "Sin ninguna marca (cuatro variables, la columna Marca de Resultados sin celdas)" | ninguna | A1:G8, 35 celdas | solo G1 "Marca" |
| X.43.28 | AE, "Marcas mezcladas (SÍ, sin marca, NO, sin marca)" | SÍ, sin marca, NO, sin marca | A1:G8, 37 celdas | G1 "Marca", G2 "SÍ" y G4 "NO" |

Los dos miden A1:E5 en Datos con 21 celdas. Se agrega además la prueba X.51, que para los dos casos, tanto en el JSON como en la regeneración, comprueba el rango A1:G8, que las filas sin marca no tienen celda en la columna G y que las que tienen marca la tienen con el texto "SÍ" o "NO" (y que no sobra ninguna otra celda de la columna G). Los valores esperados de X.51 se repiten a propósito en la prueba y no salen del generador. En el generador se actualizó el comentario de `datosBordeAE`, que decía que el caso de AE sin marca no se incluía en la línea base.

**Rojo antes del verde.** En una copia temporal fuera del repositorio se agregaron los dos casos al generador sin corregir `index.html`, se regeneró el JSON con el código sin arreglar y se corrió la suite: 142 de 146, con cuatro fallas. Mensajes (recortados):

- X.43.27: `AE / Sin ninguna marca (...), hoja Resultados, celda G2: celda de texto con valor vacío (defecto: una celda sin dato no debe existir)`, y lo mismo en G3, G4 y G5.
- X.43.28: la misma falla en las celdas G3 y G5.
- X.45: `... hoja Resultados, celda G2: celda de texto con valor vacío`, y lo mismo en G3, G4 y G5 del primer caso y en G3 y G5 del segundo (seis celdas en total).
- X.49: `... celda G2: se esperaba una celda con dato y salió {"t":"s","v":""} (celda de texto con valor vacío)`, en las cuatro celdas del primer caso.

En esa copia la hoja Resultados medía A1:G8 en los dos casos y las celdas vacías salían como `{"t":"s","v":""}`. Con la corrección, la suite da 147 de 147 (144 más X.43.27, X.43.28 y X.51). La copia se descartó. X.51 no existía en la copia roja, así que la falla de X.51 sin corrección se midió aparte, en la verificación por acción.

**Verificación por acción** (copias temporales fuera del repositorio). (i) Cambiar en el JSON el valor de G2 del caso "Marcas mezcladas" de "SÍ" a "NO" hace fallar X.43.28 (`celda G2: se esperaba {"t":"s","v":"NO"} y salió {"t":"s","v":"SÍ"}`), X.48 y X.51; la suite da 144 de 147. (ii) Revertir la línea 1930 en una copia de `index.html`, con el JSON ya correcto, hace fallar X.43.27, X.43.28, X.49 y X.51 (143 de 147); X.51 nombra las celdas G2 a G5 del primer caso y G3 y G5 del segundo (`se esperaba (sin celda) y salió {"t":"s","v":""}`). X.45 no falla en este caso, y es lo esperado: X.45 lee solo el JSON, que en esta prueba estaba correcto; X.45 falló en el rojo de arriba, donde el JSON se regeneró con el defecto. Las copias se descartaron y el estado del repositorio no cambió.

**Auditoría de solo lectura (tarea F).** Con un script temporal fuera del repositorio (no se confirma) y la semilla fija 20261210, para cada una de las nueve matrices se generaron variantes por el camino real (`evaluarMatriz`, y `evaluarExportacionPI` para PI) hasta tener 30 que llegaran al Exportador, y se buscó en el libro en memoria cualquier celda de tipo "s" con valor vacío (y, de paso, celdas de tipo error o número no finito). Las variantes incluyen nombres en blanco o de solo espacios, textos con `&`, `<` y eñe, marcas de AE ausentes, RADAR con componentes completos, incompletos y vacíos (y algunas calificaciones inválidas), y PI con fichas vacías, sin actividades, sin avances, sin objetivos, sin iniciativas, sin fechas y con valoraciones nulas. Variantes corridas por matriz: 30 en BCG, EFI, EFE, PEYEA, MIE, AE, RADAR y PI, y 36 en MPC (seis quedaron inválidas y no llegan al Exportador); en total 270 llegaron al Exportador. **Hallazgos con la corrección: ninguno.** Dos corridas seguidas dieron la misma salida. Para comprobar que el script sí detecta el defecto, se corrió contra una copia del código de HEAD (sin la corrección): encontró 91 celdas de texto vacías, todas en AE, hoja Resultados, columna G (por ejemplo la variante 0 de AE con la semilla 20261210, celdas G2 a G6), y ninguna en las otras ocho matrices. La auditoría no cubre todos los estados posibles, solo esas variantes.

**Cifras nuevas.**

| Qué | Antes (HEAD) | Después |
|---|---|---|
| Casos de la instantánea | 26 | 28 |
| Celdas del JSON | 4 694 | 4 808 (114 más: 72 de Resultados y 42 de Datos de los dos casos) |
| Tamaño de `tests/instantanea_exportacion.json` | 456 931 bytes | 467 367 bytes |
| SHA-256 del JSON | `364bfa9fee1585c050162601460d6a8ec3c49f85eb3af9061153d827674c14cd` | `47a56ec1cda9540da28558ac7e6eefd02871e25dca2b4d164f955134db06ebe1` |
| Suite `node tests/elaboration1.test.js` | 144 de 144 | 147 de 147 |

Los 26 casos anteriores del JSON son idénticos a los de HEAD (comparación profunda al parsear, en el mismo orden); solo se agregaron los dos nuevos al final. Dos generaciones seguidas del JSON dan el mismo SHA-256. De las pruebas existentes cambió el texto de una sola, el título de X.4, que ahora dice `Exportador: genera las hojas "Datos" y "Resultados" con la librería embebida (xlsx-js-style)`; el comentario de la línea 1661 pasó a "Exportador: se prueba con la copia de la librería de hojas que está embebida en index.html.".

**Lo que no cambió.** El contenido del script `sheetjs` de `index.html` es idéntico al de HEAD (el SHA-256 del contenido entre las etiquetas es `575d383e327c74ae406ccb2d88edb050acdc5dc0fff9929ce3e070ccbf4f200c`, 426 174 bytes). El texto que va hasta la etiqueta de apertura incluida sigue teniendo el SHA-256 `7a03f8b8a3386f817e8dada092ec58cc3784efdcd42374c1a0548c3ac9f5382c`; el que va desde la etiqueta de cierre cambió, de `b07d480aedd6903bf07fe81275d448d6785929de44f5216bb53aadbe4b354195` a `7ccdbd293ae77287671597c165b2f9ca9b3914cfad4570d8a445cc98fb689009`, porque ahí están los dos cambios. No se agregó ningún estilo, ancho ni color, ni se tocó otra rama de `hojasExportacion`, el `Exportador` ni las demás pruebas.

**Revisión adversarial antes de confirmar.** Un subagente con contexto nuevo, al que se le dio el defecto, la corrección, el diff de index.html, los dos casos y la tabla de cobertura, informó que ningún estado de AE alcanzable desde la pantalla deja una celda de texto vacía ni cambia el rango tras la corrección: lo sustentó con la lectura del validador y de nombreVariableAE y con 20 000 estados aleatorios de 1 a 6 variables, de los cuales 16 729 llegaron a "ok" y se exportaron sin celdas de texto vacías, sin valores nulos ni no finitos y con rangos A1 hasta N+1 columnas por N+1 filas en Datos y A1:G(N+4) en Resultados. Es un informe del subagente, no una medición propia de Claude Code; no se corrigió nada a raíz de la revisión. Observó, sin ser defecto de esta corrección, que un nombre de variable hecho solo de un espacio de ancho cero no se recorta con trim y se exporta como texto no vacío.

**Puntos [VERIFICAR] de este commit.**

1. **[VERIFICAR] Excel de escritorio.** No se abrió en Excel un archivo de AE con variables sin marca: que una columna sin celdas se muestre como vacía es lo que se espera de un libro sin esas celdas, no algo comprobado en Excel. Lo hace Gerson tras la verificación del juez.
2. **[VERIFICAR] Alcance de la auditoría.** Son 30 variantes con semilla fija por matriz; no prueba que no exista otro estado alcanzable con una celda de texto vacía.
3. **[VERIFICAR] Fecha de Lima.** `TZ=America/Lima date +%F` en Git Bash imprimió 2026-12-11 (la zona no se aplicó: la salida decía GMT y las 03:42); con PowerShell y la zona "SA Pacific Standard Time" la fecha de Lima es 2026-12-10, la que se usó en los marcadores de este archivo.
4. **[VERIFICAR] Comentarios con "26 casos".** El comentario del bloque X.43 a X.47 de `tests/elaboration1.test.js` sigue diciendo "26 casos" y el encabezado de `tests/instantanea_exportacion.js` habla de la línea base de la Construction I; no se tocaron por estar fuera del alcance de este commit. [RESUELTO en la Construction II, commit 2, 2026-12-10: el comentario del bloque X.43 a X.47 ahora dice "28 casos" y el encabezado de `tests/instantanea_exportacion.js` describe la instantánea actual.]

### Commit 2: capa de estilos de PI

Solo PI recibe estilos. Las otras ocho matrices (BCG, EFI, EFE, MPC, PEYEA, MIE, AE y RADAR) reciben un mapa vacío y se escriben exactamente como antes; sus estilos vienen en el commit siguiente. Mediciones de Claude Code del 2026-12-10.

**Cómo quedó dividido el código** (todo en `index.html`, entre `hojasExportacion` y el objeto `Exportador`, más las funciones de PI de la tarea 1):

| Pieza | Qué hace |
|---|---|
| `apilarBloquesPI` | Sigue devolviendo las filas, y además el arreglo trae la propiedad `bloques`: la descripción de cada bloque apilado (título, fila del título, fila del encabezado, primera y última fila de datos, número de columnas y textos del encabezado, filas desde 1). Una propiedad del arreglo no cambia ni un valor ni una posición. |
| `hojasExportacion` | Solo para PI devuelve además el campo `bloques` con la descripción de las dos hojas (`entrada` para Datos y `salida` para Resultados). Las otras ocho matrices no tienen ese campo. |
| `ESTILOS_EXPORTACION` | Un solo objeto con toda la paleta y las medidas: colores por parte (`casa`, `cronograma`, `seguimiento`, `errores`, cada uno con oscuro y claro), colores de estado, primer lugar, bordes, altura de banda, anchos, formato decimal, columnas centradas, la parte de cada bloque de PI por hoja y título, y dónde están los estados, los totales y el primer lugar. Para el Módulo 5 se agrega una parte nueva en `partes` y sus bloques en la tabla de bloques. |
| `mapaDeEstilos(matriz, hojas)` | Función pura, sin librería ni DOM. Para PI devuelve `{ Datos, Resultados }`; para las otras matrices, `{}`. |
| `mapaHojaPI` | Arma el mapa de una hoja: `celdas` (estilo neutro de cada celda existente por dirección), `columnas` (anchos), `filas` (alturas, por número de fila) y `combinadas` (rangos). |
| `colorDeEstadoPI` | Da el color de un texto de estado, buscándolo en `ETIQUETAS_EXPORTAR_PI`. |
| `estiloParaLibreria` y `aplicarEstilos` | Traducen el mapa de una hoja al formato de la librería embebida (propiedad `s` de cada celda, `z`, `!cols`, `!rows` y `!merges`). Solo escriben en celdas que existen. |
| `Exportador.exportarXLSX` | Arma las hojas, calcula el mapa, lo aplica a cada hoja y después las agrega al libro y lo escribe. |

Un estilo del mapa es un objeto neutro con las claves `relleno`, `texto`, `negrita`, `ajustar`, `vertical`, `horizontal`, `formato` y `bordes` (arriba, abajo, izquierda y derecha, cada uno con `estilo` y `color`).

**Textos de estado y su color (provisional).** Se aplican solo en la hoja Resultados, en la celda Valor de la fila "Estado" del bloque Casa y en las columnas "Estado del rango" (Cronograma por iniciativa), "Estado" (Cronograma por actividad) y "Estado del seguimiento" (Seguimiento). Ningún otro texto recibe color de estado, aunque coincida.

| Color | Relleno y texto | Textos |
|---|---|---|
| Verde | C6EFCE y 006100 | Completa, Válido, Calculado |
| Rojo | FFC7CE y 9C0006 | Inválida, Fecha inicial inválida, Fecha final inválida, Invertido, Excede 365 días, Porcentaje inválido |
| Amarillo | FFEB9C y 9C5700 | Vacía, Sin orden, Sin rango, Incompleta |

Los textos no se escriben dos veces: cada color lista referencias a `ETIQUETAS_EXPORTAR_PI` (por ejemplo `['rango', 'valido']`), de modo que el color sigue a la etiqueta si esta cambia. La columna "Avisos" de Seguimiento no lleva color de estado.

**Rojo previo.** Con la descripción de bloques de la tarea 1 hecha y antes de escribir `mapaDeEstilos` y `aplicarEstilos`, se corrieron las siete pruebas nuevas: 147 de 154. Fallaron X.52 a X.58, las siete con el mensaje "falta la función mapaDeEstilos en index.html" (X.58, "falta la función aplicarEstilos en index.html"), es decir, por la razón correcta y no por un error de las pruebas.

**Pruebas nuevas.** Usan los seis casos de PI de la instantánea y ocho casos extra que arman con el estado y la evaluación reales (trampa con textos iguales a un estado, empate en el primer lugar, textos muy largos, sin actividades, sin iniciativas, sin objetivos, un solo objetivo y una sola iniciativa, y una iniciativa sin descripción). Los valores esperados se escriben en las pruebas, sin leerlos de las constantes de `index.html`, y los bloques se buscan en las filas, sin leerlos de la descripción de bloques (X.52 comprueba que coinciden). Resultado final: 154 de 154.

| Prueba | Qué comprueba |
|---|---|
| X.52 (FE.4) | Los cuatro colores por parte, Errores en rojo, filas de los bloques tomadas de las filas, toda celda existente con estilo y ninguna inexistente con él, también con casos que omiten bloques. |
| X.53 (FE.5) | Cada texto de estado con su color solo en sus columnas: una hoja Resultados armada a mano con los trece textos y varios textos iguales a un estado en otras columnas, y los casos reales, incluida la trampa en Datos y en Resultados. |
| X.54 (FE.6) | Los dos totales de la Casa (etiqueta y valor) y todas las filas con Posición 1, con un caso de empate. |
| X.55 (FE.7) | Formato 0.00 solo en no enteros, con el valor igual al de la instantánea y al del libro. [PRECISADO en la Construction II, commit 6, 2026-12-11: la regla de formato pasó de "solo los no enteros" a "todo el grupo si alguno no es entero", ver el commit 5] |
| X.56 (FE.8) | Anchos entre 10 y 46 (el menor medido llega a 10 y el mayor a 46), una banda combinada por bloque de más de una columna, ninguna combinada de una celda ni solapada, y alturas solo en las filas de título. |
| X.57 (FE.9) | Las columnas N.º y Posición centradas y ninguna otra. |
| X.58 (aplicación) | En el libro que recibe `writeFile`, cada celda lleva el estilo y el formato del mapa, `!cols`, `!rows` y `!merges` coinciden, ninguna otra celda lleva estilo, y los 22 casos de las otras ocho matrices no traen ningún estilo ni esas tres propiedades. |

**Comparaciones de la instantánea (regla H4).** En los casos de PI, las comparaciones de X.43.21 a X.43.26, X.48 y X.50 dejaron de mirar el formato `z` y las propiedades `!` distintas de `!ref`; siguen mirando existencia de celdas, tipo, valor y rango. En los 22 casos de las otras ocho matrices siguen mirando todo y pasan sin cambios. El JSON no se regeneró. Con esos cambios las seis X.43 de PI y X.50 pasaron de fallar (por `!cols`, `!rows`, `!merges` y `z`) a pasar. También se corrigieron los dos comentarios desactualizados ("26 casos" y el encabezado del generador, que ahora lo dice con su aviso sobre `--escribir`).

**Verificación por acción** (copias temporales fuera del repositorio):

| Cambio hecho | Prueba que falla y celda que nombra |
|---|---|
| Color oscuro de la parte Casa de 1F4E79 a 1F4E7A | X.52 (Guía D-PI4, hoja Datos, celda A1, título "Objetivos") y X.54 (hoja Resultados, celda A4, total) |
| Sin la combinada del bloque Escala | X.56 (Guía D-PI4, hoja Datos: se esperaba A19:B19 y no salió) |
| Formato 0.00 en todo número | X.55 (Guía D-PI4, hoja Datos, celda A3, valor 1) |
| El mapa pinta un estado en cualquier columna | X.53 (celdas de la hoja armada a mano y las de la trampa en Datos: B3 "Completa", B4 "Válido", B5 "Calculado") |
| Combinada de una sola celda (también se combinan los bloques de una columna) | X.56 (Guía D-PI4, hoja Datos: sale A25:A25) |

Con cada cambio falló solo lo indicado (X.52 y X.54 en el primero) y el resto pasó. Las copias se descartaron.

**Propiedades sobre muestras.** Con un script temporal fuera del repositorio y la semilla 20261211, se generaron 48 variantes de PI por el camino real (nombres en blanco y de solo espacios, textos iguales a un estado, fichas vacías, sin actividades, sin avances, sin objetivos, sin iniciativas, rangos invertidos, porcentajes inválidos, valoraciones nulas y todas fuertes) y se compararon con el libro que arma `index.html` de HEAD para los mismos datos. Las 48 se exportaron. Hallazgos: ninguno. En las 48: mismos tipo, valor, número de celdas y rango que HEAD; 10 404 celdas con estilo, todas con valor; ninguna celda de texto vacía; formato 0.00 en todo número no entero y solo en ellos; anchos entre 10 y 46; 520 combinadas, ninguna de una celda, ninguna solapada, ninguna que oculte una celda con dato y cada una con su celda inicial; `!cols` con tantos anchos como columnas. Dos corridas seguidas dieron la misma salida.

**Escritura y relectura.** Los seis casos de PI se escribieron con `XLSX.write` (tipos `binary` y `array`) y se releyeron con `XLSX.read` sin error (12 de 12), con el mismo rango en cada hoja. Los 22 casos de las otras ocho matrices siguen coincidiendo con la instantánea con `z` y propiedades `!` incluidos (X.43.1 a X.43.20, X.43.27 y X.43.28, y X.48 a X.50). Se abrió el `.xlsx` de un caso de PI como archivo comprimido y su `styles.xml` trae los colores, los bordes (grueso y fino), el formato de número 2 (que es 0.00), la alineación con texto ajustado y centrada, y su hoja trae las columnas con ancho, las filas de 22 puntos y las celdas combinadas (por ejemplo `A1:F1`).

**Hallazgo de la librería que cambió el código.** La librería antepone FF al color de relleno al escribirlo, pero escribe tal cual el color de la fuente y el de los bordes: con seis dígitos salía `rgb="006100"` y con ocho, `rgb="FF006100"`. El formato del archivo espera ocho dígitos (ARGB), así que `estiloParaLibreria` escribe el relleno con seis y la fuente y los bordes con ocho.

**Decisiones de implementación.** (a) `apilarBloquesPI` devuelve las filas con la propiedad `bloques` y no una estructura nueva, y el caso `'PI'` de `hojasExportacion` no cambió: las pruebas X.40 y X.41 comparan la salida exacta de `apilarBloquesPI` y el texto exacto de ese caso, y no se podían cambiar. (b) Los textos de estado se referencian en `ETIQUETAS_EXPORTAR_PI` y no se repiten: X.41 exige que "Porcentaje inválido" aparezca una vez en el script. (c) El ancho usa la longitud del texto tal como está (un salto de línea cuenta como un carácter), más 3, entre 10 y 46; el ancho de un texto con saltos de línea puede ser mayor que el de su línea más larga. (d) Las filas de título llevan alineación vertical al centro y los datos arriba. (e) El borde de las filas de total conserva el fino BFBFBF en tres lados y el grueso del color oscuro arriba.

**Revisión adversarial antes de confirmar.** Un subagente con contexto nuevo, al que se le dieron D1 a D4 de este archivo, H1 a H3, la función del mapa y la lista de pruebas, informó que ningún caso de PI alcanzable rompe las reglas a a k de la tarea 4 ni las invariantes (pureza, celdas que existen, nada oculto por una combinada, rango y valores intactos). Lo sustentó con un verificador propio sobre D-PI4 y unos 1 800 estados de PI generados al azar (0 fallas y 0 excepciones; en 1 500 de ellos aparecieron los 7 bloques de Datos y los 8 de Resultados y hubo 74 empates en el primer lugar), con casos extremos a mano (30 iniciativas, un objetivo y una iniciativa, tres iniciativas empatadas, textos de 5 000 caracteres y de 900 saltos de línea) y con la ida y vuelta. Es un informe del subagente, no una medición propia de Claude Code; no se cambió nada a raíz de la revisión.

**Hallazgo existente que no se corrige aquí.** El mismo subagente reportó, y se reprodujo, que un valor numérico demasiado largo llega al libro como número infinito: partiendo de la guía D-PI4, con `objetivos[0].importancia` igual a 400 nueves, `aNumero` devuelve `Infinity`, `hojasExportacionPI` lo escribe y la celda C3 de la hoja Datos sale con `v` igual a `Infinity` (la hoja Resultados no trae ninguna celda no finita). No lo causa esta fase: `hojasExportacionPI` no cambió y el campo no tiene longitud máxima. La capa de estilos solo le pone el formato 0.00 y mide su ancho como "Infinity" (8 caracteres). [VERIFICAR] qué hace Excel con un archivo que trae `Infinity` como valor numérico; el generador de la instantánea rechaza celdas no finitas, pero ningún caso las produce. Propuesta: tratarlo en un commit aparte, que escriba el texto en lugar del número cuando el valor no sea finito. [RESUELTO en la Construction II, commit 3, 2026-12-10: los tecleados no finitos se escriben como texto en Datos y un guardián final deja el texto "Infinity", "-Infinity" o "NaN" en cualquier celda no finita; ver el commit 3 más abajo.]

**Lo que no cambió.** El contenido del script `sheetjs` (SHA-256 `575d383e327c74ae406ccb2d88edb050acdc5dc0fff9929ce3e070ccbf4f200c`); ningún valor, posición de celda ni rango de ningún caso (lo comprueban la instantánea y la comparación con HEAD de arriba); las otras ocho matrices (sin estilos, sin anchos, sin combinadas); `tests/instantanea_exportacion.json` (SHA-256 `47a56ec1cda9540da28558ac7e6eefd02871e25dca2b4d164f955134db06ebe1`, 28 casos); las pruebas existentes salvo las comparaciones de la regla H4 y los dos comentarios. No hay paneles inmovilizados.

**Cifras.**

| Qué | Antes (3d6c4f0) | Después |
|---|---|---|
| Suite `node tests/elaboration1.test.js` | 147 de 147 | 154 de 154 |
| Tamaño de `index.html` | 663 711 bytes | 677 604 bytes (más 13 893 bytes frente a 663 711, un 2,1 %) |
| SHA-256 de `index.html` | `b1cf5bccfd47f48194956293af7751a10569d76f26380d5eaf2e4da41a3f5685` | `961e221444f0630c48a9336036204efb8459107f96a1926e9894f8ef8b7c4e25` |

**Puntos [VERIFICAR] de este commit.**

1. **[VERIFICAR] Colores y medidas provisionales.** Son los de D4 y las propuestas del juez para los textos de estado; falta la aprobación de Gerson tras ver los archivos.
2. **[VERIFICAR] Bordes solo en celdas con dato.** Una celda sin valor no existe y no se pinta: en un bloque, una celda vacía de una fila de datos queda sin borde ni relleno, y en las filas de Errores y de primer lugar el relleno no cubre las celdas sin dato.
3. **[VERIFICAR] Altura de las filas con texto ajustado.** Solo se fija la de las filas de título (22 puntos); la de las demás la calcula Excel al abrir el archivo, y no se probó que lo haga bien.
4. **[VERIFICAR] Combinada de una celda.** Es un recuerdo del juez, no comprobado en Excel, que una combinada de una sola celda puede hacer que Excel pida reparar el archivo; por eso nunca se genera, y X.56 lo vigila.
5. **[VERIFICAR] Columna Avisos sin color.** La columna "Avisos" de Seguimiento no lleva color de estado; es una propuesta del juez.
6. **[VERIFICAR] Excel de escritorio.** No se abrió ningún archivo en Excel. Solo se comprobó que la librería escribe y relee los libros, y el contenido de `styles.xml` y de la hoja de un caso.
7. **[VERIFICAR] Textos de estado de D4.** D4 nombraba "Inválido" entre los textos en rojo, y el Exportador de PI no escribe ese texto (escribe "Inválida" y los demás de la tabla); la lista de arriba es la que sale de `ETIQUETAS_EXPORTAR_PI` y de la propuesta del juez.
8. **[VERIFICAR] El JSON de la instantánea no tiene los formatos ni las propiedades de hoja de PI.** Quien regenere el JSON con `--escribir` los guardará en los seis casos de PI; el aviso está en el encabezado del generador.

### Commit 3: números no finitos

Corrige un defecto que ya existía, que el juez reprodujo y que el commit 2 dejó registrado como hallazgo: el Exportador podía escribir `Infinity`, `-Infinity` o `NaN` en una celda numérica. No cambia ninguna pantalla, ningún cálculo, la instantánea, los estilos de PI ni el script de la librería. Las mediciones son de Claude Code, del 2026-12-10, con un script temporal fuera del repositorio sobre 478b42a (copia de `git archive`) y sobre el árbol de trabajo.

**Qué se reprodujo de los hechos del juez**

| Hecho | Resultado de la reproducción |
|---|---|
| H1. `aNumero` convierte con `Number()` cualquier cadena de dígitos | Se reproduce, con un matiz. Medido: 1 seguido de 307 ceros (308 dígitos) da 1e+307; 1 seguido de 308 ceros (309 dígitos, 1e308) da 1e+308, finito; 1 seguido de 309 ceros (310 dígitos) da Infinity; 2 seguido de 308 ceros (309 dígitos) da Infinity; 401 dígitos da Infinity. El límite lo marca el valor (cerca de 1.797693e308) y no la cantidad de dígitos: el enunciado de H1 decía a la vez que 309 dígitos dan Infinity y que 1e308, de 309 dígitos, es finito. |
| H2. Dos lugares escriben ese Infinity como número | Se reproduce: la función local `numero` de `hojasExportacionPI` (celda C3 de Datos con una importancia de 401 dígitos) y la rama RADAR de `hojasExportacion` (celda E2 de Datos con una calificación de 401 dígitos). |
| H3. `redondear` desborda con entradas finitas | Se reproduce: `redondear(2e307, 6)` da Infinity, `redondear(1.79e302, 6)` da 1.79e+302 y `redondear(1.8e302, 6)` da Infinity; el umbral medido queda entre 1.79e302 y 1.8e302. No se corrige. |
| H4. Celdas no finitas por caso | Se reproducen las diez filas. PI con 401 dígitos en la importancia: Datos C3. PI con importancia 1e308 en el objetivo 1: Resultados B4, C9, F16 y F17. PI con las tres importancias en 1e308: B4, C9, C10, C11, F15, F16 y F17. PI con la escala en 1e308: diez celdas de Resultados (B5, C15, E15, F15, C16, E16, F16, C17, E17 y F17). PI con porcentajes de avance en 1e308: G40, G41 y G42 dan Infinity y H40, H41 y H42 dan -Infinity. PI con esos porcentajes en 401 dígitos: Datos F38, F39 y F40 y Resultados F40, F41 y F42. PI con duración de 401 dígitos: Datos F31. BCG con dos divisiones de ingresos 1e307: Resultados B5. RADAR con 401 dígitos: Datos E2. Sin celdas no finitas: PI base, PI con duración 1e308 y BCG con ingresos 100. Todas con tipo n. |
| H5. Las demás matrices no llegan al Exportador con entradas no finitas | Se reproduce. Con 401 dígitos en cada campo numérico, una a una, la evaluación da el estado `invalida` y la matriz no llega al Exportador: EFI (12 campos: peso y clasificación de seis factores), EFE (12), MPC (12: cuatro pesos y ocho clasificaciones), PEYEA (8 valores), MIE (24 campos de sus dos tablas) y AE (12 celdas de la matriz). Lo que no se midió: si algún cálculo de esas matrices puede desbordar con entradas válidas. |
| H6. La instantánea no tiene celdas no finitas | Se confirma: los 28 casos siguen coincidiendo y el JSON no cambió. |
| H7. Un `.map` pierde la propiedad `bloques` | Se confirma con la mutación (e) de más abajo: con `.map` la exportación de PI falla con "Cannot read properties of undefined (reading 'forEach')". |
| H8. Reacción de Excel de escritorio a `<v>Infinity</v>` | No medida. [VERIFICAR] |

Una corrección a H4: con 401 dígitos en los porcentajes de avance, las celdas F40, F41 y F42 de Resultados valían Infinity, y con este commit llevan el texto tecleado (no "Infinity"), porque la columna "% ejecutado" de Resultados sale de la misma función `numero` que Datos. La primera corrida verde (157 de 159) lo mostró: la expectativa de X.59 estaba mal escrita y se corrigió; no era un defecto del arreglo.

**Decisiones**

- **D1. Valores tecleados.** `numero` de `hojasExportacionPI` y la rama RADAR de `hojasExportacion` escriben un número solo si el número convertido es finito (`Number.isFinite`); en cualquier otro caso escriben el texto tecleado, como ya hacían con "abc". Datos conserva lo escrito. Las demás matrices no cambian.
- **D2. Guardián final.** La función `sanearNoFinitos(filas)` recorre cada fila y reemplaza, en sitio, todo valor de tipo number que no sea finito por su texto (`String(valor)`: "Infinity", "-Infinity" o "NaN"). Se llama sobre `entrada` y sobre `salida` al final de `hojasExportacion`, antes del `return`, para las nueve matrices; por eso corre antes de que `exportarXLSX` calcule el mapa de estilos. No toca números finitos (el 0 y los negativos incluidos), textos, null, booleanos ni las propiedades del arreglo (la propiedad `bloques` de PI), y devuelve el mismo arreglo. No usa `.map`. Las filas de las nueve matrices se arman nuevas dentro de `hojasExportacion` (se leyó el código), y X.61 comprueba que `datos` y `resultado` quedan iguales a una copia hecha antes.
- **D3. Texto de reemplazo.** No se traduce ni se explica: "Infinity", no "Infinito". Es la salida más simple y predecible.
- **D4. Pantallas y cálculos.** No se cambió ninguna. Observación: la evaluación de PI da `casa.estado` igual a `invalida` con la importancia de 401 dígitos y `ok` con 1e308. Cómo se ve en pantalla no se observó, porque no se abrió el navegador.
- **D5.** Ninguno de los 28 casos de la instantánea cambia, ni sus formatos, ni los estilos de PI.

**Cambios en `index.html`** (cuatro lugares, nada más): la función nueva `sanearNoFinitos` (antes de `hojasExportacion`), la rama RADAR de `hojasExportacion` (comentario y condición), las dos llamadas al guardián al final de `hojasExportacion`, y la función local `numero` de `hojasExportacionPI`. `tests/instantanea_exportacion.js` solo agrega `sanearNoFinitos` a la lista que `cargarEntorno` expone a las pruebas (con guarda, para que sin la función la suite falle en una prueba y no en todas).

**Pruebas nuevas.** Usan el estado y la evaluación reales y escriben los valores esperados a mano, sin leerlos de `index.html`.

| Prueba | Qué comprueba |
|---|---|
| X.59 (FE.10) | PI con importancia, duración y porcentajes de avance de 401 dígitos: en Datos cada celda es la cadena tecleada (largo 401, tipo s) y ninguna celda del libro es un número no finito ni de error; una importancia de 308 dígitos sigue siendo el número 1e307. |
| X.60 (FE.11) | RADAR con una calificación de 401 dígitos y estado ok: Datos E2 es el texto tecleado y las otras 55 calificaciones y las demás celdas de Datos quedan iguales. |
| X.61 (FE.12) | Directa: filas a mano con Infinity, -Infinity, NaN, 1.5, 0, -2, vacío, null, "abc", true y "Infinity" como texto; solo cambian los tres primeros; mismo arreglo, mismas filas y propiedad `bloques` intacta; los finitos muy grandes quedan como números. Por el camino real: PI con las tres importancias, la escala y los porcentajes en 1e308 (con "-Infinity" en % restante) y BCG con ingresos 1e307; ninguna celda no finita y `datos` y `resultado` iguales a la copia previa. [ACTUALIZADO en la Construction II, commit 7, 2026-12-11: el hueco lo cierra la prueba X.79; la suite pasa a 175] |
| X.62 (FE.13) | Los libros de X.59 a X.61 se escriben con `XLSX.write` (binary) y se releen: las celdas de texto vuelven con tipo s y su texto, ninguna celda de tipo e y el mismo rango de cada hoja. |
| X.63 (FE.14) | Barrido con semilla 20261212: hasta 150 variantes de PI y hasta 150 de BCG (se exportan las que la validación deja pasar; la prueba exige al menos 150 exportadas en total) con valores normales, de 308, 309 y 401 dígitos, negativos, decimales con coma y textos. Ninguna celda no finita ni de error ni de texto vacío; en PI toda celda lleva estilo y ninguna combinada es de una celda ni se solapa. |

**Rojo previo.** Con las pruebas escritas y sin tocar `index.html`, la suite dio 154 de 159. Fallaron X.59 a X.63 y las 154 anteriores pasaron. Mensajes: X.59, "hoja Datos, celda C3: se esperaba el texto tecleado de 401 caracteres (tipo s) y salió el valor Infinity (tipo n)"; X.60, lo mismo en la celda E2; X.61, "falta la función sanearNoFinitos en index.html" y las celdas de Resultados con "se esperaba el texto "Infinity" (tipo s) y salió el valor Infinity (tipo n)"; X.62, las mismas celdas ya releídas; X.63, "PI, variante 1, hoja Datos, celda C3: es un número no finito (Infinity, tipo n)" y 427 diferencias más. Después del arreglo y de corregir la expectativa de F40 a F42 en X.59, la suite da 159 de 159 en tres corridas seguidas.

**Verificación por acción** (copias temporales fuera del repositorio; en cada una fallan solo las pruebas que corresponden):

| Cambio hecho | Pruebas que fallan y qué nombran |
|---|---|
| (a) PI vuelve a escribir Infinity como número | X.59 y X.62: Datos C3, se esperaba el texto tecleado de 401 caracteres y salió el texto "Infinity" (el guardián lo atrapa, pero ya no es lo tecleado) |
| (b) RADAR vuelve a escribir Infinity como número | X.60 y X.62: Datos E2, con el mismo mensaje |
| (c) Se quita la llamada al guardián | X.59, X.61, X.62 y X.63: Resultados B4 con el valor Infinity de tipo n; X.63, variante 3, Resultados G42 |
| (d) El guardián convierte también números finitos mayores que 1e15 | X.59, X.61 y X.62: Datos C3 sale como el texto "1e+307" en lugar del número; X.61, los finitos grandes salieron como texto |
| (e) El guardián crea arreglos nuevos con `.map` y se usa lo que devuelve | 46 pruebas fallan (113 de 159): X.40 a X.42, las 28 de X.43 y X.48 a X.63 salvo X.60, con "Cannot read properties of undefined (reading 'forEach')": se pierde `bloques` y la exportación de PI se rompe, y la instantánea entera no se puede regenerar |
| (e2) Variante de (e) que conserva `bloques` pero devuelve arreglos nuevos | Solo X.61: "sanearNoFinitos debía devolver el mismo arreglo de filas y devolvió otro objeto" |

**Revisión de propiedades.** Semilla 20270101, 100 variantes por matriz de las nueve (900 en total), con valores extremos (308, 309 y 401 dígitos, negativos, decimales con coma, textos y vacíos) mezclados en 0 a 3 campos numéricos de PI y en 0 a 2 de cada una de las otras, por el camino real. Cada libro se comparó con el que arma 478b42a para los mismos datos (celda por celda: tipo, valor, formato, estilo, rango, anchos, alturas, combinadas y nombre de archivo). Llegaron al Exportador 517 variantes; las 383 restantes las rechaza la validación, igual que antes. Resultado:

| Matriz | Exportadas | Sin no finitas en 478b42a (idénticas ahora) | Con no finitas en 478b42a | Celdas que pasaron de número a texto |
|---|---|---|---|---|
| BCG | 72 | 67 de 67 | 5 | 5 |
| EFI | 40 | 40 de 40 | 0 | 0 |
| EFE | 38 | 38 de 38 | 0 | 0 |
| MPC | 39 | 39 de 39 | 0 | 0 |
| PEYEA | 39 | 39 de 39 | 0 | 0 |
| MIE | 35 | 35 de 35 | 0 | 0 |
| AE | 54 | 54 de 54 | 0 | 0 |
| RADAR | 100 | 82 de 82 | 18 | 18 |
| PI | 100 | 78 de 78 | 22 | 126 |
| Total | 517 | 472 de 472 | 45 | 149 |

Diferencias inesperadas: 0. En las 45 variantes con celdas no finitas, la única diferencia es que esas 149 celdas pasaron de número no finito a texto (el texto tecleado o "Infinity", "-Infinity", "NaN"), el rango no cambió en ninguna hoja de ninguna variante, y en las hojas donde no cambió ninguna celda tampoco cambiaron anchos, alturas ni combinadas.

**Cifras.**

| Qué | Antes (478b42a) | Después |
|---|---|---|
| Suite `node tests/elaboration1.test.js` | 154 de 154 | 159 de 159 |
| Tamaño de `index.html` | 677 604 bytes | 679 138 bytes (más 1 534 bytes) |
| SHA-256 de `index.html` | `961e221444f0630c48a9336036204efb8459107f96a1926e9894f8ef8b7c4e25` | `fbaaa3aa528168d466fe004b4d16ab974def8564f3fc3658cd5cc3eb2038fe15` |
| SHA-256 de `tests/instantanea_exportacion.json` | `47a56ec1cda9540da28558ac7e6eefd02871e25dca2b4d164f955134db06ebe1` | el mismo (28 casos, no se regeneró) |
| SHA-256 del contenido del script `sheetjs` | `575d383e327c74ae406ccb2d88edb050acdc5dc0fff9929ce3e070ccbf4f200c` | el mismo |

**Lo que no cambió.** El script de la librería, `MotorCalculo`, `Validador`, `redondear`, `aNumero`, las pantallas, el JSON de la instantánea (el comando `--tabla` de la instantánea se corrió dos veces con la misma salida, y no se usó `--escribir`), los estilos de PI y las otras ocho matrices.

**Puntos [VERIFICAR] de este commit.**

1. **[VERIFICAR] Excel de escritorio.** Cómo reacciona a `<v>Infinity</v>` no se midió y ya no se escribe. Tampoco se probó en Excel un libro con una celda de texto de 401 caracteres ni con los textos "Infinity" y "-Infinity". No se abrió ningún archivo en Excel.
2. **[VERIFICAR] Redacción del texto de reemplazo (D3).** Queda "Infinity", "-Infinity" y "NaN"; la redacción que prefiera la persona está por decidir.
3. **[VERIFICAR] `redondear` desborda.** Con valores desde unos 1.8e302 `redondear(valor, 6)` da Infinity (medido entre 1.79e302 y 1.8e302). No se corrigió, por estar fuera del alcance; los cálculos de Resultados siguen dando Infinity en esos casos y ahora el libro lo escribe como texto.
4. **[VERIFICAR] Las demás matrices con cálculos que desborden.** Por el camino real solo se probaron PI y BCG con entradas finitas que desbordan. Las otras matrices solo se barrieron con entradas que la validación deja pasar (sin celdas no finitas en ninguna). Que ningún cálculo de EFI, EFE, MPC, PEYEA, MIE o AE pueda desbordar con entradas válidas es una lectura, no una medición.
5. **[VERIFICAR] Pantalla.** No se observó cómo muestra la aplicación estos valores; solo se midió el estado de la evaluación de PI (D4).
6. **[VERIFICAR] La lista de H1.** El enunciado del juez sobre los 309 dígitos se contradice; la medición de arriba es la que vale, y queda por confirmar que el juez la acepta.

**Observaciones del juez sobre este commit que se registraron después.** [AGREGADO en la Construction II, commit 6, 2026-12-11: el juez midió 61 columnas de PI con otro ancho en 150 variantes entre 478b42a y 536126f (el script no se guardó): un texto tecleado de 401 dígitos ahora reemplaza al Infinity y ensancha esa columna de 10 hasta el tope de 46. Claude Code lo repitió con variantes propias (semilla 20270611, 100 con un texto de 401 dígitos en un campo numérico y 50 sin él) y midió 145 columnas con otro ancho en 150 variantes, 99 libros con algún cambio y ninguno sin el texto largo; el orden de magnitud coincide y la cifra difiere porque la composición de las variantes no es la misma.] [AGREGADO en la Construction II, commit 6, 2026-12-11: el juez consideró un mutante equivalente, con [VERIFICAR], quitar la llamada `sanearNoFinitos(entrada)`, porque ninguna fila de entrada podía traer un no finito después de D1. Claude Code lo midió y no lo es: en 15 de 350 variantes exportadas de las nueve matrices, todas de BCG, una fila de entrada trae un número no finito (por ejemplo, `participacionRelativa` de un 1 seguido de 400 ceros) y sin la llamada la celda D2 de Datos sale como número infinito; la suite sigue en 173 de 173 sin la llamada, así que es un hueco de las pruebas, no un equivalente. No se corrige (queda para una decisión del juez y de Gerson); ver el commit 6.] [ACTUALIZADO en la Construction II, commit 7, 2026-12-11: el hueco lo cierra la prueba X.79; la suite pasa a 175]

### Commit 4: estilos de las otras ocho matrices

Aplica la capa de estilos a BCG, EFI, EFE, MPC, PEYEA, MIE, AE y RADAR. No cambia ningún valor, tipo, posición ni rango de ninguna celda de ninguna matriz: solo agrega estilo, formato de número, anchos de columna y la descripción de tablas que lo hace posible. No cambia ninguna pantalla, ningún cálculo, la instantánea, el script de la librería ni los libros de PI. Las mediciones son de Claude Code, hechas el 2026-12-11 con las herramientas de la sesión; Excel de escritorio no se abrió.

**Qué se reprodujo de los hechos del juez**

| Hecho | Resultado de la reproducción |
|---|---|
| H1. Estructura de las tablas | Se reproduce en los 22 casos de la instantánea que no son de PI. No hay filas de título: la primera fila de cada tabla es su encabezado y las filas en blanco no tienen celdas. BCG: Datos A1:E(k+1); Resultados A1:D8 con k igual a 4, fila 6 en blanco y las filas "Total ingresos" y "Total utilidades" en 7 y 8. EFI y EFE con seis factores: Resultados A1:E11, fila 8 en blanco, filas 9 (Suma de pesos), 10 (Total) y 11 (Diagnóstico). MPC con cuatro factores y tres empresas: Resultados A1:E11, fila 6 "Total", fila 7 en blanco, encabezado del ranking en la fila 8 y ranking en 9 a 11. PEYEA: Resultados siempre A1:B9, fila 6 en blanco, filas 7 a 9 (X, Y y Cuadrante). MIE: Datos A1:B3 y Resultados A1:B5 sin fila en blanco (Celda y Zona en 4 y 5). AE con cuatro variables: Datos A1:E5, Resultados A1:G8, fila 6 en blanco, Corte Y y Corte X en 7 y 8; con 27 variables Datos A1:AB28 y Resultados A1:G31. RADAR: Datos A1:E57 y Resultados A1:E15 sin filas en blanco. |
| H2. Estados de RADAR | Se reproduce: la columna Estado de Resultados trae "Completo", "Incompleto", "Vacío" e "Inválido"; el cálculo los entrega como `'completo'`, `'incompleto'`, `'vacío'` e `'inválido'` y `hojasExportacion` los capitaliza. |
| H3. Los textos tecleados viven en los nombres | Se confirma leyendo el código y con las pruebas de trampa de más abajo: los nombres de divisiones, factores, empresas, variables y componentes son texto libre y pueden valer "Completo", "Total", "Corte Y" o "Posición". Por eso ningún estilo se decide por el texto de una celda. |
| H4. La clase `.diagnostico` de la pantalla | Se confirma: existe `.diagnostico { font-weight: 600; }` en el CSS; no se usó para decidir las líneas de resumen (D4), que se deciden por posición. |
| H5. `mapaDeEstilos`, `mapaHojaPI`, `estiloParaLibreria` y `aplicarEstilos` | Se confirma leyendo el código: antes de este commit `mapaDeEstilos` devolvía `{}` salvo en PI, y `aplicarEstilos` solo escribe `s` y `z` en celdas que existen. Su contrato no cambió. |
| H6. Celdas sin valor no se pintan | Se reproduce: la diagonal de Datos de AE (B2, C3, D4 y E5 no existen), las calificaciones vacías de RADAR (22, 39 y 36 filas de Datos sin celda de calificación en los tres casos que traen vacíos, y 8, 11 y 12 filas de Resultados sin Puntaje) y el Puntaje no calculado no tienen celda y quedan sin pintar. La Marca vacía de AE no tiene celda por el arreglo del commit 1, que vigila X.45; en la guía X.6 las cuatro marcas están elegidas, así que ese hueco no se reprodujo aparte (los casos de trampa y de barrido de este commit sí traen marcas vacías y no producen ninguna celda de texto vacío). |
| H7 y H8 | No medibles aquí: el aspecto en Excel de escritorio y la línea base. La línea base se confirmó: suite 159 de 159, `index.html` de 679 138 bytes con el SHA-256 de abajo y `VUP.md` de 880 279 bytes. [VERIFICAR] |

**Decisiones.** D2, D3, D4 y D5 (colores y detalles de formato, la lista de líneas de resumen y el uso de los colores de estado de PI para RADAR) son decisiones del juez que no se consultaron con Gerson. [VERIFICAR]

- **D1. Descripción de tablas.** Las filas de entrada y de salida de las nueve matrices llevan la propiedad `bloques` y `hojasExportacion` la devuelve también aparte para las nueve. La descripción de cada tabla (fila de encabezado, primera y última fila, número de columnas y, según el caso, filas de resumen, parte de color del encabezado, columnas centradas, columna de primer lugar y columna de estado con el estado del cálculo de cada fila) se arma donde se arman las filas, con las cantidades reales (divisiones, factores, empresas, variables, componentes) y nunca buscando textos en las celdas. En RADAR cada fila de la tabla lleva el estado del cálculo, no el texto de la celda.
- **D2. Encabezados.** Relleno azul oscuro 1F4E79 (el de PI), texto blanco, negrita, ajustado, centrado en vertical y bordes finos BFBFBF. El encabezado del ranking de MPC va en verde 548235. Sin altura de fila fija.
- **D3. Cuerpo.** Texto ajustado, arriba y bordes finos. Los números no enteros llevan el formato 0.00 y conservan su valor completo; los enteros no llevan formato. [PRECISADO en la Construction II, commit 5, 2026-12-11: la regla de formato pasó de "solo los no enteros" a "todo el grupo si alguno no es entero"; ver el commit 5]
- **D4. Líneas de resumen.** BCG: las dos líneas Total de Resultados. EFI y EFE: Suma de pesos, Total y Diagnóstico. MPC: la fila Total de la primera tabla. PEYEA: X, Y y Cuadrante. MIE: Celda y Zona. AE: Corte Y y Corte X. RADAR: ninguna. Negrita, relleno azul claro DDEBF7, borde superior grueso 1F4E79 y bordes finos; se aplican a las celdas existentes de esa fila.
- **D5. Color de estado.** Solo en la columna Estado de Resultados de RADAR, solo en filas de la tabla: Completo verde, Incompleto y Vacío amarillo, Inválido rojo, con los colores de `ESTILOS_EXPORTACION.estados` (los de PI); no se repitió ningún código de color fuera de ese objeto. Ninguna otra celda de ninguna matriz lleva color de estado aunque su texto coincida.
- **D6. Primer lugar.** En el ranking de MPC, toda fila cuya posición vale 1 lleva el relleno FFE699, el texto 7F6000 y negrita (en un empate, todas). Nada más lo lleva. La condición reutiliza el valor 1 de `primerLugarPI`.
- **D7. Alineación.** Solo la columna Posición del ranking de MPC (encabezado y datos) va centrada, decidido por la descripción de la tabla y no por el texto del encabezado.
- **D8. Anchos.** La misma regla de PI: entre 10 y 46, el texto visible más largo más 3 (los no enteros se miden con dos decimales). Sin `!rows` y sin `!merges`. Las celdas sin dato siguen sin existir. [PRECISADO en la Construction II, commit 6, 2026-12-11: la regla de formato pasó de "solo los no enteros" a "todo el grupo si alguno no es entero", ver el commit 5]
- **D9. PI.** Los libros de PI son idénticos a los de 536126f en todo. En las otras ocho solo se agregan `s`, `z` y `!cols`.
- **D10. Pruebas existentes que se aflojaron (y nada más).** En `tests/elaboration1.test.js`, `comparableDe` y `diferenciasDeCaso` miran solo existencia de celdas, tipo, valor y rango en las nueve matrices (la regla H4 del commit 2 se extiende a todas), se quitó de X.50 la comparación de propiedades con signo de exclamación fuera de PI, y de X.58 se quitó la cláusula "las otras ocho matrices no llevan ningún estilo" del título y su comprobación; se actualizaron los comentarios. En `index.html` se actualizó el comentario que decía "por ahora solo PI".

**Cambios en `index.html`** (nada más): el comentario y la constante `estadosRADAR` de `ESTILOS_EXPORTACION`, dos ayudantes pequeños nuevos (`bordesFinosExportacion` y `anchoDeColumnaExportacion`, que `mapaHojaPI` ahora también usa sin cambiar lo que produce), la función nueva `mapaHojaTablas`, `mapaDeEstilos` (que elige entre `mapaHojaPI` y `mapaHojaTablas`) y `hojasExportacion` (la descripción de tablas de cada rama y el `return` que devuelve `bloques` siempre). El texto de `case 'PI'`, `aplicarEstilos`, `estiloParaLibreria`, `sanearNoFinitos`, el script `sheetjs`, `MotorCalculo`, `Validador`, `redondear`, `aNumero` y las pantallas no cambiaron.

**Pruebas nuevas.** Escriben los valores esperados a mano, a partir de las cantidades y del cálculo (por ejemplo `resultado.ranking[i].posicion` y el estado de cada componente de RADAR) y no de `ESTILOS_EXPORTACION` ni de la función bajo prueba; usan el estado y la evaluación reales, los 22 casos de la instantánea que no son de PI y casos de trampa armados con `evaluarMatriz`.

| Prueba | Qué comprueba |
|---|---|
| X.64 (FE.4) | El mapa es puro (no modifica las hojas ni sus bloques; el código no nombra la librería, `document` ni `window`); toda celda existente tiene estilo y ninguna inexistente lo tiene; encabezados 1F4E79 con texto blanco y negrita (548235 en el ranking de MPC); cuerpo con bordes finos y sin relleno salvo D4, D5 y D6; `hojas.bloques` presente en las ocho. |
| X.65 (FE.5) | Colores de estado de RADAR C6EFCE y 006100, FFEB9C y 9C5700, FFC7CE y 9C0006 solo en la columna Estado; trampas: una división de BCG llamada "Completo", un factor de EFI llamado "Inválido", una empresa de MPC llamada "Vacío" y una variable de AE llamada "Incompleto" no reciben color; Diagnóstico, Cuadrante, Zona, Marca y Tipo tampoco. |
| X.66 (FE.6) | Las líneas de resumen de D4, por dirección, en negrita con DDEBF7 y borde superior grueso 1F4E79, y solo ellas; nada más en negrita salvo encabezados y primer lugar; primer lugar de MPC (con un caso de empate) FFE699, 7F6000 y negrita; trampas: división llamada "Total ingresos", factor de EFI "Diagnóstico", factor de MPC "Total", factor de PEYEA "Cuadrante", variable de AE "Corte Y" y el peso 1 de la fila Total de MPC. |
| X.67 (FE.7) | Formato 0.00 solo en números no enteros; ningún entero ni texto lo lleva; el valor de la celda es el de la fila, sin redondeo. [PRECISADO en la Construction II, commit 6, 2026-12-11: la regla de formato pasó de "solo los no enteros" a "todo el grupo si alguno no es entero", ver el commit 5] |
| X.68 (FE.8) | `!cols` según la regla con una función propia de largo visible, entre 10 y 46 (una variable de AE de 60 caracteres da 46 en la columna A de Resultados); sin `!merges` y sin `!rows`. |
| X.69 (FE.9) | Solo la columna Posición del ranking de MPC va centrada (16 celdas en los casos de MPC); trampa con empresas llamadas "Posición" y "N.º" en Datos: no se centran. |
| X.70 (aplicación) | El libro de la librería lleva el estilo, el formato y `!cols` del mapa y nada más; PI conserva X.58; escrito con `XLSX.write` y releído conserva rango, valores y tipos. |
| X.71 (FE.15) | Barrido con semilla 20261220: 70 variantes por matriz de las ocho, al menos 200 libros exportados por el camino real (`Exportador.exportarXLSX` con `writeFile` capturado), valores normales y de borde y nombres iguales a etiquetas y estados; todas las reglas por posición. |

**Rojo previo.** Con las pruebas escritas y sin tocar `index.html` la suite dio 159 de 167: fallaron X.64 a X.71 y las 159 anteriores pasaron (incluidas las cambiadas por D10, que solo aflojan la comparación). Mensajes, con matriz, caso, hoja y celda: X.64, "BCG / Guía 1.1, hoja Datos: el mapa de estilos no trae la hoja" (y lo mismo para cada caso y hoja que recorre; la prueba muestra doce y cuenta el resto); X.65, la misma falta y "debían comprobarse celdas de estado de RADAR de los cuatro estados y se comprobaron 0"; X.66, la misma falta y "falta el caso o su mapa" para los ocho casos de la guía; X.67, "debían comprobarse al menos 100 celdas con decimales y se comprobaron 0"; X.68 y X.69, la misma falta (X.69 también "debían centrarse 16 celdas y se centraron 0"); X.70 y X.71, "hoja Datos, celda A1 (encabezado): se esperaba el estilo" con el JSON del estilo esperado.

**Verificación por acción** (copias temporales fuera del repositorio, con `VUP.md` y `tests` copiados; en cada una fallan solo pruebas que corresponden; ninguna mutación pasó sin que fallara algo):

| Cambio hecho | Pruebas que fallan y qué nombran |
|---|---|
| (a) El relleno de los encabezados de las ocho pasa a 1F4E7A | X.64, X.70 y X.71: BCG, hoja Datos, celda A1 (encabezado), se esperaba 1F4E79 |
| (b) El encabezado del ranking de MPC va en azul | X.64, X.70 y X.71: MPC, hoja Resultados, celda A8 (encabezado), se esperaba 548235 |
| (c) Las líneas de resumen se detectan por el texto de la etiqueta (y no por la posición) | X.64, X.66, X.70 y X.71: MIE, hoja Datos, celda A2 (valor "Total EFI"), está en negrita y no es encabezado, resumen ni primer lugar |
| (d) El color de estado se aplica a todo texto Completo o Inválido de cualquier columna | X.64, X.65, X.70 y X.71: BCG con la división "Completo", hoja Datos, celda A2, lleva color de estado y no es la columna Estado de RADAR |
| (e) Se centra toda columna cuyo encabezado diga Posición o N.º | X.64, X.69, X.70 y X.71: MPC de trampa, hoja Datos, celda D1 (valor "Posición"), no debía llevar alineación horizontal |
| (f) Los encabezados llevan 22 puntos de altura | X.68, X.70 y X.71: BCG, hoja Datos, "no debía fijar alturas de fila y fija {1:22}" |
| (g) El formato 0.00 se aplica también a los enteros | X.64, X.66, X.67, X.70 y X.71: BCG, hoja Datos, celda B2 (valor 500), no debía llevar formato y lleva "0.00" |
| (h) La diagonal de AE se escribe como texto vacío para pintarla | X.6, X.43.14, X.43.15, X.43.16, X.43.27, X.43.28, X.49, X.70 y X.71: AE, hoja Datos, celda B2, se esperaba (sin celda) y salió un texto vacío |
| (i) `mapaDeEstilos` modifica la propiedad `bloques` de las hojas | Solo X.64: "mapaDeEstilos modificó las hojas o sus bloques" |
| (j) Un color compartido cambia (el color de los bordes finos pasa a BFBFC0 en el ayudante que usan PI y las otras ocho) | X.52, X.64, X.65, X.66, X.70 y X.71: PI, hoja Datos, celda A3 (datos de "Objetivos"), borde arriba, se esperaba BFBFBF y salió BFBFC0 |

La mutación (j) se interpretó así: como `mapaHojaPI` ahora usa el ayudante compartido de bordes, se cambió el color en ese ayudante y se comprobó que los libros de PI lo notan; no se hizo una mutación aparte que sustituya un color de PI por otro ayudante.

**Revisión de propiedades.** Semilla 20270410, 100 variantes por matriz de las ocho y 30 de PI, por el camino real, con valores normales y de borde, decimales, negativos, vacíos y, en las ocho, nombres cambiados al azar por etiquetas y estados ("Completo", "Inválido", "Total", "Corte Y", "Posición", "N.º", "1", cadena vacía, un nombre de más de 100 caracteres). Cada libro se comparó con el que arma 536126f (copia de `git archive` fuera del repositorio) para los mismos datos.

| Matriz | Variantes | Exportadas | Rechazadas por la validación | Celdas comparadas | Celdas con formato 0.00 |
|---|---|---|---|---|---|
| BCG | 100 | 76 | 24 | 3 040 | 678 |
| EFI | 100 | 40 | 60 | 2 760 | 759 |
| EFE | 100 | 38 | 62 | 2 622 | 683 |
| MPC | 100 | 38 | 62 | 2 014 | 652 |
| PEYEA | 100 | 42 | 58 | 1 806 | 329 |
| MIE | 100 | 42 | 58 | 672 | 83 |
| AE | 100 | 61 | 39 | 3 660 | 315 |
| RADAR | 100 | 100 | 0 | 34 476 | 666 |
| PI | 30 | 30 | 0 | idénticos en todo | no aplica |
| Total | 830 | 467 | 363 | 51 050 (las ocho) | 4 165 |

Diferencias inesperadas: 0. En las ocho, mismas celdas en el mismo orden, mismo tipo y valor y mismo rango en las 437 variantes exportadas; las únicas diferencias son `s` (todas las celdas existentes llevan estilo), `z` (solo en no enteros, siempre 0.00, ningún decimal sin formato) y `!cols`; ninguna hoja trae `!rows` ni `!merges` y ninguna celda es de texto vacío. En PI, las 30 variantes salen idénticas (valores, tipos, estilos, formatos, anchos, alturas y combinadas). [PRECISADO en la Construction II, commit 6, 2026-12-11: la regla de formato pasó de "solo los no enteros" a "todo el grupo si alguno no es entero", ver el commit 5]

**Inspección de los archivos.** Un caso de cada una de las ocho (guías 1.1, 2.1, 2.2, 3.1, 4.1, 5.1 y X.6, y el caso mixto de RADAR), escrito con `XLSX.write`, descomprimido con PowerShell y leídos `xl/styles.xml`, `xl/worksheets/sheet1.xml` y `sheet2.xml`. En styles.xml aparecen los rellenos FF1F4E79 en las ocho, FFDDEBF7 donde hay líneas de resumen, FF548235 y FFFFE699 solo en MPC, y FFC6EFCE y FFFFEB9C en RADAR (el caso mixto no trae Inválido, así que FFFFC7CE no aparece). El formato `numFmtId 2` está exactamente en las celdas con número no entero (desajustes 0 en las 16 hojas) y en ninguna otra. Las `<cols>` de cada hoja tienen tantas columnas como el mapa y su ancho es el del mapa más 0.83 (la librería agrega un relleno al escribir; por ejemplo 11 pasa a 11.83); ninguna hoja trae `mergeCells`, alturas de fila ni paneles. En MPC, el encabezado del ranking (A8) es verde, el primer lugar (A9) FFE699 y la fila Total (A6) DDEBF7. No se agregó a las pruebas.

**Cifras.**

| Qué | Antes (536126f) | Después |
|---|---|---|
| Suite `node tests/elaboration1.test.js` | 159 de 159 | 167 de 167 |
| Tamaño de `index.html` | 679 138 bytes | 687 272 bytes (más 8 134 bytes) |
| SHA-256 de `index.html` | `fbaaa3aa528168d466fe004b4d16ab974def8564f3fc3658cd5cc3eb2038fe15` | `00892b08d6a152f3a01ecfc72cbc5c8a77ea2c3af528ec57e16e7c04cc4e6bba` |
| Tamaño de `VUP.md` | 880 279 bytes | 900 280 bytes [LLENADO en la Construction II, commit 6, 2026-12-11: medido con `git show`] |
| SHA-256 de `VUP.md` | `ce8392732316e29be926b6daf9f735b7fc21d08f2fb34ec218b01bc57b64db1f` | `5664d4f2c669a8d68ceb78c4b94cfab1a58a39d830256d6b9bdb38ca2ab99739` [LLENADO en la Construction II, commit 6, 2026-12-11: medido con `git show`] |
| SHA-256 de `tests/instantanea_exportacion.json` | `47a56ec1cda9540da28558ac7e6eefd02871e25dca2b4d164f955134db06ebe1` | el mismo (28 casos, no se regeneró) |
| SHA-256 del contenido del script `sheetjs` | `575d383e327c74ae406ccb2d88edb050acdc5dc0fff9929ce3e070ccbf4f200c` | el mismo |

El comando `--tabla` de la instantánea se corrió dos veces con la misma salida y no se usó `--escribir`.

**Qué prueba cubre cada regla de las otras ocho.** FE.4: X.64. FE.5: X.65. FE.6: X.66. FE.7: X.67. FE.8: X.68. FE.9: X.69. La aplicación con la librería: X.70. El barrido: X.71 (FE.15). Las filas FE.4 a FE.9 de la Elaboration no se cambiaron.

**Lo que no cambió.** El script de la librería, `MotorCalculo`, `Validador`, `redondear`, `aNumero`, `sanearNoFinitos`, las pantallas, el JSON de la instantánea, los libros de PI y los valores, tipos, posiciones y rangos de las celdas de las nueve matrices.

**Puntos [VERIFICAR] de este commit.**

1. **[VERIFICAR] Excel de escritorio.** No se abrió ningún libro en Excel: el aspecto, la altura automática de las filas y el texto ajustado no se midieron. Las mediciones son del contenido de los archivos (estilos, formatos y anchos), no de cómo se ven. [ACTUALIZADO en la Construction II, commit 6, 2026-12-11: el juez abrió archivos en Excel de escritorio (22 exportados en el commit 4 y seis de los 27 del commit 5), sin aviso de reparación y con el aspecto esperado; medido por el juez y no reproducido por Claude Code; ver H4 del commit 6]
2. **[VERIFICAR] Colores y medidas provisionales.** Siguen siendo los de la Elaboration; las decisiones D2 y D3 de este commit son del juez y no se consultaron con Gerson.
3. **[VERIFICAR] Lista de líneas de resumen (D4).** Es una decisión del juez que no se consultó con Gerson; RADAR quedó sin líneas de resumen y los Datos de ninguna matriz llevan resumen.
4. **[VERIFICAR] Huecos sin pintar (H6).** La diagonal de Datos de AE, las calificaciones vacías de RADAR, la Marca vacía de AE y el Puntaje no calculado no tienen celda, así que la tabla se ve con huecos sin borde ni relleno. Cómo se ve no se midió.
5. **[VERIFICAR] Columna ancha en Datos de AE.** Un nombre largo de variable ensancha hasta 46 la columna A de Resultados de AE y el mismo nombre, como encabezado de columna en Datos, ensancha la columna de números que le corresponde; no se midió cómo se ve en Excel.
6. **[VERIFICAR] Colores de estado de RADAR (D5).** Reutilizan la paleta de estado de PI (verde, amarillo y rojo); Vacío e Incompleto comparten el amarillo.
7. **[VERIFICAR] La instantánea no guarda formatos ni propiedades de hoja de ninguna de las nueve matrices.** Quien la regenere con `--escribir` guardará los de ese momento; hasta entonces las pruebas X.64 a X.71 son las que vigilan los estilos de las ocho.

### Commit 5: formato de decimales por columna

**Origen del cambio.** El juez abrió en Excel de escritorio los archivos del commit 4 y vio columnas que mezclan enteros y decimales: "0.90, 0.50, 1, 0.60" en MPC, "1.50, 3, 3.50, 4" en el Puntaje de RADAR y "0.50, -0.50, 1, 0" en la Proyección x de AE, porque el formato 0.00 se aplicaba solo a los números no enteros. Gerson decidió el 2026-12-11 que, si una columna tiene algún número no entero, todos sus números muestren 0.00. No cambia ningún valor, tipo, posición ni rango de ninguna celda, ni ninguna pantalla, cálculo, la instantánea ni el script de la librería: solo cambia en qué celdas se pone el formato `z` y los anchos que dependen de lo que ese formato muestra. Las mediciones son de Claude Code, hechas el 2026-12-11 con las herramientas de la sesión; Excel de escritorio no se abrió.

**Qué se reprodujo de los hechos del juez**

| Hecho | Resultado de la reproducción |
|---|---|
| H1. Dónde vive la regla | Se confirma: la condición "número no entero, celda por celda" estaba en `mapaHojaPI` y en la función interna `cuerpo` de `mapaHojaTablas`, y `largoVisibleExportacion` medía un entero con su texto sin decimales. En las pruebas estaba en X.55, X.67, en los oráculos `celdasEsperadas8` (X.64, X.66, X.70 y X.71) y en el ayudante `largoVisible` (X.56 y X.68). Las líneas medidas coinciden con las aproximadas del juez. |
| H2. Descripción de bloques | Se confirma en los 28 casos: las líneas de "resumen" mayores que `ultimaFila` (sueltas) son las de BCG (2), EFI y EFE (3), PEYEA (3) y AE (2); la fila Total de MPC (1) y las filas Celda y Zona de MIE (2) caen dentro del rango de su tabla; PI no trae resumen. |
| H3. Efecto de la regla en los 28 casos | Se reproduce con una función propia (grupos por bloque y columna, y aparte las líneas sueltas). Enteros que ganan formato, grupos mixtos: BCG 8 en 5, EFI 2 en 2, EFE 3 en 3, MPC 6 en 5, PEYEA 6 en 2, MIE 0 en 0, AE 35 en 11, RADAR 25 en 4, PI 3 en 3; total 88, igual que el del juez. Los grupos mixtos son los mismos que enumera el juez. Dos observaciones: el juez numera los casos desde 0 (su "caso 14" de AE es el 15.º de la lista, el de cinco variables "Borde"); y en BCG las cuatro columnas de Datos que él cuenta en un caso se reparten en dos casos de la instantánea (B, C y E en el de borde y D en el de textos con aspecto de número), con el mismo total. |
| H4. Trampas | Se confirman las cinco y quedan vigiladas por X.73: la Posición del ranking de MPC (C9 a C11 en la guía) comparte letra con "Mi empresa (ponderado)" (C2 a C6, con formato); en AE de cinco variables Motricidad y Dependencia (B2 a B6, C2 a C6) no llevan formato y los dos cortes (B8 y B9: 4.5 y 4) sí; en PI Casa el 10 y el 11.4 de la columna Valor llevan formato y, en el caso "Casa sin orden" (con solo el 10 como número), el 10 no; Clasificación de EFI y EFE no se contagia; N.º y Posición de PI nunca llevan formato. |
| H5. Anchos | Se reproduce con un caso construido: un ingreso de BCG de 123456789 junto a 300.5 se ve "123456789.00" (12 caracteres) y la columna pasa de medir 12 a medir 15. En los 28 casos de la instantánea ninguna columna se ensancha, porque sus encabezados ya son más largos. Si Excel de escritorio mostraría almohadillas con el ancho anterior no se midió. [VERIFICAR] |
| H6. Línea base | Se confirma: HEAD 0b96a0c, suite 167 de 167, `index.html` de 687 272 bytes con SHA-256 `00892b08d6a152f3a01ecfc72cbc5c8a77ea2c3af528ec57e16e7c04cc4e6bba` y `VUP.md` de 900 280 bytes con SHA-256 `5664d4f2c669a8d68ceb78c4b94cfab1a58a39d830256d6b9bdb38ca2ab99739`. |

**Decisiones.** D1 es de Gerson (2026-12-11). La definición de grupo de D2 y la regla de ancho de D3 son del juez y no se consultaron con Gerson. [VERIFICAR]

- **D1. La regla (Gerson).** Dentro de un grupo de números, si al menos uno no es entero, todos llevan el formato 0.00 y conservan su valor completo; si todos son enteros, ninguno lleva formato. Un entero formateado sigue siendo el mismo número.
- **D2. Qué es un grupo (juez).** Por bloque y por columna, el cuerpo del bloque (desde la fila siguiente al encabezado hasta `ultimaFila`, con las filas de resumen que caigan ahí, como la fila Total de MPC); y aparte, por bloque y por columna, las líneas de resumen sueltas (BCG, EFI, EFE, PEYEA y AE), para que un total o un corte no contagie a la columna de la tabla ni al revés. Dos bloques no se mezclan aunque compartan letra de columna. Solo cuentan las celdas con un número finito; encabezados, textos, celdas sin valor y números no finitos convertidos en texto no cuentan y nunca llevan formato. Rige en Datos y en Resultados de las nueve matrices. Todo sale de la posición y de la descripción de bloques, nunca del texto de una celda ni de un encabezado. Una celda numérica que no pertenezca a ningún bloque conservaría la regla anterior; no existe ninguna (todas las celdas existentes pertenecen a un bloque, y X.64 y X.52 vigilan que todas tengan estilo).
- **D3. Anchos (juez).** El texto visible de un número de un grupo con formato es su valor con dos decimales, entero o no; el de cualquier otro valor es el de antes. La regla (entre 10 y 46, texto visible más largo más 3, contando todas las celdas de la letra de columna) no cambia, ni tampoco que no hay `!rows` ni `!merges` nuevos.
- **D4. Una sola decisión.** La función pura `celdasConFormatoDecimal(filas, bloques)` decide qué celdas llevan el formato y la usan `mapaHojaPI`, `mapaHojaTablas` y el cálculo de anchos de los dos. `ESTILOS_EXPORTACION.formatoDecimal` sigue siendo la única fuente del texto 0.00, `mapaDeEstilos` sigue siendo pura, `aplicarEstilos` y `estiloParaLibreria` no cambiaron de contrato y los descriptores de bloque no necesitaron ningún dato nuevo (las líneas sueltas se reconocen por ser mayores que `ultimaFila`).
- **D5. Lo que no se toca.** Valores, tipos, posiciones, orden de celdas y rangos de las nueve matrices; todo estilo distinto de `z`; `!rows` y `!merges`. Solo cambian `z` en celdas enteras de grupos con algún no entero y `!cols` donde ese texto visible ensancha la columna. Todo número no entero sigue llevando 0.00. La instantánea no cambia.
- **D6. Pruebas existentes que cambian.** Pasan a la regla nueva, con los valores esperados escritos en la prueba: X.55 y X.56 (PI, con el oráculo `celdasConFormatoEsperadas` y `regionesDePI` hallados en las filas), X.67 y X.68 (las ocho, con `regionesDe8`, que sale de las cantidades de cada caso) y los oráculos `celdasEsperadas8` y `anchosEsperados8`, que usan X.64, X.66, X.70 y X.71; el ayudante `largoVisible` recibe ahora si la celda lleva formato. X.58 y X.52, X.53, X.54 y X.57 no cambiaron: X.58 compara el libro con el mapa y no repite la regla, y las otras no miran el formato.

**Cambios en `index.html`** (nada más): la función nueva `celdasConFormatoDecimal` con su comentario, `largoVisibleExportacion` (segundo parámetro), `mapaHojaPI` (la condición del formato y la medida del ancho), `mapaHojaTablas` (`cuerpo` y `resumen` reciben fila y columna, y la medida del ancho), y un comentario en `ESTILOS_EXPORTACION.formatoDecimal` y otro en `mapaHojaTablas`. `aplicarEstilos`, `estiloParaLibreria`, `sanearNoFinitos`, `mapaDeEstilos`, `hojasExportacion`, el script `sheetjs` y las pantallas no cambiaron.

**Pruebas nuevas y cambiadas.** Los valores esperados van escritos en la prueba (la tabla de grupos mixtos de H3, direcciones y anchos) o salen del oráculo por cantidades, sin leer `index.html` ni el texto de una celda.

| Prueba | Qué comprueba |
|---|---|
| X.72 (FE.16, la regla) | En los 28 casos, con una tabla escrita a mano de 26 entradas (matriz, caso, hoja, tabla y columnas; 35 grupos de columna) tomada de H3: todo número de esos grupos lleva 0.00, enteros incluidos; ningún otro entero, texto ni celda vacía lo lleva (los demás grupos siguen la regla de antes); el valor del libro es el de la fila; los enteros que ganan formato por matriz son 8, 2, 3, 6, 6, 0, 35, 25 y 3 (88); y, con hojas recién armadas, la función no modifica las filas ni los bloques de ninguna de las nueve matrices. |
| X.73 (FE.16, sin contagio) | Las trampas de H4 por dirección (MPC, AE, PI Casa y sus dos casos, EFI, EFE, N.º y Posición de PI) y dos trampas de texto armadas con `evaluarMatriz`: MPC con empresas llamadas "Peso" y "Total" y calificaciones enteras (sus columnas de Datos sin formato, los pesos con formato) y BCG con una división llamada "Total ingresos" y totales enteros (los totales y las columnas enteras sin formato, Participación relativa con formato). |
| X.74 (FE.16, anchos) | Con una función propia de largo visible, el `!cols` del mapa y del libro de los 28 casos sigue D3; un caso de BCG con ingresos 123456789 y 300.5 da 15 a la columna B de Datos (y no 12), y las columnas de enteros sin decimales quedan en 13 y 30. |
| X.75 (FE.16, barrido) | Semilla 20261221: 601 libros de las ocho (BCG 68, EFI 80, EFE 80, MPC 80, PEYEA 53, MIE 80, AE 80, RADAR 80) y 100 de PI, por el camino real, con enteros solos, decimales mezclados y nombres iguales a etiquetas; regla, anchos, valores y tipos por un oráculo de cantidades; ninguna celda de texto vacío con estilo. El barrido tuvo 2 528 grupos con formato, 3 360 sin formato y 3 810 celdas enteras con formato (medido con `MTX_INFORME=1`, que solo imprime ese resumen). |
| X.55, X.56, X.67 y X.68 | Cambiadas como dice D6. |

**Rojo previo.** Con las pruebas escritas y sin tocar `index.html`, la suite dio 161 de 171. Fallaron diez: las nuevas X.72 a X.75 y las existentes X.55, X.64, X.66, X.67, X.70 y X.71; las demás pasaron. Mensajes: X.55, "PI / Guía D-PI4 completo, hoja Resultados, celda B4 (valor 10): se esperaba el formato "0.00" y salió undefined"; X.67, "BCG / Borde, hoja Datos, celda B4 (valor 980): debía llevar el formato 0.00 y lleva undefined"; X.70, la misma celda "se esperaba el formato "0.00" y salió undefined"; X.71, "BCG, variante 1, hoja Datos, celda B2"; X.64 y X.66, el estilo esperado con formato frente al del mapa (BCG, hoja Datos, celda B4; EFI, hoja Resultados, celda B9, línea de resumen), porque comparten el oráculo `celdasEsperadas8`; X.72, "celda B4 (valor 980): debía llevar el formato 0.00 y el mapa trae undefined" (y lo mismo para el libro); X.73, MPC guía, hoja Resultados, "celda C4 (Mi empresa (ponderado), con su Total), valor 1: debía llevar el formato 0.00"; X.74, "BCG / ancho, hoja Datos, columna B (Ingresos): se ve "123456789.00" (12 caracteres), así que debía medir 15 y mide 12"; X.75, "BCG, variante 1, hoja Datos, celda B3: se esperaba el formato "0.00" y salió undefined". Dos desvíos del prompt: X.56 y X.68 no fallaron antes del arreglo, porque en los 28 casos ninguna columna se ensancha (el ancho lo cubre X.74 con su caso construido, y la mutación (f) lo comprueba); y X.64 y X.66 también fallaron, porque heredan el oráculo compartido, aunque D6 no las nombraba.

**Verificación por acción** (copias temporales fuera del repositorio, con `VUP.md` y `tests` copiados; cada cambio hace fallar lo que corresponde y ninguna mutación pasó sin que fallara algo):

| Cambio hecho | Pruebas que fallan y qué nombran |
|---|---|
| (a) El grupo es la columna entera de la hoja y no el cuerpo de cada bloque | X.55, X.64, X.66, X.67, X.70, X.71, X.72, X.73 y X.75: MPC guía, hoja Resultados, celda C9 (Posición, valor 1), no debía llevar formato y lleva 0.00; PI guía, celda C9 (valor 5) |
| (b) Las líneas de resumen sueltas se unen al cuerpo de su columna | X.64, X.67, X.70, X.71, X.72, X.73 y X.75: AE de cinco variables, hoja Resultados, celda B2 (Motricidad, valor 7), no debía llevar formato y lleva 0.00 |
| (c) Vuelve la regla anterior (solo los no enteros) | X.55, X.64, X.66, X.67, X.70, X.71, X.72, X.73, X.74 y X.75: PI guía, hoja Resultados, celda B4 (valor 10), se esperaba 0.00 y salió undefined |
| (d) 0.00 a todo número de toda columna | X.55, X.64, X.66, X.67, X.70, X.71, X.72, X.73 y X.75: BCG guía, hoja Datos, celda B2 (valor 500), no debía llevar formato y lleva 0.00 |
| (e) El formato también en textos del cuerpo y en encabezados | X.51, X.64, X.65, X.66, X.67, X.70, X.71, X.72, X.73 y X.75: BCG guía, hoja Datos, celda A1 (valor "División"), no debía llevar formato; X.51, AE sin marca, Resultados G1, salió con `z` |
| (f) El ancho de un entero de un grupo con formato se mide sin decimales | X.74 y X.75: "BCG / ancho, hoja Datos, columna B (Ingresos): debía medir 15 y mide 12"; X.75, BCG variante 6, `!cols` [17,15,13,25,30] frente a [17,12,13,25,30] |
| (g) La fila Total de MPC queda fuera del grupo | X.66, X.67, X.70, X.71, X.72, X.73 y X.75: MPC guía, hoja Resultados, celda B6 (valor 1), debía llevar el formato 0.00 y lleva undefined |
| (h) El bloque Casa de PI queda fuera del grupo | X.55, X.72, X.73 y X.75: PI guía, hoja Resultados, celda B4 (valor 10), debía llevar el formato 0.00 |
| (i) Además de formatear, se redondea el valor de la celda a dos decimales | 23 pruebas, entre ellas X.40, X.42, X.43.2 y otras X.43, X.48, X.55, X.63, X.67, X.70, X.71, X.72 y X.75: BCG borde, hoja Datos, celda C3, se esperaba 0.125 y salió 0.13 |
| (j) El formato se decide por el texto del encabezado (Peso, Total o Puntaje) | X.64, X.66, X.67, X.70, X.71, X.72, X.73 y X.75: RADAR, hoja Resultados, celda E5 (valor 3), no debía llevar formato y lleva 0.00; X.71, MPC variante 2, hoja Datos, celda C2 |
| (k) La función de grupos modifica la propiedad `bloques` | Primero solo X.52 (la mutación fija una marca idempotente y X.64 compara después de que los mapas ya se armaron, así que no la veía en las ocho). Se agregó a X.72 una comprobación de pureza con hojas recién armadas; ahora fallan X.52 y X.72: "BCG / Guía 1.1: mapaDeEstilos modificó las hojas o sus bloques" |

**Revisión de propiedades.** Semilla 20270425, 100 variantes por matriz de las ocho y 30 de PI, por el camino real, con enteros solos, decimales, negativos, valores extremos de 308 y más dígitos, vacíos y nombres que coinciden con etiquetas y estados. Cada libro se comparó con el que arma 0b96a0c (copia de `git archive` fuera del repositorio) para los mismos datos. Las celdas que deben ganar formato las calcula la revisión con una función propia que lee las filas de cada hoja (una racha de filas con celdas es una tabla), sin la descripción de bloques del código.

| Matriz | Variantes | Exportadas | Rechazadas por la validación | Celdas que ganaron `z` | Columnas con otro ancho |
|---|---|---|---|---|---|
| BCG | 100 | 74 | 26 | 39 | 0 |
| EFI | 100 | 37 | 63 | 36 | 0 |
| EFE | 100 | 41 | 59 | 83 | 0 |
| MPC | 100 | 42 | 58 | 165 | 0 |
| PEYEA | 100 | 38 | 62 | 234 | 0 |
| MIE | 100 | 41 | 59 | 0 | 0 |
| AE | 100 | 54 | 46 | 159 | 0 |
| RADAR | 100 | 100 | 0 | 764 | 0 |
| PI | 30 | 30 | 0 | 67 | 0 |
| Total | 830 | 457 | 373 | 1 547 | 0 |

Diferencias inesperadas: 0, en 60 382 celdas comparadas. Mismas celdas en el mismo orden, mismo tipo y valor, mismo rango, mismo `s`, mismos `!rows` y `!merges` en las nueve; toda celda que tenía `z` la conserva; las nuevas son enteros con 0.00 de un grupo con algún no entero; ninguna celda de texto lleva `z`; y el ancho de cada columna es el que da el texto visible de las celdas nuevas. En esta muestra ninguna columna cambió de ancho (los encabezados son más largos que los enteros generados), de modo que el ensanchamiento lo vigilan X.74, X.75 y la mutación (f), no esta revisión; una corrida anterior con la misma semilla y otro conjunto de valores (la primera, sin los enteros de 8 y 9 dígitos) dio 0 diferencias inesperadas y 2 004 celdas con `z` nueva.

**Inspección de los archivos escritos.** Con `XLSX.write` se escribieron cuatro libros, se descomprimieron con PowerShell y se leyeron `xl/styles.xml`, `xl/worksheets/sheet1.xml` y `sheet2.xml`: MPC guía 3.1, AE de cinco variables, PI guía D-PI4 y, aparte, el BCG con ingresos 123456789 y 300.5. Resultados medidos: en MPC, la celda Total de Peso (B6, valor 1), los pesos y ponderados (B2 a E6) y el Total del ranking (B9 a B11, con el entero 3) llevan `numFmtId 2`, y la Posición (C9 a C11) no; en AE, los dos cortes (B8 y B9) y las proyecciones x e y (E2 a F6, con enteros) lo llevan, y Motricidad y Dependencia (B2 a C6) no; en PI, B4 (10) y B5 (11.4) de Resultados lo llevan y el texto de Estado (B3) no; en BCG, la columna B de Datos lo lleva y las de enteros no. En MPC ninguna celda de texto lleva `numFmtId 2`. Las `<cols>` de cada hoja traen los anchos del mapa más 0.83 (la librería agrega ese relleno al escribir), y la columna B de Datos del BCG mide 15.83. No se agregó a las pruebas.

**Cifras.**

| Qué | Antes (0b96a0c) | Después |
|---|---|---|
| Suite `node tests/elaboration1.test.js` | 167 de 167 | 171 de 171 |
| Tamaño de `index.html` | 687 272 bytes | 690 077 bytes (más 2 805 bytes) |
| SHA-256 de `index.html` | `00892b08d6a152f3a01ecfc72cbc5c8a77ea2c3af528ec57e16e7c04cc4e6bba` | `0de698bae697bb02942b27c5e6494a5bea2affa0d9389e60e8fd2c64e4d24a60` |
| Tamaño de `VUP.md` | 900 280 bytes | 920 339 bytes [LLENADO en la Construction II, commit 6, 2026-12-11: medido con `git show`] |
| SHA-256 de `VUP.md` | `5664d4f2c669a8d68ceb78c4b94cfab1a58a39d830256d6b9bdb38ca2ab99739` | `8ed857382df91d9e81e54b8fa791c93989176db141f215642b244251f7e4ffb3` [LLENADO en la Construction II, commit 6, 2026-12-11: medido con `git show`] |
| SHA-256 de `tests/instantanea_exportacion.json` | `47a56ec1cda9540da28558ac7e6eefd02871e25dca2b4d164f955134db06ebe1` | el mismo (28 casos, no se regeneró) |
| SHA-256 del contenido del script `sheetjs` | `575d383e327c74ae406ccb2d88edb050acdc5dc0fff9929ce3e070ccbf4f200c` | el mismo |

El comando `--tabla` de la instantánea se corrió dos veces con la misma salida y no se usó `--escribir`.

**Puntos [VERIFICAR] de este commit.**

1. **[VERIFICAR] Excel de escritorio.** No se abrió ningún libro: el aspecto con los números enteros mostrados como 1.00, si con los anchos nuevos aparecen almohadillas (###) y cómo se ve un entero muy grande (por ejemplo 1e307, que con la regla lleva 0.00 cuando comparte grupo con un decimal) no se midieron. [ACTUALIZADO en la Construction II, commit 6, 2026-12-11: el juez abrió archivos en Excel de escritorio (22 exportados en el commit 4 y seis de los 27 del commit 5), sin aviso de reparación y con el aspecto esperado; medido por el juez y no reproducido por Claude Code; ver H4 del commit 6]
2. **[VERIFICAR] Definición de grupo (D2).** Es decisión del juez y no se consultó con Gerson; igual que la regla de ancho de D3.
3. **[VERIFICAR] Líneas de resumen sueltas.** Forman su propio grupo por columna, aparte de la tabla que tienen encima; y las filas del bloque Casa de PI, que mezclan totales de distinta naturaleza (por ejemplo 10 y 11.4), forman un solo grupo por columna.
4. **[VERIFICAR] Decimales muy pequeños.** Un decimal como 0.004 sigue viéndose 0.00 aunque su valor guardado es completo.
5. **[VERIFICAR] Datos de AE.** Los grupos de Datos de AE son enteros por validación y la regla no se dispara ahí.
6. **[VERIFICAR] La instantánea.** El JSON de la instantánea no guarda formatos; quien lo regenere con `--escribir` los guardará.
7. **[VERIFICAR] Ancho del caso límite.** El ancho de un entero formateado se mide con `toFixed(2)`; para valores de 21 dígitos o más ese texto es de notación científica y su largo no se corresponde con lo que mostraría Excel. No se midió.

### Commit 6: cierre de la Construction II

**Qué hace este commit y qué no.** Cierra la Construction II del requisito transversal. No cambia ningún comportamiento: `index.html`, el JSON de la instantánea y el script `sheetjs` quedan idénticos a los del commit 5. Hace tres cosas: agrega las pruebas finales que anclan el Exportador al texto de los casos manuales CP-176 a CP-181 (X.76 y X.77) y una prueba de ancho de PI que faltaba (X.78); vuelve a ejecutar esos casos y los casos CP-187 a CP-194 hasta donde se puede sin Excel (tabla de re-ejecución más abajo); y completa el registro de este archivo (cifras que habían quedado sin llenar, frases desactualizadas por la regla de decimales por columna, lista consolidada de los puntos [VERIFICAR] y pasos pendientes de la Transition). No se marcó ninguna casilla "¿Pasó?" (las marca Gerson), no se agregó ningún caso manual y no se cambió el texto de CP-176 a CP-181. Las mediciones son de Claude Code, hechas el 2026-12-11 con las herramientas de la sesión; Excel de escritorio no se abrió. Lo que el juez midió en Excel va marcado como medido por el juez y no reproducido por Claude Code.

**Hechos de partida y su estado**

| Hecho | Estado |
|---|---|
| H1. Línea base: HEAD 69d2669, suite 171 de 171, `index.html` de 690 077 bytes (SHA-256 `0de698bae697bb02942b27c5e6494a5bea2affa0d9389e60e8fd2c64e4d24a60`), `VUP.md` de 920 339 bytes (`8ed857382df91d9e81e54b8fa791c93989176db141f215642b244251f7e4ffb3`), JSON `47a56ec1cda9540da28558ac7e6eefd02871e25dca2b4d164f955134db06ebe1`, contenido del script `sheetjs` `575d383e327c74ae406ccb2d88edb050acdc5dc0fff9929ce3e070ccbf4f200c`. | Reproducido: todos los valores coinciden. |
| H2. Las celdas "ver el informe del commit" de las tablas de cifras de los commits 4 y 5. | Reproducido y llenado con valores medidos con `git show` (tarea 6c). |
| H3. Frases que la regla de decimales por columna dejó desactualizadas: FE.7, CP-192, X.55, D8 del commit 4 y X.67. | Confirmadas las cinco en las líneas que el juez dio (5957, 5977, 6169, 6336 y 6349). La búsqueda con grep encontró una más, la frase de los resultados de la revisión de propiedades del commit 4 ("solo en no enteros"), que también se marcó. Quedan sin marcar, por ser historia correcta de lo que se hizo entonces, las tablas de verificación por acción del commit 2 y del commit 4 que nombran la mutación "formato a todo número". |
| H4. Excel de escritorio, en la computadora de Gerson, con control de pantalla. | Medido por el juez, no reproducido por Claude Code (detalle más abajo). |
| H5. Observaciones del juez sobre el commit 3 que no estaban en este archivo. | (a) Reproducida en orden de magnitud; (b) no confirmada: la llamada no es equivalente (ver la tabla de mediciones). [ACTUALIZADO en la Construction II, commit 7, 2026-12-11: el hueco lo cierra la prueba X.79; la suite pasa a 175] |
| H6. Observaciones del juez sobre el commit 5. | (a) Confirmada, es equivalente; (b) reproducida: existe una exportación de PI en que el ancho depende de un entero formateado, y la prueba X.78 la cubre. |
| H7. Enteros muy grandes en el ancho. | Reproducido en memoria; lo que mostraría Excel no se midió. Se registra, no se corrige. |
| H8. Casos manuales CP-176 a CP-181 (Construction III del Módulo 4) y CP-187 a CP-194 (Elaboration del requisito). | Confirmados en las líneas indicadas (5689 a 5694 y 5972 a 5979). |

**H4. Lo que el juez midió en Excel de escritorio (medido por el juez, no reproducido por Claude Code).** Fue el 2026-12-11 (2026-12-11), en la computadora de Gerson con control de pantalla. Los archivos salieron de exportar por la interfaz en Chromium y el juez los copió a una carpeta fuera del repositorio: no están en el repositorio y no se pueden volver a abrir desde él. La versión exacta de Excel no se anotó. [VERIFICAR]

- Commit 4: se exportaron 22 archivos y el juez abrió al menos MPC, BCG con textos que parecen números, EFI, PEYEA, MIE, AE de 27 variables y RADAR con estados mezclados e inválidos, sin aviso de reparación y con el aspecto esperado: encabezados azul oscuro con texto blanco, líneas de resumen, encabezado verde del ranking de MPC con el primer lugar dorado, Posición centrada y los colores de estado de RADAR. Ahí vio columnas que mezclaban enteros y decimales, origen del commit 5.
- Commit 5: se exportaron 27 archivos (los 22 más 5 de PI) y el juez abrió seis, sin aviso de reparación y sin almohadillas. MPC de la guía: en Datos, pesos 0.30, 0.25, 0.25 y 0.20 con dos decimales y calificaciones enteras sin decimales; en Resultados, Peso total 1.00, "Mi empresa (ponderado)" 3.00, "Competidor A (ponderado)" 3.10, ranking con Total 3.10, 3.00 y 2.90 y Posición 1, 2 y 3 sin decimales, y el primer lugar dorado. RADAR con estados mezclados: Puntaje 1.50, 3.00, 3.50 y 4.00. RADAR inválido: un único puntaje 3 sin decimales y Calificación de Datos con 0.00, 1.00, 2.00 y 6.00, porque la columna tiene un decimal más abajo. AE de cinco variables: Proyección x e y con dos decimales, Motricidad y Dependencia enteras, Corte Y 4.50 y Corte X 4.00. BCG de textos que parecen números: Participación relativa de 0.50 a 2.25 y porcentajes de Resultados con dos decimales; Total ingresos 1500 y Total utilidades 108 sin decimales. PI de la guía: en la Casa, Total de importancias 10.00 y Suma de los puntajes ponderados 11.40; Importancia 5, 3 y 2 y Peso (%) 50, 30 y 20 sin decimales; Puntaje ponderado 2.70, 5.40 y 3.30; Porcentaje 23.68, 47.37 y 28.95; Valor máximo, Suma bruta y Posición sin decimales; y el primer lugar de Orden de prioridad en dorado.

**Mediciones de la tarea 1** (con scripts temporales fuera del repositorio y copias de `git archive` o de `git show`; no se agregaron a las pruebas, salvo lo que dice cada fila)

| Punto | Medida del juez | Medida de Claude Code |
|---|---|---|
| (a) H5(a): columnas de PI con otro ancho entre 478b42a y 536126f cuando un campo numérico trae 401 dígitos | 61 columnas en 150 variantes (el script no se guardó) | 145 columnas con otro ancho en 150 variantes (semilla 20270611; 100 con un texto de 401 dígitos en un campo numérico, 50 sin él), repartidas en 99 libros; en los 50 sin el texto largo y en 1 de los 100 con él ninguna columna cambia. El orden de magnitud coincide (decenas a un par de centenares); la cifra es mayor porque aquí dos de cada tres variantes llevan el texto largo, y la composición de las variantes del juez no se conoce. Ejemplo: el ancho de la columna C de Datos pasa de 31 a 46. |
| (b) H5(b): quitar la llamada `sanearNoFinitos(entrada)` | Mutante equivalente (con [VERIFICAR]) | No es equivalente, es un hueco. La suite sigue en 173 de 173 sin la llamada, pero en 15 de 350 variantes exportadas de las nueve matrices (todas de BCG) una fila de entrada trae un número no finito. Caso mínimo: BCG con dos divisiones y `participacionRelativa` igual a un 1 seguido de 400 ceros; la evaluación da `ok` y la celda D2 de Datos sale como número con valor Infinity (con la llamada sale como el texto "Infinity"). No se corrige aquí (D8). [ACTUALIZADO en la Construction II, commit 7, 2026-12-11: el hueco lo cierra la prueba X.79; la suite pasa a 175] |
| (b) H6(a): `fila > bloque.ultimaFila` por `fila >= bloque.ultimaFila` | Equivalente | Confirmado. La suite sigue en 173 de 173 y los 477 libros exportados de 830 variantes (semilla 20270613) salen idénticos, celda por celda, con valores, estilos, formatos y anchos. La razón: una fila de resumen que fuera igual a `ultimaFila` formaría un grupo de una sola celda, y si esa celda no es entera ya está en el grupo del cuerpo, que entonces también es mixto; el conjunto de celdas con formato es el mismo. |
| (c) H6(b): ¿existe una exportación de PI en que el ancho dependa de un entero formateado? | Sin medir | Sí. Con las tres importancias en razón 5:3:2 (50000000000000, 30000000000000 y 20000000000000), descripciones de objetivos, iniciativas y actividades de una letra, el Total de importancias (B4 de Resultados, 100000000000000) comparte columna con la Suma de los puntajes ponderados (B5, 11.4). El código escribe en la columna B de Resultados el ancho 21 (el texto visible es "100000000000000.00", 18 caracteres, más 3); sin tener en cuenta el formato daría 19 (el encabezado "Estado del rango" de 16 caracteres, más 3). Con un total de 14 dígitos (1e13) el código escribe 20 y daría 19; con uno de 15 (1e14), 21 y 19; con uno de 12 (1e11) no hay diferencia. Con los nombres de la guía no hay diferencia (la columna la domina el nombre de 26 caracteres). Es la prueba X.78. Si la persona exporta algo así, el efecto es de uno o dos caracteres de ancho. |
| (d) H7: enteros de 21 dígitos o más | Cálculo del juez: 25 caracteres para 1e21, sin medir en Excel | Medido en memoria con un BCG con un ingreso de ese valor junto a 300.5 en la columna Ingresos (la validación lo deja pasar y la celda lleva 0.00). Ver la tabla siguiente. Cómo lo muestra Excel no se midió. [VERIFICAR] |
| (e) H3: frases desactualizadas | Cinco frases | Las cinco confirmadas, más una en la revisión de propiedades del commit 4 (ver la fila H3 de la tabla de hechos). |

Tabla de (d): ancho que escribe el código frente al texto completo. El valor es un 1 seguido de e ceros, el texto completo es el entero con ".00" (por ejemplo, 1e21 se escribe 1000000000000000000000.00) y el ancho completo es su largo más 3, con tope de 46.

| e | Largo de `valor.toFixed(2)` | Largo del texto completo | Ancho completo (tope 46) | Ancho que escribe el código en Datos, columna B |
|---|---|---|---|---|
| 20 | 24 | 24 | 27 | 27 |
| 21 | 5 ("1e+21") | 25 | 28 | 11 |
| 22 | 5 | 26 | 29 | 11 |
| 30 | 5 | 34 | 37 | 11 |
| 43 | 5 | 47 | 46 (el texto pediría 50) | 11 |
| 44 | 5 | 48 | 46 (el texto pediría 51) | 11 |

El ancho escrito queda por debajo del texto completo desde 1e21 (22 dígitos); el escrito es el que da el encabezado "Ingresos" (11), no el del número. El máximo de 46 no topa el ancho completo hasta 1e39 (largo 43 más 3 es 46) por cálculo, y desde 1e40 lo topa; lo medido son los valores de la tabla, el tramo entre 1e30 y 1e43 es interpolado. [VERIFICAR] Es un caso que exige que una persona escriba un número de 22 a 44 dígitos entero junto a un decimal en la misma columna.

**Pruebas nuevas**

| Prueba | Qué comprueba | Rojo previo |
|---|---|---|
| X.76 (FE.17, CP-176 a CP-179) | El libro del caso completo de PI contra una tabla escrita a mano del texto de CP-177 y CP-178: el nombre `Mtx-PI.xlsx`, las hojas "Datos" y "Resultados" en ese orden, los rangos A1:J45 y A1:I47, cada celda con su valor y su tipo, ninguna celda de más (las que el texto da en blanco no existen), ningún bloque "Errores", ningún texto en blanco, ningún formato de porcentaje, y los tipos de CP-179 (importancias, duraciones, posiciones y cifras como número; fechas `dd/mm/aaaa` como texto; porcentajes en unidades de porcentaje, 50 y 23.684211; estados como texto). | No aplica: describe un comportamiento que ya existía y pasó de inmediato; su valor se demuestra con las once mutaciones de abajo. |
| X.77 (FE.17, CP-180 y CP-181) | CP-180 paso 1 (importancia "abc"): Datos C4 conserva "abc" como texto, la Casa trae solo Estado e Inválida y el bloque "Errores" cierra la hoja con Parte, Iniciativa y Error y la fila "Casa", vacío y el mensaje del caso; el texto del aviso para la parte "Casa". Pasos 3 y 4 (importancia 3 y Fecha Final 20/12/2026): "Cronograma por iniciativa" con la iniciativa 1 en "Invertido" y la duración ausente, el bloque "Errores" con "Cronograma", "Iniciativa 1: Plan de expansión" y el mensaje, y el texto del aviso para "Cronograma". CP-181 (un objetivo "Reducir tiempo de atención" con importancia 5): Resultados dice "Estado" y "Vacía" y, en la fila siguiente, "Falta completar" e "Iniciativas"; Datos trae el objetivo 1 y la escala (9, 5 y 3); no hay partes con error, así que no hay aviso. | Igual que X.76. |
| X.78 (FE.16, ancho de PI) | El caso construido de la tarea 1(c): la columna B de Resultados mide 21 (texto visible de B4 de 18 caracteres más 3) y no 19; el Total de importancias lleva 0.00 y la columna A mide 41. | Con la mutación "el ancho de PI ignora el formato" solo falla X.78: antes de esta prueba ninguna fallaba (H6b). |

Lo que el texto de los casos no nombra y se escribió a mano en las pruebas, y se dice en su comentario: la numeración N.º, los encabezados "Dato" y "Valor" de la Casa, los nombres "Actividad n: descripción" de las hojas de actividades y avances (salen del renglón 38 de CP-177) y los siete primeros renglones de "Seguimiento" de CP-178 (los acumulados salen de CP-167 y CP-170: 20, 20 y 50; 30, 75 y 100; y de la suma 60 y 130 de Pruebas). La parte de CP-176 sobre "los tres archivos iguales" no se escribió como prueba, porque el Exportador no recibe la pantalla de origen; se midió aparte (ver la re-ejecución).

**Verificación por acción de X.76, X.77 y X.78** (copias temporales fuera del repositorio; cada cambio se aplicó solo a `index.html` de la copia)

| Cambio hecho | Pruebas nuevas que fallan y qué nombran | Otras pruebas que fallan |
|---|---|---|
| (a) El nombre del archivo pasa de `Mtx-PI.xlsx` a `Mtx_PI.xlsx` | X.76: "CP-176: el nombre del archivo debía ser Mtx-PI.xlsx y es Mtx_PI.xlsx" | X.4, X.6, X.7, X.40, X.41, X.43.1 a X.43.28 |
| (b) Se invierte el orden de las dos hojas | X.76: "CP-176: las hojas debían ser Datos y Resultados, en ese orden" | X.4, X.6, X.7, X.40, X.43.1 a X.43.28, X.50 |
| (c) Una fecha se escribe como valor de fecha de Excel | X.76: "CP-177, hoja Datos, celda I9: debía ser de tipo s y es n" | X.40, X.41, X.43.21 a X.43.23, X.43.25, X.43.26, X.48, X.55, X.72, X.75 |
| (d) Una celda sin dato se escribe como texto en blanco | X.76 y X.77: "celda D3: es un texto en blanco y las celdas sin dato no deben existir" | X.40, X.43.21 a X.43.26, X.49, X.55, X.63, X.75 |
| (e) Un porcentaje se escribe como fracción | X.76: "CP-178, hoja Resultados, celda D9: debía valer 50 y vale 0.5" | X.40, X.42, X.43.21, X.43.23, X.43.25, X.43.26, X.48, X.55 |
| (f) Una celda de Resultados (D9) recibe formato de porcentaje | X.76: "celda D9: lleva el formato de porcentaje "0%" y no debía" | X.58, X.70, X.71, X.72, X.75 |
| (g) Se agrega un bloque "Errores" al caso completo | X.76: "el rango debía ser A1:I47 y es A1:I51" y "celda A49 (valor "Errores"): no debía existir"; X.77 igual en CP-181 (A1:B4 contra A1:C8) | X.40, X.42, X.43.21, X.43.24, X.43.25, X.49, X.50, X.55 |
| (h) Se quita la fila "Falta completar" del caso incompleto | X.77: "CP-181, hoja Resultados, celda A4: debía existir con el valor "Falta completar" y no existe" | X.40, X.42, X.43.24, X.48, X.50 |
| (i) El estado "Completa" pasa a "Completo" | X.76: "celda B3: debía valer "Completa" y vale "Completo""; X.77: "CP-180 paso 4: la Casa seguía completa"; X.78: "la Casa debía salir Completa" | X.40, X.42, X.43.21, X.43.23, X.43.26, X.48, X.53, X.55 |
| (j) Una fila baja un lugar en las dos hojas (una fila vacía de más tras el primer bloque) | X.76: "CP-177, hoja Datos: el rango debía ser A1:J45 y es A1:J46" y "celda A7: debía existir con el valor "Iniciativas""; X.77 igual en CP-181 | X.40, X.42, X.43.21 a X.43.26, X.48, X.49, X.50, X.55, X.59, X.61, X.62 |
| (k) Cambia el mensaje de error de la Casa | X.77: "CP-180 paso 2: el bloque "Errores" debía cerrar la hoja con sus encabezados y la fila de la Casa" | PI.13, X.15, X.18, X.40, X.43.22, X.48, X.55 |
| (X.78) El ancho de PI ignora el formato (el largo de un entero formateado se mide sin decimales) | X.78: "Resultados, columna B: el texto visible de B4 es "100000000000000.00" (18 caracteres), así que debía medir 21 y mide 19" | Ninguna |

Ninguna mutación pasó sin hacer fallar una prueba nueva: no hay prueba decorativa. (a) solo la nombra X.76, porque X.77 no mira el nombre; (h) solo X.77, porque el caso incompleto es de X.77.

**Re-ejecución de los casos CP-176 a CP-181 y CP-187 a CP-194** (en memoria, con el estado real, la evaluación real y las hojas y el mapa de estilos reales; no se abrió Excel ni se usó el navegador)

Estados posibles: "confirmada por" una prueba o una medición; "no comprobable en memoria" cuando exige Excel, la Vista protegida, el aviso en pantalla, una descarga o los ojos de una persona.

| Caso | Qué afirma | Estado |
|---|---|---|
| CP-176 | Ningún aviso en pantalla | Parcial: X.76 confirma que el caso completo no trae partes con error ni está vacío, que es la condición del aviso; el aviso en pantalla no es comprobable en memoria. |
| CP-176 | El archivo se llama `Mtx-PI.xlsx` | Confirmada por X.76 (y por X.47 en los 28 casos). Los "(1)" y "(2)" de Windows: no comprobable en memoria. |
| CP-176 | Dos hojas, "Datos" y "Resultados", en ese orden | Confirmada por X.76 (y por X.46). |
| CP-176 | Abre sin pedir reparaciones | No comprobable en memoria. Lo que se puede: los libros se escriben con `XLSX.write` y se releen sin error (X.48, X.62 y X.70). El juez abrió el PI de la guía en Excel sin aviso de reparación (H4, medido por el juez, no reproducido). |
| CP-176 | Los tres archivos (Casa, Cronograma, Seguimiento) tienen el mismo contenido | No se escribió como prueba (el Exportador no recibe la pantalla de origen). Medición de esta tarea: tres exportaciones del mismo estado dan libros idénticos en celdas, valores, estilos y propiedades. Que el botón de cada pantalla llame al mismo Exportador es cableado de pantalla: X.41 comprueba el cableado de la exportación de PI en el código, pero no se probó cada una de las tres pantallas por separado, y el efecto en pantalla no es comprobable en memoria. [VERIFICAR] |
| CP-177 | Hoja "Datos" de A1 a J45, los siete bloques y cada celda que nombra | Confirmada por X.76. |
| CP-178 | Hoja "Resultados" de A1 a I47, los siete bloques y cada celda que nombra, sin bloque "Errores" | Confirmada por X.76. Desactualizada en lo que se ve (ver abajo). |
| CP-179 | Importancias, duraciones, posiciones y cifras como número; fechas como texto; porcentajes en unidades de porcentaje; estados como texto; celdas sin dato vacías | Confirmada por X.76. |
| CP-179 | Las celdas no llevan formato de porcentaje | Confirmada por X.76 (llevan el formato de dos decimales o ninguno). |
| CP-179 | "Anote cómo muestra Excel cada una de esas celdas" | No comprobable en memoria (es una observación en Excel). |
| CP-180 | Paso 1: el archivo se descarga y aparece el aviso con el texto "El archivo se exportó, pero hay datos con errores en: Casa. La hoja Resultados muestra el estado de cada parte." | El texto del aviso, confirmado por X.77 (por la función que lo arma, sin eventos). Que se muestre en pantalla y la descarga: no comprobable en memoria. |
| CP-180 | Paso 2: Datos C4 conserva "abc" como texto; la Casa trae solo Estado e Inválida; el bloque "Errores" con Parte, Iniciativa y Error y la fila de la Casa | Confirmada por X.77. |
| CP-180 | Pasos 3 y 4: aviso con "Cronograma"; la iniciativa 1 con rango "Invertido" y la duración en blanco; bloque "Errores" con la iniciativa 1 y "La Fecha Inicial es Mayor que la Fecha Final" | Confirmada por X.77 (el texto del aviso por la función; su aparición en pantalla: no comprobable en memoria). |
| CP-181 | El archivo se descarga sin ningún aviso | Parcial: X.77 confirma que no hay partes con error ni módulo vacío; el aviso y la descarga son de pantalla. |
| CP-181 | Resultados: Casa con "Estado", "Vacía" y, en la fila siguiente, "Falta completar" e "Iniciativas"; Datos con el objetivo 1 y la escala | Confirmada por X.77. |
| CP-187 | Los archivos de las nueve matrices se abren en Excel sin mensaje de reparación tras "Habilitar edición" | No comprobable en memoria. Ida y vuelta con la librería: X.48, X.62 y X.70. El juez abrió archivos de MPC, BCG, EFI, PEYEA, MIE, AE, RADAR y PI sin aviso de reparación (H4, medido por el juez, no reproducido). No consta que se haya abierto EFE. [VERIFICAR] |
| CP-188 | Bandas de la hoja "Resultados" de PI: azules (Casa, Objetivos, Iniciativas, Orden de prioridad), verdes (los dos Cronogramas), naranja (Seguimiento), roja (Errores), a todo lo ancho de su bloque | Confirmada contra el mapa y el libro: A1, A7, A13 y A19 con relleno 1F4E79; A25 y A31 con 548235; A38 con C55A11; la banda "Errores" con C00000 en los casos de CP-180; combinadas A1:B1, A7:D7, A13:G13, A19:D19, A25:E25, A31:D31 y A38:I38 (X.52, X.56 y X.58 las vigilan). Cómo se ven en Excel: no comprobable en memoria. |
| CP-189 | Hoja "Datos" de PI: siete bloques con el color de su parte; D4 en dos líneas; ningún texto cortado | Colores confirmados (A1, A7, A13 y A19 azules; A25 y A29 verdes; A36 naranja). D4 lleva texto ajustado en el estilo; que se vea en dos líneas y que nada se corte: no comprobable en memoria. |
| CP-190 | Completa, Válido y Calculado en verde; Sin rango en amarillo; Inválida en rojo | Confirmada: B3, B27, C33 y C40 con relleno C6EFCE y texto 006100; B29 ("Sin rango") con FFEB9C y 9C5700; B3 "Inválida" del caso de CP-180 con FFC7CE y 9C0006 (X.53 lo vigila). |
| CP-191 | "Total de importancias" y "Suma de los puntajes ponderados" en negrita con borde; posición 1 del orden de prioridad en dorado | Confirmada: A4:B5 con negrita, relleno DDEBF7 y borde superior grueso 1F4E79; A21:D21 con FFE699, texto 7F6000 y negrita (X.54). |
| CP-192 | 47.368421 se ve 47.37, 11.4 se ve 11.40, la barra de fórmulas muestra el valor completo, los enteros no llevan decimales, la suma de la barra de estado es exacta | Desactualizada en "los enteros no llevan decimales": B4 (10) se ve 10.00. Corregida (ver abajo). El valor guardado es completo (D16 vale 47.368421) y la suma de D21 a D23 da 100; cómo lo muestra Excel: no comprobable en memoria (el juez midió los valores mostrados, H4). |
| CP-193 | Ocho matrices: encabezado azul oscuro con texto blanco; totales y diagnósticos en negrita con borde; A1 es la primera celda del encabezado | Incompleta: A1 es el encabezado y el relleno es 1F4E79 en las 44 hojas de las ocho (confirmado en los 22 casos de la instantánea), pero el ranking de MPC va en verde, el primer lugar en dorado, RADAR trae colores de estado y hay columnas a dos decimales. Corregida con la tabla "Referencia de CP-193". |
| CP-194 | Ningún texto cortado ni "####"; sin paneles inmovilizados | Anchos: de 10 a 46 en las 56 hojas de los 28 casos (X.56, X.68, X.74). Sin paneles: ninguna de las 56 hojas trae propiedades de hoja distintas de rango, anchos, alturas y combinadas. Que no haya texto cortado ni almohadillas: no comprobable en memoria (el juez no vio almohadillas en los seis archivos del commit 5, H4). Casos con riesgo: los de H6(b) y H7. |

**Afirmaciones desactualizadas o incompletas**

1. **CP-178 (se lee distinto, el texto no cambia).** Sus valores son los guardados (2.7, 23.684211, 5.4, 47.368421, 3.3, 28.947368, 10 y 11.4) y Excel ahora muestra 2.70, 23.68, 5.40, 47.37, 3.30, 28.95, 10.00 y 11.40. Ver la nota "Cómo leer CP-176 a CP-181 con el formato nuevo".
2. **CP-178 no nombra** los encabezados "Dato" y "Valor" de la Casa ni los nombres "Actividad n: descripción" de los dos cronogramas ni los siete primeros renglones de Seguimiento; el libro los trae. Incompleta, no contradictoria. No se cambió.
3. **CP-179** dice que las celdas no llevan formato de porcentaje, y es cierto; no dice que algunas llevan dos decimales. Incompleta. No se cambió.
4. **CP-192** decía que los enteros no llevan decimales. Desactualizada. Corregida con [CORREGIDO] dentro de su celda.
5. **CP-193** describía solo el encabezado y los totales. Incompleta. Corregida con [CORREGIDO] y la tabla "Referencia de CP-193".
6. **FE.7 de la tabla de pruebas de la Elaboration** decía que los enteros no llevan formato de decimales. Desactualizada. Marcada con [PRECISADO], igual que X.55, D8 del commit 4, X.67 y los resultados de la revisión de propiedades del commit 4.
7. **CP-190** no menciona que "Invertido" (casos de CP-180, pasos 3 y 4) sale en rojo. Incompleta. No se cambió (no es una afirmación desactualizada).
8. **CP-176**: "los tres archivos tienen exactamente el mismo contenido" es cierto en memoria, pero ninguna prueba lo ejercita con la pantalla de origen.
9. Ninguna otra celda de CP-187 a CP-194 resultó desactualizada.

**Cobertura de FE.1 a FE.17** (por número y título de prueba, leídos de `tests/elaboration1.test.js`; todas las filas tienen prueba)

| Fila | Pruebas |
|---|---|
| FE.1. Valores intactos | X.48 (valores y tipos tras escribir y volver a leer, en los casos de la instantánea); X.43.1 a X.43.28 (los 28 casos contra la instantánea); X.70 |
| FE.2. Celdas vacías | X.49; X.45 |
| FE.3. Sin filas ni columnas nuevas | X.50; X.70 |
| FE.4. Mapa de estilos | X.52 (PI); X.64 (las otras ocho); X.58 y X.70 (aplicación); X.63 y X.71 (barridos) |
| FE.5. Estados | X.53 (PI); X.65 (RADAR) |
| FE.6. Totales y primer lugar | X.54 (PI); X.66 (las otras ocho) |
| FE.7. Decimales | X.55 (PI); X.67 (las otras ocho); y, con la regla por columna, X.72 a X.75 |
| FE.8. Anchos y combinadas | X.56 (PI); X.68 (las otras ocho); X.74 y X.78 (ancho del texto visible) |
| FE.9. Alineación | X.57 (PI); X.69 (MPC) |
| FE.10. Tecleados no finitos | X.59 |
| FE.11. RADAR no finito | X.60 |
| FE.12. Guardián | X.61 (con el hueco de (b) más arriba: ninguna prueba falla sin `sanearNoFinitos(entrada)`) [ACTUALIZADO en la Construction II, commit 7, 2026-12-11: el hueco lo cierra la prueba X.79; la suite pasa a 175] |
| FE.13. Ida y vuelta | X.62 |
| FE.14. Barrido | X.63 |
| FE.15. Barrido de las otras ocho | X.71 |
| FE.16. Decimales por columna | X.72, X.73, X.74, X.75 y X.78 |
| FE.17. Casos CP-176 a CP-181 | X.76 y X.77 |

**Los seis commits locales de la Construction II.** Medidos con `git show` en copias temporales fuera del repositorio, con cada archivo tomado sin conversión de saltos de línea (un `git archive` en esta máquina entrega `index.html` con CRLF y hace fallar cinco pruebas de código; no es un defecto de los commits). La suite es la de cada commit.

| Commit | Resumen | Suite al terminar | `index.html`: bytes y SHA-256 | JSON de la instantánea | Contenido de `sheetjs` |
|---|---|---|---|---|---|
| 7c7ef96 (base, ya publicado, Construction I commit 2) | Librería xlsx-js-style 1.2.0 | 144 de 144 | 663 676; `6ea6bccb69754069107ea7b7b50a5fc8b2ecbb97ca39b7e784971e2af7b31fc7` | `364bfa9fee1585c050162601460d6a8ec3c49f85eb3af9061153d827674c14cd` | `575d383e327c74ae406ccb2d88edb050acdc5dc0fff9929ce3e070ccbf4f200c` |
| 3d6c4f0 (commit 1) | Arreglo de AE sin marca y vigilancia en la instantánea | 147 de 147 | 663 711; `b1cf5bccfd47f48194956293af7751a10569d76f26380d5eaf2e4da41a3f5685` | `47a56ec1cda9540da28558ac7e6eefd02871e25dca2b4d164f955134db06ebe1` | el mismo |
| 478b42a (commit 2) | Capa de estilos de PI | 154 de 154 | 677 604; `961e221444f0630c48a9336036204efb8459107f96a1926e9894f8ef8b7c4e25` | el mismo | el mismo |
| 536126f (commit 3) | Los números no finitos se escriben como texto | 159 de 159 | 679 138; `fbaaa3aa528168d466fe004b4d16ab974def8564f3fc3658cd5cc3eb2038fe15` | el mismo | el mismo |
| 0b96a0c (commit 4) | Estilos de las otras ocho matrices | 167 de 167 | 687 272; `00892b08d6a152f3a01ecfc72cbc5c8a77ea2c3af528ec57e16e7c04cc4e6bba` | el mismo | el mismo |
| 69d2669 (commit 5) | Formato de decimales por columna | 171 de 171 | 690 077; `0de698bae697bb02942b27c5e6494a5bea2affa0d9389e60e8fd2c64e4d24a60` | el mismo | el mismo |
| Commit 6 (este) | Pruebas finales y registro de cierre | 174 de 174 | 690 077, sin cambio; el mismo SHA-256 que 69d2669 | el mismo | el mismo |

El tamaño y el SHA-256 de este mismo `VUP.md` no constan aquí: cambiarían al escribirlos; los entrega el informe del commit. La rama master de origin sigue en 7c7ef96 y ningún commit de la Construction II se ha publicado.

**Mutantes equivalentes y huecos conocidos**

| Origen | Cambio | Resultado | Razón |
|---|---|---|---|
| Commit 3 (H5b) | Quitar `sanearNoFinitos(entrada)` | Hueco, no equivalente | Ninguna prueba falla, pero BCG puede dejar un Infinity en la entrada (`participacionRelativa` de 401 dígitos) y la celda saldría como número infinito. Queda para una decisión del juez y de Gerson. [ACTUALIZADO en la Construction II, commit 7, 2026-12-11: el hueco lo cierra la prueba X.79; la suite pasa a 175] |
| Commit 3 | Quitar `sanearNoFinitos(salida)` | Cubierto | Lo detectan las pruebas del guardián (X.61) y de los barridos. |
| Commit 5 (H6a) | `fila >= bloque.ultimaFila` en el filtro de las líneas sueltas | Equivalente, confirmado en 477 libros | Una fila de resumen igual a `ultimaFila` forma un grupo de una celda ya incluida en el grupo del cuerpo. |
| Commit 5 (mutación k) | Marca idempotente sobre `bloques` en la función de grupos | Cubierto desde el commit 5 | X.52 y X.72. |
| Commit 5 (H6b) | El ancho de PI ignora el formato | Era un hueco; cerrado en este commit | X.78. |

**Cómo leer CP-176 a CP-181 con el formato nuevo.** El texto de esos casos no cambia; lo que cambia es cómo se ve el archivo en Excel desde las Construction I y II del requisito transversal. Los valores guardados son los mismos y la barra de fórmulas sigue mostrando el valor completo. Qué cambia a la vista:

- **Números con dos decimales cuando su columna lleva algún decimal.** Una columna de números en la que alguno no es entero se ve con dos decimales en todas sus celdas. En CP-178 (hoja "Resultados"): 2.7, 5.4 y 3.3 se ven 2.70, 5.40 y 3.30; 23.684211, 47.368421 y 28.947368 se ven 23.68, 47.37 y 28.95 (en el bloque "Iniciativas" y en "Orden de prioridad"); 11.4 se ve 11.40; y el 10 de "Total de importancias" se ve 10.00, porque comparte columna con el 11.4. Lo que el caso dice con otros enteros no cambia: 5, 3 y 2; 50, 30 y 20; 9, 27, 54 y 33; las posiciones; las duraciones; los porcentajes del seguimiento y el -30 se ven sin decimales. La hoja "Datos" no lleva ningún formato de decimales. CP-179 (porcentajes de D15 a D17 y 11.4 de B5): se ven 23.68, 47.37, 28.95 y 11.40; el -30 de H47 se ve -30.
- **Encabezados y bandas con color.** Cada bloque lleva su título en una banda de color (azul, verde, naranja o rojo) y los encabezados de las tablas van con relleno, negrita y borde; los totales de la Casa, en negrita con borde; el primer lugar del orden de prioridad, en dorado.
- **Estados con color.** Completa, Válido y Calculado en verde; Sin rango en amarillo; Inválida e Invertido en rojo.
- **Anchos de columna.** Cada columna mide entre 10 y 46 caracteres según su texto, y los textos largos se ajustan en varias líneas. Ya no hay paneles inmovilizados ni se agregan filas: la celda A1 sigue siendo la primera del primer bloque.

Quien ejecute CP-176 a CP-181 no debe marcar "No" porque Excel muestre 2.70 donde el caso dice 2.7, ni por el color. Marcar "No" corresponde a que el valor completo de la barra de fórmulas difiera del que dice el caso, a que falte o sobre una celda, o a que el tipo sea otro. Los números de esta nota salen de la medición del caso completo (hoja "Resultados": once celdas con formato, B4, B5, C15 a C17, D15 a D17 y D21 a D23) y de X.76; cómo los muestra Excel no se midió. [VERIFICAR]

**Cifras de este commit.** `index.html`, el JSON de la instantánea y el contenido del script `sheetjs` quedan sin cambio (los valores están en la tabla de los seis commits). `tests/elaboration1.test.js` solo recibió líneas agregadas (las pruebas X.76 a X.78 y sus ayudantes); ninguna prueba existente ni su título cambió. La suite pasa de 171 a 174 comprobaciones, todas correctas.

**Lista consolidada de puntos [VERIFICAR] de la Construction II** (commits 1 a 6 y los de la Elaboration; ninguno se pierde). Estado: "abierto" salvo donde se indica.

| N.º | Origen | Asunto | Estado |
|---|---|---|---|
| 1 | Elaboration, punto 1 (y commit 4, punto 1) | Excel de escritorio con los archivos de la nueva librería: apertura sin reparación, colores, texto ajustado, dos decimales y combinadas | Parcial: el juez abrió 22 archivos del commit 4 (al menos siete) y seis del commit 5 sin aviso de reparación (H4, medido por el juez); la Transition lo completa. La versión de Excel no se anotó. |
| 2 | Elaboration, punto 2 | Versión base 0.18.5 frente a 0.20.3 (recuerdo del juez, [PENDIENTE VERIFICAR]) | Abierto. |
| 3 | Elaboration, punto 3 | Peso real de `index.html` tras el cambio | Medido en la Construction I y en los commits (tabla de arriba); la estimación de D3 de la Elaboration quedó superada. |
| 4 | Elaboration, punto 4 (y commit 4, punto 2) | Colores y medidas provisionales | Abierto: falta la aprobación de Gerson tras ver los archivos; la lista de textos de estado de PI y de RADAR se atendió en los commits 2 y 4. |
| 5 | Elaboration, punto 5 | Paneles inmovilizados (descartados por la librería, aceptado por Gerson) | Abierto, sin decisión nueva. |
| 6 | Elaboration, punto 6 | GE sin exportación | Abierto: queda fuera hasta que exista la matriz. |
| 7 | Commit 1, punto 1 | AE con variables sin marca no se abrió en Excel (una columna sin celdas se ve vacía) | Abierto; el juez abrió AE de 27 variables y AE de cinco variables, no el de sin marca. |
| 8 | Commit 1, punto 2 | Alcance de la auditoría (30 variantes por matriz, semilla fija) | Abierto. |
| 9 | Commit 1, punto 3 | Fecha de Lima en Git Bash | Resuelto en la práctica: las fechas de los marcadores salen de PowerShell con la zona "SA Pacific Standard Time". |
| 10 | Commit 1, punto 4 | Comentarios con "26 casos" | Resuelto en el commit 2. |
| 11 | Commit 2, punto 1 | Colores y medidas provisionales | Es el punto 4 de esta lista. |
| 12 | Commit 2, punto 2 | Bordes solo en celdas con dato | Abierto. |
| 13 | Commit 2, punto 3 | Altura de las filas con texto ajustado (solo se fija la de los títulos) | Abierto; el juez no vio texto cortado en los archivos que abrió, pero no consta qué filas miró. |
| 14 | Commit 2, punto 4 | Una combinada de una sola celda puede pedir reparación en Excel (recuerdo del juez) | Abierto; nunca se genera y X.56 lo vigila. |
| 15 | Commit 2, punto 5 | La columna Avisos de Seguimiento no lleva color | Abierto (propuesta del juez). |
| 16 | Commit 2, punto 6 | Excel de escritorio sin abrir | Parcial, ver el punto 1. |
| 17 | Commit 2, punto 7 | Texto de estado "Inválido" de D4 frente a "Inválida" del Exportador | Abierto. |
| 18 | Commit 2, punto 8 | El JSON de la instantánea no guarda formatos ni propiedades de hoja | Abierto: quien lo regenere con `--escribir` los guardará. Vale para las nueve matrices (commits 4 y 5). |
| 19 | Commit 3, punto 1 | Cómo reacciona Excel a `Infinity` y a un texto de 401 caracteres | Abierto. |
| 20 | Commit 3, punto 2 | Redacción del texto de reemplazo ("Infinity", "-Infinity", "NaN") | Abierto. |
| 21 | Commit 3, punto 3 | `redondear` desborda desde unos 1.8e302 | Abierto, no corregido. |
| 22 | Commit 3, punto 4 | Cálculos que desborden en EFI, EFE, MPC, PEYEA, MIE y AE | Abierto. |
| 23 | Commit 3, punto 5 | Pantalla con valores que desbordan | Abierto. |
| 24 | Commit 3, punto 6 | La lista de H1 (309 dígitos) | Abierto, queda por confirmar que el juez acepta la medición. |
| 25 | Commit 4, punto 2 | Las decisiones D2 y D3 del commit 4 son del juez y no se consultaron con Gerson | Abierto. |
| 26 | Commit 4, punto 3 | Lista de líneas de resumen (D4): RADAR sin líneas y los Datos sin resumen | Abierto. |
| 27 | Commit 4, punto 4 | Huecos sin pintar (diagonal de Datos de AE, calificaciones vacías de RADAR, Marca vacía, Puntaje no calculado) | Abierto. |
| 28 | Commit 4, punto 5 | Columna ancha en Datos de AE por un nombre largo | Abierto. |
| 29 | Commit 4, punto 6 | Colores de estado de RADAR (Vacío e Incompleto comparten el amarillo) | Abierto; el juez vio los colores de RADAR con estados mezclados e inválidos (H4) y no se registró objeción. |
| 30 | Commit 5, punto 1 | Aspecto de los enteros mostrados como 1.00, almohadillas con los anchos nuevos y un entero muy grande | Parcial: el juez no vio almohadillas en seis archivos (H4); el entero muy grande no se midió en Excel. |
| 31 | Commit 5, punto 2 | La definición de grupo (D2) y la regla de ancho (D3) del commit 5 son del juez y no se consultaron con Gerson | Abierto. |
| 32 | Commit 5, punto 3 | Las líneas de resumen sueltas forman su propio grupo y las filas de la Casa de PI forman un solo grupo por columna | Abierto; el juez vio 10.00 junto a 11.40 en la Casa de PI (H4). |
| 33 | Commit 5, punto 4 | Un decimal muy pequeño (0.004) se ve 0.00 aunque su valor guardado es completo | Abierto. |
| 34 | Commit 5, punto 5 | Los grupos de Datos de AE son enteros por validación y la regla no se dispara ahí | Abierto. |
| 35 | Commit 5, punto 7 | Enteros de 21 dígitos o más: `toFixed(2)` da notación científica | Medido en memoria en este commit (tabla de (d)); lo que muestra Excel sigue sin medirse. |
| 36 | Commit 6 | La versión de Excel de H4 no se anotó y los archivos del juez no están en el repositorio | Abierto. |
| 37 | Commit 6 | `sanearNoFinitos(entrada)` no es un mutante equivalente: BCG puede dejar un Infinity en la entrada y ninguna prueba falla sin la llamada | Abierto, no corregido (D8). [ACTUALIZADO en la Construction II, commit 7, 2026-12-11: el hueco lo cierra la prueba X.79; la suite pasa a 175] |
| 38 | Commit 6 | En PI, un entero formateado puede fijar el ancho de una columna (1 o 2 caracteres de diferencia con importancias de 14 o más dígitos) | Cubierto por X.78; no es un defecto. |
| 39 | Commit 6 | Los enteros de 21 dígitos o más (a partir de 1e21) quedan con un ancho menor que el texto completo; el tramo entre 1e30 y 1e43 es interpolado | Abierto, no corregido (D8). |
| 40 | Commit 6 | Las celdas que el texto de CP-177 y CP-178 no nombra (numeración, encabezados de la Casa, nombres de actividades y siete renglones de Seguimiento) las escribió Claude Code en X.76 | Abierto: conviene que el juez confirme esa transcripción. |
| 41 | Commit 6 | La Referencia de CP-193 sale de lo que el código escribe con el estado en memoria (EFI y EFE en el orden de creación de CP-40 y CP-42; PEYEA con los valores de D5 4.1 y nombres "Factor n" porque CP-44 no los nombra); no se abrió en Excel | Abierto. |
| 42 | Commit 6 | Lo que no se puede comprobar en memoria: avisos en pantalla, descarga, Vista protegida y el aspecto en Excel | Abierto: es la Transition. |

**Pasos pendientes de la Transition (sin resultado todavía).** Ninguno de estos pasos se hizo:

1. Que Gerson ejecute CP-187 a CP-194 en Excel de escritorio y marque sus casillas.
2. Que Gerson ejecute CP-176 a CP-181 en Excel (con la nota de arriba para leerlos) y marque sus casillas.
3. Que el juez verifique los resultados en un navegador real y en los archivos de Gerson, y decida qué hacer con los puntos 37 y 39 de la lista.
4. Que el juez autorice el push de los seis commits locales (3d6c4f0, 478b42a, 536126f, 0b96a0c, 69d2669 y el de este cierre) y que Gerson lo ejecute. [ACTUALIZADO en la Construction II, commit 7, 2026-12-11: ahora son siete commits locales (3d6c4f0, 478b42a, 536126f, 0b96a0c, 69d2669, 6f2a70e y el de este cierre); el hueco lo cierra la prueba X.79 y la suite pasa a 175]
5. Que se verifique el sitio publicado después del push.

### Commit 7: cierre del hueco de pruebas de sanearNoFinitos(entrada)

**Qué hace este commit y qué no.** Cierra el hueco que el commit 6 dejó registrado (punto 37 de la lista consolidada): la llamada `sanearNoFinitos(entrada)` de `hojasExportacion` se podía quitar sin que ninguna prueba fallara. Hace dos cosas: agrega la prueba X.79 a `tests/elaboration1.test.js` (solo líneas agregadas, después de X.78) y actualiza este archivo para que diga que el hueco quedó cerrado. No cambia ningún comportamiento: `index.html`, el JSON de la instantánea y el contenido del script `sheetjs` quedan idénticos a los del commit 6. No se marcó ninguna casilla "¿Pasó?", no se agregó ningún caso manual y no se cambió el texto de ningún caso. Las mediciones son de Claude Code, hechas el 2026-12-11 en memoria, con copias temporales fuera del repositorio. Excel de escritorio no se abrió.

**Hechos de partida**

| Hecho | Estado |
|---|---|
| H1. Línea base: HEAD 6f2a70e (padre 69d2669), suite 174 de 174; `index.html` de 690 077 bytes (SHA-256 `0de698bae697bb02942b27c5e6494a5bea2affa0d9389e60e8fd2c64e4d24a60`), `VUP.md` de 969 463 bytes (`6f71d8ac24b1da5bafe4dffb37072169fd06734fabb67bf71b98e56491a7ebc4`), `tests/elaboration1.test.js` de 544 791 bytes (`974f8ec5f58cc5f497da213a464b4d3d015839849008672e5454a429732de343`), JSON de la instantánea `47a56ec1cda9540da28558ac7e6eefd02871e25dca2b4d164f955134db06ebe1`, contenido del script `sheetjs` `575d383e327c74ae406ccb2d88edb050acdc5dc0fff9929ce3e070ccbf4f200c`. | Reproducido con `git show`: todos los valores coinciden. |
| H2. Un BCG de dos divisiones con `participacionRelativa` de 401 dígitos en la división A pasa la evaluación (estado ok). Con la llamada, la celda D2 de Datos es el texto "Infinity"; sin ella, el número Infinity, y la suite seguía en 174 de 174. | Reproducido (primera tabla de abajo). |
| H3. Lo que cubría X.59 a X.63: ninguna prueba hacía llegar un número no finito a la entrada de BCG. | Confirmado leyendo `tests/elaboration1.test.js`: solo X.61 llama a `sanearNoFinitos` de forma directa (con filas a mano), y los desbordes que X.61 provoca por el camino real caen en la salida; X.59 y X.60 conservan en Datos el texto tecleado (PI y RADAR); el barrido de BCG de X.63 usa `participacionRelativa` solo entre "1.80", "0.40", "2,5", "1.5", "0.3" y "0". |
| H4. Líneas de este archivo que decían que el hueco existe. | Confirmadas con grep: FE.12 de la Elaboration, la fila de X.61 del commit 3, la frase sobre H5(b) del commit 3 y las filas de los puntos de la subsección del commit 6 (H5 de la tabla de hechos, la fila (b) de la tabla de mediciones, la fila de FE.12, la fila de los mutantes y el punto 37). Todas llevan ahora un marcador `[ACTUALIZADO en la Construction II, commit 7]`; el texto original no se tocó. |
| H5. BCG acepta `participacionRelativa` de 401 dígitos y rechaza esa misma entrada en ingresos, utilidades y crecimiento. | Reproducido (primera tabla). No se sabe si es intencional; la validación de ese campo (línea 453 de `index.html`) solo exige que el número sea mayor que 0 y un Infinity lo cumple. No se corrige (D5). [VERIFICAR] |

**Mediciones de la tarea 1** (en copias de `git show` de `index.html` y de `tests/instantanea_exportacion.js`, fuera del repositorio; los scripts no se guardan en él)

(a) BCG de dos divisiones (A con ingresos 500, utilidades 100, participación relativa 1.80, crecimiento 15; B con 300, 30, 0.40 y 12), cambiando un campo de la división A. Se contaron los números no finitos de las filas que devuelve `hojasExportacion`. "Con la llamada" es el código del repositorio; "sin la llamada" es una copia con esa única línea quitada.

| Caso | Estado de la evaluación | Con las dos llamadas | Sin `sanearNoFinitos(entrada)` | Sin `sanearNoFinitos(salida)` |
|---|---|---|---|---|
| participacionRelativa de 401 dígitos | ok | entrada: ningún no finito, el texto "Infinity" en la fila 1 columna 3 (Datos D2); salida: ninguno | entrada: 1 (el número Infinity en la fila 1 columna 3); salida: ninguno | igual que con las dos llamadas |
| crecimiento de 401 dígitos | inválida ("el crecimiento del mercado (%) debe ser un número mayor o igual a -100") | no llega al Exportador | igual | igual |
| utilidades de 401 dígitos | inválida ("las utilidades deben ser un número") | no llega | igual | igual |
| ingresos de 401 dígitos | inválida ("los ingresos deben ser un número mayor o igual a 0") | no llega | igual | igual |
| ingresos de 1e307 en A y B (utilidades 10) | ok | entrada: ninguno; salida: ninguno, el total aparece como el texto "Infinity" en la fila 4 columna 1 (Resultados B5) | igual que con las dos llamadas | salida: 1 (el número Infinity en esa celda) |

(b) Barrido de un campo a la vez con un valor de 401 dígitos (un 1 seguido de 400 ceros) en el caso guía de cada matriz (BCG 1.1, EFI 2.1, EFE 2.2, MPC 3.1, PEYEA 4.1, MIE 5.1, AE X.6, RADAR completo) y en la guía D-PI4 de PI (las tres importancias, los tres valores de la escala, las duraciones y los porcentajes de avance). Se reemplazó cada campo numérico, o texto numérico, por la cadena de 401 dígitos, uno por vez. "NF" es número no finito en las filas de entrada o de salida, o en una celda del libro.

| Matriz | Variantes | Rechazadas por la evaluación | Llegan al Exportador | Con NF con las dos llamadas | Con NF sin `sanearNoFinitos(entrada)` | Con NF sin `sanearNoFinitos(salida)` |
|---|---|---|---|---|---|---|
| BCG | 16 | 12 | 4 (participacionRelativa de cada una de las cuatro divisiones) | 0 | 4, todas en la entrada y el libro | 0 |
| EFI | 12 | 12 | 0 | 0 | 0 | 0 |
| EFE | 12 | 12 | 0 | 0 | 0 | 0 |
| MPC | 16 | 16 | 0 | 0 | 0 | 0 |
| PEYEA | 16 | 16 | 0 | 0 | 0 | 0 |
| MIE | 24 | 24 | 0 | 0 | 0 | 0 |
| AE | 12 | 12 | 0 | 0 | 0 | 0 |
| RADAR | 56 | 0 | 56 | 0 | 0 | 0 |
| PI | 17 | 0 | 17 | 0 | 0 | 0 |

No hay otro camino que `participacionRelativa` de BCG (D4): en RADAR y PI el texto tecleado llega a Datos como texto por el código de esas dos matrices (X.59 y X.60), y las demás matrices rechazan el valor. Quitar las dos llamadas a la vez da el mismo resultado que quitar solo la de la entrada en este barrido. El barrido no incluye desbordes de la salida, que X.61 cubre con PI y BCG de 1e307 (última fila de la tabla (a)), ni combinaciones de varios campos, ni otras longitudes. [VERIFICAR]

(c) Lo que cubría cada prueba, leído de `tests/elaboration1.test.js`:

| Prueba | Llama a `sanearNoFinitos` | Hace llegar un no finito a la entrada | Hace llegar un no finito a la salida |
|---|---|---|---|
| X.61 | De forma directa (filas a mano) y por el camino real | No | Sí: PI con importancias, escala y porcentajes de 1e308, y BCG con ingresos de 1e307 |
| X.59, X.60, X.62 y X.63 | Por el camino real | No: X.59 y X.60 comprueban el texto tecleado en Datos (PI y RADAR); X.62 relee los libros de X.59 a X.61; X.63 barre valores de hasta 309 dígitos en los campos de BCG y de PI (401 en PI) | Cuáles de sus variantes dan un no finito en la salida no se midió; quitar la llamada de la salida hace fallar a X.59, X.62 y X.63 (verificación (b) de abajo). [VERIFICAR] |
| X.79 (nueva) | Por el camino real | Sí: BCG con `participacionRelativa` de 401 dígitos | No |

**La prueba nueva X.79 (FE.12)**

Escrita a mano, sin leer los valores esperados de `index.html`, de la instantánea ni de `ESTILOS_EXPORTACION`. Comprueba dos niveles: las filas que devuelve `hojasExportacion('BCG', ...)` y el libro que escribe `Exportador.exportarXLSX` por el camino real (con `XLSX.writeFile` capturado, el estado y la evaluación reales). Reutiliza los ayudantes de X.59 a X.61. Tres casos, todos con las divisiones A (500, 100, 15) y B (300, 30, 0.40 y 12):

- **Caso A, el hueco.** `participacionRelativa` de A de 401 dígitos. La evaluación da ok; en las filas de `hojasExportacion` no hay números no finitos ni en la entrada ni en la salida y la fila 1 columna 3 de la entrada es el texto "Infinity"; en el libro, Datos D2 es el texto "Infinity" (tipo s), A2 y A3 son "A" y "B", y B2, C2, E2, B3, C3, D3 y E3 son los números 500, 100, 15, 300, 30, 0.4 y 12 (tipo n); en Resultados, A es "Estrella" y B "Interrogante", Total ingresos 800 (B5) y Total utilidades 130 (B6); ninguna celda no finita ni de tipo error; datos y resultado quedan iguales a su copia previa.
- **Caso B, control de finitos grandes.** `participacionRelativa` de 309 dígitos (1e308, finito). La evaluación da ok (no hizo falta bajar a 1e300) y Datos D2 sigue siendo el número 1e308 (tipo n). Cómo trata Excel un número de esa magnitud no se midió. [VERIFICAR]
- **Caso C, control normal.** `participacionRelativa` de "1.80". Datos D2 es el número 1.8 (tipo n) y la hoja Resultados es idéntica, celda por celda en valor y tipo, a la del caso A (en los dos casos la división A supera 1 y se clasifica igual); los rangos de las dos hojas son A1:E3 (Datos) y A1:D6 (Resultados), iguales en A y C. Esta es la única comparación entre dos salidas del código y está justificada porque los dos casos clasifican igual.

Pasó de inmediato (175 de 175), como se esperaba: describe un comportamiento que ya existía y la llamada está puesta. Su valor se demuestra con la verificación por acción:

| Cambio hecho (solo en la copia de `index.html`) | Resultado | Qué nombra |
|---|---|---|
| (a) Quitar la línea `sanearNoFinitos(entrada)` | Falla solo X.79 (174 de 175): confirma que antes del commit el hueco era real y que X.79 es la única prueba que lo vigila | "caso A, filas de hojasExportacion (entrada): no debía haber números no finitos y hay [1][3] = Infinity"; "la celda D2 de Datos debía ser el texto "Infinity" y es Infinity (number)"; "caso A, hoja Datos, celda D2: se esperaba el texto "Infinity" (tipo s) y salió el valor Infinity (tipo n)" |
| (b) Quitar la línea `sanearNoFinitos(salida)` | Fallan X.59, X.61, X.62 y X.63 (171 de 175); X.79 no la detecta, porque el caso A no tiene no finitos en la salida | X.61: "PI, las tres importancias en 1e308, hoja Resultados, celda B4: se esperaba el texto "Infinity" (tipo s) y salió el valor Infinity (tipo n)" |
| (c) El guardián escribe "inf" en lugar de "Infinity" | Fallan X.61, X.62 y X.79 (172 de 175) | X.79: "caso A, hoja Datos, celda D2: se esperaba el texto "Infinity" (tipo s) y salió un texto de 3 caracteres ("inf") (tipo s)"; X.61: "la fila mezclada debía quedar como ["Infinity","-Infinity","NaN", ...] y quedó como ["inf", ...]" |
| (d) El guardián también convierte en texto los números finitos de más de 1e300 | Fallan X.59, X.61, X.62 y X.79 (171 de 175) | X.79: "caso B, hoja Datos, celda D2: se esperaba el número 1e+308 (tipo n) y salió un texto de 6 caracteres ("1e+308") (tipo s)"; X.61: "los números finitos (también los muy grandes y los negativos) debían quedar como números sin cambio" |
| (e) `Exportador.exportarXLSX` reescribe Datos D2 de BCG como el número Infinity después de armar la hoja (línea agregada en la copia, solo si la celda vale "Infinity") | Falla solo X.79 (174 de 175), y solo la parte del libro: las filas que devuelve `hojasExportacion` siguen bien, lo que demuestra que los dos niveles son independientes | "caso A, hoja Datos, celda D2: se esperaba el texto "Infinity" (tipo s) y salió el valor Infinity (tipo n)" y "es un número no finito (Infinity, tipo n)" |

Ninguna mutación pasó sin hacer fallar la prueba que corresponde: X.79 no es decorativa. La mutación (e) es una alteración artificial para separar los dos niveles, no un defecto probable.

**Cobertura de FE.12 ahora.** X.61 (el guardián con filas a mano y los desbordes de la salida por el camino real) y X.79 (la entrada de BCG por el camino real, en las filas y en el libro), con X.59, X.60, X.62 y X.63 como apoyo. Cada una de las dos llamadas de `hojasExportacion` tiene ahora una prueba que falla si se quita: la de la entrada, X.79; la de la salida, X.59, X.61, X.62 y X.63.

**Cifras de este commit.** `index.html`, el JSON de la instantánea y el contenido del script `sheetjs` quedan sin cambio (mismos tamaños y SHA-256 que en H1). `tests/elaboration1.test.js` solo recibió líneas agregadas (la prueba X.79); ninguna prueba existente ni su título cambió. La suite pasa de 174 a 175 comprobaciones, todas correctas. `VUP.md` del commit 6 (el archivo antes de escribir esta subsección): 969 463 bytes, SHA-256 `6f71d8ac24b1da5bafe4dffb37072169fd06734fabb67bf71b98e56491a7ebc4`. El tamaño y el SHA-256 de este mismo `VUP.md` no constan aquí: cambiarían al escribirlos; los entrega el informe del commit.

**Fila del commit 7 para la cadena de commits.** La tabla "Los seis commits locales de la Construction II" de la subsección del commit 6 no se reescribe; esta fila la continúa.

| Commit | Resumen | Suite al terminar | `index.html`: bytes y SHA-256 | JSON de la instantánea | Contenido de `sheetjs` |
|---|---|---|---|---|---|
| 6f2a70e (commit 6) | Pruebas finales y registro de cierre | 174 de 174 | 690 077; `0de698bae697bb02942b27c5e6494a5bea2affa0d9389e60e8fd2c64e4d24a60` | `47a56ec1cda9540da28558ac7e6eefd02871e25dca2b4d164f955134db06ebe1` | `575d383e327c74ae406ccb2d88edb050acdc5dc0fff9929ce3e070ccbf4f200c` |
| Commit 7 (este) | Prueba X.79 y actualización del registro | 175 de 175 | 690 077, sin cambio; el mismo SHA-256 | el mismo | el mismo |

**Puntos [VERIFICAR] que cambian.** En la lista consolidada de la subsección del commit 6:

- **Punto 37 (`sanearNoFinitos(entrada)` sin prueba): cerrado.** Lo cubre X.79 (verificación (a) de arriba).
- **Punto 38 (ancho de PI con un entero formateado): sin cambio.** Sigue cubierto por X.78.
- **Puntos 36 y 39 a 42: sin cambio.**

Puntos nuevos de este commit, numerados a continuación de los del commit 6:

| N.º | Origen | Asunto | Estado |
|---|---|---|---|
| 43 | Commit 7 | H5: BCG acepta `participacionRelativa` de 401 dígitos (la validación solo exige un número mayor que 0, y Infinity lo es) y rechaza esa misma entrada en ingresos, utilidades y crecimiento | Abierto, no corregido (D5): no se sabe si es intencional; decide el juez con Gerson. |
| 44 | Commit 7 | En Datos de BCG, una participación relativa de 401 dígitos sale como el texto "Infinity" y no como el texto tecleado (de 401 caracteres), a diferencia de PI y RADAR, donde Datos conserva lo tecleado (X.59 y X.60) | Abierto: lo fija X.79 tal como es hoy; si se quisiera conservar lo tecleado, sería otra decisión. |
| 45 | Commit 7 | Cómo trata Excel un número de 1e308 en una celda (caso B de X.79); no se midió | Abierto. |
| 46 | Commit 7 | El barrido de la tarea 1(b) cubre un campo a la vez, con 401 dígitos y en el caso guía de cada matriz; combinaciones de campos, otras longitudes y otros casos no se midieron | Abierto. |
| 47 | Commit 7 | La mutación (e) de la verificación de X.79 es una línea artificial agregada en la copia; demuestra que los dos niveles son independientes, no que ese defecto sea probable | Informativo. |

**Pasos pendientes de la Transition (sin resultado todavía).** Ninguno de estos pasos se hizo:

1. Que Gerson ejecute CP-187 a CP-194 en Excel de escritorio y marque sus casillas.
2. Que Gerson ejecute CP-176 a CP-181 en Excel (con la nota "Cómo leer CP-176 a CP-181 con el formato nuevo" de la subsección del commit 6) y marque sus casillas.
3. Que el juez verifique los resultados en un navegador real y en los archivos de Gerson, y decida qué hacer con los puntos 39 y 43 de la lista.
4. Que el juez autorice el push de los siete commits locales (3d6c4f0, 478b42a, 536126f, 0b96a0c, 69d2669, 6f2a70e y el de este cierre) y que Gerson lo ejecute.
5. Que se verifique el sitio publicado después del push.
