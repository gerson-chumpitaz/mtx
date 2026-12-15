'use strict';
// Verifica Validador, MotorCalculo y Exportador de index.html contra las pruebas Given-When-Then de Elaboration I
// (Módulo 1: pruebas 1.1 a 6.1; Módulo 2, Análisis Estructural: pruebas AE.1 a AE.10; Módulo 3, Radar Estratégico: pruebas RE.1 a RE.13; Módulo 4, Priorización de Iniciativas, Motor de Cálculo: pruebas PI.5 a PI.29 y X.8 y X.9; Validador y Persistencia: pruebas PI.1, PI.8, PI.13, PI.17, PI.21, PI.23, PI.24, PI.26 y PI.30, y X.10 a X.13; ruta de guardado compartida y refuerzo del Validador: X.14 y X.15; Vista de la Casa: X.16 a X.21; fichas: X.22 a X.25; cronograma: X.26 a X.28; vista del cronograma: X.29 a X.34; vista del seguimiento: X.35 a X.39; exportador de PI: X.40 y X.41; cobertura del exportador de PI: X.42; Módulo 5, Parte A, Motor de evaluación: pruebas PA.3 a PA.12, PA.14 a PA.17 y PA.19 a PA.21 (la parte del Motor) y X.80 y X.81; Módulo 5, Parte A, Motor de diagnóstico: pruebas PA.13, PA.23 y PA.24 (la parte del Motor) y X.82; Módulo 5, Parte A, Motor de la Historia 3: pruebas PA.26 a PA.30, PA.32 y PA.33 (la parte del Motor) y X.83; Módulo 5, Parte A, Validador: pruebas X.84 a X.93 (la parte del Validador de PA.2, PA.5 a PA.7, PA.20, PA.22, PA.25, PA.27, PA.28, PA.30 y PA.35); Módulo 5, Parte A, Estado: pruebas X.94 a X.103 (la parte del Estado de PA.18, PA.20, PA.31, PA.34, PA.35 y PA.36 a PA.38); Módulo 5, Parte A, Recorrido y evaluarPE: pruebas X.104 a X.113 (el estado de las etapas de CD8 y el retorno de evaluarPE)).
// Uso: node tests/elaboration1.test.js   (sin dependencias; el navegador no interviene)

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const raiz = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(raiz, 'index.html'), 'utf8');
const vupTexto = fs.readFileSync(path.join(raiz, 'VUP.md'), 'utf8');

function scriptPorId(id) {
  const coincidencia = html.match(new RegExp('<script id="' + id + '">([\\s\\S]*?)</script>'));
  if (!coincidencia) throw new Error('No se encontró <script id="' + id + '"> en index.html');
  return coincidencia[1];
}

// El script de la app no toca el DOM al cargarse fuera del navegador (document no existe).
// Además de los seis componentes devuelve evaluarMatriz y fijarEstado, para probar el estado "vacía", "inválida" u "ok" de una
// matriz con el mismo evaluarMatriz de la aplicación (usa la variable de módulo "estado", que la rutina de arranque no llena en Node).
function cargarApp(contextoExtra) {
  const contexto = vm.createContext(Object.assign({ console }, contextoExtra || {}));
  return vm.runInContext(
    scriptPorId('app') + '\n;({ Validador, MotorCalculo, MotorGraficos, Persistencia, Exportador, Vista, evaluarMatriz, tieneDescripcion, aDiaNumero, esDuracionValida, esPorcentajeValido, ladoDelCorte, umbralPorDefecto, piVacio, piValido, MATRICES, fijarEstado: (nuevo) => { estado = nuevo; } });',
    contexto
  );
}

const app = cargarApp();
const { Validador, MotorCalculo, MotorGraficos, Persistencia, Exportador, Vista } = app;

// ---------------------------------------------------------------------------
const resultados = [];
function prueba(id, descripcion, funcion) {
  const fallos = [];
  const esperar = (condicion, detalle) => { if (!condicion) fallos.push(detalle); };
  const igual = (real, esperado, detalle) => {
    const coincide = typeof esperado === 'number' ? Math.abs(real - esperado) < 0.005 : JSON.stringify(real) === JSON.stringify(esperado);
    if (!coincide) fallos.push(detalle + ': se esperaba ' + JSON.stringify(esperado) + ' y salió ' + JSON.stringify(real));
  };
  try { funcion(esperar, igual); } catch (error) { fallos.push('excepción: ' + error.message); }
  resultados.push({ id, descripcion, ok: fallos.length === 0, fallos });
}
const fila = (matriz, datos) => {
  const validacion = Validador.validar(matriz, datos);
  if (!validacion.valido) throw new Error('la validación rechazó los datos: ' + validacion.errores.join(' | '));
};

// ---------------------------------------------------------------------------
// Historia 1: BCG
prueba('1.1', 'BCG: cuadrantes y tamaño de burbuja', (esperar, igual) => {
  const datos = { tamanoPor: 'ingresos', divisiones: [
    { nombre: 'A', ingresos: '500', utilidades: '100', participacionRelativa: '1.80', crecimiento: '15' },
    { nombre: 'B', ingresos: '300', utilidades: '30', participacionRelativa: '0.40', crecimiento: '12' },
    { nombre: 'C', ingresos: '150', utilidades: '60', participacionRelativa: '1.50', crecimiento: '4' },
    { nombre: 'D', ingresos: '50', utilidades: '10', participacionRelativa: '0.30', crecimiento: '2' }
  ] };
  fila('BCG', datos);
  const r = MotorCalculo.calcularBCG(datos.divisiones);
  igual(r.divisiones.map((d) => d.cuadrante), ['Estrella', 'Interrogante', 'Vaca lechera', 'Perro'], 'cuadrantes');
  igual(r.totalIngresos, 1000, 'ingresos totales');
  igual(r.totalUtilidades, 200, 'utilidades totales');
  r.divisiones.forEach((d, i) => {
    igual(d.porcentajeIngresos, [50, 30, 15, 5][i], '% ingresos de ' + d.nombre);
    igual(d.porcentajeUtilidades, [50, 15, 30, 5][i], '% utilidades de ' + d.nombre);
  });
  igual(r.divisiones.reduce((s, d) => s + d.porcentajeIngresos, 0), 100, 'suma % ingresos');
  igual(r.divisiones.reduce((s, d) => s + d.porcentajeUtilidades, 0), 100, 'suma % utilidades');
});

// Historia 2: EFI y EFE
const factoresEFI = () => [
  { tipo: 'fortaleza', peso: 0.20, clasificacion: 4 }, { tipo: 'fortaleza', peso: 0.15, clasificacion: 4 }, { tipo: 'fortaleza', peso: 0.10, clasificacion: 3 },
  { tipo: 'debilidad', peso: 0.25, clasificacion: 1 }, { tipo: 'debilidad', peso: 0.20, clasificacion: 2 }, { tipo: 'debilidad', peso: 0.10, clasificacion: 1 }
];
const factoresEFE = () => [
  { tipo: 'oportunidad', peso: 0.25, clasificacion: 4 }, { tipo: 'oportunidad', peso: 0.20, clasificacion: 3 }, { tipo: 'oportunidad', peso: 0.10, clasificacion: 2 },
  { tipo: 'amenaza', peso: 0.25, clasificacion: 3 }, { tipo: 'amenaza', peso: 0.15, clasificacion: 2 }, { tipo: 'amenaza', peso: 0.05, clasificacion: 1 }
];

prueba('2.1', 'EFI débil (total 2.45)', (esperar, igual) => {
  fila('EFI', { factores: factoresEFI() });
  const r = MotorCalculo.calcularEFI(factoresEFI());
  igual(r.sumaPesos, 1, 'suma de pesos');
  igual(r.factores.map((f) => f.ponderado), [0.80, 0.60, 0.30, 0.25, 0.40, 0.10], 'ponderados');
  igual(r.total, 2.45, 'total EFI');
  igual(r.diagnostico, 'posición interna débil', 'diagnóstico');
});

prueba('2.2', 'EFE que aprovecha oportunidades (total 2.90)', (esperar, igual) => {
  fila('EFE', { factores: factoresEFE() });
  const r = MotorCalculo.calcularEFE(factoresEFE());
  igual(r.sumaPesos, 1, 'suma de pesos');
  igual(r.factores.map((f) => f.ponderado), [1.00, 0.60, 0.20, 0.75, 0.30, 0.05], 'ponderados');
  igual(r.total, 2.90, 'total EFE');
  igual(r.diagnostico, 'la organización aprovecha oportunidades y evita amenazas por encima del promedio', 'diagnóstico');
});

prueba('2.3', 'Pesos que no suman 1 (0.95)', (esperar, igual) => {
  const factores = factoresEFI();
  factores[5].peso = 0.05;
  const v = Validador.validar('EFI', { factores });
  esperar(v.valido === false, 'la validación debía rechazar los datos');
  esperar(v.errores.some((e) => e.includes('0.95') && e.includes('1.00')), 'el mensaje debía mostrar 0.95 y 1.00: ' + JSON.stringify(v.errores));
  igual(MotorCalculo.calcularEFI(factores).total, 2.40, 'total aritmético (referencia)');
});

prueba('2.4', 'Tolerancia de punto flotante (0.6 + 0.3 + 0.1)', (esperar) => {
  esperar(0.6 + 0.3 + 0.1 !== 1, 'precondición: la suma en punto flotante no debe ser exactamente 1');
  const factores = [
    { tipo: 'oportunidad', peso: 0.6, clasificacion: 4 }, { tipo: 'oportunidad', peso: 0.3, clasificacion: 3 }, { tipo: 'amenaza', peso: 0.1, clasificacion: 2 }
  ];
  esperar(Validador.validarPesos(factores) === true, 'validarPesos debía aceptar la suma como 1');
  esperar(Validador.validar('EFE', { factores }).valido === true, 'validar debía aceptar el EFE');
});

// Historia 3: MPC
const factoresMPC = (pesos) => [
  { nombre: 'Participación de mercado', peso: pesos[0] }, { nombre: 'Competitividad de precios', peso: pesos[1] },
  { nombre: 'Calidad del producto', peso: pesos[2] }, { nombre: 'Lealtad del cliente', peso: pesos[3] }
];
const empresasMPC = () => [
  { nombre: 'Mi empresa', clasificaciones: [3, 2, 4, 3] }, { nombre: 'Competidor A', clasificaciones: [4, 3, 3, 2] }, { nombre: 'Competidor B', clasificaciones: [2, 4, 2, 4] }
];

prueba('3.1', 'MPC: mi empresa frente a dos competidores', (esperar, igual) => {
  const factores = factoresMPC([0.30, 0.25, 0.25, 0.20]);
  fila('MPC', { factores, empresas: empresasMPC() });
  const r = MotorCalculo.calcularMPC(factores, empresasMPC());
  igual(r.empresas.map((e) => e.total), [3.00, 3.10, 2.90], 'totales (mi empresa, A, B)');
  igual(r.empresas[0].ponderados, [0.90, 0.50, 1.00, 0.60], 'ponderados de mi empresa');
  igual(r.empresas[1].ponderados, [1.20, 0.75, 0.75, 0.40], 'ponderados de A');
  igual(r.empresas[2].ponderados, [0.60, 1.00, 0.50, 0.80], 'ponderados de B');
  igual(r.ranking.map((e) => e.nombre), ['Competidor A', 'Mi empresa', 'Competidor B'], 'orden');
  igual(r.posicionPropia, 2, 'posición de mi empresa');
  igual(r.totalEmpresas, 3, 'cantidad de empresas');
});

prueba('3.2', 'MPC: los pesos se comparten entre todas las empresas', (esperar, igual) => {
  const factores = factoresMPC([0.10, 0.50, 0.20, 0.20]);
  fila('MPC', { factores, empresas: empresasMPC() });
  const r = MotorCalculo.calcularMPC(factores, empresasMPC());
  igual(r.empresas.map((e) => e.total), [2.70, 2.90, 3.40], 'totales (mi empresa, A, B)');
  igual(r.ranking.map((e) => e.nombre), ['Competidor B', 'Competidor A', 'Mi empresa'], 'orden');
  igual(r.posicionPropia, 3, 'posición de mi empresa');
});

// Historia 4: PEYEA
function casoPEYEA(id, nombre, ejes, promedios, x, y, cuadrante) {
  prueba(id, 'PEYEA: perfil ' + nombre, (esperar, igual) => {
    fila('PEYEA', ejes);
    const r = MotorCalculo.calcularPEYEA(ejes);
    igual(r.promedios.FF, promedios[0], 'FF');
    igual(r.promedios.FI, promedios[1], 'FI');
    igual(r.promedios.VC, promedios[2], 'VC');
    igual(r.promedios.EE, promedios[3], 'EE');
    igual(r.x, x, 'X');
    igual(r.y, y, 'Y');
    igual(r.vector, { x, y }, 'vector');
    igual(r.cuadrante, cuadrante, 'cuadrante');
  });
}
casoPEYEA('4.1', 'agresivo', { FF: [5, 4, 4, 3], FI: [4, 5, 3], VC: [-2, -3, -1, -2], EE: [-3, -2, -4, -3, -3] }, [4.00, 4.00, -2.00, -3.00], 2.00, 1.00, 'agresivo');
casoPEYEA('4.2', 'conservador', { FF: [5, 5, 5], FI: [1, 2], VC: [-4, -4], EE: [-2, -1, -3] }, [5.00, 1.50, -4.00, -2.00], -2.50, 3.00, 'conservador');
casoPEYEA('4.3', 'defensivo', { FF: [1, 2], FI: [1, 1], VC: [-4, -4, -4], EE: [-5, -5] }, [1.50, 1.00, -4.00, -5.00], -3.00, -3.50, 'defensivo');
casoPEYEA('4.4', 'competitivo', { FF: [1, 2, 3], FI: [5, 5, 5], VC: [-1, -2], EE: [-5, -5, -5] }, [2.00, 5.00, -1.50, -5.00], 3.50, -3.00, 'competitivo');

// Historia 5: MIE
function casoMIE(id, descripcion, totalEFI, totalEFE, nivelEFI, nivelEFE, celda, zona) {
  prueba(id, 'MIE: ' + descripcion, (esperar, igual) => {
    fila('MIE', { totalEFI, totalEFE });
    const r = MotorCalculo.ubicarMIE(totalEFI, totalEFE);
    igual(r.nivelEFI, nivelEFI, 'nivel EFI');
    igual(r.nivelEFE, nivelEFE, 'nivel EFE');
    igual(r.celda, celda, 'celda');
    if (zona) igual(r.zona, zona, 'zona');
  });
}
prueba('5.1', 'MIE: celda central con los totales de 2.1 y 2.2', (esperar, igual) => {
  const efi = MotorCalculo.calcularEFI(factoresEFI()).total;
  const efe = MotorCalculo.calcularEFE(factoresEFE()).total;
  igual(efi, 2.45, 'total EFI derivado');
  igual(efe, 2.90, 'total EFE derivado');
  const r = MotorCalculo.ubicarMIE(efi, efe);
  igual([r.nivelEFI, r.nivelEFE, r.celda, r.zona], ['promedio', 'promedio', 'V', 'retener y mantener'], 'ubicación');
});
casoMIE('5.2', 'esquina de crecimiento', 3.20, 3.50, 'fuerte', 'fuerte', 'I', 'crecer y construir');
casoMIE('5.3', 'esquina de cosecha', 1.80, 1.50, 'débil', 'débil', 'IX', 'cosechar o desinvertir');
prueba('5.4', 'MIE: valores en el límite de rango (EFE = 3.50)', (esperar, igual) => {
  const celdas = [1.99, 2.00, 2.99, 3.00].map((efi) => MotorCalculo.ubicarMIE(efi, 3.50).celda);
  igual(celdas, ['III', 'II', 'II', 'I'], 'celdas para EFI 1.99, 2.00, 2.99 y 3.00');
});

// Historia 6: GE (sin implementar por decisión del juez)
prueba('6.1', 'GE: sin lógica de posicionamiento (falla de forma explícita, sin resultado inventado)', (esperar) => {
  let lanzoUbicar = false, lanzoDibujar = false;
  try { MotorCalculo.ubicarGE({}); } catch (error) { lanzoUbicar = /pendiente/i.test(error.message); }
  try { MotorGraficos.dibujarGE({}); } catch (error) { lanzoDibujar = /pendiente/i.test(error.message); }
  esperar(lanzoUbicar, 'ubicarGE debía lanzar un error de módulo pendiente');
  esperar(lanzoDibujar, 'dibujarGE debía lanzar un error de módulo pendiente');
  const v = Validador.validar('GE', {});
  esperar(v.valido === false && /pendiente/i.test(v.errores[0]), 'validar("GE") debía indicar que está pendiente');
});

// Historia: Análisis Estructural (Módulo 2). El arnés verifica el cálculo, la validación y la persistencia; el dibujo de dibujarAE,
// la diagonal bloqueada en pantalla y el orden de la hoja Validadas se verifican en Construction III, en un navegador.
const { evaluarMatriz, fijarEstado } = app;
const nombresAE = (n) => Array.from({ length: n }, (_, i) => 'V' + (i + 1));
// Como el formulario: las calificaciones se guardan como texto y la diagonal es null.
const enTextoAE = (matriz) => matriz.map((fila) => fila.map((v) => (v === null ? null : String(v))));
const datosAE = (matriz, marcas) => ({ variables: nombresAE(matriz.length), matriz: enTextoAE(matriz), marcas: marcas || matriz.map(() => null) });
const matrizAE1 = () => [[null, 4, 0, 4], [1, null, 2, 4], [0, 1, null, 0], [0, 2, 0, null]];
const evaluarAE = (datos) => { fijarEstado({ datos: { AE: datos } }); return evaluarMatriz('AE'); };
// "igual" compara las listas con JSON exacto; para listas de números (proyecciones con decimales) se compara elemento a elemento, con la tolerancia de dos decimales.
const igualLista = (igual, reales, esperados, detalle) => {
  igual(reales.length, esperados.length, detalle + ' (cantidad)');
  esperados.forEach((esperado, i) => igual(reales[i], esperado, detalle + ' [' + i + ']'));
};

function casoAE(id, descripcion, matriz, esperado) {
  prueba(id, 'AE: ' + descripcion, (esperar, igual) => {
    const datos = datosAE(matriz);
    fila('AE', datos);
    const r = MotorCalculo.calcularAE(datos.variables, datos.matriz);
    igual(r.corteY, esperado.corteY, 'corteY');
    igual(r.corteX, esperado.corteX, 'corteX');
    igual(r.variables.map((v) => v.motricidad), esperado.motricidad, 'motricidades');
    igual(r.variables.map((v) => v.dependencia), esperado.dependencia, 'dependencias');
    igual(r.variables.map((v) => v.cuadrante), esperado.cuadrantes, 'cuadrantes');
    if (esperado.proyeccionX) {
      igualLista(igual, r.variables.map((v) => v.proyeccion.x), esperado.proyeccionX, 'proyección x');
      igualLista(igual, r.variables.map((v) => v.proyeccion.y), esperado.proyeccionY, 'proyección y');
      igualLista(igual, r.variables.map((v) => v.puntoProyeccion), esperado.punto, 'punto de proyección sobre la diagonal');
    }
  });
}

casoAE('AE.1', 'cuatro variables que cubren los cuatro cuadrantes', matrizAE1(), {
  corteY: 4, corteX: 4, motricidad: [8, 7, 1, 2], dependencia: [1, 7, 2, 8],
  cuadrantes: ['INDEPENDIENTES', 'AMBIGUAS', 'AUTONOMAS', 'DEPENDIENTES'],
  proyeccionX: [3.5, 0, -0.5, -3], proyeccionY: [4.9497, 0, 0.7071, 4.2426], punto: [4.5, 7, 1.5, 5]
});
casoAE('AE.2', 'motricidad exactamente en el corte cuenta como alta', [[null, 2, 2], [1, null, 1], [0, 0, null]], {
  corteY: 2, corteX: 1.5, motricidad: [4, 2, 0], dependencia: [1, 2, 3], cuadrantes: ['INDEPENDIENTES', 'AMBIGUAS', 'DEPENDIENTES']
});
casoAE('AE.3', 'dependencia exactamente en el corte cuenta como alta', [[null, 1, 0], [2, null, 0], [2, 1, null]], {
  corteY: 1.5, corteX: 2, motricidad: [1, 2, 3], dependencia: [4, 2, 0], cuadrantes: ['DEPENDIENTES', 'AMBIGUAS', 'INDEPENDIENTES']
});
casoAE('AE.4', 'los cortes están en la mitad del máximo, no en el promedio',
  [[null, 4, 4, 4], [3, null, 2, 2], [3, 2, null, 2], [3, 2, 2, null]], {
    corteY: 6, corteX: 4.5, motricidad: [12, 7, 7, 7], dependencia: [9, 8, 8, 8], cuadrantes: ['AMBIGUAS', 'AMBIGUAS', 'AMBIGUAS', 'AMBIGUAS']
  });

prueba('AE.5', 'AE: la diagonal no cuenta como celda sin calificar (el bloqueo en pantalla se verifica en Construction III)', (esperar) => {
  // Seis celdas fuera de la diagonal completas y la diagonal en null: la matriz está completa.
  const completa = datosAE([[null, 1, 2], [3, null, 4], [0, 1, null]]);
  const v = Validador.validar('AE', completa);
  esperar(v.valido === true, 'la matriz completa debía validar: ' + v.errores.join(' | '));
  esperar(evaluarAE(completa).estado === 'ok', 'evaluarMatriz debía calcular con la matriz completa');
  // El cero es una calificación hecha, no una celda vacía.
  esperar(Validador.validar('AE', datosAE([[null, 0], [0, null]])).valido === true, 'una matriz de ceros debía ser válida');
});

prueba('AE.6', 'AE: celdas sin calificar y valores fuera de rango', (esperar, igual) => {
  const vacia = datosAE([[null, '', ''], ['', null, ''], ['', '', null]]);
  const e0 = evaluarAE(vacia);
  igual(e0.estado, 'vacia', 'ninguna celda con valor: estado');
  igual(e0.errores, [], 'ninguna celda con valor: sin errores');
  esperar(e0.resultado === undefined, 'ninguna celda con valor: no debía haber resultado');

  const incompleta = datosAE([[null, 1, 2], [3, null, 4], [0, '', null]]);
  const e1 = evaluarAE(incompleta);
  igual(e1.estado, 'invalida', 'cinco celdas con valor y una en blanco: estado');
  esperar(e1.errores.some((m) => /campos vac/i.test(m)), 'debía mostrar el error de campos vacíos: ' + JSON.stringify(e1.errores));
  esperar(e1.resultado === undefined, 'no debía calcular con la matriz incompleta');

  [5, -1].forEach((valor) => {
    const fuera = datosAE([[null, 1, 2], [3, null, 4], [0, valor, null]]);
    const e2 = evaluarAE(fuera);
    igual(e2.estado, 'invalida', 'valor ' + valor + ': estado');
    esperar(e2.errores.some((m) => m.includes('0') && m.includes('4')), 'el error debía indicar el rango de 0 a 4: ' + JSON.stringify(e2.errores));
    esperar(e2.resultado === undefined, 'valor ' + valor + ': no debía calcular');
  });
  // Los datos escritos no se pierden al validar.
  igual(incompleta.matriz[2], ['0', '', null], 'la matriz ingresada se conserva tal cual');
});

prueba('AE.7', 'AE: mínimo de dos variables', (esperar, igual) => {
  const una = { variables: ['V1'], matriz: [[null]], marcas: [null] };
  igual(evaluarAE(una).estado, 'vacia', 'una sola variable: estado');
  igual(evaluarAE(una).errores, [], 'una sola variable: sin errores');
  const v = Validador.validar('AE', una);
  esperar(v.valido === false && v.errores.some((m) => /al menos dos variables/i.test(m)), 'validar debía pedir al menos dos variables');

  const dos = datosAE([[null, 3], [1, null]]);
  fila('AE', dos);
  const r = MotorCalculo.calcularAE(dos.variables, dos.matriz);
  igual(r.corteY, 1.5, 'corteY');
  igual(r.corteX, 1.5, 'corteX');
  igual(r.variables.map((x) => x.cuadrante), ['INDEPENDIENTES', 'DEPENDIENTES'], 'cuadrantes');
  igualLista(igual, r.variables.map((x) => x.proyeccion.x), [1, -1], 'proyección x');
  igualLista(igual, r.variables.map((x) => x.proyeccion.y), [1.4142, 1.4142], 'proyección y');
});

prueba('AE.8', 'AE: el resultado conserva el orden de carga y trae las marcas (la hoja Validadas se verifica en Construction III)', (esperar, igual) => {
  const datos = datosAE(matrizAE1(), ['SI', 'NO', 'NO', 'SI']);
  const e = evaluarAE(datos);
  igual(e.estado, 'ok', 'estado');
  igual(e.resultado.variables.map((v) => v.nombre), ['V1', 'V2', 'V3', 'V4'], 'orden de carga');
  igual(e.resultado.variables.map((v) => v.marca), ['SI', 'NO', 'NO', 'SI'], 'marcas en el mismo orden');
  // Un orden por motricidad (V1, V2, V4, V3) o por dependencia (V1, V3, V2, V4) daría otro resultado.
  igual(e.resultado.variables.map((v) => v.motricidad), [8, 7, 1, 2], 'motricidades en orden de carga, no ordenadas');
  // Marcar V4 antes que V1 no cambia el orden.
  const alReves = datosAE(matrizAE1(), ['SI', null, null, 'SI']);
  igual(evaluarAE(alReves).resultado.variables.map((v) => v.marca), ['SI', null, null, 'SI'], 'marca sin definir se conserva como null');
});

prueba('AE.9', 'AE: ninguna variable marcada con SÍ', (esperar, igual) => {
  [[null, null, null, null], ['NO', 'NO', 'NO', 'NO']].forEach((marcas) => {
    const e = evaluarAE(datosAE(matrizAE1(), marcas));
    igual(e.estado, 'ok', 'el módulo sigue calculando con marcas ' + JSON.stringify(marcas));
    esperar(e.resultado.variables.every((v) => v.marca !== 'SI'), 'ninguna variable debía quedar con SÍ');
  });
});

prueba('AE.10', 'AE: los datos siguen tras recargar (persistencia y recálculo)', (esperar, igual) => {
  const almacen = {};
  const localStorageSimulado = {
    getItem: (k) => (k in almacen ? almacen[k] : null), setItem: (k, v) => { almacen[k] = String(v); }, removeItem: (k) => { delete almacen[k]; }
  };
  const app2 = cargarApp({ localStorage: localStorageSimulado });
  const p = app2.Persistencia;
  const inicial = p.cargar();
  igual(inicial.datos.AE, { variables: [], matriz: [], marcas: [] }, 'AE vacío en un estado nuevo');
  const datos = datosAE(matrizAE1(), ['SI', 'NO', 'NO', 'SI']);
  inicial.matrizActiva = 'AE';
  inicial.datos.AE = datos;
  esperar(p.guardar(inicial) === true, 'guardar debía devolver true');
  // "Recargar": otra instancia de la aplicación lee lo guardado.
  const p2 = cargarApp({ localStorage: localStorageSimulado }).Persistencia;
  const recuperado = p2.cargar();
  igual(recuperado.matrizActiva, 'AE', 'matriz activa recuperada');
  igual(recuperado.datos.AE, datos, 'variables, matriz (diagonal null) y marcas recuperadas');
  app2.fijarEstado(recuperado);
  const e = app2.evaluarMatriz('AE');
  igual(e.estado, 'ok', 'estado tras recargar');
  igual(e.resultado.variables.map((v) => v.cuadrante), ['INDEPENDIENTES', 'AMBIGUAS', 'AUTONOMAS', 'DEPENDIENTES'], 'mismos cuadrantes de AE.1');
  igual([e.resultado.corteY, e.resultado.corteX], [4, 4], 'mismos cortes de AE.1');
  igual(e.resultado.variables.map((v) => v.marca), ['SI', 'NO', 'NO', 'SI'], 'mismas marcas de AE.8');

  // Un estado guardado antes del módulo AE no trae datos.AE: se completa con AE vacío y los demás datos sobreviven.
  const viejo = p2.cargar();
  viejo.datos.BCG.divisiones[0].ingresos = '500';
  delete viejo.datos.AE;
  almacen['mtx.estado'] = JSON.stringify(viejo);
  const migrado = p2.cargar();
  igual(migrado.datos.AE, { variables: [], matriz: [], marcas: [] }, 'estado anterior sin AE: AE vacío');
  igual(migrado.datos.BCG.divisiones[0].ingresos, '500', 'estado anterior sin AE: los demás datos se conservan');
  // Un AE dañado (matriz que no es cuadrada, o diagonal con valor) también se reemplaza por AE vacío.
  const danado = p2.cargar();
  danado.datos.AE = { variables: ['V1', 'V2'], matriz: [[null, '1']], marcas: [null, null] };
  almacen['mtx.estado'] = JSON.stringify(danado);
  igual(p2.cargar().datos.AE, { variables: [], matriz: [], marcas: [] }, 'AE dañado: AE vacío');
});

// Historia: Radar Estratégico (Módulo 3). El arnés verifica la validación, el cálculo, el flujo de evaluarMatriz y la persistencia con los
// mismos datos de Elaboration I. Para lo visual (RE.4 y RE.5 en el dibujo, RE.6 y RE.7 en el formulario) no hay navegador: se usa un DOM
// simulado mínimo y se comprueba la estructura de lo que generan dibujarRadar y formularioRadar (cuántos puntos, a qué distancia del centro,
// qué rótulos, cuántos campos). Cómo se ve en pantalla (colores, tamaños, si los rótulos se pisan) se verifica en Construction III, en un navegador.
// La tabla de índices de abajo se transcribe de Elaboration I a propósito, sin derivarla de la aplicación, para comprobar a la aplicación contra ella.
const COMPONENTES_RADAR = [
  ['Movilización 1', 0, 4], ['Movilización 2', 4, 4], ['Movilización 3', 8, 4],
  ['Traducción 1', 12, 5], ['Traducción 2', 17, 4], ['Traducción 3', 21, 3],
  ['Alineamiento 1', 24, 4], ['Alineamiento 2', 28, 4],
  ['Motivación 1', 32, 4], ['Motivación 2', 36, 4], ['Motivación 3', 40, 4],
  ['Gestión 1', 44, 4], ['Gestión 2', 48, 4], ['Gestión 3', 52, 4]
];
const NOMBRES_RADAR = COMPONENTES_RADAR.map((c) => c[0]);
// Como el formulario: las calificaciones se guardan como texto. "asignaciones" = { 'Movilización 1': [0, 1, 2, 3], ... }; el resto queda en null.
function datosRadar(asignaciones) {
  const calificaciones = new Array(56).fill(null);
  Object.entries(asignaciones || {}).forEach(([nombre, valores]) => {
    const componente = COMPONENTES_RADAR.find((c) => c[0] === nombre);
    if (!componente || valores.length > componente[2]) throw new Error('componente de prueba inválido: ' + nombre);
    valores.forEach((v, k) => { calificaciones[componente[1] + k] = v === null ? null : String(v); });
  });
  return { calificaciones };
}
const casoRE1 = () => ({ 'Movilización 1': [0, 1, 2, 3], 'Traducción 1': [0, 0, 5, 5, 5], 'Traducción 3': [0, 0, 0], 'Gestión 3': [5, 5, 5, 5] });
const evaluarRadar = (datos) => { fijarEstado({ datos: { RADAR: datos } }); return evaluarMatriz('RADAR'); };
const estadosRadar = (resultado) => resultado.map((c) => c.estado);
const completosRadar = (resultado) => resultado.map((c, k) => (c.estado === 'completo' ? k : -1)).filter((k) => k >= 0);

// DOM simulado mínimo (solo lo que usan svg(), texto(), el() y tabla()): sin navegador, y solo para inspeccionar la estructura generada.
function nodoSimulado(etiqueta) {
  return {
    etiqueta, atributos: {}, hijos: [], className: '', textContent: '',
    setAttribute(clave, valor) { this.atributos[clave] = String(valor); },
    append(...nodos) { this.hijos.push(...nodos); },
    replaceChildren(...nodos) { this.hijos = nodos; }
  };
}
const recorrerNodos = (nodo, funcion) => { if (typeof nodo === 'string') return; funcion(nodo); nodo.hijos.forEach((h) => recorrerNodos(h, funcion)); };
const aplanarNodos = (raiz) => { const lista = []; recorrerNodos(raiz, (n) => lista.push(n)); return lista; };
const textoDeNodo = (nodo) => (typeof nodo === 'string' ? nodo : (nodo.textContent || '') + ' ' + nodo.hijos.map(textoDeNodo).join(' '));
function cargarAppConDocumento() {
  const contenedor = nodoSimulado('div');
  const contexto = vm.createContext({ console });
  const interfaz = vm.runInContext(scriptPorId('app') + '\n;({ MotorGraficos, formularioRadar, resultadosRadar, ESTRUCTURA_RADAR });', contexto);
  // document se asigna después de cargar el script: así la rutina de arranque (que solo corre si document existe al cargarse) no se ejecuta.
  contexto.document = { createElementNS: (espacio, etiqueta) => nodoSimulado(etiqueta), createElement: nodoSimulado, querySelector: () => contenedor };
  return Object.assign({ contenedor }, interfaz);
}
const appDOM = cargarAppConDocumento();
function trazadoRadar(resultado) {
  appDOM.MotorGraficos.dibujarRadar(resultado);
  const nodos = aplanarNodos(appDOM.contenedor.hijos[0]);
  const num = (n, clave) => Number(n.atributos[clave]);
  const anillo = nodos.find((n) => n.etiqueta === 'circle' && n.atributos.class === 'g-eje');
  const centro = { x: num(anillo, 'cx'), y: num(anillo, 'cy') };
  const radio = num(anillo, 'r');
  return {
    rayos: nodos.filter((n) => n.etiqueta === 'line' && n.atributos.class === 'g-rejilla').map((l) => ({ dx: num(l, 'x2') - centro.x, dy: num(l, 'y2') - centro.y })),
    puntos: nodos.filter((n) => n.etiqueta === 'circle' && n.atributos.class === 'punto-radar')
      .map((p) => ({ dx: num(p, 'cx') - centro.x, dy: num(p, 'cy') - centro.y, fraccion: Math.hypot(num(p, 'cx') - centro.x, num(p, 'cy') - centro.y) / radio })),
    rotulos: nodos.filter((n) => n.etiqueta === 'text').map((t) => t.hijos[0]).filter((t) => NOMBRES_RADAR.includes(t))
  };
}

prueba('RE.1', 'RADAR: cuatro componentes completos y diez vacíos (promedio con divisores 4, 5, 3 y 4)', (esperar, igual) => {
  const e = evaluarRadar(datosRadar(casoRE1()));
  igual(e.estado, 'ok', 'estado');
  igual(e.errores, [], 'sin errores');
  igual(e.resultado.length, 14, 'un resultado por componente');
  igual(completosRadar(e.resultado), [0, 3, 5, 13], 'componentes completos (Movilización 1, Traducción 1, Traducción 3, Gestión 3)');
  igual([0, 3, 5, 13].map((k) => e.resultado[k].puntaje), [1.5, 3.0, 0.0, 5.0], 'puntajes');
  esperar(e.resultado[0].puntaje === 1.5, 'el puntaje no se redondea internamente');
  igual(e.resultado.filter((c, k) => ![0, 3, 5, 13].includes(k)).map((c) => c.estado), new Array(10).fill('vacío'), 'los otros diez componentes están vacíos');
  esperar(e.resultado.every((c) => c.estado === 'completo' || c.puntaje === null), 'solo los completos traen puntaje');
  // El mismo caso, con las calificaciones como números (no como texto) y sin pasar por evaluarMatriz.
  const directo = MotorCalculo.calcularRadar(datosRadar(casoRE1()).calificaciones.map((c) => (c === null ? null : Number(c))), []);
  igual([0, 3, 5, 13].map((k) => directo[k].puntaje), [1.5, 3.0, 0.0, 5.0], 'calcularRadar directo');
  // Traducción 3 en 0.00 es un componente completo en el ideal; no es lo mismo que un componente vacío.
  igual(e.resultado[5], { estado: 'completo', puntaje: 0 }, 'Traducción 3 completo en 0.00');
  igual(e.resultado[4], { estado: 'vacío', puntaje: null }, 'Traducción 2 vacío');
});

prueba('RE.2', 'RADAR: un componente incompleto no se calcula, ni da error, y se calcula al completarlo', (esperar, igual) => {
  const parcial = datosRadar(Object.assign(casoRE1(), { 'Movilización 2': [1, 3] }));
  const e = evaluarRadar(parcial);
  igual(e.estado, 'ok', 'el módulo sigue calculando');
  igual(e.errores, [], 'sin ningún mensaje de error');
  igual(e.resultado[1], { estado: 'incompleto', puntaje: null }, 'Movilización 2 incompleto, sin puntaje (no 2.00)');
  igual(completosRadar(e.resultado), [0, 3, 5, 13], 'los mismos cuatro puntos de RE.1');
  igual(estadosRadar(e.resultado).filter((s) => s === 'vacío').length, 9, 'los otros nueve siguen vacíos');
  esperar(Validador.validar('RADAR', parcial).valido === true, 'el Validador no rechaza un componente incompleto');
  const completo = evaluarRadar(datosRadar(Object.assign(casoRE1(), { 'Movilización 2': [1, 3, 2, 4] })));
  igual(completo.resultado[1], { estado: 'completo', puntaje: 2.5 }, 'Movilización 2 completo: (1 + 3 + 2 + 4) / 4');
  igual(completosRadar(completo.resultado), [0, 1, 3, 5, 13], 'cinco puntos');
  igual([0, 3, 5, 13].map((k) => completo.resultado[k].puntaje), [1.5, 3.0, 0.0, 5.0], 'los cuatro anteriores no cambian');
});

prueba('RE.3', 'RADAR: el módulo entero vacío (sin calificar ninguna de las 56 características)', (esperar, igual) => {
  [datosRadar(), { calificaciones: new Array(56).fill('') }].forEach((datos, caso) => {
    const e = evaluarRadar(datos);
    igual(e.estado, 'vacia', 'caso ' + caso + ': estado');
    igual(e.errores, [], 'caso ' + caso + ': sin errores');
    esperar(e.resultado === undefined, 'caso ' + caso + ': no debía haber resultado ni gráfico');
  });
  const v = Validador.validar('RADAR', datosRadar());
  esperar(v.valido === true && v.errores.length === 0, 'el Validador no marca error por falta de calificaciones: ' + JSON.stringify(v.errores));
  igual(v.indicesInvalidos, [], 'ningún índice inválido');
  // Lo que calcularRadar devuelve si se le pasa el módulo vacío: 14 componentes vacíos.
  igual(estadosRadar(MotorCalculo.calcularRadar(datosRadar().calificaciones, [])), new Array(14).fill('vacío'), 'catorce componentes vacíos');
});

prueba('RE.4', 'RADAR: eje fijo de 0 a 5, sin ajustarse a los datos (distancias comprobadas en el SVG; lo visual, en Construction III)', (esperar, igual) => {
  // Un solo componente completo, con 1.50: debe quedar al 30 % del radio (1.5 / 5), no estirarse hasta el borde por ser el único.
  const solo = evaluarRadar(datosRadar({ 'Movilización 1': [0, 1, 2, 3] }));
  igual(completosRadar(solo.resultado), [0], 'un solo componente completo');
  const t = trazadoRadar(solo.resultado);
  igual(t.puntos.length, 1, 'un solo punto');
  igual(t.puntos[0].fraccion, 0.3, 'distancia al centro como fracción del radio');
  // Con el caso de RE.1: 0.30, 0.60, 0.00 (centro) y 1.00 (borde).
  const t1 = trazadoRadar(evaluarRadar(datosRadar(casoRE1())).resultado);
  igualLista(igual, t1.puntos.map((p) => p.fraccion), [0.3, 0.6, 0, 1], 'distancias del caso RE.1');
});

prueba('RE.5', 'RADAR: catorce puntas rotuladas con "<Etapa> <posición>" y puntos solo en los componentes completos (estructura del SVG; lo visual, en Construction III)', (esperar, igual) => {
  const resultado = evaluarRadar(datosRadar(casoRE1())).resultado;
  const t = trazadoRadar(resultado);
  igual(t.rayos.length, 14, 'catorce puntas');
  igual(t.rotulos, NOMBRES_RADAR, 'rótulos en el orden de las puntas 1 a 14');
  igual(t.puntos.length, 4, 'cuatro puntos, aunque las 14 puntas estén rotuladas');
  // Cada punto cae sobre la punta de su componente: Movilización 1, Traducción 1, Traducción 3 y Gestión 3.
  const sobreLaPunta = (p, k) => Math.abs(p.dx * t.rayos[k].dy - p.dy * t.rayos[k].dx) < 1e-6 * (1 + Math.hypot(t.rayos[k].dx, t.rayos[k].dy));
  [[0, 0], [1, 3], [3, 13]].forEach(([i, k]) => esperar(sobreLaPunta(t.puntos[i], k), 'el punto ' + (i + 1) + ' debía caer sobre la punta ' + (k + 1) + ' (' + NOMBRES_RADAR[k] + ')'));
  esperar(Math.hypot(t.puntos[2].dx, t.puntos[2].dy) < 1e-9, 'Traducción 3 (0.00) debía caer en el centro');
  // Un componente que no está completo no recibe punto.
  const conIncompleto = trazadoRadar(evaluarRadar(datosRadar(Object.assign(casoRE1(), { 'Movilización 2': [1, 3] }))).resultado);
  igual(conIncompleto.puntos.length, 4, 'un componente incompleto no recibe punto');
  const conInvalido = MotorCalculo.calcularRadar(datosRadar(casoRE1()).calificaciones, [0]);
  igual(trazadoRadar(conInvalido).puntos.length, 3, 'un componente inválido no recibe punto');
});

prueba('RE.6', 'RADAR: la lectura invertida está explícita (contenido del formulario y del SVG; la redacción y el aspecto, en Construction III)', (esperar) => {
  const formulario = appDOM.formularioRadar(datosRadar()).map(textoDeNodo).join(' ');
  ['Estoy completamente de acuerdo', 'Estoy bastante de acuerdo', 'Estoy algo de acuerdo', 'No estoy muy de acuerdo', 'No estoy casi nada de acuerdo', 'Estoy en completo desacuerdo']
    .forEach((nivel, n) => esperar(formulario.includes(n + ': ' + nivel), 'el formulario debía mostrar el nivel ' + n + ' de la escala'));
  esperar(/invertida/i.test(formulario) && /0 es el mejor/i.test(formulario) && /5 el peor/i.test(formulario), 'el formulario debía avisar que 0 es el mejor valor y 5 el peor');
  appDOM.MotorGraficos.dibujarRadar(evaluarRadar(datosRadar(casoRE1())).resultado);
  const grafico = textoDeNodo(appDOM.contenedor.hijos[0]);
  esperar(/invertida/i.test(grafico) && /se aleja del centro/i.test(grafico) && /problema/i.test(grafico), 'el gráfico debía avisar que un punto que se aleja del centro señala un problema');
});

prueba('RE.7', 'RADAR: la estructura es fija (56 campos, 14 componentes, 5 etapas, sin botones; lo visual, en Construction III)', (esperar, igual) => {
  const nodos = appDOM.formularioRadar(datosRadar()).flatMap(aplanarNodos);
  const campos = nodos.filter((n) => n.etiqueta === 'input').map((n) => n.atributos['data-campo']);
  igual(campos, Array.from({ length: 56 }, (_, i) => 'calificaciones.' + i), 'los 56 campos, en orden, con índice plano');
  igual(nodos.filter((n) => n.etiqueta === 'button' || n.atributos['data-accion'] !== undefined).length, 0, 'ningún botón ni acción para agregar o quitar');
  igual(nodos.filter((n) => n.etiqueta === 'select').length, 0, 'ningún selector que altere la estructura');
  const etapas = nodos.filter((n) => (n.className || '').includes('etapa-radar'));
  igual(etapas.map((e) => aplanarNodos(e).filter((n) => n.className === 'componente-radar').length), [3, 3, 2, 3, 3], 'componentes por etapa');
  const componentes = nodos.filter((n) => n.className === 'componente-radar');
  igual(componentes.map((c) => aplanarNodos(c).filter((n) => n.etiqueta === 'input').length), [4, 4, 4, 5, 4, 3, 4, 4, 4, 4, 4, 4, 4, 4], 'características por componente');
  // El encabezado de cada componente es "<nombre>: <título del profesor>"; la primera columna de cada tabla es "Afirmación" y cada fila "<n>. <texto>".
  const encabezados = componentes.map((c) => c.hijos[0].textContent);
  igual(encabezados.map((h) => h.slice(0, h.indexOf(':'))), NOMBRES_RADAR, 'nombre de cada componente al inicio del encabezado');
  esperar(encabezados.every((h) => h.slice(h.indexOf(':') + 1).trim().length > 0), 'los 14 componentes debían mostrar su título');
  igual(encabezados[0], 'Movilización 1: LA VISION, MISION Y ESTRATEGIA ESTÁN CLARAMENTE DEFINIDAS', 'encabezado de Movilización 1');
  igual(encabezados[13], 'Gestión 3: LA EMPRESA REALIZA UN SEGUIMIENTO SISTEMÁTICO DE LA GESTION ESTRATÉGICA', 'encabezado de Gestión 3');
  // Los dos componentes de Alineamiento comparten título en el documento del profesor ([VERIFICAR] de la Inception): aquí solo se comprueba que el
  // formulario los muestre distinguidos por su nombre.
  igual(encabezados[6].slice(encabezados[6].indexOf(':')), encabezados[7].slice(encabezados[7].indexOf(':')), 'Alineamiento 1 y 2 repiten el título del Excel');
  esperar(encabezados[6] !== encabezados[7], 'aun así sus encabezados debían diferir por el nombre');
  igual(componentes.map((c) => aplanarNodos(c).filter((n) => n.etiqueta === 'th').map((th) => th.textContent)), new Array(14).fill(['Afirmación', 'Calificación (0 a 5)']), 'encabezados de columna de cada tabla');
  const filasAfirmaciones = componentes.map((c) => aplanarNodos(c).filter((n) => n.etiqueta === 'tbody')[0].hijos.map((tr) => tr.hijos[0].hijos[0]));
  igual(filasAfirmaciones.map((f) => f.length), [4, 4, 4, 5, 4, 3, 4, 4, 4, 4, 4, 4, 4, 4], 'afirmaciones mostradas por componente');
  igual(filasAfirmaciones.flat().length, 56, 'las 56 afirmaciones están en el formulario');
  esperar(filasAfirmaciones.every((filas) => filas.every((texto, k) => texto.startsWith((k + 1) + '. ') && texto.length > 4)), 'cada fila debía empezar con su número dentro del componente y traer el texto');
  const estructura = appDOM.ESTRUCTURA_RADAR;
  igual(estructura.map((c) => c.afirmaciones.length), estructura.map((c) => c.caracteristicas), 'afirmaciones.length coincide con caracteristicas en los 14 componentes');
  igual(estructura.map((c) => c.afirmaciones.length), [4, 4, 4, 5, 4, 3, 4, 4, 4, 4, 4, 4, 4, 4], 'cantidad de afirmaciones por componente');
  // Texto exacto del profesor, transcrito sin corregir.
  igual(filasAfirmaciones[0][0], '1. La Estrategia está definida y formalizada por escrito', 'primera afirmación de Movilización 1');
  igual(filasAfirmaciones[3][4], '5. La Empresa tiene definidos el despliegue de sus objetivos a los niveles inferiores de la organizacion', 'quinta afirmación de Traducción 1');
  igual(filasAfirmaciones[7][0], '1. Los Gerentes programan reuniones periodicas para evaluar la información necesaria con sus unidades de soporte', 'primera afirmación de Alineamiento 2');
  igual(filasAfirmaciones[13][3], '4. La empresa tiene una reunión anual de redefinición del la Estrategia', 'cuarta afirmación de Gestión 3 (con la errata del Excel)');
  const tablaResultados = appDOM.resultadosRadar(MotorCalculo.calcularRadar(datosRadar().calificaciones, [])).flatMap(aplanarNodos);
  igual(tablaResultados.filter((n) => n.etiqueta === 'tr').length, 15, 'la tabla de resultados tiene el encabezado y 14 filas');
});

prueba('RE.8', 'RADAR: los dos componentes de Alineamiento (mismo título en el documento) son independientes', (esperar, igual) => {
  const soloSegundo = evaluarRadar(datosRadar({ 'Alineamiento 2': [3, 3, 3, 3] }));
  igual(soloSegundo.resultado[7], { estado: 'completo', puntaje: 3 }, 'Alineamiento 2 completo en 3.00 (punta 8)');
  igual(soloSegundo.resultado[6], { estado: 'vacío', puntaje: null }, 'Alineamiento 1 vacío (punta 7)');
  igual(completosRadar(soloSegundo.resultado), [7], 'solo la punta 8 tiene punto');
  const ambos = evaluarRadar(datosRadar({ 'Alineamiento 2': [3, 3, 3, 3], 'Alineamiento 1': [1, 1, 1, 1] }));
  igual(ambos.resultado[6], { estado: 'completo', puntaje: 1 }, 'Alineamiento 1 completo en 1.00');
  igual(ambos.resultado[7], { estado: 'completo', puntaje: 3 }, 'Alineamiento 2 sigue en 3.00');
});

prueba('RE.9', 'RADAR: editar o borrar una calificación recalcula o devuelve el componente a incompleto', (esperar, igual) => {
  const datos = datosRadar(casoRE1());
  datos.calificaciones[3] = '5';
  const editado = evaluarRadar(datos);
  igual(editado.resultado[0], { estado: 'completo', puntaje: 2 }, 'Movilización 1: (0 + 1 + 2 + 5) / 4');
  igual([3, 5, 13].map((k) => editado.resultado[k].puntaje), [3.0, 0.0, 5.0], 'los otros tres puntos no cambian');
  [null, ''].forEach((sinValor) => {
    const borrado = datosRadar(casoRE1());
    borrado.calificaciones[0] = sinValor;
    const e = evaluarRadar(borrado);
    const caso = 'borrar con ' + JSON.stringify(sinValor);
    igual(e.estado, 'ok', caso + ': el módulo sigue calculando');
    igual(e.errores, [], caso + ': sin errores');
    igual(e.resultado[0], { estado: 'incompleto', puntaje: null }, caso + ': Movilización 1 incompleto');
    igual(completosRadar(e.resultado), [3, 5, 13], caso + ': los otros tres puntos');
    igual(borrado.calificaciones.slice(1, 4), ['1', '2', '3'], caso + ': las otras tres calificaciones se conservan');
  });
});

prueba('RE.10', 'RADAR: calificación fuera de rango (el componente queda inválido y los demás no se ven afectados)', (esperar, igual) => {
  [6, -1].forEach((valor) => {
    const datos = datosRadar(casoRE1());
    datos.calificaciones[3] = String(valor);
    const v = Validador.validar('RADAR', datos);
    const caso = 'valor ' + valor;
    esperar(v.valido === false, caso + ': el Validador debía rechazar la calificación');
    igual(v.indicesInvalidos, [3], caso + ': índice plano de la característica fuera de rango');
    igual(v.errores.length, 1, caso + ': un solo mensaje, por característica');
    const e = evaluarRadar(datos);
    igual(e.estado, 'ok', caso + ': el módulo no se bloquea');
    esperar(e.errores.length === 1 && e.errores[0].startsWith('Movilización 1, característica 4:') && e.errores[0].includes('0') && e.errores[0].includes('5'),
      caso + ': el error debía nombrar el componente y la posición e indicar el rango de 0 a 5: ' + JSON.stringify(e.errores));
    igual(e.resultado[0], { estado: 'inválido', puntaje: null }, caso + ': Movilización 1 inválido, sin puntaje');
    igual([3, 5, 13].map((k) => e.resultado[k].puntaje), [3.0, 0.0, 5.0], caso + ': los otros tres componentes siguen igual');
    igual(datos.calificaciones[3], String(valor), caso + ': el valor escrito se conserva');
  });
  // Un valor fuera de rango con el resto del componente sin calificar sigue siendo inválido (no incompleto).
  igual(evaluarRadar(datosRadar({ 'Movilización 1': [9] })).resultado[0].estado, 'inválido', 'inválido aunque el resto del componente esté sin calificar');
  // Un valor no numérico es una entrada inválida, no una celda vacía.
  const texto = datosRadar(casoRE1());
  texto.calificaciones[3] = 'abc';
  igual(evaluarRadar(texto).resultado[0].estado, 'inválido', 'texto no numérico');
  // Los dos extremos de la escala son válidos.
  esperar(Validador.validar('RADAR', datosRadar(casoRE1())).valido === true, '0 y 5 son calificaciones válidas');
});

prueba('RE.11', 'RADAR: los datos siguen tras recargar (persistencia y recálculo)', (esperar, igual) => {
  const almacen = {};
  const localStorageSimulado = {
    getItem: (k) => (k in almacen ? almacen[k] : null), setItem: (k, v) => { almacen[k] = String(v); }, removeItem: (k) => { delete almacen[k]; }
  };
  const app2 = cargarApp({ localStorage: localStorageSimulado });
  const p = app2.Persistencia;
  const inicial = p.cargar();
  igual(inicial.datos.RADAR, { calificaciones: new Array(56).fill(null) }, 'RADAR con 56 null en un estado nuevo');
  const datos = datosRadar(Object.assign(casoRE1(), { 'Movilización 2': [1, 3] }));
  inicial.matrizActiva = 'RADAR';
  inicial.datos.RADAR = datos;
  esperar(p.guardar(inicial) === true, 'guardar debía devolver true');
  // "Recargar": otra instancia de la aplicación lee lo guardado.
  const app3 = cargarApp({ localStorage: localStorageSimulado });
  const recuperado = app3.Persistencia.cargar();
  igual(recuperado.matrizActiva, 'RADAR', 'matriz activa recuperada');
  igual(recuperado.datos.RADAR, datos, 'las 56 calificaciones recuperadas, incluidas las dos del componente incompleto');
  app3.fijarEstado(recuperado);
  const e = app3.evaluarMatriz('RADAR');
  igual(e.estado, 'ok', 'estado tras recargar');
  igual(completosRadar(e.resultado), [0, 3, 5, 13], 'los mismos cuatro puntos de RE.1');
  igual([0, 3, 5, 13].map((k) => e.resultado[k].puntaje), [1.5, 3.0, 0.0, 5.0], 'los mismos puntajes de RE.1');
  igual(e.resultado[1], { estado: 'incompleto', puntaje: null }, 'Movilización 2 sigue incompleto, sin punto');

  // Un estado guardado antes del módulo no trae datos.RADAR: se completa con 56 null y los demás datos sobreviven, sin cambiar la versión.
  const viejo = app3.Persistencia.cargar();
  viejo.datos.BCG.divisiones[0].ingresos = '500';
  delete viejo.datos.RADAR;
  almacen['mtx.estado'] = JSON.stringify(viejo);
  const migrado = app3.Persistencia.cargar();
  igual(migrado.datos.RADAR, { calificaciones: new Array(56).fill(null) }, 'estado anterior sin RADAR: 56 null');
  igual(migrado.datos.BCG.divisiones[0].ingresos, '500', 'estado anterior sin RADAR: los demás datos se conservan');
  igual(migrado.version, 1, 'la versión del formato guardado no cambia');
  // Un RADAR dañado (cantidad distinta de 56) también se reemplaza por 56 null.
  const danado = app3.Persistencia.cargar();
  danado.datos.RADAR = { calificaciones: ['1', '2'] };
  almacen['mtx.estado'] = JSON.stringify(danado);
  igual(app3.Persistencia.cargar().datos.RADAR, { calificaciones: new Array(56).fill(null) }, 'RADAR dañado: 56 null');
});

// Disposición de la sección RADAR en dos columnas (ronda correctiva de Construction II): se comprueba el marcado estático, que es lo que usa el CSS
// para ubicar el formulario a la izquierda y el panel (errores y gráfico) a la derecha. Las medidas en pantalla se verifican en un navegador.
prueba('RE.12', 'RADAR: el marcado de la sección tiene un solo formulario, errores, resultados y gráfico, con errores y gráfico dentro del panel fijo', (esperar, igual) => {
  const seccion = html.match(/<section id="matriz-radar"[\s\S]*?<\/section>/);
  esperar(seccion !== null, 'debía existir la sección matriz-radar en index.html');
  const marcado = seccion[0];
  const contar = (clase) => (marcado.match(new RegExp('<div class="' + clase + '"', 'g')) || []).length;
  ['formulario', 'errores', 'resultados', 'grafico', 'panel-radar'].forEach((clase) => igual(contar(clase), 1, 'cantidad de .' + clase));
  const posicion = (clase) => marcado.indexOf('<div class="' + clase + '"');
  // Fin del panel: se cuentan las aperturas y los cierres de div desde su apertura.
  const inicioPanel = posicion('panel-radar');
  let profundidad = 0, finPanel = -1;
  const etiquetas = /<div\b|<\/div>/g;
  etiquetas.lastIndex = inicioPanel;
  for (let m = etiquetas.exec(marcado); m !== null && finPanel < 0; m = etiquetas.exec(marcado)) {
    profundidad += m[0] === '<div' ? 1 : -1;
    if (profundidad === 0) finPanel = m.index;
  }
  esperar(finPanel > inicioPanel, 'el panel debía cerrarse');
  const dentro = (clase) => posicion(clase) > inicioPanel && posicion(clase) < finPanel;
  esperar(dentro('errores'), '.errores debía estar dentro de .panel-radar');
  esperar(dentro('grafico'), '.grafico debía estar dentro de .panel-radar');
  esperar(posicion('formulario') >= 0 && posicion('formulario') < inicioPanel, '.formulario debía ir antes de .panel-radar');
  esperar(posicion('resultados') > finPanel, '.resultados debía ir después de .panel-radar');
});

// Números de puntaje del radar (corrección de Construction III): se dibujan todos cuando los puntos están separados y, cuando están muy juntos,
// solo los que caben sin pisar otro texto ni un punto. Se comprueban las posiciones del SVG simulado. El ancho de cada texto se estima con 7 unidades
// por carácter, el mismo ancho estimado que usa `dibujarRadar` para decidir dónde cabe un número (no se mide la tipografía real: eso se verificó en un
// navegador); aquí el margen es 0, el del código es 2.
prueba('RE.13', 'RADAR: los números de puntaje no se pisan con otro texto ni con un punto; si no caben, se omiten y el punto conserva su texto emergente', (esperar, igual) => {
  const D2 = [[1, 2, 2, 3], [0, 1, 1, 1], [4, 4, 5, 4], [2, 3, 3, 2, 3], [1, 1, 2, 1], [2, 2, 3], [5, 5, 4, 5], [0, 0, 0, 1], [3, 3, 3, 3], [2, 1, 2, 2], [4, 4, 5, 5], [1, 0, 1, 0], [3, 2, 3, 3], [2, 2, 1, 1]];
  const D4 = [[0, 0, 1, 0], [0, 1, 0, 0], [1, 0, 0, 0], [0, 0, 0, 1, 0], [1, 0, 0, 0], [0, 0, 1], [0, 1, 0, 0], [0, 0, 0, 0], [0, 0, 0, 1], [1, 0, 0, 0], [0, 0, 1, 0], [0, 1, 0, 0], [0, 0, 0, 0], [1, 0, 0, 1]];
  const desdeArreglo = (porComponente) => datosRadar(Object.fromEntries(porComponente.map((valores, k) => [NOMBRES_RADAR[k], valores])));
  const num = (n, clave) => Number(n.atributos[clave]);
  const rectDeTexto = (t) => {
    const w = t.hijos[0].length * 7;
    const x = num(t, 'x'), y = num(t, 'y');
    const x0 = t.atributos['text-anchor'] === 'end' ? x - w : (t.atributos['text-anchor'] === 'middle' ? x - w / 2 : x);
    return { x0, x1: x0 + w, y0: y - 11, y1: y + 3 };
  };
  const cruzan = (r, s) => r.x0 < s.x1 && s.x0 < r.x1 && r.y0 < s.y1 && s.y0 < r.y1;
  const dibujar = (resultado) => {
    appDOM.MotorGraficos.dibujarRadar(resultado);
    const nodos = aplanarNodos(appDOM.contenedor.hijos[0]);
    const textos = nodos.filter((n) => n.etiqueta === 'text');
    const puntos = nodos.filter((n) => n.etiqueta === 'circle' && n.atributos.class === 'punto-radar');
    const esNumero = (t) => /^\d\.\d\d$/.test(t.hijos[0]);
    const numeros = textos.filter(esNumero);
    const otros = textos.filter((t) => !esNumero(t));
    const rectPunto = (p) => ({ x0: num(p, 'cx') - 7, x1: num(p, 'cx') + 7, y0: num(p, 'cy') - 7, y1: num(p, 'cy') + 7 });
    let pisaTexto = 0, pisaPunto = 0;
    numeros.forEach((n, i) => {
      const r = rectDeTexto(n);
      otros.forEach((o) => { if (cruzan(r, rectDeTexto(o))) pisaTexto++; });
      numeros.forEach((m, j) => { if (j > i && cruzan(r, rectDeTexto(m))) pisaTexto++; });
      puntos.forEach((p) => { if (cruzan(r, rectPunto(p))) pisaPunto++; });
    });
    return { numeros: numeros.map((n) => n.hijos[0]), puntos: puntos.length, pisaTexto, pisaPunto, titulos: puntos.map((p) => p.hijos[0].hijos[0]) };
  };

  // Puntos separados: se dibujan todos los números.
  const caso1 = dibujar(evaluarRadar(datosRadar(casoRE1())).resultado);
  igual(caso1.puntos, 4, 'RE.1: cuatro puntos');
  igual(caso1.numeros.slice().sort(), ['0.00', '1.50', '3.00', '5.00'], 'RE.1: los cuatro números de puntaje');
  igual([caso1.pisaTexto, caso1.pisaPunto], [0, 0], 'RE.1: ningún número pisa otro texto ni un punto');
  const resultadoD2 = evaluarRadar(desdeArreglo(D2)).resultado;
  const casoD2 = dibujar(resultadoD2);
  igual(casoD2.puntos, 14, 'D-RA2: catorce puntos');
  igual(casoD2.numeros.length, 14, 'D-RA2: se dibujan los 14 números');
  igual(casoD2.numeros.slice().sort(), resultadoD2.map((c) => c.puntaje.toFixed(2)).sort(), 'D-RA2: son los 14 puntajes');
  igual([casoD2.pisaTexto, casoD2.pisaPunto], [0, 0], 'D-RA2: ningún número pisa otro texto ni un punto');

  // Puntos muy juntos cerca del centro (D-RA4, "empresa sana"): algunos números no caben y se omiten.
  const resultadoD4 = evaluarRadar(desdeArreglo(D4)).resultado;
  igual(resultadoD4.map((c) => c.puntaje.toFixed(2)), ['0.25', '0.25', '0.25', '0.20', '0.25', '0.33', '0.25', '0.00', '0.25', '0.25', '0.25', '0.25', '0.00', '0.50'], 'D-RA4: los 14 puntajes');
  const casoD4 = dibujar(resultadoD4);
  igual(casoD4.puntos, 14, 'D-RA4: los 14 puntos siguen dibujados');
  esperar(casoD4.numeros.length >= 1 && casoD4.numeros.length < 14, 'D-RA4: se dibuja al menos un número y se omite alguno (' + casoD4.numeros.length + ' de 14)');
  igual([casoD4.pisaTexto, casoD4.pisaPunto], [0, 0], 'D-RA4: ningún número dibujado pisa otro texto ni un punto');
  igual(casoD4.titulos, resultadoD4.map((c, k) => NOMBRES_RADAR[k] + ': ' + c.puntaje.toFixed(2)), 'D-RA4: cada punto, también el que quedó sin número, conserva su texto emergente "<componente>: <puntaje>"');
  // Los puntos conservan su posición: la distancia al centro sigue siendo el puntaje dividido entre 5 del radio.
  const t4 = trazadoRadar(resultadoD4);
  igualLista(igual, t4.puntos.map((p) => p.fraccion), resultadoD4.map((c) => c.puntaje / 5), 'D-RA4: distancias de los puntos al centro');
});

// ---------------------------------------------------------------------------
// Módulo 4, Priorización de Iniciativas (Motor de Cálculo). Los valores esperados se transcriben de "Elaboration I — Módulo 4" de VUP.md
// (fechas en AAAA-MM-DD; pesos y porcentajes como números de porcentaje, con dos decimales), no se derivan de la aplicación.
const { tieneDescripcion, aDiaNumero, esDuracionValida, esPorcentajeValido } = app;
const { ladoDelCorte, umbralPorDefecto } = app;

const DOS_DECIMALES = 0.005;
const SIN_REDONDEAR = 0.000000001;
const cercaDe = (esperar, real, esperado, tolerancia, detalle) =>
  esperar(typeof real === 'number' && Math.abs(real - esperado) <= tolerancia, detalle + ': se esperaba ' + esperado + ' y salió ' + real);
const exactoPI = (esperar, real, esperado, detalle) =>
  esperar(JSON.stringify(real) === JSON.stringify(esperado), detalle + ': se esperaba ' + JSON.stringify(esperado) + ' y salió ' + JSON.stringify(real));
const listaCerca = (esperar, reales, esperados, tolerancia, detalle) => {
  exactoPI(esperar, reales.length, esperados.length, detalle + ' (cantidad)');
  esperados.forEach((esperado, k) => {
    if (esperado === null) exactoPI(esperar, reales[k], null, detalle + ' [' + k + ']');
    else cercaDe(esperar, reales[k], esperado, tolerancia, detalle + ' [' + k + ']');
  });
};
const porCien = (fracciones) => fracciones.map((f) => (f === null ? null : f * 100));

// Caso de la guía (prueba PI.6): tres objetivos, tres iniciativas, cinco cruces valorados. Con texto = true, los números llegan como texto.
const guiaCasa = (texto) => {
  const v = (n) => (texto ? String(n) : n);
  return {
    objetivos: [
      { descripcion: 'Reducir tiempo de atención', importancia: v(5) },
      { descripcion: 'Ampliar cobertura', importancia: v(3) },
      { descripcion: 'Mejorar clima laboral', importancia: v(2) }
    ],
    iniciativas: [{ descripcion: 'Plan de expansión' }, { descripcion: 'Portal autoservicio' }, { descripcion: 'Capacitación' }],
    valoraciones: [[null, 'fuerte', 'debil'], ['fuerte', 'debil', null], [null, null, 'fuerte']],
    escala: { fuerte: v(9), moderada: v(5), debil: v(3) }
  };
};
const calcularCasaPI = (c) => MotorCalculo.calcularCasa(c.objetivos, c.iniciativas, c.valoraciones, c.escala);
const ESPERADO_GUIA = {
  estado: 'completa', e4: 10, pesos: [50, 30, 20], f108: 11.40, fila108: [2.70, 5.40, 3.30], fila109: [23.68, 47.37, 28.95],
  fila110: [9, 9, 9], bruta: [27, 54, 33], posicion: [3, 1, 2], orden: [2, 3, 1]
};

// Compara un ResultadoCasa con lo esperado: e.fila108, e.fila109 (en %), e.fila110, e.bruta y e.posicion llevan una posición por
// iniciativa de la lista (null si la iniciativa no cuenta); e.fila109 es opcional. e.sr = true compara la fila 108 sin redondear.
const comprobarCasa = (esperar, r, e, et) => {
  exactoPI(esperar, r.estado, e.estado, et + ': estado');
  exactoPI(esperar, r.aviso, e.estado === 'sinOrden', et + ': aviso');
  exactoPI(esperar, r.orden, e.orden, et + ': orden');
  cercaDe(esperar, r.e4, e.e4, SIN_REDONDEAR, et + ': e4');
  listaCerca(esperar, porCien(r.pesos), e.pesos, DOS_DECIMALES, et + ': pesos (%)');
  cercaDe(esperar, r.f108, e.f108, e.sr ? SIN_REDONDEAR : DOS_DECIMALES, et + ': f108');
  exactoPI(esperar, r.iniciativas.length, e.fila108.length, et + ': cantidad de iniciativas');
  const campo = (nombre) => r.iniciativas.map((i) => (i === null ? null : i[nombre]));
  listaCerca(esperar, campo('fila108'), e.fila108, e.sr ? SIN_REDONDEAR : DOS_DECIMALES, et + ': fila 108');
  if (e.fila109) listaCerca(esperar, porCien(campo('fila109')), e.fila109, DOS_DECIMALES, et + ': fila 109 (%)');
  // undefined en e.fila110 significa que la prueba no fija ese valor (prueba PI.12).
  campo('fila110').forEach((real, k) => { if (e.fila110[k] !== undefined) exactoPI(esperar, real, e.fila110[k], et + ': fila 110 [' + k + ']'); });
  exactoPI(esperar, campo('fila110').length, e.fila110.length, et + ': cantidad de filas 110');
  listaCerca(esperar, campo('sumaBruta'), e.bruta, SIN_REDONDEAR, et + ': suma bruta');
  exactoPI(esperar, campo('posicion'), e.posicion, et + ': posición');
};
// La suma bruta da el mismo orden que la fila 109 (prueba PI.6): ordena los números de iniciativa por suma bruta descendente.
const ordenPorSumaBruta = (bruta) => bruta.map((b, k) => k + 1).sort((a, b) => (bruta[b - 1] - bruta[a - 1]) || (a - b));

prueba('PI.5', 'Quitar un objetivo o una iniciativa descarta lo que dependía de él (Motor)', (esperar) => {
  // Caso A: sin la iniciativa 3 (Capacitación) desaparecen sus valoraciones.
  const a = guiaCasa(false);
  a.iniciativas = a.iniciativas.slice(0, 2);
  a.valoraciones = [[null, 'fuerte'], ['fuerte', 'debil'], [null, null]];
  comprobarCasa(esperar, calcularCasaPI(a), {
    estado: 'completa', e4: 10, pesos: [50, 30, 20], f108: 8.10, fila108: [2.70, 5.40], fila109: [33.33, 66.67],
    fila110: [9, 9], bruta: [27, 54], posicion: [2, 1], orden: [2, 1]
  }, 'caso A');
  // Al agregar otra iniciativa "Capacitación" la columna nueva no trae ninguna valoración.
  a.iniciativas.push({ descripcion: 'Capacitación' });
  a.valoraciones = a.valoraciones.map((fila) => fila.concat([null]));
  comprobarCasa(esperar, calcularCasaPI(a), {
    estado: 'completa', e4: 10, pesos: [50, 30, 20], f108: 8.10, fila108: [2.70, 5.40, 0.00], fila109: [33.33, 66.67, 0.00],
    fila110: [9, 9, 0], bruta: [27, 54, 0], posicion: [2, 1, 3], orden: [2, 1, 3]
  }, 'caso A con la iniciativa nueva');
  // Caso B: sin el objetivo 3 (Mejorar clima laboral) desaparecen sus valoraciones.
  const b = guiaCasa(false);
  b.objetivos = b.objetivos.slice(0, 2);
  b.valoraciones = [[null, 'fuerte', 'debil'], ['fuerte', 'debil', null]];
  comprobarCasa(esperar, calcularCasaPI(b), {
    estado: 'completa', e4: 8, pesos: [62.50, 37.50], f108: 12.00, fila108: [3.375, 6.75, 1.875],
    fila110: [9, 9, 3], bruta: [27, 54, 15], posicion: [2, 1, 3], orden: [2, 1, 3], sr: true
  }, 'caso B');
});

prueba('PI.6', 'Caso de la guía completo, con los datos como números y como texto (Motor)', (esperar) => {
  [false, true].forEach((texto) => {
    const modo = texto ? 'texto' : 'números';
    const c = guiaCasa(texto);
    const copia = JSON.stringify(c);
    const r = calcularCasaPI(c);
    comprobarCasa(esperar, r, ESPERADO_GUIA, 'guía (' + modo + ')');
    exactoPI(esperar, ordenPorSumaBruta([27, 54, 33]), r.orden, modo + ': la suma bruta da el mismo orden');
    exactoPI(esperar, JSON.stringify(c), copia, modo + ': el cálculo no modifica los datos');
  });
});

prueba('PI.7', 'Cambiar una importancia recalcula solo (Motor)', (esperar) => {
  const c = guiaCasa(false);
  c.objetivos[0].importancia = 1;
  comprobarCasa(esperar, calcularCasaPI(c), {
    estado: 'completa', e4: 6, pesos: [16.67, 50.00, 33.33], f108: 11.00, fila108: [4.50, 3.00, 3.50], fila109: [40.91, 27.27, 31.82],
    fila110: [9, 9, 9], bruta: [27, 18, 21], posicion: [1, 3, 2], orden: [1, 3, 2]
  }, 'importancia 1');
  c.objetivos[0].importancia = 2.5;
  comprobarCasa(esperar, calcularCasaPI(c), {
    estado: 'completa', e4: 7.5, pesos: [33.33, 40.00, 26.67], f108: 11.20, fila108: [3.60, 4.20, 3.40], fila109: [32.14, 37.50, 30.36],
    fila110: [9, 9, 9], bruta: [27, 31.5, 25.5], posicion: [2, 1, 3], orden: [2, 1, 3]
  }, 'importancia 2.5');
  c.objetivos[0].importancia = 5;
  comprobarCasa(esperar, calcularCasaPI(c), ESPERADO_GUIA, 'importancia 5 otra vez');
});

prueba('PI.8', 'Cambiar el valor de un nivel de la escala (Motor)', (esperar) => {
  const c = guiaCasa(false);
  const valoraciones = JSON.stringify(c.valoraciones);
  c.escala.fuerte = 10;
  comprobarCasa(esperar, calcularCasaPI(c), {
    estado: 'completa', e4: 10, pesos: [50, 30, 20], f108: 12.40, fila108: [3.00, 5.90, 3.50], fila109: [24.19, 47.58, 28.23],
    fila110: [10, 10, 10], bruta: [30, 59, 35], posicion: [3, 1, 2], orden: [2, 3, 1]
  }, 'Fuerte 10');
  c.escala.fuerte = 9;
  c.escala.debil = 9;
  comprobarCasa(esperar, calcularCasaPI(c), {
    estado: 'completa', e4: 10, pesos: [50, 30, 20], f108: 16.20, fila108: [2.70, 7.20, 6.30], fila109: [16.67, 44.44, 38.89],
    fila110: [9, 9, 9], bruta: [27, 72, 63], posicion: [3, 1, 2], orden: [2, 3, 1]
  }, 'Fuerte 9 y Débil 9 (valores repetidos)');
  c.escala.debil = 0;
  comprobarCasa(esperar, calcularCasaPI(c), {
    estado: 'completa', e4: 10, pesos: [50, 30, 20], f108: 9.00, fila108: [2.70, 4.50, 1.80], fila109: [30.00, 50.00, 20.00],
    fila110: [9, 9, 9], bruta: [27, 45, 18], posicion: [2, 1, 3], orden: [2, 1, 3]
  }, 'Débil 0 (una celda con valor 0 no es una celda vacía)');
  c.escala.debil = 3;
  comprobarCasa(esperar, calcularCasaPI(c), ESPERADO_GUIA, 'Débil 3 otra vez');
  exactoPI(esperar, JSON.stringify(c.valoraciones), valoraciones, 'las valoraciones guardan el nivel y no cambian con la escala');
});

prueba('PI.9', 'Empates entre iniciativas (Motor)', (esperar) => {
  // Parte (i): empate común. Posiciones 1, 2, 2, 4.
  const i = {
    objetivos: [{ descripcion: 'Objetivo 1', importancia: 1 }, { descripcion: 'Objetivo 2', importancia: 1 }],
    iniciativas: [1, 2, 3, 4].map((n) => ({ descripcion: 'Iniciativa ' + n })),
    valoraciones: [['fuerte', 'moderada', null, 'debil'], [null, 'moderada', 'fuerte', null]],
    escala: { fuerte: 9, moderada: 5, debil: 3 }
  };
  comprobarCasa(esperar, calcularCasaPI(i), {
    estado: 'completa', e4: 2, pesos: [50, 50], f108: 15.50, fila108: [4.50, 5.00, 4.50, 1.50], fila109: [29.03, 32.26, 29.03, 9.68],
    fila110: [9, 5, 9, 3], bruta: [9, 10, 9, 3], posicion: [2, 1, 2, 4], orden: [2, 1, 3, 4]
  }, 'parte (i)');
  // Parte (ii): en aritmética exacta las dos valen 5 entre 3; la coma flotante puede separarlas por ruido y siguen empatadas.
  const ii = {
    objetivos: [{ descripcion: 'Objetivo 1', importancia: 1 }, { descripcion: 'Objetivo 2', importancia: 2 }, { descripcion: 'Objetivo 3', importancia: 6 }],
    iniciativas: [{ descripcion: 'Iniciativa A' }, { descripcion: 'Iniciativa B' }],
    valoraciones: [['fuerte', 'moderada'], ['debil', 'moderada'], [null, null]],
    escala: { fuerte: 9, moderada: 5, debil: 3 }
  };
  comprobarCasa(esperar, calcularCasaPI(ii), {
    estado: 'completa', e4: 9, pesos: [11.11, 22.22, 66.67], f108: 3.33, fila108: [1.67, 1.67], fila109: [50.00, 50.00],
    fila110: [9, 5], bruta: [15, 15], posicion: [1, 1], orden: [1, 2]
  }, 'parte (ii)');
});

prueba('PI.10', 'La Casa de 50 por 50 (Motor)', (esperar) => {
  const objetivos = [];
  const iniciativas = [];
  const valoraciones = [];
  for (let k = 1; k <= 50; k++) {
    objetivos.push({ descripcion: 'Objetivo ' + k, importancia: 1 });
    iniciativas.push({ descripcion: 'Iniciativa ' + k });
    valoraciones.push(new Array(50).fill('fuerte'));
  }
  const r = MotorCalculo.calcularCasa(objetivos, iniciativas, valoraciones, { fuerte: 9, moderada: 5, debil: 3 });
  const cincuenta = (valor) => new Array(50).fill(valor);
  comprobarCasa(esperar, r, {
    estado: 'completa', e4: 50, pesos: cincuenta(2.00), f108: 450.00, fila108: cincuenta(9.00), fila109: cincuenta(2.00),
    fila110: cincuenta(9), bruta: cincuenta(450), posicion: cincuenta(1), orden: Array.from({ length: 50 }, (_, k) => k + 1)
  }, '50 por 50');
});

prueba('PI.11', 'Sin orden: importancias en cero o sin valoraciones (Motor)', (esperar) => {
  const sinOrden = (extra) => Object.assign({ estado: 'sinOrden', orden: null, posicion: [null, null, null] }, extra);
  // (a) tres importancias en 0, con las valoraciones de la guía: las valoraciones se conservan.
  const a = guiaCasa(false);
  a.objetivos.forEach((o) => { o.importancia = 0; });
  const valoraciones = JSON.stringify(a.valoraciones);
  comprobarCasa(esperar, calcularCasaPI(a), sinOrden({
    e4: 0, pesos: [null, null, null], f108: 0, fila108: [0, 0, 0], fila109: [0, 0, 0], fila110: [9, 9, 9], bruta: [0, 0, 0]
  }), 'caso (a)');
  exactoPI(esperar, JSON.stringify(a.valoraciones), valoraciones, 'caso (a): las valoraciones se conservan');
  // (b) importancias nunca escritas (en blanco cuentan 0): vacías, nulas y ausentes dan lo mismo.
  const b = guiaCasa(false);
  b.objetivos[0].importancia = '';
  b.objetivos[1].importancia = null;
  delete b.objetivos[2].importancia;
  comprobarCasa(esperar, calcularCasaPI(b), sinOrden({
    e4: 0, pesos: [null, null, null], f108: 0, fila108: [0, 0, 0], fila109: [0, 0, 0], fila110: [9, 9, 9], bruta: [0, 0, 0]
  }), 'caso (b)');
  // (c) importancias 5, 3 y 2 y ninguna valoración.
  const c = guiaCasa(false);
  c.valoraciones = [[null, null, null], [null, null, null], [null, null, null]];
  comprobarCasa(esperar, calcularCasaPI(c), sinOrden({
    e4: 10, pesos: [50, 30, 20], f108: 0, fila108: [0, 0, 0], fila109: [0, 0, 0], fila110: [0, 0, 0], bruta: [0, 0, 0]
  }), 'caso (c)');
  // (d) valorando solo O1 con I2 como Fuerte aparece el orden y las iniciativas sin valoración empatan en 0.
  c.valoraciones[0][1] = 'fuerte';
  comprobarCasa(esperar, calcularCasaPI(c), {
    estado: 'completa', e4: 10, pesos: [50, 30, 20], f108: 4.50, fila108: [0, 4.50, 0], fila109: [0, 100, 0],
    fila110: [0, 9, 0], bruta: [0, 45, 0], posicion: [2, 1, 2], orden: [2, 1, 3]
  }, 'caso (d)');
});

prueba('PI.12', 'Objetivo sin descripción (Motor)', (esperar) => {
  const caso = (descripcionO1) => ({
    objetivos: [{ descripcion: descripcionO1, importancia: 1 }, { descripcion: 'Objetivo B', importancia: 1 }],
    iniciativas: [{ descripcion: 'Iniciativa A' }, { descripcion: 'Iniciativa B' }, { descripcion: 'Iniciativa C' }],
    valoraciones: [[null, 'fuerte', null], ['fuerte', null, null]],
    escala: { fuerte: 9, moderada: 5, debil: 3 }
  });
  // (i) el objetivo sin descripción queda fuera del cálculo; su valoración con la iniciativa B se conserva pero no cuenta.
  const i = caso('');
  const r = calcularCasaPI(i);
  comprobarCasa(esperar, r, {
    estado: 'completa', e4: 1, pesos: [null, 100], f108: 9.00, fila108: [9.00, 0.00, 0.00], fila109: [100, 0, 0],
    fila110: [9, undefined, 0], bruta: [9, 0, 0], posicion: [1, 2, 2], orden: [1, 2, 3]
  }, 'parte (i)');
  exactoPI(esperar, i.valoraciones[0][1], 'fuerte', 'parte (i): la valoración del objetivo sin descripción se conserva');
  // (ii) al escribir la descripción del Objetivo 1 el objetivo cuenta.
  comprobarCasa(esperar, calcularCasaPI(caso('Objetivo A')), {
    estado: 'completa', e4: 2, pesos: [50, 50], f108: 9.00, fila108: [4.50, 4.50, 0.00], fila109: [50, 50, 0],
    fila110: [9, 9, 0], bruta: [9, 9, 0], posicion: [1, 1, 3], orden: [1, 2, 3]
  }, 'parte (ii)');
});

// Actividades de la prueba PI.18. Con texto = true, las duraciones llegan como texto.
const RANGO_PI = { inicial: '2026-12-28', final: '2027-01-10' };
const actividadesPI = (texto) => {
  const v = (n) => (texto ? String(n) : n);
  return [
    { descripcion: 'Diseño', responsable: 'Ana', inicio: '2026-12-28', duracion: v(3), avances: [] },
    { descripcion: 'Desarrollo', responsable: 'Luis', inicio: '2026-12-31', duracion: v(5), avances: [] },
    { descripcion: 'Pruebas', responsable: 'Rosa', inicio: '2027-01-08', duracion: v(6), avances: [] }
  ];
};
const FINES_PI18 = ['2026-12-30', '2027-01-04', '2027-01-13'];
const BARRAS_PI18 = [{ desde: 1, hasta: 3 }, { desde: 4, hasta: 8 }, { desde: 12, hasta: 14 }];
const comprobarActividades = (esperar, r, esperadas, et) => {
  exactoPI(esperar, r.actividades.length, esperadas.length, et + ': cantidad de actividades');
  esperadas.forEach((e, k) => {
    const real = r.actividades[k] || {};
    exactoPI(esperar, [real.estado, real.fin, real.barra], [e.estado, e.fin, e.barra], et + ': actividad ' + (k + 1));
  });
};
const completas18 = (fines, barras) => fines.map((fin, k) => ({ estado: 'completa', fin, barra: barras[k] }));

prueba('PI.16', 'Rango válido de una iniciativa y encabezados de la línea de tiempo (Motor)', (esperar) => {
  const r = MotorCalculo.calcularCronograma(RANGO_PI, []);
  exactoPI(esperar, r.estadoRango, 'valido', 'estado del rango');
  exactoPI(esperar, r.columnas.length, 14, 'columnas');
  exactoPI(esperar, r.columnas.map((c) => c.anio), [2026, 2026, 2026, 2026, 2027, 2027, 2027, 2027, 2027, 2027, 2027, 2027, 2027, 2027], 'año');
  exactoPI(esperar, r.columnas.map((c) => c.mes), [12, 12, 12, 12, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], 'mes');
  exactoPI(esperar, r.columnas.map((c) => c.diaSemana), ['LU', 'MA', 'MI', 'JU', 'VI', 'SA', 'DO', 'LU', 'MA', 'MI', 'JU', 'VI', 'SA', 'DO'], 'día de la semana');
  exactoPI(esperar, r.columnas.map((c) => c.dia), [28, 29, 30, 31, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 'número del día');
  exactoPI(esperar, r.columnas.map((c, k) => (c.domingo ? k + 1 : null)).filter((n) => n !== null), [7, 14], 'domingos (columnas)');
  exactoPI(esperar, [r.columnas[6].fecha, r.columnas[13].fecha], ['2027-01-03', '2027-01-10'], 'fechas de los domingos');
  exactoPI(esperar, [r.columnas[0].fecha, r.columnas[13].fecha], ['2026-12-28', '2027-01-10'], 'primera y última fecha');
  // Cambio de hora: del 13/03/2027 al 29/03/2027.
  const h = MotorCalculo.calcularCronograma({ inicial: '2027-03-13', final: '2027-03-29' }, []);
  exactoPI(esperar, h.columnas.length, 17, 'cambio de hora: columnas');
  exactoPI(esperar, h.columnas.map((c) => c.dia), [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29], 'cambio de hora: números del día');
  exactoPI(esperar, h.columnas[0].diaSemana, 'SA', 'cambio de hora: primer día');
  exactoPI(esperar, h.columnas.map((c, k) => (c.domingo ? k + 1 : null)).filter((n) => n !== null), [2, 9, 16], 'cambio de hora: domingos');
  // Límites.
  const anio = MotorCalculo.calcularCronograma({ inicial: '2027-01-01', final: '2027-12-31' }, []);
  exactoPI(esperar, [anio.estadoRango, anio.columnas.length], ['valido', 365], '365 días');
  const bisiesto = MotorCalculo.calcularCronograma({ inicial: '2028-02-28', final: '2028-03-01' }, []);
  exactoPI(esperar, [bisiesto.columnas.length, bisiesto.columnas.map((c) => c.dia)], [3, [28, 29, 1]], 'año bisiesto');
  const uno = MotorCalculo.calcularCronograma({ inicial: '2026-12-28', final: '2026-12-28' }, []);
  exactoPI(esperar, uno.columnas.length, 1, 'fecha inicial igual a la final');
});

prueba('PI.17', 'Rango no válido y mensajes (Motor)', (esperar) => {
  const estado = (inicial, final) => MotorCalculo.calcularCronograma({ inicial, final }, []);
  const casos = [
    ['faltan las dos fechas', '', '', 'sinRango'],
    ['falta la final', '2027-01-05', '', 'sinRango'],
    ['falta la inicial', '', '2027-01-05', 'sinRango'],
    ['inicial posterior a la final', '2027-01-10', '2027-01-05', 'invertido'],
    ['366 días', '2027-01-01', '2028-01-01', 'excede365'],
    ['año bisiesto completo (366 días)', '2028-01-01', '2028-12-31', 'excede365'],
    ['365 días exactos', '2027-01-01', '2027-12-31', 'valido']
  ];
  casos.forEach(([nombre, inicial, final, esperado]) => {
    const r = estado(inicial, final);
    exactoPI(esperar, r.estadoRango, esperado, nombre);
    if (esperado !== 'valido') exactoPI(esperar, r.columnas, [], nombre + ': sin columnas');
  });
});

prueba('PI.18', 'Fecha de fin de una actividad y barras, con las duraciones como números y como texto (Motor)', (esperar) => {
  [false, true].forEach((texto) => {
    const modo = texto ? 'texto' : 'números';
    const actividades = actividadesPI(texto);
    comprobarActividades(esperar, MotorCalculo.calcularCronograma(RANGO_PI, actividades), completas18(FINES_PI18, BARRAS_PI18), modo + ': tres actividades');
    // Pruebas todavía sin duración: fecha de fin vacía, sin barra y sin error.
    const sinDuracion = actividadesPI(texto);
    sinDuracion[2].duracion = '';
    const r = MotorCalculo.calcularCronograma(RANGO_PI, sinDuracion);
    comprobarActividades(esperar, r, [
      { estado: 'completa', fin: FINES_PI18[0], barra: BARRAS_PI18[0] }, { estado: 'completa', fin: FINES_PI18[1], barra: BARRAS_PI18[1] },
      { estado: 'incompleta', fin: null, barra: null }
    ], modo + ': Pruebas sin duración');
    // Duración sin inicio: lo mismo.
    const sinInicio = actividadesPI(texto);
    sinInicio[2].inicio = '';
    comprobarActividades(esperar, MotorCalculo.calcularCronograma(RANGO_PI, sinInicio), [
      { estado: 'completa', fin: FINES_PI18[0], barra: BARRAS_PI18[0] }, { estado: 'completa', fin: FINES_PI18[1], barra: BARRAS_PI18[1] },
      { estado: 'incompleta', fin: null, barra: null }
    ], modo + ': Pruebas sin inicio');
  });
});

prueba('PI.19', 'Fila resumen, fechas fuera del rango y cambio de rango (Motor)', (esperar) => {
  const resumen = (r) => [r.resumen.inicio, r.resumen.fin, r.resumen.inicioResaltado, r.resumen.finResaltado];
  const actividades = actividadesPI(false);
  exactoPI(esperar, resumen(MotorCalculo.calcularCronograma(RANGO_PI, actividades)), ['2026-12-28', '2027-01-13', false, true], 'fila resumen con tres actividades');
  // Actividad 4 "Planeación": 26/12/2026 con duración 4; solo se dibujan las columnas 1 y 2.
  const con4 = actividades.concat([{ descripcion: 'Planeación', responsable: 'Eva', inicio: '2026-12-26', duracion: 4, avances: [] }]);
  const r4 = MotorCalculo.calcularCronograma(RANGO_PI, con4);
  exactoPI(esperar, [r4.actividades[3].estado, r4.actividades[3].fin, r4.actividades[3].barra], ['completa', '2026-12-29', { desde: 1, hasta: 2 }], 'Planeación');
  exactoPI(esperar, resumen(r4), ['2026-12-26', '2027-01-13', true, true], 'fila resumen con Planeación');
  exactoPI(esperar, resumen(MotorCalculo.calcularCronograma(RANGO_PI, con4.slice(0, 3))), ['2026-12-28', '2027-01-13', false, true], 'fila resumen sin Planeación');
  // Cambio de rango a 04/01/2027 al 17/01/2027: las actividades conservan sus fechas.
  const nuevoRango = { inicial: '2027-01-04', final: '2027-01-17' };
  const rn = MotorCalculo.calcularCronograma(nuevoRango, actividades);
  exactoPI(esperar, rn.columnas.length, 14, 'nuevo rango: columnas');
  comprobarActividades(esperar, rn, [
    { estado: 'completa', fin: '2026-12-30', barra: null }, { estado: 'completa', fin: '2027-01-04', barra: { desde: 1, hasta: 1 } },
    { estado: 'completa', fin: '2027-01-13', barra: { desde: 5, hasta: 10 } }
  ], 'nuevo rango');
  exactoPI(esperar, resumen(rn), ['2026-12-28', '2027-01-13', true, true], 'nuevo rango: fila resumen');
  comprobarActividades(esperar, MotorCalculo.calcularCronograma(RANGO_PI, actividades), completas18(FINES_PI18, BARRAS_PI18), 'rango original restaurado');
});

prueba('PI.20', 'Actividades 32 a 50, máximo y eliminar todas (Motor)', (esperar) => {
  const rango = { inicial: '2027-01-01', final: '2027-12-31' };
  const actividades = [];
  for (let k = 1; k <= 49; k++) actividades.push({ descripcion: 'Actividad ' + k, responsable: '', inicio: '2027-01-01', duracion: 1, avances: [] });
  actividades.push({ descripcion: 'Actividad 50', responsable: '', inicio: '2027-03-15', duracion: 10, avances: [] });
  const r = MotorCalculo.calcularCronograma(rango, actividades);
  exactoPI(esperar, [r.estadoRango, r.columnas.length, r.actividades.length], ['valido', 365, 50], 'rango de 365 días y 50 actividades');
  exactoPI(esperar, [r.actividades[49].estado, r.actividades[49].fin, r.actividades[49].barra], ['completa', '2027-03-24', { desde: 74, hasta: 83 }], 'actividad 50');
  exactoPI(esperar, r.actividades.slice(0, 49).every((a) => a.estado === 'completa' && a.fin === '2027-01-01' && a.barra.desde === 1 && a.barra.hasta === 1), true, 'actividades 1 a 49');
  exactoPI(esperar, [r.resumen.inicio, r.resumen.fin, r.resumen.inicioResaltado, r.resumen.finResaltado], ['2027-01-01', '2027-03-24', false, true], 'fila resumen sobre las 50');
  // Una duración de 0 o de 2.5 en la actividad 32 y en la 50 deja la actividad como inválida, sin fin ni barra.
  [0, 2.5].forEach((duracion) => {
    [31, 49].forEach((k) => {
      const copia = actividades.map((a) => Object.assign({}, a));
      copia[k].duracion = duracion;
      const rc = MotorCalculo.calcularCronograma(rango, copia);
      exactoPI(esperar, [rc.actividades[k].estado, rc.actividades[k].fin, rc.actividades[k].barra], ['invalida', null, null], 'duración ' + duracion + ' en la actividad ' + (k + 1));
    });
  });
  // Eliminar todas: el rango y las 365 columnas siguen, la fila resumen queda sin fechas.
  const vacio = MotorCalculo.calcularCronograma(rango, []);
  exactoPI(esperar, [vacio.estadoRango, vacio.columnas.length, vacio.actividades, vacio.resumen], ['valido', 365, [], { inicio: null, fin: null, inicioResaltado: false, finResaltado: false }], 'sin actividades');
});

prueba('PI.21', 'Duración inválida y seguimiento sin fechas (Motor)', (esperar) => {
  // La duración de la actividad 2 con 0, -2, 2.5 y "abc": inválida, sin fin ni barra, y la fila resumen la ignora.
  [0, -2, 2.5, 'abc'].forEach((duracion) => {
    const actividades = actividadesPI(false);
    actividades[1].duracion = duracion;
    const r = MotorCalculo.calcularCronograma(RANGO_PI, actividades);
    exactoPI(esperar, [r.actividades[1].estado, r.actividades[1].fin, r.actividades[1].barra], ['invalida', null, null], 'duración ' + duracion);
    exactoPI(esperar, [r.actividades[0].fin, r.actividades[2].fin], ['2026-12-30', '2027-01-13'], 'duración ' + duracion + ': las demás siguen normales');
  });
  // Con duración 1 la fecha de fin es el inicio y la barra queda en la columna 4.
  const uno = actividadesPI(false);
  uno[1].duracion = 1;
  const r1 = MotorCalculo.calcularCronograma(RANGO_PI, uno);
  exactoPI(esperar, [r1.actividades[1].fin, r1.actividades[1].barra], ['2026-12-31', { desde: 4, hasta: 4 }], 'duración 1');
  // Seguimiento de una actividad sin fechas calculables: no se abre.
  const nueva = { descripcion: '', responsable: '', inicio: '', duracion: '', avances: [] };
  exactoPI(esperar, MotorCalculo.calcularSeguimiento(nueva, []), { estado: 'sinFechas', renglones: [] }, 'actividad sin inicio ni duración');
  exactoPI(esperar, MotorCalculo.calcularSeguimiento(Object.assign({}, nueva, { inicio: '2027-01-02' }), []), { estado: 'sinFechas', renglones: [] }, 'actividad con inicio y sin duración');
});

// Avances de la prueba PI.22. Con texto = true, los porcentajes llegan como texto.
const avancesA = (texto) => [
  { fecha: '2027-01-01', comentario: 'Primera entrega', porcentaje: texto ? '30' : 30 },
  { fecha: '2027-01-02', comentario: 'Segunda entrega', porcentaje: texto ? '45' : 45 },
  { fecha: '2027-01-04', comentario: 'Cierre', porcentaje: texto ? '25' : 25 }
];
const renglonesSeguimiento = (r, campo) => r.renglones.map((x) => x[campo]);

prueba('PI.22', 'Seguimiento: acumulado y restante, con los datos como números y como texto (Motor)', (esperar) => {
  [false, true].forEach((texto) => {
    const modo = texto ? 'texto' : 'números';
    const actividades = actividadesPI(texto);
    // Caso A: actividad 2 "Desarrollo".
    const a = MotorCalculo.calcularSeguimiento(actividades[1], avancesA(texto));
    exactoPI(esperar, a.estado, 'ok', modo + ': caso A: estado');
    exactoPI(esperar, renglonesSeguimiento(a, 'acumulado'), [30, 75, 100], modo + ': caso A: acumulado');
    exactoPI(esperar, renglonesSeguimiento(a, 'restante'), [70, 25, 0], modo + ': caso A: restante');
    exactoPI(esperar, renglonesSeguimiento(a, 'pasaDe100'), [false, false, false], modo + ': caso A: sin advertencia');
    // Caso B: actividad 1 "Diseño", con un % en blanco y fechas desordenadas.
    const b = MotorCalculo.calcularSeguimiento(actividades[0], [
      { fecha: '2026-12-30', comentario: 'Revisión', porcentaje: texto ? '20' : 20 },
      { fecha: '2026-12-28', comentario: 'Sin dato', porcentaje: '' },
      { fecha: '2026-12-29', comentario: 'Entrega', porcentaje: texto ? '30' : 30 }
    ]);
    exactoPI(esperar, b.estado, 'ok', modo + ': caso B: estado');
    exactoPI(esperar, renglonesSeguimiento(b, 'acumulado'), [20, 20, 50], modo + ': caso B: acumulado');
    exactoPI(esperar, renglonesSeguimiento(b, 'restante'), [80, 80, 50], modo + ': caso B: restante');
    // Caso C: actividad 3 "Pruebas": el acumulado pasa de 100 % y se muestra tal cual.
    const c = MotorCalculo.calcularSeguimiento(actividades[2], [
      { fecha: '2027-01-09', comentario: 'Primera', porcentaje: texto ? '60' : 60 },
      { fecha: '2027-01-12', comentario: 'Segunda', porcentaje: texto ? '70' : 70 }
    ]);
    exactoPI(esperar, c.estado, 'ok', modo + ': caso C: estado');
    exactoPI(esperar, renglonesSeguimiento(c, 'acumulado'), [60, 130], modo + ': caso C: acumulado');
    exactoPI(esperar, renglonesSeguimiento(c, 'restante'), [40, -30], modo + ': caso C: restante');
    exactoPI(esperar, renglonesSeguimiento(c, 'pasaDe100'), [false, true], modo + ': caso C: advertencia');
  });
});

prueba('PI.23', 'Reglas de los avances (Motor)', (esperar) => {
  const actividad = actividadesPI(false)[1];
  // Un cuarto renglón con % ejecutado 0 no cambia el acumulado.
  const r = MotorCalculo.calcularSeguimiento(actividad, avancesA(false).concat([{ fecha: '2027-01-04', comentario: '', porcentaje: 0 }]));
  exactoPI(esperar, renglonesSeguimiento(r, 'acumulado'), [30, 75, 100, 100], 'acumulado con un avance de 0');
  exactoPI(esperar, renglonesSeguimiento(r, 'restante'), [70, 25, 0, 0], 'restante con un avance de 0');
  // Los límites de las fechas de la actividad cuentan como dentro: del 31/12/2026 al 04/01/2027.
  const limites = MotorCalculo.calcularSeguimiento(actividad, ['2026-12-30', '2026-12-31', '2027-01-04', '2027-01-05'].map((fecha) => ({ fecha, comentario: '', porcentaje: 0 })));
  exactoPI(esperar, renglonesSeguimiento(limites, 'fueraDeFechas'), [true, false, false, true], 'límites de las fechas');
});

prueba('PI.25', 'Borrar Linea de Tiempo (Motor)', (esperar) => {
  const actividades = actividadesPI(false);
  const sinRango = MotorCalculo.calcularCronograma({ inicial: '', final: '' }, actividades);
  exactoPI(esperar, [sinRango.estadoRango, sinRango.columnas], ['sinRango', []], 'rango vaciado');
  exactoPI(esperar, sinRango.actividades.map((a) => [a.estado, a.fin, a.barra]), FINES_PI18.map((fin) => ['completa', fin, null]), 'las actividades conservan su fecha de fin y no tienen barra');
  exactoPI(esperar, [sinRango.resumen.inicio, sinRango.resumen.fin, sinRango.resumen.inicioResaltado, sinRango.resumen.finResaltado], ['2026-12-28', '2027-01-13', false, false], 'la fila resumen se calcula y no se resalta');
  // Seguimiento de la actividad 2 sigue calculable: depende de las fechas de la actividad y no del rango.
  exactoPI(esperar, MotorCalculo.calcularSeguimiento(actividades[1], avancesA(false)).estado, 'ok', 'el seguimiento no depende del rango');
  // Al escribir otra vez las mismas fechas reaparecen la línea de tiempo y las barras.
  const otraVez = MotorCalculo.calcularCronograma(RANGO_PI, actividades);
  exactoPI(esperar, otraVez.columnas.length, 14, 'línea de tiempo restaurada');
  comprobarActividades(esperar, otraVez, completas18(FINES_PI18, BARRAS_PI18), 'barras restauradas');
});

prueba('PI.26', 'Fechas inválidas que llegan guardadas (Motor)', (esperar) => {
  const actividades = () => actividadesPI(false);
  // (a), (b) y (c): fechas del rango inválidas. Las actividades se calculan igual.
  const rangos = [
    ['(a) fecha inicial inexistente', { inicial: '2027-02-30', final: '2027-01-10' }, 'fechaInicialInvalida'],
    ['(b) fecha final con texto', { inicial: '2026-12-28', final: 'mañana' }, 'fechaFinalInvalida'],
    ['(c) las dos inválidas', { inicial: '2027-02-30', final: 'mañana' }, 'fechaInicialInvalida']
  ];
  rangos.forEach(([nombre, rango, esperado]) => {
    const r = MotorCalculo.calcularCronograma(rango, actividades());
    exactoPI(esperar, [r.estadoRango, r.columnas], [esperado, []], nombre);
    comprobarActividades(esperar, r, completas18(FINES_PI18, [null, null, null]), nombre + ': actividades');
  });
  exactoPI(esperar, MotorCalculo.calcularCronograma(RANGO_PI, actividades()).estadoRango, 'valido', 'al restaurar vuelve el rango válido');
  // (d) inicio de la actividad 2 con el mes 13.
  const d = actividades();
  d[1].inicio = '2026-13-01';
  const rd = MotorCalculo.calcularCronograma(RANGO_PI, d);
  comprobarActividades(esperar, rd, [
    { estado: 'completa', fin: '2026-12-30', barra: { desde: 1, hasta: 3 } }, { estado: 'invalida', fin: null, barra: null },
    { estado: 'completa', fin: '2027-01-13', barra: { desde: 12, hasta: 14 } }
  ], '(d)');
  exactoPI(esperar, [rd.resumen.inicio, rd.resumen.fin, rd.resumen.inicioResaltado, rd.resumen.finResaltado], ['2026-12-28', '2027-01-13', false, true], '(d): fila resumen');
  exactoPI(esperar, MotorCalculo.calcularSeguimiento(d[1], avancesA(false)), { estado: 'sinFechas', renglones: [] }, '(d): el seguimiento no se abre');
  // (e) duración de la actividad 1 con el texto "dos".
  const e = actividades();
  e[0].duracion = 'dos';
  const re = MotorCalculo.calcularCronograma(RANGO_PI, e);
  comprobarActividades(esperar, re, [
    { estado: 'invalida', fin: null, barra: null }, { estado: 'completa', fin: '2027-01-04', barra: { desde: 4, hasta: 8 } },
    { estado: 'completa', fin: '2027-01-13', barra: { desde: 12, hasta: 14 } }
  ], '(e)');
  exactoPI(esperar, [re.resumen.inicio, re.resumen.fin, re.resumen.inicioResaltado, re.resumen.finResaltado], ['2026-12-31', '2027-01-13', true, true], '(e): fila resumen');
  // (f) fecha del avance del renglón 2 inexistente: se marca y no altera el acumulado.
  const actividad = actividades()[1];
  const avancesF = avancesA(false);
  avancesF[1].fecha = '2027-02-30';
  const rf = MotorCalculo.calcularSeguimiento(actividad, avancesF);
  exactoPI(esperar, rf.estado, 'ok', '(f): estado');
  exactoPI(esperar, renglonesSeguimiento(rf, 'fechaInvalida'), [false, true, false], '(f): marca de fecha inválida');
  exactoPI(esperar, renglonesSeguimiento(rf, 'fueraDeFechas'), [false, false, false], '(f): no se marca como fuera de fechas');
  exactoPI(esperar, renglonesSeguimiento(rf, 'acumulado'), [30, 75, 100], '(f): acumulado');
  exactoPI(esperar, renglonesSeguimiento(rf, 'restante'), [70, 25, 0], '(f): restante');
  // (g) % ejecutado del renglón 2 con el texto "abc": no se calcula el acumulado ni el restante, pero las marcas de fecha sí.
  const avancesG = avancesA(false);
  avancesG[1].porcentaje = 'abc';
  avancesG[2].fecha = '2027-01-09';
  const rg = MotorCalculo.calcularSeguimiento(actividad, avancesG);
  exactoPI(esperar, rg.estado, 'invalido', '(g): estado');
  exactoPI(esperar, renglonesSeguimiento(rg, 'acumulado'), [null, null, null], '(g): acumulado');
  exactoPI(esperar, renglonesSeguimiento(rg, 'restante'), [null, null, null], '(g): restante');
  exactoPI(esperar, renglonesSeguimiento(rg, 'pasaDe100'), [false, false, false], '(g): sin advertencia');
  exactoPI(esperar, renglonesSeguimiento(rg, 'fueraDeFechas'), [false, false, true], '(g): las marcas de fecha sí se calculan');
  exactoPI(esperar, renglonesSeguimiento(MotorCalculo.calcularSeguimiento(actividades()[0], [{ fecha: '2026-12-29', porcentaje: 20 }]), 'acumulado'), [20], '(g): otra actividad no se afecta');
  exactoPI(esperar, renglonesSeguimiento(MotorCalculo.calcularSeguimiento(actividad, avancesA(false)), 'acumulado'), [30, 75, 100], '(g): al restaurar 45 vuelven los acumulados');
});

prueba('PI.27', 'Avances que quedan fuera de las fechas de la actividad (Motor)', (esperar) => {
  const marcas = (actividad) => renglonesSeguimiento(MotorCalculo.calcularSeguimiento(actividad, avancesA(false)), 'fueraDeFechas');
  const actividad = () => Object.assign({}, actividadesPI(false)[1]);
  exactoPI(esperar, marcas(actividad()), [false, false, false], 'estado original');
  const corta = actividad();
  corta.duracion = 2;
  exactoPI(esperar, marcas(corta), [false, true, true], 'duración 2: fin 01/01/2027');
  const rc = MotorCalculo.calcularSeguimiento(corta, avancesA(false));
  exactoPI(esperar, renglonesSeguimiento(rc, 'acumulado'), [30, 75, 100], 'duración 2: el acumulado no cambia');
  exactoPI(esperar, renglonesSeguimiento(rc, 'restante'), [70, 25, 0], 'duración 2: el restante no cambia');
  exactoPI(esperar, MotorCalculo.calcularCronograma(RANGO_PI, [corta]).actividades[0].fin, '2027-01-01', 'duración 2: fecha de fin');
  const tarde = actividad();
  tarde.inicio = '2027-01-02';
  exactoPI(esperar, marcas(tarde), [true, false, false], 'inicio 02/01/2027: los límites cuentan como dentro');
  exactoPI(esperar, MotorCalculo.calcularCronograma(RANGO_PI, [tarde]).actividades[0].fin, '2027-01-06', 'inicio 02/01/2027: fecha de fin');
  const sinDuracion = actividad();
  sinDuracion.duracion = '';
  exactoPI(esperar, MotorCalculo.calcularSeguimiento(sinDuracion, avancesA(false)), { estado: 'sinFechas', renglones: [] }, 'duración vacía: el seguimiento no se abre');
  exactoPI(esperar, marcas(actividad()), [false, false, false], 'al restaurar la duración 5 desaparecen las marcas');
});

prueba('PI.28', 'Iniciativa sin descripción (Motor)', (esperar) => {
  const c = guiaCasa(false);
  c.iniciativas[1].descripcion = '';
  const r = calcularCasaPI(c);
  comprobarCasa(esperar, r, {
    estado: 'completa', e4: 10, pesos: [50, 30, 20], f108: 6.00, fila108: [2.70, null, 3.30], fila109: [45.00, null, 55.00],
    fila110: [9, null, 9], bruta: [27, null, 33], posicion: [2, null, 1], orden: [3, 1]
  }, 'sin Portal autoservicio');
  exactoPI(esperar, [c.valoraciones[0][1], c.valoraciones[1][1]], ['fuerte', 'debil'], 'las valoraciones de la iniciativa sin descripción se conservan');
  c.iniciativas[1].descripcion = 'Portal autoservicio';
  comprobarCasa(esperar, calcularCasaPI(c), ESPERADO_GUIA, 'al reescribir la descripción vuelve el caso de la guía');
});

prueba('PI.29', 'Descripciones de solo espacios (Motor)', (esperar) => {
  // (i) Un objetivo con tres espacios no cuenta: resultados de la prueba PI.12 (i), y los espacios se conservan.
  const i = {
    objetivos: [{ descripcion: '   ', importancia: 1 }, { descripcion: 'Objetivo B', importancia: 1 }],
    iniciativas: [{ descripcion: 'Iniciativa A' }, { descripcion: 'Iniciativa B' }, { descripcion: 'Iniciativa C' }],
    valoraciones: [[null, 'fuerte', null], ['fuerte', null, null]],
    escala: { fuerte: 9, moderada: 5, debil: 3 }
  };
  const r = calcularCasaPI(i);
  comprobarCasa(esperar, r, {
    estado: 'completa', e4: 1, pesos: [null, 100], f108: 9.00, fila108: [9.00, 0.00, 0.00], fila109: [100, 0, 0],
    fila110: [9, undefined, 0], bruta: [9, 0, 0], posicion: [1, 2, 2], orden: [1, 2, 3]
  }, '(i)');
  exactoPI(esperar, i.objetivos[0].descripcion, '   ', '(i): los tres espacios se conservan');
  // (ii) Una iniciativa con dos espacios no cuenta: resultados de la prueba PI.28.
  const ii = guiaCasa(false);
  ii.iniciativas[1].descripcion = '  ';
  comprobarCasa(esperar, calcularCasaPI(ii), {
    estado: 'completa', e4: 10, pesos: [50, 30, 20], f108: 6.00, fila108: [2.70, null, 3.30], fila109: [45.00, null, 55.00],
    fila110: [9, null, 9], bruta: [27, null, 33], posicion: [2, null, 1], orden: [3, 1]
  }, '(ii)');
  // (iii) Un espacio antes y otro después no le quitan la descripción: resultados de la prueba PI.6, y el texto se conserva.
  const iii = guiaCasa(false);
  iii.objetivos[1].descripcion = ' Ampliar cobertura ';
  comprobarCasa(esperar, calcularCasaPI(iii), ESPERADO_GUIA, '(iii)');
  exactoPI(esperar, iii.objetivos[1].descripcion, ' Ampliar cobertura ', '(iii): la descripción se conserva con sus espacios');
});

// ---------------------------------------------------------------------------
// Módulo 4, Priorización de Iniciativas (Validador y Persistencia). Los mensajes y los valores esperados se transcriben de la especificación
// del commit 2 de la Construction II y de "Elaboration I — Módulo 4" de VUP.md; no se derivan de la aplicación.
const { piVacio, piValido } = app;

// Nombres de los campos de las fichas (parte E del commit 2): del objetivo { definicion, medicion, responsables } y de la iniciativa
// { porQue, donde, cuando, quien, como, costo }.
const fichaObjetivoPI = () => ({ definicion: '', medicion: '', responsables: '' });
const fichaIniciativaPI = () => ({ porQue: '', donde: '', cuando: '', quien: '', como: '', costo: '' });
const iniciativaPI = (descripcion, rango, actividades) => ({ descripcion, ficha: fichaIniciativaPI(), rango: rango || { inicial: '', final: '' }, actividades: actividades || [] });

// Estado de la guía (prueba PI.6) con la forma de datos.PI.
const estadoGuiaPI = () => ({
  objetivos: [
    { descripcion: 'Reducir tiempo de atención', ficha: fichaObjetivoPI(), importancia: 5 },
    { descripcion: 'Ampliar cobertura', ficha: fichaObjetivoPI(), importancia: 3 },
    { descripcion: 'Mejorar clima laboral', ficha: fichaObjetivoPI(), importancia: 2 }
  ],
  iniciativas: [iniciativaPI('Plan de expansión'), iniciativaPI('Portal autoservicio'), iniciativaPI('Capacitación')],
  valoraciones: [[null, 'fuerte', 'debil'], ['fuerte', 'debil', null], [null, null, 'fuerte']],
  escala: { fuerte: 9, moderada: 5, debil: 3 },
  iniciativaElegida: null
});
// Estado de la prueba PI.18 (iniciativa 1 con el rango de PI.16 y tres actividades) con los avances del caso A de PI.22 en la actividad 2.
const estadoPI18 = () => {
  const e = estadoGuiaPI();
  e.iniciativas[0].rango = { inicial: '2026-12-28', final: '2027-01-10' };
  e.iniciativas[0].actividades = actividadesPI(false);
  e.iniciativas[0].actividades[1].avances = avancesA(false);
  return e;
};
const validarPI = (pi) => Validador.validar('PI', pi);
const detalleCasa = (objetivo, iniciativa) => ({ unidad: 'casa', objetivo, iniciativa, actividad: null, avance: null });
const detalleCronograma = (iniciativa, actividad) => ({ unidad: 'cronograma', objetivo: null, iniciativa, actividad, avance: null });
const detalleSeguimiento = (iniciativa, actividad, avance) => ({ unidad: 'seguimiento', objetivo: null, iniciativa, actividad, avance });
// Comprueba el resultado completo de validar('PI'): errores (mensajes exactos) y detalle en paralelo.
const comprobarValidacion = (esperar, v, mensajes, detalle, et) => {
  exactoPI(esperar, v.valido, mensajes.length === 0, et + ': valido');
  exactoPI(esperar, v.errores, mensajes, et + ': errores');
  exactoPI(esperar, v.detalle, detalle, et + ': detalle');
};
const aceptado = { valido: true, mensaje: null };
const rechazado = (mensaje) => ({ valido: false, mensaje });

prueba('PI.1', 'Estado limpio del módulo (Persistencia)', (esperar) => {
  const limpio = { objetivos: [], iniciativas: [], valoraciones: [], escala: { fuerte: 9, moderada: 5, debil: 3 }, iniciativaElegida: null };
  exactoPI(esperar, piVacio(), limpio, 'piVacio');
  esperar(piVacio() !== piVacio(), 'piVacio debe devolver un objeto nuevo cada vez');
  exactoPI(esperar, ['fuerte', 'moderada', 'debil'].map((n) => typeof piVacio().escala[n]), ['number', 'number', 'number'], 'la escala por defecto son números');
  const almacen = {};
  const sim = { getItem: (k) => (k in almacen ? almacen[k] : null), setItem: (k, v) => { almacen[k] = String(v); }, removeItem: (k) => { delete almacen[k]; } };
  exactoPI(esperar, cargarApp({ localStorage: sim }).Persistencia.cargar().datos.PI, limpio, 'el estado nuevo trae el módulo limpio');
  exactoPI(esperar, cargarApp({ localStorage: sim }).Persistencia.cargar().datos.PI.escala, { fuerte: 9, moderada: 5, debil: 3 }, 'escala por defecto');
  comprobarValidacion(esperar, validarPI(piVacio()), [], [], 'el módulo limpio es válido');
});

prueba('PI.8', 'Cambiar el valor de un nivel de la escala (Validador)', (esperar) => {
  exactoPI(esperar, Validador.validarEntrada('escala', 'abc', { nivel: 'moderada' }), rechazado('El valor de Moderada debe ser un número.'), '"abc" en Moderada');
  exactoPI(esperar, Validador.validarEntrada('escala', 'abc', { nivel: 'fuerte' }), rechazado('El valor de Fuerte debe ser un número.'), '"abc" en Fuerte');
  exactoPI(esperar, Validador.validarEntrada('escala', 'abc', { nivel: 'debil' }), rechazado('El valor de Débil debe ser un número.'), '"abc" en Débil');
  exactoPI(esperar, Validador.validarEntrada('escala', 'abc', null), rechazado('El valor de la escala debe ser un número.'), 'sin contexto');
  exactoPI(esperar, Validador.validarEntrada('escala', 'abc', { nivel: 'otro' }), rechazado('El valor de la escala debe ser un número.'), 'nivel desconocido');
  [10, 9, 0, '10', '9', '0', -2, 2.5].forEach((valor) => {
    exactoPI(esperar, Validador.validarEntrada('escala', valor, { nivel: 'fuerte' }), aceptado, 'se acepta ' + JSON.stringify(valor));
  });
});

prueba('PI.13', 'Entradas inválidas (Validador)', (esperar) => {
  const c = estadoGuiaPI();
  comprobarValidacion(esperar, validarPI(c), [], [], 'la guía');
  // (i) la importancia de O2 en -3.
  c.objetivos[1].importancia = -3;
  comprobarValidacion(esperar, validarPI(c), ['Objetivo 2: la importancia debe ser un número mayor o igual que 0.'], [detalleCasa(1, null)], '(i)');
  exactoPI(esperar, c.objetivos[1].importancia, -3, '(i): el valor se conserva');
  // (ii) además "mucha" en O3: un error por objetivo.
  c.objetivos[2].importancia = 'mucha';
  comprobarValidacion(esperar, validarPI(c), [
    'Objetivo 2: la importancia debe ser un número mayor o igual que 0.', 'Objetivo 3: la importancia debe ser un número mayor o igual que 0.'
  ], [detalleCasa(1, null), detalleCasa(2, null)], '(ii)');
  // (iii) corregidas (3 y 2): válido sin pulsar nada.
  c.objetivos[1].importancia = 3;
  c.objetivos[2].importancia = 2;
  comprobarValidacion(esperar, validarPI(c), [], [], '(iii)');
  // (iv) un nivel que no es Fuerte, Moderada ni Débil en la valoración de O1 con I2.
  c.valoraciones[0][1] = 'intermedio';
  comprobarValidacion(esperar, validarPI(c), ['Objetivo 1, Iniciativa 2: la valoración debe ser Fuerte, Moderada o Débil.'], [detalleCasa(0, 1)], '(iv)');
  exactoPI(esperar, c.valoraciones[0][1], 'intermedio', '(iv): el dato se conserva');
  c.valoraciones[0][1] = 'Fuerte';
  comprobarValidacion(esperar, validarPI(c), ['Objetivo 1, Iniciativa 2: la valoración debe ser Fuerte, Moderada o Débil.'], [detalleCasa(0, 1)], '"Fuerte" con mayúscula');
  c.valoraciones[0][1] = 9;
  comprobarValidacion(esperar, validarPI(c), ['Objetivo 1, Iniciativa 2: la valoración debe ser Fuerte, Moderada o Débil.'], [detalleCasa(0, 1)], 'un número como nivel');
  c.valoraciones[0][1] = 'fuerte';
  comprobarValidacion(esperar, validarPI(c), [], [], '(iv): al restaurar el nivel vuelve a ser válido');
  // Una importancia 0 y una en blanco no son inválidas.
  c.objetivos[0].importancia = 0;
  c.objetivos[1].importancia = '';
  c.objetivos[2].importancia = null;
  comprobarValidacion(esperar, validarPI(c), [], [], 'importancias 0, en blanco y null');
  // Lo que no cuenta no se valida: un objetivo con descripción de solo espacios, con importancia -9 y un nivel inválido en su celda.
  const d = estadoGuiaPI();
  d.objetivos[2].descripcion = '   ';
  d.objetivos[2].importancia = -9;
  d.valoraciones[2][2] = 'intermedio';
  comprobarValidacion(esperar, validarPI(d), [], [], 'objetivo sin descripción');
  const e = estadoGuiaPI();
  e.iniciativas[2].descripcion = '';
  e.valoraciones[0][2] = 'intermedio';
  comprobarValidacion(esperar, validarPI(e), [], [], 'iniciativa sin descripción');
});

prueba('PI.17', 'Rango no válido y mensajes (Validador)', (esperar) => {
  const con = (inicial, final) => ({
    objetivos: [], iniciativas: [iniciativaPI('Plan de expansión', { inicial, final })], valoraciones: [],
    escala: { fuerte: 9, moderada: 5, debil: 3 }, iniciativaElegida: null
  });
  // (b) sin fechas, o con una sola: ausencia no es invalidez.
  comprobarValidacion(esperar, validarPI(con('', '')), [], [], '(b) sin fechas');
  comprobarValidacion(esperar, validarPI(con('2027-01-05', '')), [], [], '(b) solo la inicial');
  comprobarValidacion(esperar, validarPI(con('', '2027-01-05')), [], [], '(b) solo la final');
  // (c) fecha inicial 10/01/2027 y final 05/01/2027.
  comprobarValidacion(esperar, validarPI(con('2027-01-10', '2027-01-05')), ['La Fecha Inicial es Mayor que la Fecha Final'], [detalleCronograma(0, null)], '(c)');
  // (d) del 01/01/2027 al 01/01/2028 (366 días) y (e) el año bisiesto completo (366 días).
  const limite = 'Esta plantilla solo permite proyectos de hasta 365 dias de duracion.';
  comprobarValidacion(esperar, validarPI(con('2027-01-01', '2028-01-01')), [limite], [detalleCronograma(0, null)], '(d)');
  comprobarValidacion(esperar, validarPI(con('2028-01-01', '2028-12-31')), [limite], [detalleCronograma(0, null)], '(e)');
  // (f) 365 días exactos.
  comprobarValidacion(esperar, validarPI(con('2027-01-01', '2027-12-31')), [], [], '(f)');
});

prueba('PI.21', 'Duración inválida (Validador)', (esperar) => {
  const mensaje = 'La duración debe ser un número entero mayor o igual que 1.';
  [0, '-2', 2.5, '2.5', 'abc'].forEach((valor) => {
    exactoPI(esperar, Validador.validarEntrada('duracion', valor, null), rechazado(mensaje), 'se rechaza ' + JSON.stringify(valor));
  });
  [1, 5, '5', '', '   ', null].forEach((valor) => {
    exactoPI(esperar, Validador.validarEntrada('duracion', valor, null), aceptado, 'se acepta ' + JSON.stringify(valor));
  });
});

prueba('PI.23', 'Reglas de los avances (Validador)', (esperar) => {
  const limites = { inicio: '2026-12-31', fin: '2027-01-04' };
  const fuera = rechazado('Ingrese Fechas entre los límites de la Fecha de Inicio y la Fecha Final mostrados en la parte superior');
  exactoPI(esperar, Validador.validarEntrada('fechaAvance', '2026-12-30', limites), fuera, 'el día anterior al inicio');
  exactoPI(esperar, Validador.validarEntrada('fechaAvance', '2027-01-05', limites), fuera, 'el día posterior al fin');
  exactoPI(esperar, Validador.validarEntrada('fechaAvance', '2026-12-31', limites), aceptado, 'el límite inferior cuenta como dentro');
  exactoPI(esperar, Validador.validarEntrada('fechaAvance', '2027-01-04', limites), aceptado, 'el límite superior cuenta como dentro');
  exactoPI(esperar, Validador.validarEntrada('fechaAvance', '2027-01-02', limites), aceptado, 'un día de en medio');
  exactoPI(esperar, Validador.validarEntrada('fechaAvance', '', limites), aceptado, 'en blanco se acepta');
  exactoPI(esperar, Validador.validarEntrada('fechaAvance', '2027-02-30', limites), rechazado('La fecha del avance no es una fecha válida.'), 'fecha inexistente');
  const sinFechas = rechazado('Defina la Fecha de Inicio y/o la Fecha Final');
  exactoPI(esperar, Validador.validarEntrada('fechaAvance', '2027-01-02', null), sinFechas, 'sin contexto');
  exactoPI(esperar, Validador.validarEntrada('fechaAvance', '2027-01-02', { inicio: '', fin: '2027-01-04' }), sinFechas, 'sin inicio');
  exactoPI(esperar, Validador.validarEntrada('fechaAvance', '2027-01-02', { inicio: '2026-12-31', fin: '2027-02-30' }), sinFechas, 'fin inexistente');
  const mensaje = 'El % ejecutado debe ser un número mayor o igual que 0.';
  [-5, '-5', 'abc'].forEach((valor) => exactoPI(esperar, Validador.validarEntrada('porcentajeAvance', valor, null), rechazado(mensaje), 'se rechaza ' + JSON.stringify(valor)));
  [0, '0', 30, '30', 130, '', '   ', null].forEach((valor) => exactoPI(esperar, Validador.validarEntrada('porcentajeAvance', valor, null), aceptado, 'se acepta ' + JSON.stringify(valor)));
  exactoPI(esperar, Validador.validarEntrada('otro', 1, null), rechazado('Campo desconocido: otro.'), 'campo desconocido');
});

prueba('PI.24', 'Los datos siguen tras recargar (Persistencia)', (esperar) => {
  // El estado completo: la guía, las fichas de PI.3 y PI.4, la escala por defecto, el rango de PI.16 con las actividades de PI.18, los avances de PI.22.
  const pi = estadoGuiaPI();
  pi.objetivos[1].ficha = { definicion: 'Primera línea\nSegunda línea con "comillas" y d\'apóstrofe', medicion: 'Cantidad de distritos con servicio activo', responsables: 'Gerencia de Operaciones' };
  pi.iniciativas[2].ficha = { porQue: 'Falta de personal capacitado', donde: 'Sede Lima', cuando: 'Primer trimestre de 2027', quien: 'Recursos Humanos', como: 'Talleres presenciales', costo: '12000 soles' };
  pi.iniciativas[0].rango = { inicial: '2026-12-28', final: '2027-01-10' };
  pi.iniciativas[0].actividades = actividadesPI(false);
  pi.iniciativas[0].actividades[0].avances = [
    { fecha: '2026-12-30', comentario: 'Revisión', porcentaje: 20 }, { fecha: '2026-12-28', comentario: 'Sin dato', porcentaje: '' }, { fecha: '2026-12-29', comentario: 'Entrega', porcentaje: 30 }
  ];
  pi.iniciativas[0].actividades[1].avances = avancesA(false);
  pi.iniciativas[0].actividades[2].avances = [{ fecha: '2027-01-09', comentario: 'Primera', porcentaje: 60 }, { fecha: '2027-01-12', comentario: 'Segunda', porcentaje: 70 }];
  pi.iniciativaElegida = 0;
  const resultados = (p) => JSON.stringify({
    casa: MotorCalculo.calcularCasa(p.objetivos, p.iniciativas, p.valoraciones, p.escala),
    cronograma: MotorCalculo.calcularCronograma(p.iniciativas[0].rango, p.iniciativas[0].actividades),
    seguimientos: p.iniciativas[0].actividades.map((a) => MotorCalculo.calcularSeguimiento(a, a.avances))
  });
  const ciclo = (datosPI) => {
    const almacen = {};
    const sim = { getItem: (k) => (k in almacen ? almacen[k] : null), setItem: (k, v) => { almacen[k] = String(v); }, removeItem: (k) => { delete almacen[k]; } };
    const primera = cargarApp({ localStorage: sim }).Persistencia;
    const estadoGuardado = primera.cargar();
    estadoGuardado.matrizActiva = 'PI';
    estadoGuardado.datos.PI = JSON.parse(JSON.stringify(datosPI));
    esperar(primera.guardar(estadoGuardado) === true, 'guardar debía devolver true');
    return cargarApp({ localStorage: sim }).Persistencia.cargar();
  };
  const recargado = ciclo(pi);
  exactoPI(esperar, recargado.matrizActiva, 'PI', 'la matriz activa sigue siendo PI');
  exactoPI(esperar, JSON.stringify(recargado.datos.PI), JSON.stringify(pi), 'datos.PI recargado idéntico al guardado');
  exactoPI(esperar, recargado.datos.PI.objetivos[1].ficha.definicion, 'Primera línea\nSegunda línea con "comillas" y d\'apóstrofe', 'la ficha con el salto de línea y los caracteres tal cual');
  exactoPI(esperar, resultados(recargado.datos.PI), resultados(pi), 'los resultados del Motor son idénticos');
  const antes = validarPI(pi);
  const despues = validarPI(recargado.datos.PI);
  exactoPI(esperar, JSON.stringify(despues), JSON.stringify(antes), 'validar(PI) da lo mismo antes y después');
  exactoPI(esperar, antes.valido, true, 'el estado completo es válido');
  // Los datos inválidos de PI.13 se conservan tal cual, igual que sus errores.
  const malo = JSON.parse(JSON.stringify(pi));
  malo.objetivos[1].importancia = -3;
  malo.objetivos[2].importancia = 'mucha';
  malo.valoraciones[0][1] = 'intermedio';
  malo.escala.fuerte = '';
  const recargadoMalo = ciclo(malo);
  exactoPI(esperar, JSON.stringify(recargadoMalo.datos.PI), JSON.stringify(malo), 'los datos inválidos se conservan tal cual');
  const errMalo = validarPI(malo);
  exactoPI(esperar, errMalo.errores.length, 4, 'los cuatro errores de los datos inválidos');
  exactoPI(esperar, JSON.stringify(validarPI(recargadoMalo.datos.PI)), JSON.stringify(errMalo), 'los errores son los mismos tras recargar');
});

prueba('PI.26', 'Fechas inválidas que llegan guardadas (Validador)', (esperar) => {
  const base = () => estadoPI18();
  comprobarValidacion(esperar, validarPI(base()), [], [], 'el estado de PI.18 con los avances del caso A');
  // (a) fecha inicial inexistente con la final válida.
  const a = base();
  a.iniciativas[0].rango.inicial = '2027-02-30';
  a.iniciativas[0].rango.final = '2027-01-10';
  comprobarValidacion(esperar, validarPI(a), ['Iniciativa 1: La Fecha Inicial no es una fecha válida.'], [detalleCronograma(0, null)], '(a)');
  exactoPI(esperar, a.iniciativas[0].rango.inicial, '2027-02-30', '(a): el dato se conserva');
  a.iniciativas[0].rango.inicial = '2026-12-28';
  comprobarValidacion(esperar, validarPI(a), [], [], '(a): al restaurar');
  // (b) fecha final con texto.
  const b = base();
  b.iniciativas[0].rango.final = 'mañana';
  comprobarValidacion(esperar, validarPI(b), ['Iniciativa 1: La Fecha Final no es una fecha válida.'], [detalleCronograma(0, null)], '(b)');
  // (c) las dos fechas inválidas: un solo mensaje que las identifica.
  const c = base();
  c.iniciativas[0].rango = { inicial: '2027-02-30', final: 'mañana' };
  comprobarValidacion(esperar, validarPI(c), ['Iniciativa 1: La Fecha Inicial y la Fecha Final no son fechas válidas.'], [detalleCronograma(0, null)], '(c)');
  // (d) inicio de la actividad 2 con el mes 13; un % inválido en un avance de esa actividad no se reporta (la actividad no está completa).
  const d = base();
  d.iniciativas[0].actividades[1].inicio = '2026-13-01';
  d.iniciativas[0].actividades[1].avances[1].porcentaje = 'abc';
  comprobarValidacion(esperar, validarPI(d), ['Iniciativa 1, Actividad 2: la fecha de inicio no es una fecha válida.'], [detalleCronograma(0, 1)], '(d)');
  d.iniciativas[0].actividades[1].inicio = '2026-12-31';
  comprobarValidacion(esperar, validarPI(d), ['Iniciativa 1, Actividad 2, Avance 2: el % ejecutado debe ser un número mayor o igual que 0.'], [detalleSeguimiento(0, 1, 1)], '(d): al restaurar el inicio aparece el error del avance');
  // (e) duración de la actividad 1 con el texto "dos".
  const e = base();
  e.iniciativas[0].actividades[0].duracion = 'dos';
  comprobarValidacion(esperar, validarPI(e), ['Iniciativa 1, Actividad 1: la duración debe ser un número entero mayor o igual que 1.'], [detalleCronograma(0, 0)], '(e)');
  e.iniciativas[0].actividades[0].duracion = 3;
  comprobarValidacion(esperar, validarPI(e), [], [], '(e): al restaurar');
  // (f) fecha del avance del renglón 2 inexistente.
  const f = base();
  f.iniciativas[0].actividades[1].avances[1].fecha = '2027-02-30';
  comprobarValidacion(esperar, validarPI(f), ['Iniciativa 1, Actividad 2, Avance 2: la fecha no existe en el calendario.'], [detalleSeguimiento(0, 1, 1)], '(f)');
  // (g) % ejecutado del renglón 2 con el texto "abc".
  const g = base();
  g.iniciativas[0].actividades[1].avances[1].porcentaje = 'abc';
  comprobarValidacion(esperar, validarPI(g), ['Iniciativa 1, Actividad 2, Avance 2: el % ejecutado debe ser un número mayor o igual que 0.'], [detalleSeguimiento(0, 1, 1)], '(g)');
  g.iniciativas[0].actividades[1].avances[1].porcentaje = 45;
  comprobarValidacion(esperar, validarPI(g), [], [], '(g): al restaurar 45');
  // Un solo error por actividad cuando solo un campo es inválido, y ninguno si los dos están en blanco.
  const h = base();
  h.iniciativas[0].actividades[2].inicio = '';
  h.iniciativas[0].actividades[2].duracion = 'abc';
  comprobarValidacion(esperar, validarPI(h), ['Iniciativa 1, Actividad 3: la duración debe ser un número entero mayor o igual que 1.'], [detalleCronograma(0, 2)], 'inicio en blanco y duración "abc"');
  h.iniciativas[0].actividades[2].inicio = '2026-13-01';
  h.iniciativas[0].actividades[2].duracion = '';
  comprobarValidacion(esperar, validarPI(h), ['Iniciativa 1, Actividad 3: la fecha de inicio no es una fecha válida.'], [detalleCronograma(0, 2)], 'inicio "2026-13-01" y duración en blanco');
  h.iniciativas[0].actividades[2].inicio = '';
  h.iniciativas[0].actividades[2].duracion = '';
  comprobarValidacion(esperar, validarPI(h), [], [], 'inicio y duración en blanco');
  // Orden: la Casa primero, luego el cronograma y al final el seguimiento.
  const i = base();
  i.objetivos[0].importancia = -1;
  i.iniciativas[0].actividades[0].duracion = 'dos';
  i.iniciativas[0].actividades[1].avances[0].porcentaje = 'abc';
  exactoPI(esperar, validarPI(i).detalle.map((x) => x.unidad), ['casa', 'cronograma', 'seguimiento'], 'orden de las unidades');
});

prueba('PI.30', 'Valor de escala vacío (Validador)', (esperar) => {
  const mensaje = rechazado('El valor de Fuerte debe ser un número.');
  exactoPI(esperar, Validador.validarEntrada('escala', '', { nivel: 'fuerte' }), mensaje, 'en blanco');
  exactoPI(esperar, Validador.validarEntrada('escala', '   ', { nivel: 'fuerte' }), mensaje, 'solo espacios');
  exactoPI(esperar, Validador.validarEntrada('escala', '9', { nivel: 'fuerte' }), aceptado, '"9" se acepta');
  // (ii) el valor de Fuerte llega vacío por datos guardados alterados.
  const c = estadoGuiaPI();
  c.escala.fuerte = '';
  comprobarValidacion(esperar, validarPI(c), ['Escala, nivel Fuerte: el valor debe ser un número.'], [detalleCasa(null, null)], 'Fuerte vacío');
  exactoPI(esperar, c.escala.fuerte, '', 'el valor se conserva');
  c.escala.fuerte = 9;
  comprobarValidacion(esperar, validarPI(c), [], [], 'al restaurar 9');
});

// ---------------------------------------------------------------------------
// Comprobaciones adicionales (no son pruebas de Elaboration I)
prueba('X.1', 'Firmas: los seis objetos tienen exactamente los métodos del diagrama de clases de Elaboration II', (esperar, igual) => {
  const diagrama = vupTexto.match(/```mermaid\nclassDiagram([\s\S]*?)```/)[1];
  const esperadas = {};
  let clase = null;
  diagrama.split('\n').forEach((linea) => {
    const c = linea.match(/^\s*class (\w+) \{/);
    if (c) { clase = c[1]; esperadas[clase] = {}; return; }
    const m = linea.match(/^\s*\+(\w+)\(([^)]*)\)/);
    if (m && clase) esperadas[clase][m[1]] = m[2].trim() === '' ? 0 : m[2].split(',').length;
  });
  const reales = { Vista, Validador, MotorCalculo, MotorGraficos, Persistencia, Exportador };
  Object.keys(esperadas).forEach((nombre) => {
    const obtenidas = {};
    Object.keys(reales[nombre]).forEach((metodo) => { obtenidas[metodo] = reales[nombre][metodo].length; });
    igual(obtenidas, esperadas[nombre], 'métodos y cantidad de parámetros de ' + nombre);
  });
  igual(Object.keys(esperadas).sort(), Object.keys(reales).sort(), 'componentes');
});

prueba('X.2', 'Validación: rangos, vacíos y formatos', (esperar) => {
  const rechaza = (matriz, datos, detalle) => esperar(Validador.validar(matriz, datos).valido === false, detalle);
  const acepta = (matriz, datos, detalle) => esperar(Validador.validar(matriz, datos).valido === true, detalle + ': ' + Validador.validar(matriz, datos).errores.join(' | '));
  const peyea = (cambios) => Object.assign({ FF: [3], FI: [3], VC: [-3], EE: [-3] }, cambios);
  acepta('PEYEA', peyea({}), 'PEYEA base');
  rechaza('PEYEA', peyea({ FF: [0] }), 'FF = 0');
  rechaza('PEYEA', peyea({ FI: [7] }), 'FI = 7');
  rechaza('PEYEA', peyea({ VC: [0] }), 'VC = 0');
  rechaza('PEYEA', peyea({ EE: [-7] }), 'EE = -7');
  rechaza('PEYEA', peyea({ VC: [] }), 'eje sin factores');
  const ef = (clasificacion, peso) => ({ factores: [{ tipo: 'fortaleza', peso, clasificacion }] });
  acepta('EFI', ef(4, 1), 'un factor con peso 1');
  rechaza('EFI', ef(5, 1), 'clasificación 5');
  rechaza('EFI', ef(0, 1), 'clasificación 0');
  rechaza('EFI', ef(2.5, 1), 'clasificación 2.5');
  rechaza('EFI', ef('', 1), 'clasificación vacía');
  rechaza('EFI', ef(3, ''), 'peso vacío');
  rechaza('EFI', ef(3, 1.2), 'peso mayor que 1');
  rechaza('EFI', ef(3, 'abc'), 'peso no numérico');
  acepta('EFI', { factores: [{ tipo: 'fortaleza', peso: '0,4', clasificacion: '3' }, { tipo: 'debilidad', peso: '0,6', clasificacion: '2' }] }, 'coma decimal');
  rechaza('EFI', { factores: [] }, 'sin factores');
  rechaza('MIE', { totalEFI: 0.9, totalEFE: 2 }, 'total EFI fuera de 1 a 4');
  rechaza('MIE', { totalEFI: 2, totalEFE: 4.1 }, 'total EFE fuera de 1 a 4');
  acepta('MIE', { totalEFI: 1, totalEFE: 4 }, 'extremos 1 y 4');
  rechaza('MPC', { factores: factoresMPC([0.3, 0.25, 0.25, 0.2]), empresas: [empresasMPC()[0]] }, 'MPC sin competidores');
  rechaza('MPC', { factores: factoresMPC([0.3, 0.25, 0.25, 0.2]), empresas: [{ nombre: 'Yo', clasificaciones: [3, 2] }, empresasMPC()[1]] }, 'clasificaciones incompletas');
  const bcg = (d) => ({ tamanoPor: 'ingresos', divisiones: [Object.assign({ nombre: '', ingresos: '10', utilidades: '2', participacionRelativa: '1', crecimiento: '5' }, d)] });
  acepta('BCG', bcg({}), 'BCG base con nombre vacío (nombre opcional)');
  rechaza('BCG', bcg({ ingresos: '' }), 'ingresos vacíos');
  rechaza('BCG', bcg({ participacionRelativa: '0' }), 'participación relativa 0');
  rechaza('BCG', bcg({ utilidades: '-5' }), 'utilidades totales negativas');
  rechaza('BCG', { tamanoPor: 'ingresos', divisiones: [] }, 'sin divisiones');
});

prueba('X.3', 'Límites documentados como [VERIFICAR]: la Vista puede avisarlos', (esperar, igual) => {
  const efi25 = MotorCalculo.calcularEFI([{ tipo: 'fortaleza', peso: 0.5, clasificacion: 3 }, { tipo: 'debilidad', peso: 0.5, clasificacion: 2 }]);
  igual(efi25.total, 2.5, 'total exactamente 2.5');
  esperar(efi25.enLimite === true, 'enLimite debía ser true con total 2.5');
  igual(efi25.diagnostico, 'posición interna fuerte', 'caso más común: 2.5 no es débil');
  esperar(MotorCalculo.calcularPEYEA({ FF: [3], FI: [3], VC: [-3], EE: [-3] }).enEje === true, 'PEYEA con X = 0 debía avisar enEje');
  igual(MotorCalculo.ubicarMIE(1.995, 2).celda, 'VI', 'MIE con EFI 1.995 y EFE 2.0 se trata como EFI débil y EFE promedio (< 2.0)');
  const bcgLimite = MotorCalculo.calcularBCG([{ nombre: 'L', ingresos: 1, utilidades: 1, participacionRelativa: 1, crecimiento: 10 }]);
  esperar(bcgLimite.divisiones[0].cuadrante === 'Estrella' && bcgLimite.divisiones[0].enLimite === true, 'BCG en el umbral: Estrella y enLimite');
});

// Exportador: se prueba con la copia de la librería de hojas que está embebida en index.html.
prueba('X.4', 'Exportador: genera las hojas "Datos" y "Resultados" con la librería embebida (xlsx-js-style)', (esperar, igual) => {
  const contexto = vm.createContext({ console });
  vm.runInContext(scriptPorId('sheetjs'), contexto);
  esperar(contexto.XLSX && contexto.XLSX.version === '0.18.5' && contexto.XLSX.style_version === '1.2.0', 'xlsx-js-style 1.2.0 (base SheetJS 0.18.5) debía cargarse desde el script embebido: XLSX.version "0.18.5" y XLSX.style_version "1.2.0"');
  let capturado = null;
  const original = contexto.XLSX.writeFile;
  contexto.XLSX.writeFile = (libro, nombre) => { capturado = { libro, nombre }; };
  const appConXLSX = cargarApp({ XLSX: contexto.XLSX });
  const datos = { factores: factoresEFI().map((f, i) => Object.assign({ nombre: 'Factor ' + (i + 1) }, f)) };
  const resultado = MotorCalculo.calcularEFI(datos.factores);
  const nombre = appConXLSX.Exportador.exportarXLSX('EFI', datos, resultado);
  igual(nombre, 'Mtx-EFI.xlsx', 'nombre del archivo');
  esperar(capturado !== null && capturado.nombre === 'Mtx-EFI.xlsx', 'debía llamar a XLSX.writeFile con el nombre del archivo');
  igual(capturado.libro.SheetNames, ['Datos', 'Resultados'], 'hojas');
  const hojaDatos = contexto.XLSX.utils.sheet_to_json(capturado.libro.Sheets.Datos, { header: 1 });
  const hojaResultados = contexto.XLSX.utils.sheet_to_json(capturado.libro.Sheets.Resultados, { header: 1 });
  igual(hojaDatos[0], ['Tipo', 'Factor', 'Peso', 'Clasificación'], 'encabezado de Datos');
  igual(hojaDatos.length, 7, 'filas de Datos (encabezado + 6 factores)');
  const total = hojaResultados.find((f) => f[0] === 'Total EFI');
  esperar(total && Math.abs(total[1] - 2.45) < 1e-9, 'la hoja Resultados debía traer Total EFI = 2.45');
  const diagnostico = hojaResultados.find((f) => f[0] === 'Diagnóstico');
  igual(diagnostico[1], 'Posición interna débil', 'diagnóstico en Resultados');
  contexto.XLSX.writeFile = original;
  let sinLibreria = false;
  try { app.Exportador.exportarXLSX('EFI', datos, resultado); } catch (error) { sinLibreria = /librería/i.test(error.message); }
  esperar(sinLibreria, 'sin XLSX debía fallar con un mensaje claro');
});

// Exportador de AE (decisión 3 de Construction II del Módulo 2). Estructura provisional [VERIFICAR]: no se pudo comparar con el Excel original.
prueba('X.6', 'Exportador AE: hojas "Datos" (matriz completa) y "Resultados" (una fila por variable y los cortes)', (esperar, igual) => {
  const contexto = vm.createContext({ console });
  vm.runInContext(scriptPorId('sheetjs'), contexto);
  let capturado = null;
  contexto.XLSX.writeFile = (libro, nombre) => { capturado = { libro, nombre }; };
  const appConXLSX = cargarApp({ XLSX: contexto.XLSX });
  const datos = datosAE(matrizAE1(), ['SI', 'NO', 'NO', 'SI']);
  const resultado = MotorCalculo.calcularAE(datos.variables.map((nombre, i) => ({ nombre, marca: datos.marcas[i] })), datos.matriz);
  igual(appConXLSX.Exportador.exportarXLSX('AE', datos, resultado), 'Mtx-AE.xlsx', 'nombre del archivo');
  esperar(capturado !== null && capturado.nombre === 'Mtx-AE.xlsx', 'debía llamar a XLSX.writeFile con Mtx-AE.xlsx');
  igual(capturado.libro.SheetNames, ['Datos', 'Resultados'], 'hojas');
  const hojaDatos = contexto.XLSX.utils.sheet_to_json(capturado.libro.Sheets.Datos, { header: 1 });
  const hojaResultados = contexto.XLSX.utils.sheet_to_json(capturado.libro.Sheets.Resultados, { header: 1 });
  igual(hojaDatos[0], ['Variable', 'V1', 'V2', 'V3', 'V4'], 'encabezado de columnas con los nombres de variable');
  igual(hojaDatos.length, 5, 'filas de Datos (encabezado + 4 variables)');
  igual(hojaDatos.map((f) => f[0]).slice(1), ['V1', 'V2', 'V3', 'V4'], 'encabezado de filas con los nombres de variable');
  matrizAE1().forEach((filaEsperada, i) => filaEsperada.forEach((valor, j) => {
    const real = hojaDatos[i + 1][j + 1];
    if (valor === null) esperar(real === undefined || real === null, 'la diagonal debía quedar vacía en (' + i + ', ' + j + ')');
    else igual(real, valor, 'celda (' + i + ', ' + j + ')');
  }));
  igual(hojaResultados[0], ['Variable', 'Motricidad', 'Dependencia', 'Cuadrante', 'Proyección x', 'Proyección y', 'Marca'], 'encabezado de Resultados');
  igual(hojaResultados[1].slice(0, 4), ['V1', 8, 1, 'INDEPENDIENTES'], 'fila de V1');
  igual(hojaResultados[1][6], 'SÍ', 'marca de V1');
  igual(hojaResultados.slice(1, 5).map((f) => f[0]), ['V1', 'V2', 'V3', 'V4'], 'variables en orden de carga');
  igual(hojaResultados.slice(1, 5).map((f) => f[6]), ['SÍ', 'NO', 'NO', 'SÍ'], 'marcas');
  igualLista(igual, hojaResultados.slice(1, 5).map((f) => f[4]), [3.5, 0, -0.5, -3], 'proyección x');
  const corteY = hojaResultados.find((f) => f[0] === 'Corte Y');
  const corteX = hojaResultados.find((f) => f[0] === 'Corte X');
  esperar(corteY && corteY[1] === 4 && corteX && corteX[1] === 4, 'las filas finales debían traer Corte Y = 4 y Corte X = 4');
});

// Exportador de RADAR (decisiones F y G de Construction II del Módulo 3): "Datos" con las 56 calificaciones y "Resultados" con los 14 componentes
// y su estado real, y se exporta aunque haya componentes incompletos, vacíos o inválidos.
prueba('X.7', 'Exportador RADAR: hojas "Datos" (56 filas) y "Resultados" (14 filas con el estado real, inválido incluido)', (esperar, igual) => {
  const contexto = vm.createContext({ console });
  vm.runInContext(scriptPorId('sheetjs'), contexto);
  let capturado = null;
  contexto.XLSX.writeFile = (libro, nombre) => { capturado = { libro, nombre }; };
  const appConXLSX = cargarApp({ XLSX: contexto.XLSX });
  // Movilización 1 inválido (un 6), Movilización 2 incompleto, Traducción 1 y Gestión 3 completos, Traducción 2 inválido (un 2.5), Motivación 1
  // inválido (el texto abc) y el resto vacío.
  const datos = datosRadar({ 'Movilización 1': [0, 1, 2, 6], 'Movilización 2': [1, 3], 'Traducción 1': [0, 0, 5, 5, 5], 'Traducción 2': [2.5, 1, 1, 1], 'Motivación 1': [null, 'abc'], 'Gestión 3': [5, 5, 5, 5] });
  const e = evaluarRadar(datos);
  igual(e.estado, 'ok', 'la exportación no se bloquea por componentes incompletos o inválidos');
  igual(appConXLSX.Exportador.exportarXLSX('RADAR', e.datos, e.resultado), 'Mtx-RADAR.xlsx', 'nombre del archivo');
  esperar(capturado !== null && capturado.nombre === 'Mtx-RADAR.xlsx', 'debía llamar a XLSX.writeFile con Mtx-RADAR.xlsx');
  igual(capturado.libro.SheetNames, ['Datos', 'Resultados'], 'hojas');
  const hojaDatos = contexto.XLSX.utils.sheet_to_json(capturado.libro.Sheets.Datos, { header: 1 });
  const hojaResultados = contexto.XLSX.utils.sheet_to_json(capturado.libro.Sheets.Resultados, { header: 1 });
  igual(hojaDatos[0], ['Etapa', 'Componente', 'Característica', 'Afirmación', 'Calificación'], 'encabezado de Datos');
  igual(hojaDatos.length, 57, 'filas de Datos (encabezado + 56 características)');
  igual(hojaDatos[1], ['Movilización', 'Movilización 1', 'Característica 1', 'La Estrategia está definida y formalizada por escrito', 0], 'primera fila de Datos');
  igual(hojaDatos[4][4], 6, 'el valor fuera de rango se exporta tal cual');
  const hojaD = capturado.libro.Sheets.Datos;
  igual([hojaD.E5.t, hojaD.E5.v], ['n', 6], 'el 6 es una celda numérica');
  igual([hojaD.E19.t, hojaD.E19.v], ['n', 2.5], 'el 2.5 es una celda numérica y se exporta tal cual');
  igual([hojaD.E35.t, hojaD.E35.v], ['s', 'abc'], 'el texto abc se exporta como texto, no como celda de error');
  igual(hojaDatos[34][4], 'abc', 'el texto abc se lee de vuelta como abc');
  const tiposDeCelda = (hoja) => Object.keys(hoja).filter((k) => k[0] !== '!').map((k) => hoja[k].t);
  esperar(![...tiposDeCelda(capturado.libro.Sheets.Datos), ...tiposDeCelda(capturado.libro.Sheets.Resultados)].includes('e'), 'ninguna celda de ninguna hoja debía ser de tipo error');
  igual(hojaDatos[7][4], undefined, 'una característica sin calificar queda vacía');
  igual(hojaDatos[7][3], 'El lider ha configurado un equipo de proyecto compacto y equilibrado para el paso a Gestión estratégica', 'la afirmación se exporta aunque no esté calificada (tercera de Movilización 2)');
  igual(hojaDatos[56], ['Gestión', 'Gestión 3', 'Característica 4', 'La empresa tiene una reunión anual de redefinición del la Estrategia', 5], 'última fila de Datos');
  igual(hojaResultados[0], ['Etapa', 'Componente', 'Título del componente', 'Estado', 'Puntaje'], 'encabezado de Resultados');
  igual(hojaResultados.length, 15, 'filas de Resultados (encabezado + 14 componentes)');
  igual(hojaResultados[1], ['Movilización', 'Movilización 1', 'LA VISION, MISION Y ESTRATEGIA ESTÁN CLARAMENTE DEFINIDAS', 'Inválido'], 'Movilización 1 inválido, con su título');
  igual([hojaResultados[2][1], hojaResultados[2][3]], ['Movilización 2', 'Incompleto'], 'Movilización 2 incompleto');
  igual([hojaResultados[3][1], hojaResultados[3][3]], ['Movilización 3', 'Vacío'], 'Movilización 3 vacío');
  igual(hojaResultados[4], ['Traducción', 'Traducción 1', 'LA ESTRATEGIA ESTA EXPLICITADA A TRAVES DE UN MAPA ESTRATEGICO COMO PARTE DEL PROCESO DE PLANEAMIENTO: LOS OBJETIVOS ESTRATÉGICOS', 'Completo', 3], 'Traducción 1 completo con su título y su puntaje');
  igual(hojaResultados[14], ['Gestión', 'Gestión 3', 'LA EMPRESA REALIZA UN SEGUIMIENTO SISTEMÁTICO DE LA GESTION ESTRATÉGICA', 'Completo', 5], 'Gestión 3 completo con su título y su puntaje');
  igual(hojaResultados.slice(1).map((f) => f[4]).filter((p) => p !== undefined).length, 2, 'solo los componentes completos traen puntaje');
});

// Persistencia con un localStorage simulado.
prueba('X.5', 'Persistencia: guardar, cargar, estado corrupto y almacenamiento inaccesible', (esperar, igual) => {
  const almacen = {};
  const localStorageSimulado = {
    getItem: (k) => (k in almacen ? almacen[k] : null), setItem: (k, v) => { almacen[k] = String(v); }, removeItem: (k) => { delete almacen[k]; }
  };
  const p = cargarApp({ localStorage: localStorageSimulado }).Persistencia;
  const vacio = p.cargar();
  igual(vacio.matrizActiva, 'BCG', 'estado vacío al inicio');
  vacio.matrizActiva = 'PEYEA';
  vacio.datos.PEYEA.FF[0].valor = '4';
  esperar(p.guardar(vacio) === true, 'guardar debía devolver true');
  const recuperado = p.cargar();
  igual(recuperado.matrizActiva, 'PEYEA', 'matriz activa recuperada');
  igual(recuperado.datos.PEYEA.FF[0].valor, '4', 'dato recuperado');
  almacen['mtx.estado'] = '{no es json';
  igual(p.cargar().matrizActiva, 'BCG', 'JSON corrupto devuelve estado vacío');
  almacen['mtx.estado'] = JSON.stringify({ version: 1, matrizActiva: 'BCG', datos: {} });
  igual(p.cargar().matrizActiva, 'BCG', 'estructura inválida devuelve estado vacío');
  p.limpiar();
  esperar(!('mtx.estado' in almacen), 'limpiar debía borrar la clave');
  const roto = { getItem() { throw new Error('bloqueado'); }, setItem() { throw new Error('bloqueado'); }, removeItem() { throw new Error('bloqueado'); } };
  const pRoto = cargarApp({ localStorage: roto }).Persistencia;
  igual(pRoto.cargar().matrizActiva, 'BCG', 'almacenamiento inaccesible devuelve estado vacío');
  esperar(pRoto.guardar(vacio) === false, 'guardar sin acceso debía devolver false y no lanzar');
  pRoto.limpiar();
});

prueba('X.8', 'Ayudantes compartidos de PI: tieneDescripcion, aDiaNumero, esDuracionValida y esPorcentajeValido', (esperar) => {
  const casos = (nombre, funcion, lista) => lista.forEach(([entrada, esperado]) => exactoPI(esperar, funcion(entrada), esperado, nombre + '(' + JSON.stringify(entrada) + ')'));
  casos('tieneDescripcion', tieneDescripcion, [
    ['Plan de expansión', true], [' Ampliar cobertura ', true], ['a', true], [' ', true], ['', false], ['   ', false], ['\t\n\r  ', false],
    [null, false], [undefined, false], [5, false], [{}, false]
  ]);
  // Anclas: 1970-01-01 vale 0, 2000-01-01 vale 10957 y 2026-12-28 vale 20815. Solo existen las fechas del calendario, con años bisiestos.
  casos('aDiaNumero', aDiaNumero, [
    ['1970-01-01', 0], ['2000-01-01', 10957], ['2026-12-28', 20815], ['1969-12-31', -1], ['1970-01-02', 1],
    ['2028-02-29', 21243], ['2000-02-29', 11016], ['2027-02-29', null], ['2027-02-30', null], ['2026-13-01', null], ['1900-02-29', null],
    ['2027-04-31', null], ['2027-00-10', null], ['2027-01-00', null], ['2027-1-5', null], ['27-01-05', null], ['2027/01/05', null],
    [' 2027-01-05', null], ['2027-01-05 ', null], ['2027-01-05\n', null], ['', null], ['hola', null], [null, null], [undefined, null], [20815, null]
  ]);
  exactoPI(esperar, aDiaNumero('2027-01-01') - aDiaNumero('2026-12-31'), 1, 'días consecutivos al cambiar de año');
  exactoPI(esperar, aDiaNumero('2027-12-31') - aDiaNumero('2027-01-01'), 364, 'un año de 365 días');
  exactoPI(esperar, aDiaNumero('2028-12-31') - aDiaNumero('2028-01-01'), 365, 'un año bisiesto de 366 días');
  casos('esDuracionValida', esDuracionValida, [
    [1, true], [5, true], ['1', true], [' 5 ', true], [365, true], [0, false], [-2, false], ['-2', false], [2.5, false], ['2.5', false],
    ['abc', false], ['', false], [null, false], [undefined, false], [NaN, false], [Infinity, false]
  ]);
  casos('esPorcentajeValido', esPorcentajeValido, [
    ['', true], ['   ', true], [null, true], [undefined, true], [0, true], [30, true], ['30', true], [130, true], ['0', true], [12.5, true],
    [-5, false], ['-5', false], ['abc', false], [NaN, false], [Infinity, false]
  ]);
});

prueba('X.9', 'El Motor de PI no depende de la zona horaria ni del reloj: no llama a Date', (esperar) => {
  // En esta copia de la aplicación, cualquier uso de Date (incluido Date.UTC) lanza una excepción y la prueba falla.
  const sinReloj = cargarApp({ Date: function () { throw new Error('Date no permitido en el Motor'); } });
  const corrida = (M) => {
    const actividadCorta = Object.assign({}, actividadesPI(false)[1], { duracion: 2 });
    return {
      p16: M.calcularCronograma(RANGO_PI, []),
      p16CambioDeHora: M.calcularCronograma({ inicial: '2027-03-13', final: '2027-03-29' }, []),
      p18: M.calcularCronograma(RANGO_PI, actividadesPI(false)),
      p19: M.calcularCronograma({ inicial: '2027-01-04', final: '2027-01-17' }, actividadesPI(false)),
      p22: M.calcularSeguimiento(actividadesPI(false)[1], avancesA(false)),
      p27: M.calcularSeguimiento(actividadCorta, avancesA(false))
    };
  };
  const base = corrida(MotorCalculo);
  const copia = corrida(sinReloj.MotorCalculo);
  exactoPI(esperar, JSON.stringify(copia), JSON.stringify(base), 'mismos resultados con Date prohibido');
  exactoPI(esperar, sinReloj.aDiaNumero('2026-12-28'), 20815, 'ancla de aDiaNumero sin Date');
  // Los valores clave de la copia son los de la Elaboration I.
  exactoPI(esperar, [copia.p16.columnas.length, copia.p16CambioDeHora.columnas.length], [14, 17], 'columnas de PI.16');
  exactoPI(esperar, copia.p16CambioDeHora.columnas.map((c, k) => (c.domingo ? k + 1 : null)).filter((n) => n !== null), [2, 9, 16], 'domingos del cambio de hora');
  exactoPI(esperar, copia.p18.actividades.map((a) => [a.fin, a.barra]), FINES_PI18.map((fin, k) => [fin, BARRAS_PI18[k]]), 'PI.18');
  exactoPI(esperar, [copia.p19.actividades[1].barra, copia.p19.actividades[2].barra], [{ desde: 1, hasta: 1 }, { desde: 5, hasta: 10 }], 'PI.19');
  exactoPI(esperar, renglonesSeguimiento(copia.p22, 'acumulado'), [30, 75, 100], 'PI.22 caso A');
  exactoPI(esperar, renglonesSeguimiento(copia.p27, 'fueraDeFechas'), [false, true, true], 'PI.27');
});

prueba('X.10', 'El marcado coincide con MATRICES: cada valor tiene su sección, sus cuatro contenedores y su botón de navegación', (esperar) => {
  const matrices = app.MATRICES;
  exactoPI(esperar, matrices.length, 11, 'cantidad de matrices');
  exactoPI(esperar, matrices[matrices.length - 1], 'PE', 'la última es PE');
  matrices.forEach((sigla) => {
    const inicio = html.indexOf('<section id="matriz-' + sigla.toLowerCase() + '" class="matriz" data-matriz="' + sigla + '"');
    esperar(inicio >= 0, sigla + ': falta la sección con su id y su data-matriz');
    if (inicio < 0) return;
    const seccion = html.slice(inicio, html.indexOf('</section>', inicio));
    ['formulario', 'errores', 'resultados', 'grafico'].forEach((contenedor) => {
      esperar(seccion.includes('<div class="' + contenedor + '"></div>'), sigla + ': falta el contenedor ' + contenedor);
    });
    esperar(html.includes('<button type="button" data-accion="navegar" data-matriz="' + sigla + '"'), sigla + ': falta el botón de la barra de navegación');
  });
  // Con el estado limpio, la Casa de PI está "vacía" y no lanza ninguna excepción.
  app.fijarEstado(app.Persistencia.cargar());
  exactoPI(esperar, app.evaluarMatriz('PI'), { estado: 'vacia', errores: [], detalle: [], faltantes: ['objetivos', 'iniciativas'] }, 'evaluarMatriz("PI")');
});

prueba('X.11', 'Persistencia de PI: estado anterior, estado dañado e iniciativaElegida', (esperar) => {
  const crear = () => {
    const almacen = {};
    const sim = { getItem: (k) => (k in almacen ? almacen[k] : null), setItem: (k, v) => { almacen[k] = String(v); }, removeItem: (k) => { delete almacen[k]; } };
    return { almacen, cargar: () => cargarApp({ localStorage: sim }).Persistencia.cargar() };
  };
  const base = () => crear().cargar();
  const sinPI = (datos) => JSON.stringify(Object.assign({}, datos, { PI: null }));
  // (1) Un estado de versión 1 sin datos.PI conserva los otros módulos y recibe piVacio().
  const a = crear();
  const estadoViejo = base();
  estadoViejo.matrizActiva = 'PEYEA';
  estadoViejo.datos.PEYEA.FF[0].valor = '4';
  delete estadoViejo.datos.PI;
  a.almacen['mtx.estado'] = JSON.stringify(estadoViejo);
  const cargadoA = a.cargar();
  exactoPI(esperar, cargadoA.datos.PI, piVacio(), '(1) datos.PI nuevo');
  exactoPI(esperar, [cargadoA.matrizActiva, cargadoA.datos.PEYEA.FF[0].valor], ['PEYEA', '4'], '(1) los otros módulos se conservan');
  // (2) Un datos.PI dañado se reemplaza por piVacio() y los otros módulos no cambian.
  const piCompleto = () => {
    const e = estadoPI18();
    return e;
  };
  const danos = [
    ['valoraciones con una fila de menos', (p) => { p.valoraciones.pop(); }],
    ['una fila con una celda de más', (p) => { p.valoraciones[0].push(null); }],
    ['una celda numérica', (p) => { p.valoraciones[0][1] = 9; }],
    ['escala sin moderada', (p) => { delete p.escala.moderada; }],
    ['escala con fuerte null', (p) => { p.escala.fuerte = null; }],
    ['una ficha con un valor que no es texto', (p) => { p.objetivos[0].ficha.definicion = 5; }],
    ['un rango null', (p) => { p.iniciativas[0].rango = null; }],
    ['actividades que no es un arreglo', (p) => { p.iniciativas[0].actividades = {}; }],
    ['un avance con fecha numérica', (p) => { p.iniciativas[0].actividades[1].avances[0].fecha = 20270101; }],
    ['iniciativaElegida como texto', (p) => { p.iniciativaElegida = '0'; }]
  ];
  danos.forEach(([nombre, danar]) => {
    const almacenado = crear();
    const estado = base();
    estado.matrizActiva = 'PEYEA';
    estado.datos.PEYEA.FF[0].valor = '4';
    const pi = piCompleto();
    danar(pi);
    estado.datos.PI = pi;
    almacenado.almacen['mtx.estado'] = JSON.stringify(estado);
    const cargado = almacenado.cargar();
    exactoPI(esperar, cargado.datos.PI, piVacio(), nombre + ': datos.PI se reemplaza por piVacio()');
    exactoPI(esperar, sinPI(cargado.datos), sinPI(estado.datos), nombre + ': los otros módulos no cambian');
    exactoPI(esperar, cargado.matrizActiva, 'PEYEA', nombre + ': la matriz activa se conserva');
  });
  // (3) iniciativaElegida: se conserva si apunta a una iniciativa con descripción y pasa a null en los demás casos, sin descartar el resto.
  const elegir = (indice, descripcion0) => {
    const almacenado = crear();
    const estado = base();
    const pi = piCompleto();
    if (descripcion0 !== undefined) pi.iniciativas[0].descripcion = descripcion0;
    pi.iniciativaElegida = indice;
    estado.datos.PI = pi;
    almacenado.almacen['mtx.estado'] = JSON.stringify(estado);
    return { cargado: almacenado.cargar().datos.PI, original: pi };
  };
  const conservada = elegir(0);
  exactoPI(esperar, conservada.cargado.iniciativaElegida, 0, '(3) apunta a una iniciativa con descripción: se conserva');
  exactoPI(esperar, JSON.stringify(conservada.cargado), JSON.stringify(conservada.original), '(3) el módulo queda intacto');
  [['descripción en blanco', 0, ''], ['descripción de solo espacios', 0, '   '], ['fuera de rango (5)', 5], ['fuera de rango (-1)', -1], ['no entera (1.5)', 1.5]].forEach(([nombre, indice, descripcion0]) => {
    const r = elegir(indice, descripcion0);
    exactoPI(esperar, r.cargado.iniciativaElegida, null, '(3) ' + nombre + ': pasa a null');
    exactoPI(esperar, JSON.stringify(Object.assign({}, r.cargado, { iniciativaElegida: null })), JSON.stringify(Object.assign({}, r.original, { iniciativaElegida: null })), '(3) ' + nombre + ': el resto del módulo no se descarta');
  });
  // (4) matrizActiva "PI" se acepta; una desconocida descarta todo el estado.
  const c = crear();
  const conPI = base();
  conPI.matrizActiva = 'PI';
  c.almacen['mtx.estado'] = JSON.stringify(conPI);
  exactoPI(esperar, c.cargar().matrizActiva, 'PI', '(4) matrizActiva "PI"');
  const d = crear();
  const desconocida = base();
  desconocida.matrizActiva = 'XX';
  desconocida.datos.PEYEA.FF[0].valor = '4';
  d.almacen['mtx.estado'] = JSON.stringify(desconocida);
  const vacio = d.cargar();
  exactoPI(esperar, [vacio.matrizActiva, vacio.datos.PEYEA.FF[0].valor], ['BCG', ''], '(4) matrizActiva desconocida: estado vacío');
  // (5) El módulo limpio tiene forma válida; null y un arreglo no.
  exactoPI(esperar, [piValido(piVacio()), piValido(null), piValido([]), piValido({})], [true, false, false, false], '(5) piValido');
});

prueba('X.12', 'El Validador y el Motor no discrepan', (esperar) => {
  const unaIniciativa = (rango, actividades) => ({
    objetivos: [], iniciativas: [iniciativaPI('Plan de expansión', rango, actividades)], valoraciones: [],
    escala: { fuerte: 9, moderada: 5, debil: 3 }, iniciativaElegida: null
  });
  // (a) Rango: hay error de rango si y solo si el estado es una de las cuatro invalideces.
  const fechas = ['', '2026-12-28', '2027-02-30', 'mañana', '2027-01-10', '2026-12-01'];
  const conError = ['fechaInicialInvalida', 'fechaFinalInvalida', 'invertido', 'excede365'];
  fechas.forEach((inicial) => fechas.forEach((final) => {
    const rango = { inicial, final };
    const estadoMotor = MotorCalculo.calcularCronograma(rango, []).estadoRango;
    const v = validarPI(unaIniciativa(rango, []));
    const erroresRango = v.detalle.filter((d) => d.unidad === 'cronograma' && d.actividad === null).length;
    exactoPI(esperar, erroresRango > 0, conError.includes(estadoMotor), 'rango ' + JSON.stringify(rango) + ' (' + estadoMotor + ')');
    exactoPI(esperar, erroresRango, conError.includes(estadoMotor) ? 1 : 0, 'rango ' + JSON.stringify(rango) + ': un solo mensaje');
  }));
  // (b) Actividad: hay error si y solo si la actividad es "invalida", con tantos mensajes como campos presentes e inválidos.
  ['', '2026-12-31', '2026-13-01', 'abc'].forEach((inicio) => ['', 1, 5, 0, '2.5', 'abc', -1].forEach((duracion) => {
    const actividad = { descripcion: 'A', responsable: '', inicio, duracion, avances: [] };
    const estadoMotor = MotorCalculo.calcularCronograma(RANGO_PI, [actividad]).actividades[0].estado;
    const v = validarPI(unaIniciativa(RANGO_PI, [actividad]));
    const errores = v.detalle.filter((d) => d.unidad === 'cronograma' && d.actividad === 0).length;
    const esperados = (['2026-13-01', 'abc'].includes(inicio) ? 1 : 0) + ([0, '2.5', 'abc', -1].includes(duracion) ? 1 : 0);
    exactoPI(esperar, errores > 0, estadoMotor === 'invalida', 'actividad ' + JSON.stringify([inicio, duracion]) + ' (' + estadoMotor + ')');
    exactoPI(esperar, errores, esperados, 'actividad ' + JSON.stringify([inicio, duracion]) + ': cantidad de mensajes');
  }));
  // (c) Avance de una actividad completa: error de fecha si y solo si fechaInvalida, error de % si y solo si el estado es "invalido".
  const completa = { descripcion: 'A', responsable: '', inicio: '2026-12-31', duracion: 5, avances: [] };
  ['', '2027-01-02', '2027-02-30'].forEach((fecha) => ['', '30', '-5', 'abc', 130].forEach((porcentaje) => {
    const avance = { fecha, comentario: '', porcentaje };
    const r = MotorCalculo.calcularSeguimiento(completa, [avance]);
    const v = validarPI(unaIniciativa(RANGO_PI, [Object.assign({}, completa, { avances: [avance] })]));
    const mensajes = v.errores.filter((m, k) => v.detalle[k].unidad === 'seguimiento');
    exactoPI(esperar, mensajes.some((m) => m.includes('la fecha no existe')), r.renglones[0].fechaInvalida, 'avance ' + JSON.stringify([fecha, porcentaje]) + ': fecha');
    exactoPI(esperar, mensajes.some((m) => m.includes('el % ejecutado')), r.estado === 'invalido', 'avance ' + JSON.stringify([fecha, porcentaje]) + ': porcentaje');
  }));
});

prueba('X.13', 'Refuerzo del Motor: lo inválido gana a lo ausente y la tolerancia de pasaDe100', (esperar) => {
  // (a) Rango: lo inválido gana a lo ausente.
  exactoPI(esperar, MotorCalculo.calcularCronograma({ inicial: '', final: '2027-02-30' }, []).estadoRango, 'fechaFinalInvalida', 'inicial en blanco y final inválida');
  exactoPI(esperar, MotorCalculo.calcularCronograma({ inicial: '2027-02-30', final: '' }, []).estadoRango, 'fechaInicialInvalida', 'inicial inválida y final en blanco');
  // (b) Actividad: lo inválido gana a lo incompleto.
  const r = MotorCalculo.calcularCronograma(RANGO_PI, [
    { descripcion: 'A', responsable: '', inicio: '', duracion: 'abc', avances: [] },
    { descripcion: 'B', responsable: '', inicio: '2026-13-01', duracion: '', avances: [] }
  ]);
  exactoPI(esperar, r.actividades.map((a) => a.estado), ['invalida', 'invalida'], 'un campo ausente y otro inválido');
  // (c) La suma en coma flotante de 0.2, 83.9 y 15.9 es 100.00000000000001: la tolerancia nombrada la absorbe.
  const actividad = { descripcion: 'A', responsable: '', inicio: '2026-12-31', duracion: 5, avances: [] };
  [[0.2, 83.9, 15.9], ['0.2', '83.9', '15.9']].forEach((porcentajes) => {
    const avances = porcentajes.map((porcentaje, k) => ({ fecha: ['2027-01-01', '2027-01-02', '2027-01-04'][k], comentario: '', porcentaje }));
    exactoPI(esperar, renglonesSeguimiento(MotorCalculo.calcularSeguimiento(actividad, avances), 'pasaDe100'), [false, false, false], 'avances ' + JSON.stringify(porcentajes));
  });
  exactoPI(esperar, 0.2 + 83.9 + 15.9 > 100, true, 'la suma en coma flotante sí supera 100 por ruido');
  // Un acumulado que supera 100 por más que el ruido sí pasa de 100.
  const ruido = MotorCalculo.calcularSeguimiento(actividad, [
    { fecha: '2027-01-01', comentario: '', porcentaje: 60 }, { fecha: '2027-01-02', comentario: '', porcentaje: 40.00000001 }
  ]);
  exactoPI(esperar, renglonesSeguimiento(ruido, 'pasaDe100'), [false, true], 'avances 60 y 40.00000001');
});

// Pruebas del commit 3 de la Construction II del Módulo 4: ruta de guardado compartida y refuerzo del Validador.
prueba('X.14', 'Ruta de guardado compartida: guardarEstado guarda, avisa si falla y retira el aviso al volver a guardar', (esperar) => {
  const almacen = {};
  const sim = {
    falla: true,
    getItem: (k) => (k in almacen ? almacen[k] : null),
    removeItem: (k) => { delete almacen[k]; },
    setItem: (k, v) => { if (sim.falla) throw new Error('almacenamiento lleno'); almacen[k] = String(v); }
  };
  const contexto = vm.createContext({ console, localStorage: sim });
  const interfaz = vm.runInContext(scriptPorId('app') + '\n;({ guardarEstado, estadoVacio });', contexto);
  // document se asigna después de cargar el script: así la rutina de arranque no se ejecuta.
  const aviso = { hidden: true, textContent: '' };
  contexto.document = { getElementById: (id) => (id === 'aviso-guardado' ? aviso : null) };
  const estado = interfaz.estadoVacio();
  estado.matrizActiva = 'PI';
  const copia = JSON.stringify(estado);
  const TEXTO = 'No se pudo guardar; exporte sus datos antes de cerrar';
  const vistaDelAviso = () => ({ hidden: aviso.hidden, textContent: aviso.textContent });
  // 1. Con el almacenamiento fallando: devuelve false, muestra el aviso y no acumula el texto.
  esperar(interfaz.guardarEstado(estado) === false, 'con falla, guardarEstado debía devolver false');
  exactoPI(esperar, vistaDelAviso(), { hidden: false, textContent: TEXTO }, 'aviso tras el primer fallo');
  esperar(interfaz.guardarEstado(estado) === false, 'con falla repetida, guardarEstado debía devolver false');
  exactoPI(esperar, vistaDelAviso(), { hidden: false, textContent: TEXTO }, 'aviso tras el segundo fallo (el texto no se acumula)');
  exactoPI(esperar, Object.keys(almacen), [], 'no se guardó ninguna clave');
  // 2. Cuando guardar funciona: devuelve true, retira el aviso y el estado guardado es el completo y no cambió.
  sim.falla = false;
  esperar(interfaz.guardarEstado(estado) === true, 'sin falla, guardarEstado debía devolver true');
  exactoPI(esperar, vistaDelAviso(), { hidden: true, textContent: '' }, 'aviso tras un guardado que funciona');
  exactoPI(esperar, JSON.stringify(JSON.parse(almacen['mtx.estado'])), copia, 'el estado guardado es el estado completo');
  exactoPI(esperar, JSON.stringify(estado), copia, 'guardarEstado no modifica el estado');
  // 3. Si vuelve a fallar, el aviso reaparece con el mismo texto.
  sim.falla = true;
  esperar(interfaz.guardarEstado(estado) === false, 'con falla otra vez, guardarEstado debía devolver false');
  exactoPI(esperar, vistaDelAviso(), { hidden: false, textContent: TEXTO }, 'el aviso reaparece');
  // 4. Lectura del código: el marcado y los puntos de llamada. La suite no ejecuta el arranque ni los eventos de la Vista.
  const lineaAviso = '<p id="aviso-guardado" class="aviso" role="status" hidden></p>';
  const cuenta = (texto, parte) => texto.split(parte).length - 1;
  exactoPI(esperar, cuenta(html, 'id="aviso-guardado"'), 1, 'el id aparece una sola vez en el marcado');
  exactoPI(esperar, cuenta(html, lineaAviso), 1, 'la línea del aviso aparece una vez');
  esperar(html.indexOf('<header>') < html.indexOf(lineaAviso) && html.indexOf(lineaAviso) < html.indexOf('</header>'), 'el aviso debía estar dentro del encabezado');
  exactoPI(esperar, cuenta(html, '#aviso-guardado { flex-basis: 100%; margin: 0; }'), 1, 'la línea de CSS aparece una vez');
  const guion = scriptPorId('app');
  exactoPI(esperar, cuenta(guion, 'Persistencia.guardar('), 1, 'Persistencia.guardar( aparece una sola vez en el script');
  const posicion = guion.indexOf('Persistencia.guardar(');
  esperar(guion.indexOf('function guardarEstado(') < posicion && posicion < guion.indexOf('const Vista = {'), 'esa aparición debía estar dentro de guardarEstado');
  esperar((guion.match(/^\s*guardarEstado\(estado\);/gm) || []).length >= 4, 'debía haber al menos cuatro llamadas a guardarEstado(estado);');
});

prueba('X.15', 'Refuerzo del Validador: lo que no cuenta en las iniciativas y la numeración por posición', (esperar) => {
  // (a) Una iniciativa sin descripción no valida su rango, sus actividades ni sus avances, ni su columna de valoraciones.
  ['', '   '].forEach((descripcion) => {
    const e = estadoPI18();
    e.iniciativas[0].descripcion = descripcion;
    e.iniciativas[0].rango = { inicial: '2027-01-10', final: '2027-01-05' };
    e.iniciativas[0].actividades[0].inicio = '2026-13-01';
    e.iniciativas[0].actividades[1].avances[0].porcentaje = 'abc';
    e.valoraciones[0][0] = 'intermedio';
    comprobarValidacion(esperar, validarPI(e), [], [], '(a) descripción ' + JSON.stringify(descripcion));
    // Control: al devolverle la descripción, aparecen exactamente estos cuatro errores, en este orden.
    e.iniciativas[0].descripcion = 'Plan de expansión';
    comprobarValidacion(esperar, validarPI(e), [
      'Objetivo 1, Iniciativa 1: la valoración debe ser Fuerte, Moderada o Débil.',
      'La Fecha Inicial es Mayor que la Fecha Final',
      'Iniciativa 1, Actividad 1: la fecha de inicio no es una fecha válida.',
      'Iniciativa 1, Actividad 2, Avance 1: el % ejecutado debe ser un número mayor o igual que 0.'
    ], [detalleCasa(0, 0), detalleCronograma(0, null), detalleCronograma(0, 0), detalleSeguimiento(0, 1, 0)], '(a) control, descripción ' + JSON.stringify(descripcion));
  });
  // (b) Los números de los mensajes y las posiciones del detalle son los de la posición en la lista, no entre los que cuentan.
  const b = estadoGuiaPI();
  b.objetivos[0].descripcion = '   ';
  b.iniciativas[0].descripcion = '';
  b.objetivos[1].importancia = -3;
  b.valoraciones[1][2] = 'x';
  b.iniciativas[1].rango = { inicial: '2027-02-30', final: '' };
  b.iniciativas[1].actividades = [
    { descripcion: 'Maqueta', responsable: '', inicio: '2026-12-31', duracion: 'abc', avances: [] },
    { descripcion: 'Piloto', responsable: '', inicio: '2027-01-04', duracion: 3, avances: [{ fecha: '2027-02-30', comentario: '', porcentaje: 30 }, { fecha: '2027-01-04', comentario: '', porcentaje: 'abc' }] }
  ];
  comprobarValidacion(esperar, validarPI(b), [
    'Objetivo 2: la importancia debe ser un número mayor o igual que 0.',
    'Objetivo 2, Iniciativa 3: la valoración debe ser Fuerte, Moderada o Débil.',
    'Iniciativa 2: La Fecha Inicial no es una fecha válida.',
    'Iniciativa 2, Actividad 1: la duración debe ser un número entero mayor o igual que 1.',
    'Iniciativa 2, Actividad 2, Avance 1: la fecha no existe en el calendario.',
    'Iniciativa 2, Actividad 2, Avance 2: el % ejecutado debe ser un número mayor o igual que 0.'
  ], [detalleCasa(1, null), detalleCasa(1, 2), detalleCronograma(1, null), detalleCronograma(1, 0), detalleSeguimiento(1, 1, 0), detalleSeguimiento(1, 1, 1)], '(b)');
  // Corregido todo, no hay errores.
  b.objetivos[1].importancia = 3;
  b.valoraciones[1][2] = 'fuerte';
  b.iniciativas[1].rango = { inicial: '', final: '' };
  b.iniciativas[1].actividades[0].duracion = 2;
  b.iniciativas[1].actividades[1].avances[0].fecha = '2027-01-04';
  b.iniciativas[1].actividades[1].avances[1].porcentaje = 30;
  comprobarValidacion(esperar, validarPI(b), [], [], '(b) corregido');
});

// Pruebas del commit 4 de la Construction II del Módulo 4: la Vista de la Casa. Los textos y los valores esperados se transcriben de la
// especificación del commit y de "Elaboration I — Módulo 4" de VUP.md. La suite no ejecuta eventos ni la sincronización de la pantalla:
// prueba las funciones de datos, la evaluación y los constructores de nodos con un DOM simulado.
function cargarInterfazPI() {
  const contexto = vm.createContext({ console });
  const interfaz = vm.runInContext(
    scriptPorId('app') + '\n;({ accionPI, escribirCampoPI, evaluarCasaPI, evaluarPI, evaluarMatriz, formularioCasa, resultadosCasa, textoOpcionPI, textoFaltantePI, MENSAJES_MAXIMO_PI, AVISO_SIN_ORDEN_PI, CONFIRMACIONES_PI, estadoVacio, piValido, fijarEstado: (nuevo) => { estado = nuevo; } });',
    contexto
  );
  // document se asigna después de cargar el script: así la rutina de arranque no se ejecuta.
  contexto.document = { createElement: nodoSimulado };
  return interfaz;
}
const interfazPI = cargarInterfazPI();
const siConfirma = () => true;
const sinConfirmar = () => { throw new Error('no debía pedir confirmación'); };
const contarConfirmaciones = (respuesta) => {
  const confirmar = (mensaje) => { confirmar.llamadas.push(mensaje); return respuesta; };
  confirmar.llamadas = [];
  return confirmar;
};
const copiaPI = (valor) => JSON.parse(JSON.stringify(valor));
const nuevoObjetivoPI = () => ({ descripcion: '', ficha: { definicion: '', medicion: '', responsables: '' }, importancia: '' });
const nuevaIniciativaPI = () => ({ descripcion: '', ficha: { porQue: '', donde: '', cuando: '', quien: '', como: '', costo: '' }, rango: { inicial: '', final: '' }, actividades: [] });
const evaluarCasa = (pi) => interfazPI.evaluarCasaPI(pi);
const textoCelda = (nodo) => textoDeNodo(nodo).replace(/\s+/g, ' ').trim();
const tablasDe = (nodos) => nodos.flatMap((n) => aplanarNodos(n)).filter((n) => n.etiqueta === 'table').map((tabla) => {
  const cabecera = tabla.hijos.find((h) => h.etiqueta === 'thead');
  const cuerpo = tabla.hijos.find((h) => h.etiqueta === 'tbody');
  return { encabezados: cabecera.hijos[0].hijos.map(textoCelda), filas: cuerpo.hijos.map((fila) => fila.hijos.map(textoCelda)) };
});
const textosDe = (nodos, etiqueta) => nodos.flatMap((n) => aplanarNodos(n)).filter((n) => n.etiqueta === etiqueta);
const columnasDe = (tabla, indices) => tabla.filas.map((fila) => indices.map((k) => fila[k]));

prueba('X.16', 'Acciones de la Casa: "+" y "−" con confirmación y máximos, y "Borrar Prioridades" (PI.1, PI.2, PI.5, PI.14, PI.31)', (esperar) => {
  const { accionPI, escribirCampoPI } = interfazPI;
  exactoPI(esperar, interfazPI.MENSAJES_MAXIMO_PI, { objetivos: 'Se llegó al número máximo de Objetivos', iniciativas: 'Se llegó al número máximo de Iniciativas' }, 'mensajes de máximo');
  exactoPI(esperar, interfazPI.CONFIRMACIONES_PI, {
    objetivos: '¿Está seguro que desea quitar el último objetivo? Se perderán su importancia, su ficha y sus valoraciones.',
    iniciativas: '¿Está seguro que desea quitar la última iniciativa? Se perderán su ficha, su rango, sus actividades, sus avances y sus valoraciones.',
    borrarPrioridades: '¿Está seguro que desea borrar todas las valoraciones? Las descripciones, las importancias y la escala no cambian.'
  }, 'confirmaciones');
  // PI.1: las listas con "+" y "−".
  const p = interfazPI.estadoVacio().datos.PI;
  const limpio = JSON.stringify(p);
  exactoPI(esperar, accionPI(p, 'quitar', 'objetivos', sinConfirmar), 'sinElementos', '"−" sobre objetivos vacíos');
  exactoPI(esperar, accionPI(p, 'quitar', 'iniciativas', sinConfirmar), 'sinElementos', '"−" sobre iniciativas vacías');
  exactoPI(esperar, JSON.stringify(p), limpio, 'el estado no cambia');
  [1, 2, 3].forEach(() => exactoPI(esperar, accionPI(p, 'agregar', 'objetivos', sinConfirmar), 'agregado', '"+" de objetivos'));
  exactoPI(esperar, p.valoraciones, [[], [], []], 'tres objetivos sin iniciativas');
  [1, 2, 3].forEach(() => exactoPI(esperar, accionPI(p, 'agregar', 'iniciativas', sinConfirmar), 'agregado', '"+" de iniciativas'));
  exactoPI(esperar, p.objetivos, [nuevoObjetivoPI(), nuevoObjetivoPI(), nuevoObjetivoPI()], 'tres objetivos en blanco');
  exactoPI(esperar, p.iniciativas, [nuevaIniciativaPI(), nuevaIniciativaPI(), nuevaIniciativaPI()], 'tres iniciativas en blanco');
  exactoPI(esperar, p.valoraciones, [[null, null, null], [null, null, null], [null, null, null]], 'cuadrícula de 3 por 3');
  exactoPI(esperar, interfazPI.piValido(p), true, 'forma válida');
  ['O1', 'O2', 'O3'].forEach((d, k) => { p.objetivos[k].descripcion = d; });
  ['I1', 'I2', 'I3'].forEach((d, k) => { p.iniciativas[k].descripcion = d; });
  p.valoraciones[2][1] = 'fuerte';
  // "−" de objetivos: cancelar no cambia nada; confirmar quita el último con su fila.
  const antes = JSON.stringify(p);
  const no = contarConfirmaciones(false);
  exactoPI(esperar, accionPI(p, 'quitar', 'objetivos', no), 'cancelado', '"−" cancelado');
  exactoPI(esperar, JSON.stringify(p), antes, 'cancelar no cambia el estado');
  exactoPI(esperar, no.llamadas, [interfazPI.CONFIRMACIONES_PI.objetivos], 'la confirmación recibió el texto de objetivos una vez');
  const si = contarConfirmaciones(true);
  exactoPI(esperar, accionPI(p, 'quitar', 'objetivos', si), 'quitado', '"−" confirmado');
  exactoPI(esperar, p.objetivos.map((o) => o.descripcion), ['O1', 'O2'], 'quedan O1 y O2');
  exactoPI(esperar, p.valoraciones, [[null, null, null], [null, null, null]], 'la fila del objetivo quitado desaparece con su valoración');
  exactoPI(esperar, si.llamadas.length, 1, 'una sola confirmación');
  exactoPI(esperar, accionPI(p, 'agregar', 'objetivos', sinConfirmar), 'agregado', '"+" tras quitar');
  exactoPI(esperar, p.objetivos[2], nuevoObjetivoPI(), 'la descripción quitada no reaparece');
  exactoPI(esperar, p.valoraciones[2], [null, null, null], 'fila nueva de valoraciones');
  // PI.31: "−" sobre un renglón vacío también pide confirmación.
  const vacio = contarConfirmaciones(true);
  exactoPI(esperar, accionPI(p, 'quitar', 'objetivos', vacio), 'quitado', 'PI.31: "−" sobre un renglón vacío');
  exactoPI(esperar, [vacio.llamadas.length, p.objetivos.length], [1, 2], 'PI.31: una confirmación y quedan 2 objetivos');
  // Acciones desconocidas.
  const q = copiaPI(p);
  exactoPI(esperar, [accionPI(p, 'agregar', 'actividades', sinConfirmar), accionPI(p, 'saltar', 'objetivos', sinConfirmar), accionPI(p, 'agregar', 'constructor', sinConfirmar)], ['desconocida', 'desconocida', 'desconocida'], 'acciones desconocidas');
  exactoPI(esperar, JSON.stringify(p), JSON.stringify(q), 'las acciones desconocidas no cambian nada');
  // PI.2: máximos de 50.
  const m = interfazPI.estadoVacio().datos.PI;
  for (let k = 1; k <= 50; k++) exactoPI(esperar, accionPI(m, 'agregar', 'objetivos', sinConfirmar), 'agregado', 'objetivo ' + k);
  const con50 = JSON.stringify(m);
  exactoPI(esperar, accionPI(m, 'agregar', 'objetivos', sinConfirmar), 'maximo', 'objetivo 51');
  exactoPI(esperar, JSON.stringify(m), con50, 'el máximo no cambia el estado');
  for (let k = 1; k <= 50; k++) exactoPI(esperar, accionPI(m, 'agregar', 'iniciativas', sinConfirmar), 'agregado', 'iniciativa ' + k);
  exactoPI(esperar, accionPI(m, 'agregar', 'iniciativas', sinConfirmar), 'maximo', 'iniciativa 51');
  exactoPI(esperar, [m.objetivos.length, m.iniciativas.length, m.valoraciones.length, m.valoraciones.every((f) => f.length === 50 && f.every((c) => c === null))], [50, 50, 50, true], 'cuadrícula de 50 por 50');
  exactoPI(esperar, interfazPI.piValido(m), true, 'forma válida en el máximo');
  exactoPI(esperar, accionPI(m, 'quitar', 'objetivos', siConfirma), 'quitado', '"−" desde 50');
  exactoPI(esperar, accionPI(m, 'agregar', 'objetivos', sinConfirmar), 'agregado', '"+" vuelve a funcionar');
  exactoPI(esperar, [m.objetivos.length, m.valoraciones.length], [50, 50], '50 objetivos y 50 filas');
  // PI.5 caso A: quitar la iniciativa 3 descarta su columna, su ficha, su rango, sus actividades y sus avances; se quita todo el elemento.
  const g = estadoGuiaPI();
  g.iniciativas[2].ficha.porQue = 'Falta de personal capacitado';
  g.iniciativas[2].rango = { inicial: '2026-12-28', final: '2027-01-10' };
  g.iniciativas[2].actividades = [{ descripcion: 'Diseño', responsable: '', inicio: '2026-12-28', duracion: 3, avances: [{ fecha: '2026-12-29', comentario: 'Inicio', porcentaje: 40 }] }];
  g.iniciativaElegida = 2;
  exactoPI(esperar, accionPI(g, 'quitar', 'iniciativas', siConfirma), 'quitado', 'PI.5 A: "−" de iniciativas');
  exactoPI(esperar, g.iniciativas.map((i) => i.descripcion), ['Plan de expansión', 'Portal autoservicio'], 'PI.5 A: iniciativas que quedan');
  exactoPI(esperar, g.valoraciones, [[null, 'fuerte'], ['fuerte', 'debil'], [null, null]], 'PI.5 A: valoraciones');
  exactoPI(esperar, g.iniciativaElegida, null, 'PI.5 A: iniciativaElegida pasa a null');
  comprobarCasa(esperar, calcularCasaPI(g), { estado: 'completa', e4: 10, pesos: [50, 30, 20], f108: 8.10, fila108: [2.70, 5.40], fila109: [33.33, 66.67], fila110: [9, 9], bruta: [27, 54], posicion: [2, 1], orden: [2, 1] }, 'PI.5 A');
  exactoPI(esperar, accionPI(g, 'agregar', 'iniciativas', sinConfirmar), 'agregado', 'PI.5 A: "+" de iniciativas');
  g.iniciativas[2].descripcion = 'Capacitación';
  exactoPI(esperar, g.iniciativas[2], Object.assign(nuevaIniciativaPI(), { descripcion: 'Capacitación' }), 'PI.5 A: la iniciativa nueva no trae ficha, rango ni actividades');
  exactoPI(esperar, g.valoraciones, [[null, 'fuerte', null], ['fuerte', 'debil', null], [null, null, null]], 'PI.5 A: valoraciones con la iniciativa nueva');
  comprobarCasa(esperar, calcularCasaPI(g), { estado: 'completa', e4: 10, pesos: [50, 30, 20], f108: 8.10, fila108: [2.70, 5.40, 0], fila109: [33.33, 66.67, 0], fila110: [9, 9, 0], bruta: [27, 54, 0], posicion: [2, 1, 3], orden: [2, 1, 3] }, 'PI.5 A con la iniciativa nueva');
  // D7: iniciativaElegida se conserva mientras apunte a una iniciativa que existe.
  const h = estadoGuiaPI();
  h.iniciativaElegida = 1;
  accionPI(h, 'quitar', 'iniciativas', siConfirma);
  exactoPI(esperar, h.iniciativaElegida, 1, 'D7: con dos iniciativas todavía existe');
  accionPI(h, 'quitar', 'iniciativas', siConfirma);
  exactoPI(esperar, h.iniciativaElegida, null, 'D7: con una iniciativa deja de existir');
  // PI.5 caso B: quitar el objetivo 3 descarta su ficha, su importancia y sus valoraciones.
  const b = estadoGuiaPI();
  b.objetivos[2].ficha.definicion = 'Clima';
  exactoPI(esperar, accionPI(b, 'quitar', 'objetivos', siConfirma), 'quitado', 'PI.5 B: "−" de objetivos');
  exactoPI(esperar, b.valoraciones, [[null, 'fuerte', 'debil'], ['fuerte', 'debil', null]], 'PI.5 B: valoraciones');
  comprobarCasa(esperar, calcularCasaPI(b), { estado: 'completa', e4: 8, pesos: [62.5, 37.5], f108: 12.00, fila108: [3.375, 6.75, 1.875], fila110: [9, 9, 3], bruta: [27, 54, 15], posicion: [2, 1, 3], orden: [2, 1, 3], sr: true }, 'PI.5 B');
  // PI.14: "Borrar Prioridades".
  const c = estadoGuiaPI();
  const antesC = JSON.stringify(c);
  const noC = contarConfirmaciones(false);
  exactoPI(esperar, accionPI(c, 'borrarPrioridades', null, noC), 'cancelado', 'PI.14: cancelado');
  exactoPI(esperar, JSON.stringify(c), antesC, 'PI.14: cancelar no cambia nada');
  exactoPI(esperar, noC.llamadas, [interfazPI.CONFIRMACIONES_PI.borrarPrioridades], 'PI.14: la confirmación recibió su texto una vez');
  exactoPI(esperar, accionPI(c, 'borrarPrioridades', null, siConfirma), 'borrado', 'PI.14: confirmado');
  exactoPI(esperar, c.valoraciones, [[null, null, null], [null, null, null], [null, null, null]], 'PI.14: cuadrícula de 3 por 3 de null');
  const resto = estadoGuiaPI();
  resto.valoraciones = c.valoraciones;
  exactoPI(esperar, JSON.stringify(c), JSON.stringify(resto), 'PI.14: descripciones, importancias, escala y fichas no cambian');
  const e = evaluarCasa(c);
  exactoPI(esperar, [e.estado, e.resultado.estado, e.resultado.e4, e.resultado.aviso], ['ok', 'sinOrden', 10, true], 'PI.14: la Casa queda sin orden');
  listaCerca(esperar, porCien(e.resultado.pesos), [50, 30, 20], DOS_DECIMALES, 'PI.14: pesos');
  exactoPI(esperar, escribirCampoPI(c, 'valoraciones.0.1', 'fuerte'), { aceptado: true, mensaje: null }, 'PI.14: valorar un cruce');
  comprobarCasa(esperar, calcularCasaPI(c), { estado: 'completa', e4: 10, pesos: [50, 30, 20], f108: 4.50, fila108: [0, 4.50, 0], fila109: [0, 100, 0], fila110: [0, 9, 0], bruta: [0, 45, 0], posicion: [2, 1, 2], orden: [2, 1, 3] }, 'PI.14 tras valorar un cruce');
});

prueba('X.17', 'Escritura de campos de la Casa: escala con rechazo, cruces, descripciones e importancias tal como llegan (PI.7, PI.8, PI.29, PI.30)', (esperar) => {
  const { escribirCampoPI, textoOpcionPI } = interfazPI;
  const aceptado = { aceptado: true, mensaje: null };
  const g = estadoGuiaPI();
  // PI.8: el valor de Fuerte en 10.
  exactoPI(esperar, escribirCampoPI(g, 'escala.fuerte', '10'), aceptado, 'Fuerte 10');
  exactoPI(esperar, g.escala.fuerte, '10', 'la escala se guarda como texto');
  comprobarCasa(esperar, calcularCasaPI(g), { estado: 'completa', e4: 10, pesos: [50, 30, 20], f108: 12.40, fila108: [3.00, 5.90, 3.50], fila109: [24.19, 47.58, 28.23], fila110: [10, 10, 10], bruta: [30, 59, 35], posicion: [3, 1, 2], orden: [2, 3, 1] }, 'Fuerte 10');
  exactoPI(esperar, escribirCampoPI(g, 'escala.fuerte', '9'), aceptado, 'Fuerte 9');
  exactoPI(esperar, escribirCampoPI(g, 'escala.debil', '9'), aceptado, 'Débil 9 (valor repetido)');
  comprobarCasa(esperar, calcularCasaPI(g), { estado: 'completa', e4: 10, pesos: [50, 30, 20], f108: 16.20, fila108: [2.70, 7.20, 6.30], fila109: [16.67, 44.44, 38.89], fila110: [9, 9, 9], bruta: [27, 72, 63], posicion: [3, 1, 2], orden: [2, 3, 1] }, 'Fuerte 9 y Débil 9');
  exactoPI(esperar, g.valoraciones, estadoGuiaPI().valoraciones, 'los cruces guardan el nivel y no cambian con la escala');
  exactoPI(esperar, escribirCampoPI(g, 'escala.debil', '0'), aceptado, 'Débil 0');
  comprobarCasa(esperar, calcularCasaPI(g), { estado: 'completa', e4: 10, pesos: [50, 30, 20], f108: 9.00, fila108: [2.70, 4.50, 1.80], fila109: [30, 50, 20], fila110: [9, 9, 9], bruta: [27, 45, 18], posicion: [2, 1, 3], orden: [2, 1, 3] }, 'Débil 0');
  // Rechazos: no escriben nada.
  const antes = JSON.stringify(g);
  exactoPI(esperar, escribirCampoPI(g, 'escala.moderada', 'abc'), { aceptado: false, mensaje: 'El valor de Moderada debe ser un número.' }, '"abc" en Moderada');
  exactoPI(esperar, g.escala.moderada, 5, 'Moderada conserva 5');
  exactoPI(esperar, escribirCampoPI(g, 'escala.fuerte', ''), { aceptado: false, mensaje: 'El valor de Fuerte debe ser un número.' }, 'Fuerte en blanco (PI.30 parte i)');
  exactoPI(esperar, escribirCampoPI(g, 'escala.fuerte', '   '), { aceptado: false, mensaje: 'El valor de Fuerte debe ser un número.' }, 'Fuerte con espacios');
  exactoPI(esperar, escribirCampoPI(g, 'escala.otro', '1'), { aceptado: false, mensaje: 'Campo desconocido: escala.otro.' }, 'nivel desconocido');
  exactoPI(esperar, JSON.stringify(g), antes, 'ningún rechazo cambia el estado');
  escribirCampoPI(g, 'escala.debil', '3');
  comprobarCasa(esperar, calcularCasaPI(g), ESPERADO_GUIA, 'Débil 3 otra vez');
  // Texto y signo.
  exactoPI(esperar, escribirCampoPI(g, 'escala.moderada', ' 2,5 '), aceptado, '" 2,5 " en Moderada');
  exactoPI(esperar, g.escala.moderada, '2,5', 'queda como el texto sin espacios en los extremos');
  exactoPI(esperar, escribirCampoPI(g, 'escala.debil', '-1'), aceptado, '-1 en Débil');
  exactoPI(esperar, ['fuerte', 'moderada', 'debil', ''].map((n) => textoOpcionPI(n, g.escala)), ['Fuerte (9)', 'Moderada (2.5)', 'Débil (-1)', 'Sin relación'], 'textos de las opciones');
  exactoPI(esperar, textoOpcionPI('fuerte', { fuerte: '', moderada: 5, debil: 3 }), 'Fuerte', 'valor de escala inválido: el nivel solo');
  // Cruces.
  const k = estadoGuiaPI();
  exactoPI(esperar, escribirCampoPI(k, 'valoraciones.0.0', 'moderada'), aceptado, 'cruce con Moderada');
  exactoPI(esperar, k.valoraciones[0][0], 'moderada', 'el cruce guarda el nivel');
  exactoPI(esperar, escribirCampoPI(k, 'valoraciones.0.0', ''), aceptado, 'cruce sin relación');
  exactoPI(esperar, k.valoraciones[0][0] === null, true, 'un cruce vacío se guarda como null');
  exactoPI(esperar, JSON.stringify(k), JSON.stringify(estadoGuiaPI()), 'el estado vuelve a ser el de la guía');
  // Descripciones e importancias (PI.29, PI.7, D5).
  const d = estadoGuiaPI();
  escribirCampoPI(d, 'objetivos.0.descripcion', '  Reducir tiempo  ');
  exactoPI(esperar, d.objetivos[0].descripcion, '  Reducir tiempo  ', 'la descripción se conserva con sus espacios');
  escribirCampoPI(d, 'objetivos.0.descripcion', '   ');
  exactoPI(esperar, d.objetivos[0].descripcion, '   ', 'solo espacios se conserva');
  const sinPrimero = calcularCasaPI(d).pesos;
  exactoPI(esperar, [sinPrimero[0], sinPrimero[1] !== null, sinPrimero[2] !== null], [null, true, true], 'el objetivo sin descripción no cuenta');
  escribirCampoPI(d, 'objetivos.0.descripcion', 'Reducir tiempo de atención');
  exactoPI(esperar, escribirCampoPI(d, 'objetivos.0.importancia', '1'), aceptado, 'importancia 1');
  exactoPI(esperar, d.objetivos[0].importancia, '1', 'la importancia queda como el texto escrito');
  comprobarCasa(esperar, calcularCasaPI(d), { estado: 'completa', e4: 6, pesos: [16.67, 50, 33.33], f108: 11.00, fila108: [4.50, 3.00, 3.50], fila109: [40.91, 27.27, 31.82], fila110: [9, 9, 9], bruta: [27, 18, 21], posicion: [1, 3, 2], orden: [1, 3, 2] }, 'importancia 1');
  escribirCampoPI(d, 'objetivos.0.importancia', '2.5');
  comprobarCasa(esperar, calcularCasaPI(d), { estado: 'completa', e4: 7.5, pesos: [33.33, 40, 26.67], f108: 11.20, fila108: [3.60, 4.20, 3.40], fila109: [32.14, 37.50, 30.36], fila110: [9, 9, 9], bruta: [27, 31.5, 25.5], posicion: [2, 1, 3], orden: [2, 1, 3] }, 'importancia 2.5');
  exactoPI(esperar, escribirCampoPI(d, 'objetivos.1.importancia', 'mucha'), aceptado, '"mucha" se acepta');
  exactoPI(esperar, d.objetivos[1].importancia, 'mucha', '"mucha" se conserva tal cual');
  exactoPI(esperar, evaluarCasa(d).estado, 'invalida', 'la Casa queda inválida');
  escribirCampoPI(d, 'objetivos.1.importancia', '3');
  escribirCampoPI(d, 'objetivos.0.importancia', '5');
  comprobarCasa(esperar, calcularCasaPI(d), ESPERADO_GUIA, 'al restaurar vuelve el caso de la guía');
});

prueba('X.18', 'Evaluación de la Casa: vacía, sin orden, inválida y ok, y la Casa no depende de las otras unidades (PI.11, PI.12, PI.13, PI.15, PI.30)', (esperar) => {
  const conListas = (objetivos, iniciativas) => {
    const pi = interfazPI.estadoVacio().datos.PI;
    pi.objetivos = objetivos.map((o) => Object.assign(nuevoObjetivoPI(), o));
    pi.iniciativas = iniciativas.map((i) => Object.assign(nuevaIniciativaPI(), i));
    pi.valoraciones = objetivos.map(() => iniciativas.map(() => null));
    return pi;
  };
  const tres = (...descripciones) => descripciones.map((descripcion) => ({ descripcion }));
  // PI.15: los cuatro casos de Casa vacía.
  [
    ['(i) sin objetivos ni iniciativas', conListas([], []), ['objetivos', 'iniciativas']],
    ['(ii) objetivos sin iniciativas', conListas(tres('O1', 'O2', 'O3'), []), ['iniciativas']],
    ['(iii) iniciativas sin objetivos', conListas([], tres('I1', 'I2', 'I3')), ['objetivos']],
    ['(iv) iniciativas sin descripción', conListas(tres('O1', 'O2', 'O3'), tres('', '  ', '\t\n')), ['iniciativas']]
  ].forEach(([nombre, pi, faltantes]) => {
    const antes = JSON.stringify(pi);
    exactoPI(esperar, evaluarCasa(pi), { estado: 'vacia', errores: [], detalle: [], faltantes }, 'PI.15 ' + nombre);
    exactoPI(esperar, JSON.stringify(pi), antes, 'PI.15 ' + nombre + ': los datos se conservan');
  });
  exactoPI(esperar, interfazPI.textoFaltantePI(['objetivos', 'iniciativas']), 'Escriba la descripción de al menos un objetivo y de al menos una iniciativa para valorar los cruces.', 'texto: los dos');
  exactoPI(esperar, interfazPI.textoFaltantePI(['objetivos']), 'Escriba la descripción de al menos un objetivo para valorar los cruces.', 'texto: objetivos');
  exactoPI(esperar, interfazPI.textoFaltantePI(['iniciativas']), 'Escriba la descripción de al menos una iniciativa para valorar los cruces.', 'texto: iniciativas');
  // Vacía se decide antes de validar.
  const v = conListas([{ descripcion: 'O1', importancia: 'abc' }], []);
  exactoPI(esperar, evaluarCasa(v), { estado: 'vacia', errores: [], detalle: [], faltantes: ['iniciativas'] }, 'vacía antes de validar');
  exactoPI(esperar, v.objetivos[0].importancia, 'abc', 'la importancia "abc" se conserva');
  // PI.11: sin orden.
  const sinOrden = (pi, e4, pesos, nombre) => {
    const e = evaluarCasa(pi);
    exactoPI(esperar, [e.estado, e.errores], ['ok', []], nombre + ': estado');
    exactoPI(esperar, [e.resultado.estado, e.resultado.aviso, e.resultado.orden, e.resultado.e4], ['sinOrden', true, null, e4], nombre + ': resultado');
    listaCerca(esperar, porCien(e.resultado.pesos), pesos, DOS_DECIMALES, nombre + ': pesos');
  };
  const a = estadoGuiaPI();
  a.objetivos.forEach((o) => { o.importancia = 0; });
  const valoraciones = JSON.stringify(a.valoraciones);
  sinOrden(a, 0, [null, null, null], 'PI.11 (a)');
  exactoPI(esperar, JSON.stringify(a.valoraciones), valoraciones, 'PI.11 (a): las valoraciones se conservan');
  const b = estadoGuiaPI();
  b.objetivos[0].importancia = '';
  b.objetivos[1].importancia = null;
  delete b.objetivos[2].importancia;
  sinOrden(b, 0, [null, null, null], 'PI.11 (b)');
  const c = estadoGuiaPI();
  c.valoraciones = [[null, null, null], [null, null, null], [null, null, null]];
  sinOrden(c, 10, [50, 30, 20], 'PI.11 (c)');
  // PI.13: importancia inválida.
  const g = estadoGuiaPI();
  g.objetivos[1].importancia = -3;
  const i1 = evaluarCasa(g);
  exactoPI(esperar, [i1.estado, i1.errores, i1.detalle, 'resultado' in i1], ['invalida', ['Objetivo 2: la importancia debe ser un número mayor o igual que 0.'], [detalleCasa(1, null)], false], 'PI.13 importancia -3');
  exactoPI(esperar, g.objetivos[1].importancia, -3, 'PI.13: el valor -3 se conserva');
  g.objetivos[2].importancia = 'mucha';
  const i2 = evaluarCasa(g);
  exactoPI(esperar, [i2.errores, i2.detalle], [['Objetivo 2: la importancia debe ser un número mayor o igual que 0.', 'Objetivo 3: la importancia debe ser un número mayor o igual que 0.'], [detalleCasa(1, null), detalleCasa(2, null)]], 'PI.13 "mucha" también');
  g.objetivos[1].importancia = 3;
  g.objetivos[2].importancia = 2;
  comprobarCasa(esperar, evaluarCasa(g).resultado, ESPERADO_GUIA, 'PI.13 corregidas');
  g.valoraciones[0][1] = 'intermedio';
  const i3 = evaluarCasa(g);
  exactoPI(esperar, [i3.estado, i3.errores, i3.detalle], ['invalida', ['Objetivo 1, Iniciativa 2: la valoración debe ser Fuerte, Moderada o Débil.'], [detalleCasa(0, 1)]], 'PI.13 nivel alterado');
  g.valoraciones[0][1] = 'fuerte';
  comprobarCasa(esperar, evaluarCasa(g).resultado, ESPERADO_GUIA, 'PI.13 nivel restaurado');
  // PI.30 parte ii: valor de la escala vacío en el estado guardado.
  const s = estadoGuiaPI();
  s.escala.fuerte = '';
  const e30 = evaluarCasa(s);
  exactoPI(esperar, [e30.estado, e30.errores, e30.detalle, 'resultado' in e30], ['invalida', ['Escala, nivel Fuerte: el valor debe ser un número.'], [{ unidad: 'casa', objetivo: null, iniciativa: null, actividad: null, avance: null }], false], 'PI.30 (ii)');
  s.escala.fuerte = 9;
  comprobarCasa(esperar, evaluarCasa(s).resultado, ESPERADO_GUIA, 'PI.30 (ii) restaurado');
  // PI.12: una importancia inválida en lo que no cuenta no es error.
  const doce = conListas([{ descripcion: '', importancia: 'abc' }, { descripcion: 'Objetivo B', importancia: 1 }], tres('Iniciativa A', 'Iniciativa B', 'Iniciativa C'));
  doce.valoraciones = [[null, 'fuerte', null], ['fuerte', null, null]];
  const e12 = evaluarCasa(doce);
  exactoPI(esperar, [e12.estado, e12.errores, e12.resultado.estado, e12.resultado.e4, e12.resultado.pesos[0]], ['ok', [], 'completa', 1, null], 'PI.12');
  // Independencia (D1): los errores del cronograma y del seguimiento no son de la Casa.
  const u = estadoPI18();
  u.iniciativas[0].rango = { inicial: '2027-01-10', final: '2027-01-05' };
  u.iniciativas[0].actividades[1].avances[0].porcentaje = 'abc';
  const eu = evaluarCasa(u);
  exactoPI(esperar, [eu.estado, eu.errores], ['ok', []], 'la Casa no depende de las otras unidades');
  comprobarCasa(esperar, eu.resultado, ESPERADO_GUIA, 'la Casa con un cronograma y un seguimiento inválidos');
  u.objetivos[0].importancia = 'x';
  const eu2 = evaluarCasa(u);
  exactoPI(esperar, [eu2.estado, eu2.errores, eu2.detalle], ['invalida', ['Objetivo 1: la importancia debe ser un número mayor o igual que 0.'], [detalleCasa(0, null)]], 'solo el error de la Casa');
  // evaluarPI y evaluarMatriz.
  exactoPI(esperar, JSON.stringify(interfazPI.evaluarPI({ datos: { PI: estadoGuiaPI() } }).casa), JSON.stringify(evaluarCasa(estadoGuiaPI())), 'evaluarPI().casa');
  interfazPI.fijarEstado({ datos: { PI: estadoGuiaPI() } });
  exactoPI(esperar, JSON.stringify(interfazPI.evaluarMatriz('PI')), JSON.stringify(evaluarCasa(estadoGuiaPI())), 'evaluarMatriz("PI")');
});

prueba('X.19', 'Formulario de la Casa: listas, escala, cuadrícula de cruces, botones y mensajes (PI.1, PI.6, PI.10, PI.12)', (esperar) => {
  const construir = (pi) => interfazPI.formularioCasa(pi);
  const todos = (nodos) => nodos.flatMap((n) => aplanarNodos(n));
  const attr = (nodo, clave) => nodo.atributos[clave];
  const g = estadoGuiaPI();
  const nodos = construir(g);
  exactoPI(esperar, nodos.length, 6, 'seis nodos');
  const lista = todos(nodos);
  // 1. Campos de texto.
  const inputs = lista.filter((n) => n.etiqueta === 'input');
  exactoPI(esperar, inputs.map((n) => attr(n, 'data-campo')), ['objetivos.0.descripcion', 'objetivos.0.importancia', 'objetivos.1.descripcion', 'objetivos.1.importancia', 'objetivos.2.descripcion', 'objetivos.2.importancia', 'iniciativas.0.descripcion', 'iniciativas.1.descripcion', 'iniciativas.2.descripcion', 'escala.fuerte', 'escala.moderada', 'escala.debil'], 'data-campo de los inputs');
  exactoPI(esperar, inputs.map((n) => attr(n, 'value')), ['Reducir tiempo de atención', '5', 'Ampliar cobertura', '3', 'Mejorar clima laboral', '2', 'Plan de expansión', 'Portal autoservicio', 'Capacitación', '9', '5', '3'], 'value de los inputs');
  exactoPI(esperar, inputs.every((n) => attr(n, 'type') === 'text'), true, 'todos los inputs son de texto (también la importancia, D5)');
  exactoPI(esperar, inputs.filter((n) => /^objetivos\.\d\.importancia$/.test(attr(n, 'data-campo'))).map((n) => attr(n, 'aria-label')), ['Importancia del objetivo 1', 'Importancia del objetivo 2', 'Importancia del objetivo 3'], 'aria-label de las importancias');
  // 2. PI.6: los nueve cruces.
  const selects = lista.filter((n) => n.etiqueta === 'select' && attr(n, 'data-campo') !== undefined);
  exactoPI(esperar, selects.length, 9, 'nueve cruces');
  exactoPI(esperar, selects.map((n) => attr(n, 'data-campo')), ['0.0', '0.1', '0.2', '1.0', '1.1', '1.2', '2.0', '2.1', '2.2'].map((ij) => 'valoraciones.' + ij.replace('.', '.')), 'data-campo de los cruces');
  const opciones = (s) => s.hijos.filter((h) => h.etiqueta === 'option');
  selects.forEach((s, k) => {
    exactoPI(esperar, opciones(s).map((o) => attr(o, 'value')), ['', 'fuerte', 'moderada', 'debil'], 'valores de las opciones del cruce ' + k);
    exactoPI(esperar, opciones(s).map((o) => o.textContent), ['Sin relación', 'Fuerte (9)', 'Moderada (5)', 'Débil (3)'], 'textos de las opciones del cruce ' + k);
  });
  exactoPI(esperar, selects.map((s) => opciones(s).filter((o) => attr(o, 'selected') !== undefined).map((o) => attr(o, 'value'))), [[''], ['fuerte'], ['debil'], ['fuerte'], ['debil'], [''], [''], [''], ['fuerte']], 'opción elegida de cada cruce');
  const etiqueta = 'Objetivo 1 (Reducir tiempo de atención) con Iniciativa 2 (Portal autoservicio)';
  exactoPI(esperar, [attr(selects[1], 'aria-label'), attr(selects[1], 'title')], [etiqueta, etiqueta], 'etiqueta del segundo cruce');
  exactoPI(esperar, selects.map((s) => s.disabled), new Array(9).fill(false), 'ningún cruce deshabilitado');
  exactoPI(esperar, selects.map((s) => s.className), ['celda-casa', 'celda-casa con-valoracion', 'celda-casa con-valoracion', 'celda-casa con-valoracion', 'celda-casa con-valoracion', 'celda-casa', 'celda-casa', 'celda-casa', 'celda-casa con-valoracion'], 'clases de los cruces');
  // 3. Botones y mensajes.
  const botones = lista.filter((n) => n.etiqueta === 'button');
  exactoPI(esperar, botones.map((b) => [textoCelda(b), attr(b, 'data-accion'), attr(b, 'data-lista') || null]), [['+ Agregar objetivo', 'agregar', 'objetivos'], ['− Quitar el último objetivo', 'quitar', 'objetivos'], ['+ Agregar iniciativa', 'agregar', 'iniciativas'], ['− Quitar la última iniciativa', 'quitar', 'iniciativas'], ['Borrar Prioridades', 'borrarPrioridades', null]], 'botones');
  exactoPI(esperar, botones.every((b) => attr(b, 'disabled') === undefined), true, 'ningún botón deshabilitado');
  const mensajes = lista.filter((n) => attr(n, 'data-mensaje') !== undefined);
  exactoPI(esperar, mensajes.map((n) => attr(n, 'data-mensaje')), ['objetivos', 'iniciativas', 'escala'], 'zonas de mensaje');
  exactoPI(esperar, mensajes.every((n) => attr(n, 'role') === 'alert' && attr(n, 'hidden') !== undefined && n.textContent === ''), true, 'mensajes ocultos, con role alert y sin texto');
  const faltante = lista.filter((n) => attr(n, 'data-casa') === 'faltante');
  exactoPI(esperar, [faltante.length, attr(faltante[0], 'hidden') !== undefined, faltante[0].textContent], [1, true, ''], 'nodo de lo que falta');
  // 4. Encabezados.
  const encabezados = lista.filter((n) => n.etiqueta === 'th' && attr(n, 'data-casa') !== undefined);
  exactoPI(esperar, encabezados.map((n) => textoCelda(n)), ['I1 Plan de expansión', 'I2 Portal autoservicio', 'I3 Capacitación', 'O1 Reducir tiempo de atención', 'O2 Ampliar cobertura', 'O3 Mejorar clima laboral'], 'rótulos de los encabezados');
  exactoPI(esperar, encabezados.map((n) => attr(n, 'title')), ['Plan de expansión', 'Portal autoservicio', 'Capacitación', 'Reducir tiempo de atención', 'Ampliar cobertura', 'Mejorar clima laboral'], 'títulos de los encabezados');
  exactoPI(esperar, encabezados.map((n) => n.className), ['', '', '', '', '', ''], 'clases de los encabezados');
  exactoPI(esperar, attr(lista.find((n) => n.className === 'casa-rejilla'), 'data-escala'), '9|5|3', 'firma de la escala');
  // 5. Lo que no cuenta.
  const h = estadoGuiaPI();
  h.objetivos[0].descripcion = '   ';
  h.iniciativas[1].descripcion = '';
  const listaH = todos(construir(h));
  const selectsH = listaH.filter((n) => n.etiqueta === 'select' && attr(n, 'data-campo') !== undefined);
  exactoPI(esperar, selectsH.map((s) => s.disabled), [true, true, true, false, true, false, false, true, false], 'cruces deshabilitados');
  exactoPI(esperar, opciones(selectsH[1]).filter((o) => attr(o, 'selected') !== undefined).map((o) => attr(o, 'value')), ['fuerte'], 'el cruce deshabilitado conserva su valoración');
  exactoPI(esperar, attr(selectsH[1], 'aria-label'), 'Objetivo 1 (Objetivo 1 (sin descripción)) con Iniciativa 2 (Iniciativa 2 (sin descripción))', 'etiqueta sin descripciones');
  const atenuados = listaH.filter((n) => n.etiqueta === 'th' && n.className === 'no-cuenta');
  exactoPI(esperar, atenuados.map((n) => [textoCelda(n), attr(n, 'title')]), [['I2 (sin descripción)', 'Iniciativa 2 (sin descripción)'], ['O1 (sin descripción)', 'Objetivo 1 (sin descripción)']], 'encabezados atenuados');
  // 6. Nivel alterado y descripción larga.
  const k = estadoGuiaPI();
  k.valoraciones[0][0] = 'intermedio';
  k.objetivos[1].descripcion = 'Ampliar la cobertura de atención a doce distritos nuevos';
  const listaK = todos(construir(k));
  const selectsK = listaK.filter((n) => n.etiqueta === 'select' && attr(n, 'data-campo') !== undefined);
  exactoPI(esperar, [selectsK[0].selectedIndex, opciones(selectsK[0]).filter((o) => attr(o, 'selected') !== undefined).length], [-1, 0], 'nivel alterado: ninguna opción elegida');
  const encK = listaK.filter((n) => n.etiqueta === 'th' && attr(n, 'data-casa') === 'fila');
  exactoPI(esperar, [textoCelda(encK[1]), attr(encK[1], 'title')], ['O2 Ampliar la cobertura de atención a doce distritos nuevos', 'Ampliar la cobertura de atención a doce distritos nuevos'], 'descripción larga completa');
  esperar(attr(selectsK[3], 'aria-label').startsWith('Objetivo 2 (Ampliar la cobertura de atención a doce distritos nuevos) con Iniciativa 1'), 'etiqueta del cruce con descripción larga: ' + attr(selectsK[3], 'aria-label'));
  // 7. Sin datos.
  const vacio = todos(construir(interfazPI.estadoVacio().datos.PI));
  const botonesV = vacio.filter((n) => n.etiqueta === 'button' && attr(n, 'data-accion') === 'quitar');
  exactoPI(esperar, botonesV.map((b) => attr(b, 'disabled') !== undefined), [true, true], 'los dos "−" deshabilitados');
  exactoPI(esperar, vacio.filter((n) => n.etiqueta === 'input').map((n) => attr(n, 'data-campo')), ['escala.fuerte', 'escala.moderada', 'escala.debil'], 'solo los inputs de la escala');
  const textoVacio = vacio.map((n) => n.textContent).join('|');
  esperar(textoVacio.includes('Todavía no hay objetivos.') && textoVacio.includes('Todavía no hay iniciativas.'), 'debían aparecer los textos de listas vacías');
  exactoPI(esperar, vacio.filter((n) => n.etiqueta === 'select').length, 0, 'sin cruces');
  const soloObjetivos = interfazPI.estadoVacio().datos.PI;
  interfazPI.accionPI(soloObjetivos, 'agregar', 'objetivos', sinConfirmar);
  const botonesO = todos(construir(soloObjetivos)).filter((n) => n.etiqueta === 'button' && attr(n, 'data-accion') === 'quitar');
  exactoPI(esperar, botonesO.map((b) => attr(b, 'disabled') !== undefined), [false, true], 'con objetivos y sin iniciativas');
  // 8. PI.10: la Casa de 50 por 50 y su CSS.
  const grande = interfazPI.estadoVacio().datos.PI;
  for (let n = 1; n <= 50; n++) {
    grande.objetivos.push(Object.assign(nuevoObjetivoPI(), { descripcion: 'Objetivo ' + n, importancia: 1 }));
    grande.iniciativas.push(Object.assign(nuevaIniciativaPI(), { descripcion: 'Iniciativa ' + n }));
  }
  grande.valoraciones = grande.objetivos.map(() => grande.iniciativas.map(() => 'fuerte'));
  const listaG = todos(construir(grande));
  const selectsG = listaG.filter((n) => n.etiqueta === 'select' && attr(n, 'data-campo') !== undefined);
  exactoPI(esperar, selectsG.length, 2500, '2 500 cruces');
  exactoPI(esperar, new Set(selectsG.map((s) => attr(s, 'data-campo'))).size, 2500, 'ningún data-campo repetido');
  exactoPI(esperar, selectsG.every((s) => opciones(s).length === 4), true, 'cuatro opciones en cada cruce');
  exactoPI(esperar, attr(selectsG[2499], 'aria-label'), 'Objetivo 50 (Objetivo 50) con Iniciativa 50 (Iniciativa 50)', 'último cruce');
  exactoPI(esperar, attr(selectsG[50], 'aria-label'), 'Objetivo 2 (Objetivo 2) con Iniciativa 1 (Iniciativa 1)', 'primer cruce de la segunda fila');
  exactoPI(esperar, [listaG.filter((n) => n.etiqueta === 'th' && attr(n, 'data-casa') === 'columna').length, listaG.filter((n) => n.etiqueta === 'th' && attr(n, 'data-casa') === 'fila').length], [50, 50], '50 encabezados de columna y 50 de fila');
  const css = html.slice(html.indexOf('<style>'), html.indexOf('</style>'));
  ['.casa-rejilla { max-height: 75vh; overflow: auto;', '.casa-rejilla thead th { position: sticky; top: 0;', '.casa-rejilla tbody th { position: sticky; left: 0;', '.casa-rejilla .rotulo-casa { display: block; overflow: hidden; text-overflow: ellipsis; }'].forEach((regla) => {
    esperar(css.includes(regla), 'el CSS debía incluir ' + regla);
  });
});

prueba('X.20', 'Resultados de la Casa: tablas de objetivos, de iniciativas y de orden de prioridad, y el aviso sin orden (PI.6, PI.7, PI.9, PI.11, PI.12)', (esperar) => {
  const mostrar = (pi) => {
    interfazPI.fijarEstado({ datos: { PI: pi } });
    const nodos = interfazPI.resultadosCasa(evaluarCasa(pi).resultado);
    const todos = nodos.flatMap((n) => aplanarNodos(n));
    return {
      tablas: tablasDe(nodos),
      p: todos.filter((n) => n.etiqueta === 'p').map(textoCelda),
      avisos: todos.filter((n) => n.etiqueta === 'p' && n.className === 'aviso').map(textoCelda),
      h3: todos.filter((n) => n.etiqueta === 'h3').map(textoCelda)
    };
  };
  exactoPI(esperar, interfazPI.AVISO_SIN_ORDEN_PI, 'Asigne importancia a algún objetivo y valore al menos un cruce para ver el orden', 'texto del aviso');
  // PI.6: la guía.
  const guia = mostrar(estadoGuiaPI());
  exactoPI(esperar, guia.p, ['Total de importancias (E4): 10. Suma de los puntajes ponderados (F108): 11.40.'], 'PI.6: párrafos');
  exactoPI(esperar, guia.h3, ['Objetivos', 'Iniciativas', 'Orden de prioridad'], 'PI.6: títulos');
  exactoPI(esperar, [guia.avisos.length, guia.tablas.length], [0, 3], 'PI.6: sin aviso y tres tablas');
  exactoPI(esperar, guia.tablas[0], { encabezados: ['N.º', 'Objetivo', 'Importancia', 'Peso'], filas: [['1', 'Reducir tiempo de atención', '5', '50.00 %'], ['2', 'Ampliar cobertura', '3', '30.00 %'], ['3', 'Mejorar clima laboral', '2', '20.00 %']] }, 'PI.6: objetivos');
  exactoPI(esperar, guia.tablas[1], { encabezados: ['N.º', 'Iniciativa', 'Puntaje ponderado (fila 108)', 'Porcentaje (fila 109)', 'Valor máximo asignado (fila 110)', 'Suma bruta', 'Posición'], filas: [['1', 'Plan de expansión', '2.70', '23.68 %', '9', '27', '3'], ['2', 'Portal autoservicio', '5.40', '47.37 %', '9', '54', '1'], ['3', 'Capacitación', '3.30', '28.95 %', '9', '33', '2']] }, 'PI.6: iniciativas');
  exactoPI(esperar, guia.tablas[2], { encabezados: ['Posición', 'N.º', 'Iniciativa', 'Porcentaje'], filas: [['1', '2', 'Portal autoservicio', '47.37 %'], ['2', '3', 'Capacitación', '28.95 %'], ['3', '1', 'Plan de expansión', '23.68 %']] }, 'PI.6: orden de prioridad');
  // PI.7: importancia 2.5 en el objetivo 1.
  const sieteP = estadoGuiaPI();
  sieteP.objetivos[0].importancia = '2.5';
  const siete = mostrar(sieteP);
  exactoPI(esperar, siete.p, ['Total de importancias (E4): 7.5. Suma de los puntajes ponderados (F108): 11.20.'], 'PI.7: párrafos');
  exactoPI(esperar, columnasDe(siete.tablas[0], [2, 3]), [['2.5', '33.33 %'], ['3', '40.00 %'], ['2', '26.67 %']], 'PI.7: importancias y pesos');
  exactoPI(esperar, columnasDe(siete.tablas[1], [2, 3, 5, 6]), [['3.60', '32.14 %', '27', '2'], ['4.20', '37.50 %', '31.5', '1'], ['3.40', '30.36 %', '25.5', '3']], 'PI.7: iniciativas');
  exactoPI(esperar, columnasDe(siete.tablas[2], [1]), [['2'], ['1'], ['3']], 'PI.7: orden');
  // PI.9 (i): empates.
  const nueve = {
    objetivos: [{ descripcion: 'Objetivo 1', importancia: 1 }, { descripcion: 'Objetivo 2', importancia: 1 }].map((o) => Object.assign(nuevoObjetivoPI(), o)),
    iniciativas: [1, 2, 3, 4].map((n) => Object.assign(nuevaIniciativaPI(), { descripcion: 'Iniciativa ' + n })),
    valoraciones: [['fuerte', 'moderada', null, 'debil'], [null, 'moderada', 'fuerte', null]],
    escala: { fuerte: 9, moderada: 5, debil: 3 },
    iniciativaElegida: null
  };
  const empates = mostrar(nueve);
  exactoPI(esperar, empates.p, ['Total de importancias (E4): 2. Suma de los puntajes ponderados (F108): 15.50.'], 'PI.9: párrafos');
  exactoPI(esperar, columnasDe(empates.tablas[2], [0, 1, 2]), [['1', '2', 'Iniciativa 2'], ['2', '1', 'Iniciativa 1'], ['2', '3', 'Iniciativa 3'], ['4', '4', 'Iniciativa 4']], 'PI.9: orden con empates');
  exactoPI(esperar, columnasDe(empates.tablas[1], [3]), [['29.03 %'], ['32.26 %'], ['29.03 %'], ['9.68 %']], 'PI.9: porcentajes');
  // PI.11: sin orden.
  const sin = estadoGuiaPI();
  sin.valoraciones = [[null, null, null], [null, null, null], [null, null, null]];
  const c = mostrar(sin);
  exactoPI(esperar, c.p, ['Total de importancias (E4): 10.', interfazPI.AVISO_SIN_ORDEN_PI], 'PI.11 (c): párrafos');
  exactoPI(esperar, [c.avisos, c.tablas.length], [[interfazPI.AVISO_SIN_ORDEN_PI], 1], 'PI.11 (c): un aviso y una tabla');
  exactoPI(esperar, columnasDe(c.tablas[0], [3]), [['50.00 %'], ['30.00 %'], ['20.00 %']], 'PI.11 (c): pesos');
  const ceros = estadoGuiaPI();
  ceros.objetivos.forEach((o) => { o.importancia = 0; });
  const a = mostrar(ceros);
  exactoPI(esperar, a.p, ['Total de importancias (E4): 0.', interfazPI.AVISO_SIN_ORDEN_PI], 'PI.11 (a): párrafos');
  exactoPI(esperar, columnasDe(a.tablas[0], [2, 3]), [['0', ''], ['0', ''], ['0', '']], 'PI.11 (a): importancias y pesos');
  const blancos = estadoGuiaPI();
  blancos.objetivos.forEach((o) => { o.importancia = ''; });
  exactoPI(esperar, columnasDe(mostrar(blancos).tablas[0], [2, 3]), [['0', ''], ['0', ''], ['0', '']], 'PI.11 (b): importancias y pesos');
  // PI.12: objetivo sin descripción.
  const doce = {
    objetivos: [{ descripcion: '', importancia: 1 }, { descripcion: 'Objetivo B', importancia: 1 }].map((o) => Object.assign(nuevoObjetivoPI(), o)),
    iniciativas: ['Iniciativa A', 'Iniciativa B', 'Iniciativa C'].map((d) => Object.assign(nuevaIniciativaPI(), { descripcion: d })),
    valoraciones: [[null, 'fuerte', null], ['fuerte', null, null]],
    escala: { fuerte: 9, moderada: 5, debil: 3 },
    iniciativaElegida: null
  };
  const d12 = mostrar(doce);
  exactoPI(esperar, d12.tablas[0].filas, [['2', 'Objetivo B', '1', '100.00 %']], 'PI.12: solo el objetivo que cuenta');
  exactoPI(esperar, columnasDe(d12.tablas[1], [1, 2, 3, 6]), [['Iniciativa A', '9.00', '100.00 %', '1'], ['Iniciativa B', '0.00', '0.00 %', '2'], ['Iniciativa C', '0.00', '0.00 %', '2']], 'PI.12: iniciativas');
  const sinSegunda = estadoGuiaPI();
  sinSegunda.iniciativas[1].descripcion = '';
  const s = mostrar(sinSegunda);
  exactoPI(esperar, [columnasDe(s.tablas[1], [0]), columnasDe(s.tablas[2], [1])], [[['1'], ['3']], [['3'], ['1']]], 'PI.28: una iniciativa sin descripción no aparece');
});

prueba('X.21', 'La Vista de la Casa en el código: una sola llamada a confirm, el cableado y el botón de exportar habilitado en PI', (esperar) => {
  const guion = scriptPorId('app');
  const cuenta = (parte) => guion.split(parte).length - 1;
  exactoPI(esperar, cuenta('confirm('), 1, 'confirm( aparece una sola vez en el script');
  const posicion = guion.indexOf('confirm(');
  esperar(guion.indexOf('function confirmarAccion(') < posicion && posicion < guion.indexOf('function accionPI('), 'esa aparición debía estar dentro de confirmarAccion');
  [
    "ejecutarAccionPI('agregar', boton.dataset.lista);",
    "ejecutarAccionPI('quitar', boton.dataset.lista);",
    "ejecutarAccionPI('borrarPrioridades', null);",
    "case 'PI': nodos = formularioPI(datos); break;",
    "case 'PI': nodos = resultadosCasa(resultado); break;",
    "if (matriz === 'PI') sincronizarCasaPI(evaluacion);",
    "if (matriz === 'PI') return evaluarPI(estado).casa;",
    "document.getElementById('btn-exportar').disabled = matriz === 'GE' || matriz === 'PE';",
    'escribirCampoPI(estado.datos.PI, campo, objetivo.value)'
  ].forEach((linea) => exactoPI(esperar, cuenta(linea), 1, 'aparece una vez: ' + linea));
  exactoPI(esperar, cuenta('Provisional: PI todavía no tiene pantallas'), 0, 'la evaluación provisional ya no existe');
});

// Pruebas del commit 5 de la Construction II del Módulo 4: las fichas de objetivos y de iniciativas, y un refuerzo de la evaluación de la Casa.
// Los textos y los valores esperados se transcriben de la especificación del commit y de las pruebas PI.3, PI.4, PI.5, PI.7 y PI.8 de
// "Elaboration I — Módulo 4" de VUP.md.
function cargarFichasPI() {
  const contexto = vm.createContext({ console });
  const interfaz = vm.runInContext(
    scriptPorId('app') + '\n;({ FICHAS_PI, fichaElegidaPI, limpiarFichaPI, rotuloFichaPI, fichaVigentePI, nodosCuerpoFichaPI, grupoFichaPI, formularioCasa, accionPI, escribirCampoPI, evaluarCasaPI, estadoVacio, piValido });',
    contexto
  );
  // document se asigna después de cargar el script: así la rutina de arranque no se ejecuta.
  contexto.document = { createElement: nodoSimulado };
  return interfaz;
}
const estadoFichasPI = () => {
  const g = estadoGuiaPI();
  g.objetivos[1].ficha = { definicion: 'Llegar a 12 distritos nuevos en 2027', medicion: 'Cantidad de distritos con servicio activo', responsables: 'Gerencia de Operaciones' };
  g.iniciativas[2].ficha = { porQue: 'Falta de personal capacitado', donde: 'Sede Lima', cuando: 'Primer trimestre de 2027', quien: 'Recursos Humanos', como: 'Talleres presenciales', costo: '12000 soles' };
  g.iniciativas[2].rango = { inicial: '2026-12-28', final: '2027-01-10' };
  g.iniciativas[2].actividades = [{ descripcion: 'Diseño', responsable: '', inicio: '2026-12-28', duracion: 3, avances: [{ fecha: '2026-12-29', comentario: 'Inicio', porcentaje: 40 }] }];
  g.iniciativaElegida = 2;
  return g;
};

prueba('X.22', 'Fichas: etiquetas fijadas, texto tal como se escribe y Limpiar Datos (PI.3, PI.4, PI.5)', (esperar) => {
  const F = cargarFichasPI();
  const aceptado = { aceptado: true, mensaje: null };
  // 1. Las etiquetas y las confirmaciones, escritas a mano.
  exactoPI(esperar, JSON.stringify(F.FICHAS_PI), JSON.stringify({
    objetivos: {
      prefijo: 'Objetivo',
      titulo: 'Ficha del objetivo',
      etiquetaSelector: 'Objetivo de la ficha: ',
      sinElegir: 'Elija un objetivo',
      confirmacion: '¿Está seguro que desea limpiar los datos de la ficha del objetivo? Se vaciarán sus tres textos; la descripción, la importancia y las valoraciones no cambian.',
      campos: [
        ['definicion', 'Definición del objetivo (aclarar el objetivo buscado): ¿qué quiero realmente conseguir?'],
        ['medicion', 'Conceptualizar la medición: ¿qué necesito asegurar?'],
        ['responsables', 'Responsable(s) del objetivo']
      ]
    },
    iniciativas: {
      prefijo: 'Iniciativa',
      titulo: 'Ficha de la iniciativa',
      etiquetaSelector: 'Iniciativa de la ficha: ',
      sinElegir: 'Elija una iniciativa',
      confirmacion: '¿Está seguro que desea limpiar los datos de la ficha de la iniciativa? Se vaciarán sus seis textos; la descripción, el rango, las actividades, los avances y las valoraciones no cambian.',
      campos: [
        ['porQue', '¿Por qué se va a hacer?'],
        ['donde', '¿Dónde se va a hacer?'],
        ['cuando', '¿Cuándo se va a hacer?'],
        ['quien', '¿Quién lo va a hacer?'],
        ['como', '¿Cómo se va a hacer?'],
        ['costo', '¿Cuánto va a costar?']
      ]
    }
  }), 'FICHAS_PI');
  // 2. PI.3: la ficha del objetivo 2.
  const g = estadoGuiaPI();
  exactoPI(esperar, F.escribirCampoPI(g, 'objetivos.1.ficha.definicion', 'Llegar a 12 distritos nuevos en 2027'), aceptado, 'definición');
  exactoPI(esperar, F.escribirCampoPI(g, 'objetivos.1.ficha.medicion', 'Cantidad de distritos con servicio activo'), aceptado, 'medición');
  exactoPI(esperar, F.escribirCampoPI(g, 'objetivos.1.ficha.responsables', 'Gerencia de Operaciones'), aceptado, 'responsables');
  exactoPI(esperar, g.objetivos[1].ficha, { definicion: 'Llegar a 12 distritos nuevos en 2027', medicion: 'Cantidad de distritos con servicio activo', responsables: 'Gerencia de Operaciones' }, 'ficha del objetivo 2');
  exactoPI(esperar, [g.objetivos[0].ficha, g.objetivos[2].ficha], [nuevoObjetivoPI().ficha, nuevoObjetivoPI().ficha], 'las fichas de los objetivos 1 y 3 siguen en blanco');
  exactoPI(esperar, [g.objetivos[1].descripcion, g.objetivos[1].importancia], ['Ampliar cobertura', 3], 'la descripción y la importancia no cambian');
  const dosLineas = 'Primera línea\nSegunda línea con "comillas" y d\'apóstrofe';
  F.escribirCampoPI(g, 'objetivos.1.ficha.definicion', dosLineas);
  esperar(g.objetivos[1].ficha.definicion === dosLineas, 'el texto de dos líneas con comillas y apóstrofe debía quedar exactamente igual');
  esperar(!g.objetivos[1].ficha.definicion.includes('´'), 'ningún carácter debía sustituirse por ´');
  F.escribirCampoPI(g, 'objetivos.1.ficha.definicion', '  con espacios  ');
  esperar(g.objetivos[1].ficha.definicion === '  con espacios  ', 'los espacios se conservan');
  F.escribirCampoPI(g, 'objetivos.1.ficha.definicion', '');
  esperar(g.objetivos[1].ficha.definicion === '', 'la cadena vacía queda vacía');
  // 3. PI.4: la ficha de la iniciativa 3 y las descripciones repetidas.
  const h = estadoGuiaPI();
  [['porQue', 'Falta de personal capacitado'], ['donde', 'Sede Lima'], ['cuando', 'Primer trimestre de 2027'], ['quien', 'Recursos Humanos'], ['como', 'Talleres presenciales'], ['costo', '12000 soles']].forEach(([clave, texto]) => {
    exactoPI(esperar, F.escribirCampoPI(h, 'iniciativas.2.ficha.' + clave, texto), aceptado, 'iniciativa 3, ' + clave);
  });
  exactoPI(esperar, h.iniciativas[2].ficha, { porQue: 'Falta de personal capacitado', donde: 'Sede Lima', cuando: 'Primer trimestre de 2027', quien: 'Recursos Humanos', como: 'Talleres presenciales', costo: '12000 soles' }, 'ficha de la iniciativa 3');
  exactoPI(esperar, [h.iniciativas[0].ficha, h.iniciativas[1].ficha], [nuevaIniciativaPI().ficha, nuevaIniciativaPI().ficha], 'las fichas 1 y 2 siguen en blanco');
  h.iniciativas[1].descripcion = 'Capacitación';
  F.escribirCampoPI(h, 'iniciativas.1.ficha.porQue', 'Prueba');
  exactoPI(esperar, h.iniciativas[1].ficha, { porQue: 'Prueba', donde: '', cuando: '', quien: '', como: '', costo: '' }, 'descripción repetida: la ficha 2');
  exactoPI(esperar, h.iniciativas[2].ficha, { porQue: 'Falta de personal capacitado', donde: 'Sede Lima', cuando: 'Primer trimestre de 2027', quien: 'Recursos Humanos', como: 'Talleres presenciales', costo: '12000 soles' }, 'descripción repetida: la ficha 3 no cambia');
  // 4. Las fichas no entran en ningún cálculo.
  const sinFichas = F.evaluarCasaPI(estadoGuiaPI());
  const conFichas = F.evaluarCasaPI(estadoFichasPI());
  const parte = (e) => JSON.stringify({ estado: e.estado, errores: e.errores, detalle: e.detalle, faltantes: e.faltantes, resultado: e.resultado });
  exactoPI(esperar, parte(conFichas), parte(sinFichas), 'la evaluación de la Casa es la misma con fichas');
  exactoPI(esperar, JSON.stringify(Validador.validar('PI', estadoFichasPI())), JSON.stringify(Validador.validar('PI', estadoGuiaPI())), 'validar(PI) da lo mismo con fichas');
  const mala = estadoGuiaPI();
  mala.objetivos[1].importancia = 'mucha';
  const antes = F.evaluarCasaPI(mala);
  exactoPI(esperar, antes.estado, 'invalida', 'la Casa con importancia "mucha" es inválida');
  exactoPI(esperar, F.escribirCampoPI(mala, 'objetivos.1.ficha.definicion', 'Un texto'), aceptado, 'escribir en una ficha con la Casa inválida');
  const despues = F.evaluarCasaPI(mala);
  exactoPI(esperar, [despues.estado, despues.errores, despues.detalle], [antes.estado, antes.errores, antes.detalle], 'la Casa sigue inválida con los mismos errores');
  // 5. PI.3 "Limpiar Datos" en el objetivo 2.
  const o = estadoFichasPI();
  const copiaO = copiaPI(o);
  const noO = contarConfirmaciones(false);
  exactoPI(esperar, F.limpiarFichaPI(o, 'objetivos', 1, noO), 'cancelado', 'objetivos: cancelar');
  exactoPI(esperar, JSON.stringify(o), JSON.stringify(copiaO), 'objetivos: cancelar no cambia nada');
  exactoPI(esperar, noO.llamadas, [F.FICHAS_PI.objetivos.confirmacion], 'objetivos: la confirmación recibió su texto una vez');
  const siO = contarConfirmaciones(true);
  exactoPI(esperar, F.limpiarFichaPI(o, 'objetivos', 1, siO), 'borrado', 'objetivos: confirmar');
  const esperadoO = copiaPI(copiaO);
  esperadoO.objetivos[1].ficha = nuevoObjetivoPI().ficha;
  exactoPI(esperar, JSON.stringify(o), JSON.stringify(esperadoO), 'objetivos: solo cambia la ficha del objetivo 2');
  exactoPI(esperar, siO.llamadas.length, 1, 'objetivos: una sola confirmación');
  // 6. PI.4 "Limpiar Datos" en la iniciativa 3.
  const i = estadoFichasPI();
  const copiaI = copiaPI(i);
  const noI = contarConfirmaciones(false);
  exactoPI(esperar, F.limpiarFichaPI(i, 'iniciativas', 2, noI), 'cancelado', 'iniciativas: cancelar');
  exactoPI(esperar, JSON.stringify(i), JSON.stringify(copiaI), 'iniciativas: cancelar no cambia nada');
  exactoPI(esperar, noI.llamadas, [F.FICHAS_PI.iniciativas.confirmacion], 'iniciativas: la confirmación recibió su texto una vez');
  const siI = contarConfirmaciones(true);
  exactoPI(esperar, F.limpiarFichaPI(i, 'iniciativas', 2, siI), 'borrado', 'iniciativas: confirmar');
  const esperadoI = copiaPI(copiaI);
  esperadoI.iniciativas[2].ficha = nuevaIniciativaPI().ficha;
  exactoPI(esperar, JSON.stringify(i), JSON.stringify(esperadoI), 'iniciativas: solo cambia la ficha de la iniciativa 3');
  exactoPI(esperar, [i.iniciativas[2].descripcion, i.iniciativas[2].rango, i.iniciativas[2].actividades[0].avances[0].porcentaje, i.iniciativaElegida], ['Capacitación', { inicial: '2026-12-28', final: '2027-01-10' }, 40, 2], 'iniciativas: descripción, rango, avance e iniciativaElegida no cambian');
  exactoPI(esperar, siI.llamadas.length, 1, 'iniciativas: una sola confirmación');
  // 7. Bordes.
  const v = estadoGuiaPI();
  const siV = contarConfirmaciones(true);
  exactoPI(esperar, F.limpiarFichaPI(v, 'objetivos', 0, siV), 'borrado', 'una ficha ya vacía también se limpia');
  exactoPI(esperar, siV.llamadas.length, 1, 'una ficha ya vacía pide una confirmación');
  const w = estadoGuiaPI();
  const antesW = JSON.stringify(w);
  [['objetivos', 3], ['objetivos', -1], ['objetivos', 1.5], ['objetivos', '1'], ['objetivos', null], ['objetivos', undefined], ['iniciativas', 3], ['actividades', 0], ['constructor', 0], [undefined, 0]].forEach(([lista, indice]) => {
    exactoPI(esperar, F.limpiarFichaPI(w, lista, indice, sinConfirmar), 'desconocida', 'desconocida: ' + String(lista) + ', ' + String(indice));
  });
  exactoPI(esperar, JSON.stringify(w), antesW, 'lo desconocido no cambia el estado');
  exactoPI(esperar, F.limpiarFichaPI(w, 'objetivos', 0, () => 'sí'), 'cancelado', 'la respuesta "sí" cancela');
  exactoPI(esperar, F.limpiarFichaPI(w, 'objetivos', 0, () => 1), 'cancelado', 'la respuesta 1 cancela');
  exactoPI(esperar, JSON.stringify(w), antesW, 'cancelar no cambia el estado');
  w.objetivos[0].ficha = { definicion: 'x', extra: 'y' };
  exactoPI(esperar, F.limpiarFichaPI(w, 'objetivos', 0, siConfirma), 'borrado', 'una ficha con una clave ajena');
  exactoPI(esperar, [w.objetivos[0].ficha, F.piValido(w)], [nuevoObjetivoPI().ficha, true], 'queda la ficha canónica y piValido sigue en true');
});

prueba('X.23', 'Ficha en pantalla: selector por número, cuerpo con los textos y botón, y la elección normalizada (PI.3, PI.4, PI.12)', (esperar) => {
  const todos = (nodos) => nodos.flatMap((n) => aplanarNodos(n));
  const attr = (nodo, clave) => nodo.atributos[clave];
  const hay = (nodo, clave) => nodo.atributos[clave] !== undefined;
  const opcionesDe = (select) => select.hijos.filter((h) => h.etiqueta === 'option');
  const elegidas = (select) => opcionesDe(select).filter((o) => hay(o, 'selected')).map((o) => attr(o, 'value'));
  // 1. Rótulos.
  const R = cargarFichasPI().rotuloFichaPI;
  exactoPI(esperar, [R('Objetivo', 1, 'Ampliar cobertura'), R('Objetivo', 1, '  Ampliar cobertura  '), R('Iniciativa', 2, ''), R('Iniciativa', 0, '   '), R('Objetivo', 49, 'Último')],
    ['Objetivo 2: Ampliar cobertura', 'Objetivo 2: Ampliar cobertura', 'Iniciativa 3 (sin descripción)', 'Iniciativa 1 (sin descripción)', 'Objetivo 50: Último'], 'rótulos');
  // 2. La elección vigente.
  const F2 = cargarFichasPI();
  const g2 = estadoGuiaPI();
  exactoPI(esperar, F2.fichaVigentePI(g2, 'objetivos'), null, 'sin elección');
  F2.fichaElegidaPI.objetivos = 1;
  exactoPI(esperar, [F2.fichaVigentePI(g2, 'objetivos'), F2.fichaElegidaPI.objetivos], [1, 1], 'elección en 1');
  [3, -1, 1.5, '1', NaN, undefined].forEach((valor) => {
    F2.fichaElegidaPI.objetivos = valor;
    exactoPI(esperar, [F2.fichaVigentePI(g2, 'objetivos'), F2.fichaElegidaPI.objetivos], [null, null], 'elección inválida ' + String(valor));
  });
  F2.fichaElegidaPI.objetivos = 0;
  exactoPI(esperar, F2.fichaVigentePI(F2.estadoVacio().datos.PI, 'objetivos'), null, 'lista vacía');
  F2.fichaElegidaPI.objetivos = 1;
  F2.fichaElegidaPI.iniciativas = 2;
  F2.fichaVigentePI(g2, 'objetivos');
  exactoPI(esperar, F2.fichaElegidaPI.iniciativas, 2, 'consultar objetivos no cambia la elección de iniciativas');
  F2.accionPI(g2, 'quitar', 'iniciativas', siConfirma);
  exactoPI(esperar, F2.fichaVigentePI(g2, 'iniciativas'), null, 'tras quitar la última iniciativa la elección desaparece');
  F2.accionPI(g2, 'agregar', 'iniciativas', sinConfirmar);
  exactoPI(esperar, F2.fichaVigentePI(g2, 'iniciativas'), null, 'tras agregar otra la ficha no reaparece');
  const g2b = estadoGuiaPI();
  F2.fichaElegidaPI.iniciativas = 1;
  F2.accionPI(g2b, 'quitar', 'iniciativas', siConfirma);
  exactoPI(esperar, F2.fichaVigentePI(g2b, 'iniciativas'), 1, 'con la elección en 1 y dos iniciativas todavía existe');
  // 3. Sin ficha elegida.
  const F3 = cargarFichasPI();
  const g3 = estadoGuiaPI();
  [['objetivos', 'Ficha del objetivo', 'Objetivo de la ficha: ', ['Elija un objetivo', 'Objetivo 1: Reducir tiempo de atención', 'Objetivo 2: Ampliar cobertura', 'Objetivo 3: Mejorar clima laboral']],
    ['iniciativas', 'Ficha de la iniciativa', 'Iniciativa de la ficha: ', ['Elija una iniciativa', 'Iniciativa 1: Plan de expansión', 'Iniciativa 2: Portal autoservicio', 'Iniciativa 3: Capacitación']]].forEach(([lista, titulo, etiqueta, textos]) => {
    const grupo = F3.grupoFichaPI(g3, lista);
    exactoPI(esperar, [grupo.etiqueta, grupo.className, attr(grupo, 'data-ficha'), grupo.hijos.length], ['div', 'ficha', lista, 3], lista + ': raíz');
    const [h4, label, cuerpo] = grupo.hijos;
    exactoPI(esperar, [h4.etiqueta, h4.textContent], ['h4', titulo], lista + ': título');
    const select = label.hijos[1];
    exactoPI(esperar, [label.etiqueta, label.hijos[0], select.etiqueta, attr(select, 'data-ficha-lista'), hay(select, 'data-campo')], ['label', etiqueta, 'select', lista, false], lista + ': selector');
    exactoPI(esperar, opcionesDe(select).map((o) => attr(o, 'value')), ['', '0', '1', '2'], lista + ': valores de las opciones');
    exactoPI(esperar, opcionesDe(select).map((o) => o.textContent), textos, lista + ': textos de las opciones');
    exactoPI(esperar, elegidas(select), [''], lista + ': solo la primera opción elegida');
    exactoPI(esperar, [cuerpo.etiqueta, attr(cuerpo, 'data-ficha-cuerpo'), hay(cuerpo, 'hidden'), cuerpo.hijos.length], ['div', lista, true, 0], lista + ': cuerpo oculto y vacío');
    exactoPI(esperar, todos([grupo]).filter((n) => n.etiqueta === 'textarea' || n.etiqueta === 'button').length, 0, lista + ': ninguna textarea ni botón');
  });
  exactoPI(esperar, [F3.grupoFichaPI(F3.estadoVacio().datos.PI, 'objetivos'), F3.grupoFichaPI(F3.estadoVacio().datos.PI, 'iniciativas')], [null, null], 'con listas vacías no hay ficha');
  // 4. PI.3: la ficha del objetivo abierta.
  const F4 = cargarFichasPI();
  const g4 = estadoFichasPI();
  F4.fichaElegidaPI.objetivos = 1;
  const grupo4 = F4.grupoFichaPI(g4, 'objetivos');
  exactoPI(esperar, elegidas(grupo4.hijos[1].hijos[1]), ['1'], 'objetivo: solo la opción 1 elegida');
  const cuerpo4 = grupo4.hijos[2];
  exactoPI(esperar, [hay(cuerpo4, 'hidden'), cuerpo4.hijos.length], [false, 5], 'objetivo: cuerpo visible con cinco hijos');
  const [rotulo4, ...resto4] = cuerpo4.hijos;
  exactoPI(esperar, [rotulo4.etiqueta, rotulo4.className, attr(rotulo4, 'data-ficha-rotulo'), rotulo4.textContent], ['p', 'ficha-rotulo', 'objetivos', 'Objetivo 2: Ampliar cobertura'], 'objetivo: rótulo');
  const etiquetasObj = ['Definición del objetivo (aclarar el objetivo buscado): ¿qué quiero realmente conseguir?', 'Conceptualizar la medición: ¿qué necesito asegurar?', 'Responsable(s) del objetivo'];
  const clavesObj = ['definicion', 'medicion', 'responsables'];
  const textosObj = ['Llegar a 12 distritos nuevos en 2027', 'Cantidad de distritos con servicio activo', 'Gerencia de Operaciones'];
  clavesObj.forEach((clave, k) => {
    const label = resto4[k];
    exactoPI(esperar, [label.etiqueta, label.className, label.hijos.length], ['label', 'ficha-campo', 2], 'objetivo: label ' + clave);
    const [span, area] = label.hijos;
    exactoPI(esperar, [span.etiqueta, span.className, span.textContent], ['span', 'ficha-etiqueta', etiquetasObj[k]], 'objetivo: etiqueta ' + clave);
    exactoPI(esperar, [area.etiqueta, attr(area, 'rows'), attr(area, 'data-campo'), area.textContent, hay(area, 'value'), hay(area, 'disabled'), area.disabled === true], ['textarea', '3', 'objetivos.1.ficha.' + clave, textosObj[k], false, false, false], 'objetivo: textarea ' + clave);
  });
  const boton4 = resto4[3];
  exactoPI(esperar, [boton4.etiqueta, attr(boton4, 'type'), attr(boton4, 'data-accion'), attr(boton4, 'data-lista'), boton4.textContent], ['button', 'button', 'limpiarFicha', 'objetivos', 'Limpiar Datos'], 'objetivo: botón');
  F4.fichaElegidaPI.objetivos = 0;
  exactoPI(esperar, F4.grupoFichaPI(g4, 'objetivos').hijos[2].hijos.slice(1, 4).map((l) => l.hijos[1].textContent), ['', '', ''], 'ficha en blanco: textareas vacías');
  F4.fichaElegidaPI.objetivos = 1;
  const dosLineas = 'Primera línea\nSegunda línea con "comillas" y d\'apóstrofe';
  g4.objetivos[1].ficha.definicion = dosLineas;
  esperar(F4.grupoFichaPI(g4, 'objetivos').hijos[2].hijos[1].hijos[1].textContent === dosLineas, 'la textarea debía traer exactamente el texto de dos líneas');
  // 5. PI.4: la ficha de la iniciativa abierta.
  const F5 = cargarFichasPI();
  const g5 = estadoFichasPI();
  F5.fichaElegidaPI.iniciativas = 2;
  const cuerpo5 = F5.grupoFichaPI(g5, 'iniciativas').hijos[2];
  exactoPI(esperar, cuerpo5.hijos.length, 8, 'iniciativa: cuerpo con ocho hijos');
  exactoPI(esperar, cuerpo5.hijos[0].textContent, 'Iniciativa 3: Capacitación', 'iniciativa: rótulo');
  const etiquetasIni = ['¿Por qué se va a hacer?', '¿Dónde se va a hacer?', '¿Cuándo se va a hacer?', '¿Quién lo va a hacer?', '¿Cómo se va a hacer?', '¿Cuánto va a costar?'];
  const clavesIni = ['porQue', 'donde', 'cuando', 'quien', 'como', 'costo'];
  const textosIni = ['Falta de personal capacitado', 'Sede Lima', 'Primer trimestre de 2027', 'Recursos Humanos', 'Talleres presenciales', '12000 soles'];
  clavesIni.forEach((clave, k) => {
    const label = cuerpo5.hijos[1 + k];
    exactoPI(esperar, [label.className, label.hijos[0].textContent, attr(label.hijos[1], 'data-campo'), label.hijos[1].textContent], ['ficha-campo', etiquetasIni[k], 'iniciativas.2.ficha.' + clave, textosIni[k]], 'iniciativa: ' + clave);
  });
  exactoPI(esperar, [attr(cuerpo5.hijos[7], 'data-accion'), attr(cuerpo5.hijos[7], 'data-lista')], ['limpiarFicha', 'iniciativas'], 'iniciativa: botón');
  exactoPI(esperar, F5.nodosCuerpoFichaPI(g5, 'objetivos', null), [], 'sin índice, el cuerpo es una lista vacía');
  // 6. Descripciones repetidas: el value es el índice, nunca la descripción.
  const F6 = cargarFichasPI();
  const g6 = estadoFichasPI();
  g6.iniciativas[1].descripcion = 'Capacitación';
  const grupo6 = F6.grupoFichaPI(g6, 'iniciativas');
  exactoPI(esperar, opcionesDe(grupo6.hijos[1].hijos[1]).map((o) => [attr(o, 'value'), o.textContent]), [['', 'Elija una iniciativa'], ['0', 'Iniciativa 1: Plan de expansión'], ['1', 'Iniciativa 2: Capacitación'], ['2', 'Iniciativa 3: Capacitación']], 'repetidas: opciones');
  F6.fichaElegidaPI.iniciativas = 1;
  const areas1 = F6.grupoFichaPI(g6, 'iniciativas').hijos[2].hijos.slice(1, 7).map((l) => l.hijos[1]);
  exactoPI(esperar, [areas1.map((a) => attr(a, 'data-campo')), areas1.map((a) => a.textContent)], [clavesIni.map((c) => 'iniciativas.1.ficha.' + c), ['', '', '', '', '', '']], 'repetidas: elección 1');
  F6.fichaElegidaPI.iniciativas = 2;
  const areas2 = F6.grupoFichaPI(g6, 'iniciativas').hijos[2].hijos.slice(1, 7).map((l) => l.hijos[1]);
  exactoPI(esperar, [areas2.map((a) => attr(a, 'data-campo')), areas2.map((a) => a.textContent)], [clavesIni.map((c) => 'iniciativas.2.ficha.' + c), textosIni], 'repetidas: elección 2');
  // 7. Lo que no cuenta se puede elegir.
  const F7 = cargarFichasPI();
  const g7 = estadoFichasPI();
  g7.objetivos[0].descripcion = '   ';
  F7.fichaElegidaPI.objetivos = 0;
  const grupo7 = F7.grupoFichaPI(g7, 'objetivos');
  exactoPI(esperar, [opcionesDe(grupo7.hijos[1].hijos[1])[1].textContent, grupo7.hijos[2].hijos[0].textContent], ['Objetivo 1 (sin descripción)', 'Objetivo 1 (sin descripción)'], 'sin descripción: opción y rótulo');
  const areas7 = todos([grupo7]).filter((n) => n.etiqueta === 'textarea');
  exactoPI(esperar, [areas7.length, areas7.every((a) => !hay(a, 'disabled') && a.disabled !== true)], [3, true], 'sin descripción: tres textarea habilitadas');
  // 8. Elección fuera de rango.
  const F8 = cargarFichasPI();
  F8.fichaElegidaPI.objetivos = 7;
  const grupo8 = F8.grupoFichaPI(estadoGuiaPI(), 'objetivos');
  exactoPI(esperar, [elegidas(grupo8.hijos[1].hijos[1]), hay(grupo8.hijos[2], 'hidden'), grupo8.hijos[2].hijos.length, F8.fichaElegidaPI.objetivos], [[''], true, 0, null], 'elección fuera de rango');
  // 9. Integración en formularioCasa.
  const F9 = cargarFichasPI();
  const nodos9 = F9.formularioCasa(estadoGuiaPI());
  exactoPI(esperar, nodos9.length, 6, 'formularioCasa devuelve seis nodos');
  [[1, 'objetivos'], [2, 'iniciativas']].forEach(([posicion, lista]) => {
    const hijos = nodos9[posicion].hijos;
    exactoPI(esperar, [attr(hijos[hijos.length - 2], 'data-mensaje'), attr(hijos[hijos.length - 1], 'data-ficha')], [lista, lista], 'el grupo de ' + lista + ' termina con su mensaje y su ficha');
  });
  exactoPI(esperar, [3, 4].map((p) => todos([nodos9[p]]).filter((n) => hay(n, 'data-ficha')).length), [0, 0], 'la escala y la cuadrícula no traen fichas');
  exactoPI(esperar, todos(F9.formularioCasa(F9.estadoVacio().datos.PI)).filter((n) => hay(n, 'data-ficha')).length, 0, 'sin datos no hay fichas');
  const mala9 = estadoGuiaPI();
  mala9.objetivos[1].importancia = 'mucha';
  exactoPI(esperar, todos(F9.formularioCasa(mala9)).filter((n) => hay(n, 'data-ficha')).map((n) => attr(n, 'data-ficha')), ['objetivos', 'iniciativas'], 'con una Casa inválida las fichas siguen');
  const grande = F9.estadoVacio().datos.PI;
  for (let n = 1; n <= 50; n++) {
    grande.objetivos.push(Object.assign(nuevoObjetivoPI(), { descripcion: 'Objetivo ' + n, importancia: 1 }));
    grande.iniciativas.push(Object.assign(nuevaIniciativaPI(), { descripcion: 'Iniciativa ' + n }));
  }
  grande.valoraciones = grande.objetivos.map(() => grande.iniciativas.map(() => null));
  const selectoresFicha = todos(F9.formularioCasa(grande)).filter((n) => n.etiqueta === 'select' && hay(n, 'data-ficha-lista'));
  exactoPI(esperar, selectoresFicha.map((s) => opcionesDe(s).length), [51, 51], 'con 50 renglones, 51 opciones por selector');
  // 10. Una lista que se vacía no deja su elección guardada: un renglón agregado después no reabre la ficha.
  ['objetivos', 'iniciativas'].forEach((lista) => {
    const F10 = cargarFichasPI();
    const pi10 = F10.estadoVacio().datos.PI;
    F10.accionPI(pi10, 'agregar', lista, sinConfirmar);
    F10.fichaElegidaPI[lista] = 0;
    const abierta = F10.grupoFichaPI(pi10, lista);
    exactoPI(esperar, [elegidas(abierta.hijos[1].hijos[1]), hay(abierta.hijos[2], 'hidden')], [['0'], false], lista + ': con un solo renglón la ficha 0 se abre');
    F10.accionPI(pi10, 'quitar', lista, siConfirma);
    exactoPI(esperar, F10.grupoFichaPI(pi10, lista), null, lista + ': con la lista vacía no hay ficha');
    exactoPI(esperar, F10.fichaElegidaPI[lista], null, lista + ': al vaciarse la lista la elección vuelve a null, sin consultar fichaVigentePI');
    F10.accionPI(pi10, 'agregar', lista, sinConfirmar);
    const nueva = F10.grupoFichaPI(pi10, lista);
    exactoPI(esperar, [elegidas(nueva.hijos[1].hijos[1]), hay(nueva.hijos[2], 'hidden'), nueva.hijos[2].hijos.length], [[''], true, 0], lista + ': la ficha no reaparece al agregar otro renglón');
  });
});

prueba('X.24', 'Las fichas en el código: cableado, la escritura no recalcula la Casa y las acciones de ficha no redibujan el formulario', (esperar) => {
  const guion = scriptPorId('app');
  const cuenta = (parte) => guion.split(parte).length - 1;
  exactoPI(esperar, cuenta('confirm('), 1, 'confirm( aparece una sola vez');
  const posicion = guion.indexOf('confirm(');
  esperar(guion.indexOf('function confirmarAccion(') < posicion && posicion < guion.indexOf('function accionPI('), 'esa aparición debía estar dentro de confirmarAccion');
  [
    'const fichaElegidaPI = { objetivos: null, iniciativas: null };',
    "if (evento.type === 'change' && objetivo.dataset.fichaLista) {",
    'elegirFichaPI(objetivo.dataset.fichaLista, objetivo.value);',
    "if (!campo.includes('.ficha.')) actualizarMatriz(matriz);",
    "if (matriz === 'PI') sincronizarFichasPI();",
    "case 'limpiarFicha':",
    'ejecutarLimpiarFichaPI(boton.dataset.lista);',
    "el('textarea'"
  ].forEach((linea) => exactoPI(esperar, cuenta(linea), 1, 'aparece una vez: ' + linea));
  // El bloque PI de la rama input y change: una sola llamada a actualizarMatriz, protegida, y ninguna a renderFormulario.
  const inicioBloque = guion.indexOf("if (campo.startsWith('escala.') && evento.type === 'input') return;");
  const bloque = guion.slice(inicioBloque, guion.indexOf('// En AE una marca sin definir'));
  exactoPI(esperar, [bloque.split('actualizarMatriz(').length - 1, bloque.split('renderFormulario(').length - 1], [1, 0], 'bloque PI de la rama input y change');
  // Los cuerpos de las funciones de pantalla de las fichas: desde su declaración hasta la siguiente función o constante de primer nivel.
  const cuerpoDe = (nombre) => {
    const resto = guion.slice(guion.indexOf('function ' + nombre + '(') + 10);
    return resto.slice(0, resto.search(/\n    (function |const )/));
  };
  const elegir = cuerpoDe('elegirFichaPI');
  const limpiar = cuerpoDe('ejecutarLimpiarFichaPI');
  const sincronizar = cuerpoDe('sincronizarFichasPI');
  [['elegirFichaPI', elegir], ['ejecutarLimpiarFichaPI', limpiar], ['sincronizarFichasPI', sincronizar]].forEach(([nombre, cuerpo]) => {
    esperar(!cuerpo.includes('renderFormulario('), nombre + ' no debía redibujar el formulario');
  });
  [['elegirFichaPI', elegir], ['ejecutarLimpiarFichaPI', limpiar]].forEach(([nombre, cuerpo]) => {
    esperar(cuerpo.includes('limpiarMensajesPI();') && cuerpo.includes('fichaVigentePI(estado.datos.PI, lista)'), nombre + ' debía limpiar los mensajes y consultar la elección vigente');
    esperar(!cuerpo.includes('actualizarMatriz('), nombre + ' no debía recalcular la Casa');
  });
  esperar(elegir.includes('replaceChildren(') && !elegir.includes('guardarEstado(estado)'), 'elegirFichaPI reemplaza el cuerpo y no guarda');
  esperar(limpiar.includes('confirmarAccion') && limpiar.includes('guardarEstado(estado);') && limpiar.includes('.focus()'), 'ejecutarLimpiarFichaPI confirma, guarda y devuelve el foco');
  esperar(!sincronizar.includes('replaceChildren('), 'sincronizarFichasPI no debía crear ni quitar nodos');
  // El CSS de las fichas.
  const css = html.slice(html.indexOf('<style>'), html.indexOf('</style>'));
  [
    '/* Priorización de Iniciativas (PI): las fichas */',
    '.ficha { margin-top: 0.75rem; padding: 0.5rem 0.75rem; border: 1px solid #d9e0e7; border-radius: 4px; background: #fafbfc; }',
    '.ficha h4 { margin: 0 0 0.4rem; font-size: 0.95rem; }',
    '.ficha-rotulo { margin: 0.5rem 0; font-weight: 600; }',
    '.ficha-campo { display: block; margin: 0.6rem 0; }',
    '.ficha-etiqueta { display: block; margin-bottom: 0.15rem; }',
    '.ficha textarea { display: block; width: 100%; max-width: 40rem; font: inherit; padding: 0.3rem 0.4rem; border: 1px solid #9aa5b1; border-radius: 3px; resize: vertical; }'
  ].forEach((regla) => esperar(css.includes(regla), 'el CSS debía incluir: ' + regla));
  exactoPI(esperar, cuenta('Las fichas, el cronograma y el seguimiento llegan en commits posteriores'), 0, 'el comentario desactualizado ya no existe');
});

prueba('X.25', 'Refuerzo: la evaluación de la Casa respeta la escala y las importancias del estado (PI.7, PI.8)', (esperar) => {
  const g = estadoGuiaPI();
  const evaluar = (nombre) => {
    const e = interfazPI.evaluarCasaPI(g);
    exactoPI(esperar, e.estado, 'ok', nombre + ': estado de la evaluación');
    return e.resultado;
  };
  // PI.8: la escala, ahora a través de la evaluación de la Casa y no del Motor.
  interfazPI.escribirCampoPI(g, 'escala.fuerte', '10');
  comprobarCasa(esperar, evaluar('Fuerte 10'), { estado: 'completa', e4: 10, pesos: [50, 30, 20], f108: 12.40, fila108: [3.00, 5.90, 3.50], fila109: [24.19, 47.58, 28.23], fila110: [10, 10, 10], bruta: [30, 59, 35], posicion: [3, 1, 2], orden: [2, 3, 1] }, 'Fuerte 10');
  interfazPI.escribirCampoPI(g, 'escala.fuerte', '9');
  interfazPI.escribirCampoPI(g, 'escala.debil', '9');
  comprobarCasa(esperar, evaluar('Fuerte 9 y Débil 9'), { estado: 'completa', e4: 10, pesos: [50, 30, 20], f108: 16.20, fila108: [2.70, 7.20, 6.30], fila109: [16.67, 44.44, 38.89], fila110: [9, 9, 9], bruta: [27, 72, 63], posicion: [3, 1, 2], orden: [2, 3, 1] }, 'Fuerte 9 y Débil 9');
  interfazPI.escribirCampoPI(g, 'escala.debil', '0');
  comprobarCasa(esperar, evaluar('Débil 0'), { estado: 'completa', e4: 10, pesos: [50, 30, 20], f108: 9.00, fila108: [2.70, 4.50, 1.80], fila109: [30, 50, 20], fila110: [9, 9, 9], bruta: [27, 45, 18], posicion: [2, 1, 3], orden: [2, 1, 3] }, 'Débil 0');
  // PI.7: las importancias, con la escala restaurada.
  interfazPI.escribirCampoPI(g, 'escala.debil', '3');
  interfazPI.escribirCampoPI(g, 'objetivos.0.importancia', '1');
  comprobarCasa(esperar, evaluar('importancia 1'), { estado: 'completa', e4: 6, pesos: [16.67, 50, 33.33], f108: 11.00, fila108: [4.50, 3.00, 3.50], fila109: [40.91, 27.27, 31.82], fila110: [9, 9, 9], bruta: [27, 18, 21], posicion: [1, 3, 2], orden: [1, 3, 2] }, 'importancia 1');
  interfazPI.escribirCampoPI(g, 'objetivos.0.importancia', '2.5');
  comprobarCasa(esperar, evaluar('importancia 2.5'), { estado: 'completa', e4: 7.5, pesos: [33.33, 40, 26.67], f108: 11.20, fila108: [3.60, 4.20, 3.40], fila109: [32.14, 37.50, 30.36], fila110: [9, 9, 9], bruta: [27, 31.5, 25.5], posicion: [2, 1, 3], orden: [2, 1, 3] }, 'importancia 2.5');
  interfazPI.escribirCampoPI(g, 'objetivos.0.importancia', '5');
  comprobarCasa(esperar, evaluar('importancia 5'), ESPERADO_GUIA, 'importancia 5 otra vez');
});

// ---------------------------------------------------------------------------
// Commit 6 de la Construction II del Módulo 4: el dibujo del cronograma (X.26 a X.28). Los valores esperados se calcularon a mano con las
// constantes de la especificación (columna de 28, fila de 22, rótulos de 140, cabecera de 110, ancho mínimo de 440), no con el código.
// ---------------------------------------------------------------------------

function cargarCronogramaPI() {
  const consultas = [];
  const contenedor = nodoSimulado('div');
  const contexto = vm.createContext({ console });
  const interfaz = vm.runInContext(scriptPorId('app') + '\n;({ MotorGraficos, MESES_CORTOS_PI, aFechaPantallaPI });', contexto);
  // document se asigna después de cargar el script: así la rutina de arranque no se ejecuta.
  contexto.document = {
    createElementNS: (espacio, etiqueta) => nodoSimulado(etiqueta),
    createElement: nodoSimulado,
    querySelector: (selector) => { consultas.push(selector); return contenedor; }
  };
  return { contenedor, consultas, MotorGraficos: interfaz.MotorGraficos, MESES_CORTOS_PI: interfaz.MESES_CORTOS_PI, aFechaPantallaPI: interfaz.aFechaPantallaPI };
}
const RANGO_PI16 = { inicial: '2026-12-28', final: '2027-01-10' };
const actividadesPI18 = () => [
  { descripcion: 'Diseño', responsable: 'Ana', inicio: '2026-12-28', duracion: 3, avances: [] },
  { descripcion: 'Desarrollo', responsable: 'Luis', inicio: '2026-12-31', duracion: 5, avances: [] },
  { descripcion: 'Pruebas', responsable: 'Rosa', inicio: '2027-01-08', duracion: 6, avances: [] }
];
function dibujoCronogramaPI(C, rango, actividades) {
  C.MotorGraficos.dibujarCronograma(app.MotorCalculo.calcularCronograma(rango, actividades));
  const raiz = C.contenedor.hijos[0];
  const orden = raiz === undefined ? [] : aplanarNodos(raiz);
  const clase = (n) => n.atributos.class;
  const num = (n, clave) => Number(n.atributos[clave]);
  const rects = orden.filter((n) => n.etiqueta === 'rect');
  const cuadro = (n) => [num(n, 'x'), num(n, 'y'), num(n, 'width'), num(n, 'height')];
  return {
    raiz,
    orden,
    celdas: rects.filter((n) => clase(n) === 'g-celda').map(cuadro),
    barras: rects.filter((n) => clase(n) === 'g-barra-cronograma').map((n) => cuadro(n).concat([n.hijos.find((h) => h.etiqueta === 'title').hijos[0]])),
    resaltados: rects.filter((n) => clase(n) === 'g-resaltado').map(cuadro),
    lineas: orden.filter((n) => n.etiqueta === 'line').map((n) => [clase(n), num(n, 'x1'), num(n, 'y1'), num(n, 'x2'), num(n, 'y2')]),
    textos: orden.filter((n) => n.etiqueta === 'text').map((n) => ({ x: num(n, 'x'), y: num(n, 'y'), texto: n.hijos[0], clase: clase(n), ancla: n.atributos['text-anchor'] }))
  };
}
const porYX = (a, b) => a[1] - b[1] || a[0] - b[0];
const textoPI = (x, y, texto, clase, ancla) => ({ x, y, texto, clase: clase || 'g-texto', ancla });
const textosPorYX = (d) => d.textos.slice().sort((p, q) => p.y - q.y || p.x - q.x);

prueba('X.26', 'Cronograma: estructura del SVG con 14 columnas, encabezados, domingos, barras y resumen (PI.16, PI.18)', (esperar) => {
  const C = cargarCronogramaPI();
  const d = dibujoCronogramaPI(C, RANGO_PI16, actividadesPI18());
  // 1. Contenedor y raíz.
  exactoPI(esperar, [C.contenedor.hijos.length, C.consultas], [1, ['#matriz-pi .grafico']], 'un solo hijo y el contenedor de PI');
  exactoPI(esperar, d.raiz.etiqueta, 'svg', 'la raíz es un svg');
  exactoPI(esperar, ['width', 'height', 'viewBox', 'class', 'role', 'aria-label'].map((a) => d.raiz.atributos[a]),
    ['532', '176', '0 0 532 176', 'cronograma', 'img', 'Cronograma de la iniciativa: 14 días y 3 actividades'], 'atributos de la raíz');
  // 2. Celdas.
  const XS = [140, 168, 196, 224, 252, 280, 308, 336, 364, 392, 420, 448, 476, 504];
  const celdas = [[0, 22, 140, 88], [140, 22, 112, 22], [252, 22, 280, 22], [140, 44, 112, 22], [252, 44, 280, 22]]
    .concat(XS.map((x) => [x, 66, 28, 22]), XS.map((x) => [x, 88, 28, 22]));
  exactoPI(esperar, d.celdas.length, 33, 'cantidad de celdas');
  exactoPI(esperar, d.celdas.slice().sort(porYX), celdas, 'celdas');
  // 3. Textos.
  const DIAS = ['LU', 'MA', 'MI', 'JU', 'VI', 'SA', 'DO', 'LU', 'MA', 'MI', 'JU', 'VI', 'SA', 'DO'];
  const NUMEROS = ['28', '29', '30', '31', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];
  const domingo = (k) => (k === 6 || k === 13 ? 'g-texto g-domingo' : 'g-texto');
  const textos = [
    textoPI(6, 15, 'Inicio más temprano:'), textoPI(144, 15, '28/12/2026'), textoPI(240, 15, 'Fin más tardío:'), textoPI(350, 15, '13/01/2027'),
    textoPI(142, 37, '2026'), textoPI(254, 37, '2027'),
    textoPI(142, 59, 'Dic'), textoPI(254, 59, 'Ene')
  ].concat(
    XS.map((x, k) => textoPI(x + 14, 81, DIAS[k], domingo(k), 'middle')),
    XS.map((x, k) => textoPI(x + 14, 103, NUMEROS[k], domingo(k), 'middle')),
    [textoPI(6, 125, 'Actividad 1'), textoPI(6, 147, 'Actividad 2'), textoPI(6, 169, 'Actividad 3')]
  );
  exactoPI(esperar, d.textos.length, 39, 'cantidad de textos');
  exactoPI(esperar, textosPorYX(d), textos, 'textos');
  // 4. Barras, en orden.
  exactoPI(esperar, d.barras, [
    [140, 113, 84, 16, 'Actividad 1: termina el 30/12/2026'],
    [224, 135, 140, 16, 'Actividad 2: termina el 04/01/2027'],
    [448, 157, 84, 16, 'Actividad 3: termina el 13/01/2027']
  ], 'barras');
  // 5. Resaltados.
  exactoPI(esperar, d.resaltados, [[346, 3, 76, 17]], 'solo se resalta el fin más tardío');
  // 6. Líneas.
  const verticales = Array.from({ length: 15 }, (_, k) => ['g-rejilla', 140 + 28 * k, 110, 140 + 28 * k, 176]);
  const horizontales = Array.from({ length: 4 }, (_, i) => ['g-rejilla', 0, 110 + 22 * i, 532, 110 + 22 * i]);
  exactoPI(esperar, d.lineas.length, 19, 'cantidad de líneas');
  exactoPI(esperar, d.lineas, verticales.concat(horizontales), 'líneas de la rejilla, verticales y después horizontales');
  // 7. Orden entre nodos.
  const posicionLineas = d.orden.map((n, i) => (n.etiqueta === 'line' ? i : -1)).filter((i) => i >= 0);
  const primeraBarra = d.orden.findIndex((n) => n.atributos.class === 'g-barra-cronograma');
  esperar(Math.max(...posicionLineas) < primeraBarra, 'la rejilla debía dibujarse antes de la primera barra');
  const amarillo = d.orden.findIndex((n) => n.atributos.class === 'g-resaltado');
  const fecha = d.orden.findIndex((n) => n.etiqueta === 'text' && n.hijos[0] === '13/01/2027');
  esperar(amarillo >= 0 && amarillo < fecha, 'el rectángulo amarillo debía ir antes del texto de su fecha');
  // 8. Dibujar otra vez.
  dibujoCronogramaPI(C, RANGO_PI16, actividadesPI18());
  exactoPI(esperar, C.contenedor.hijos.length, 1, 'dibujar de nuevo deja un solo hijo');
});

prueba('X.27', 'Cronograma: barras recortadas, resumen, 365 columnas con 50 actividades, actividades con error y rango no válido (PI.19, PI.20, PI.26, PI.17)', (esperar) => {
  const fechasResumen = (d) => d.textos.filter((t) => t.y === 15 && /\d{4}$/.test(t.texto)).sort((p, q) => p.x - q.x).map((t) => t.texto);
  const rotulosFilas = (d) => d.textos.filter((t) => t.x === 6 && t.y > 110).sort((p, q) => p.y - q.y).map((t) => [t.texto, t.clase]);
  const indice = (d, pred) => d.orden.findIndex(pred);
  // 1. PI.19, actividad 4.
  const a4 = actividadesPI18().concat([{ descripcion: 'Planeación', responsable: 'Eva', inicio: '2026-12-26', duracion: 4, avances: [] }]);
  const d1 = dibujoCronogramaPI(cargarCronogramaPI(), RANGO_PI16, a4);
  exactoPI(esperar, d1.barras[3], [140, 179, 56, 16, 'Actividad 4: termina el 29/12/2026'], 'la cuarta barra queda recortada a las columnas 1 y 2');
  exactoPI(esperar, [d1.barras.length, d1.raiz.atributos.height], [4, '198'], 'cuatro barras y alto 198');
  exactoPI(esperar, d1.resaltados, [[140, 3, 76, 17], [346, 3, 76, 17]], 'los dos resaltados');
  exactoPI(esperar, fechasResumen(d1), ['26/12/2026', '13/01/2027'], 'fechas del resumen');
  [[140, 144], [346, 350]].forEach(([xr, xt]) => {
    const ir = indice(d1, (n) => n.atributos.class === 'g-resaltado' && n.atributos.x === String(xr));
    const it = indice(d1, (n) => n.etiqueta === 'text' && n.atributos.y === '15' && n.atributos.x === String(xt));
    esperar(ir >= 0 && ir < it, 'el amarillo de x ' + xr + ' debía ir antes del texto de x ' + xt);
  });
  // 2. Solo se resalta lo que difiere del rango.
  const d2a = dibujoCronogramaPI(cargarCronogramaPI(), RANGO_PI16, [{ descripcion: 'Todo', responsable: '', inicio: '2026-12-28', duracion: 14, avances: [] }]);
  exactoPI(esperar, [d2a.resaltados, fechasResumen(d2a)], [[], ['28/12/2026', '10/01/2027']], 'una actividad que cubre todo el rango no resalta nada');
  const d2b = dibujoCronogramaPI(cargarCronogramaPI(), RANGO_PI16, [{ descripcion: 'Final', responsable: '', inicio: '2027-01-08', duracion: 3, avances: [] }]);
  exactoPI(esperar, [d2b.resaltados, fechasResumen(d2b)], [[[140, 3, 76, 17]], ['08/01/2027', '10/01/2027']], 'una actividad al final del rango resalta solo el inicio');
  // 3. PI.19, cambio de rango.
  const d3 = dibujoCronogramaPI(cargarCronogramaPI(), { inicial: '2027-01-04', final: '2027-01-17' }, actividadesPI18());
  exactoPI(esperar, d3.barras, [[140, 135, 28, 16, 'Actividad 2: termina el 04/01/2027'], [252, 157, 168, 16, 'Actividad 3: termina el 13/01/2027']], 'barras con el rango cambiado');
  exactoPI(esperar, rotulosFilas(d3), [['Actividad 1', 'g-texto'], ['Actividad 2', 'g-texto'], ['Actividad 3', 'g-texto']], 'los tres rótulos, sin error');
  exactoPI(esperar, [d3.resaltados, fechasResumen(d3)], [[[140, 3, 76, 17], [346, 3, 76, 17]], ['28/12/2026', '13/01/2027']], 'resaltados y fechas con el rango cambiado');
  // 4. PI.20, 365 columnas y 50 actividades.
  const grandes = [];
  for (let n = 1; n <= 49; n++) grandes.push({ descripcion: 'Actividad ' + n, responsable: '', inicio: '2027-01-01', duracion: 1, avances: [] });
  grandes.push({ descripcion: 'Actividad 50', responsable: '', inicio: '2027-03-15', duracion: 10, avances: [] });
  const d4 = dibujoCronogramaPI(cargarCronogramaPI(), { inicial: '2027-01-01', final: '2027-12-31' }, grandes);
  exactoPI(esperar, ['width', 'height', 'viewBox'].map((a) => d4.raiz.atributos[a]), ['10360', '1210', '0 0 10360 1210'], 'tamaño con 365 columnas y 50 actividades');
  exactoPI(esperar, d4.barras.length, 50, 'cincuenta barras');
  exactoPI(esperar, [d4.barras[0], d4.barras[49]], [[140, 113, 28, 16, 'Actividad 1: termina el 01/01/2027'], [2184, 1191, 280, 16, 'Actividad 50: termina el 24/03/2027']], 'primera y última barra');
  exactoPI(esperar, [d4.resaltados, fechasResumen(d4)], [[[346, 3, 76, 17]], ['01/01/2027', '24/03/2027']], 'resaltado y fechas');
  exactoPI(esperar, [d4.celdas.length, d4.lineas.length], [744, 417], 'cantidad de celdas y de líneas');
  const celdasAnio = d4.celdas.filter((c) => c[1] === 22 && c[0] >= 140);
  exactoPI(esperar, celdasAnio, [[140, 22, 10220, 22]], 'un solo tramo de año');
  const DIAS_MES = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const NOMBRES_MES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  let acumulado = 0;
  const tramosMes = DIAS_MES.map((dias) => { const tramo = [140 + 28 * acumulado, 44, 28 * dias, 22]; acumulado += dias; return tramo; });
  exactoPI(esperar, d4.celdas.filter((c) => c[1] === 44 && c[0] >= 140), tramosMes, 'doce tramos de mes sin hueco');
  exactoPI(esperar, d4.textos.filter((t) => t.y === 59).sort((p, q) => p.x - q.x).map((t) => t.texto), NOMBRES_MES, 'nombres de los doce meses');
  exactoPI(esperar, d4.textos.filter((t) => t.clase === 'g-texto g-domingo').length, 104, 'cincuenta y dos domingos con dos textos cada uno');
  // 5. PI.20, sin actividades.
  const d5 = dibujoCronogramaPI(cargarCronogramaPI(), { inicial: '2027-01-01', final: '2027-12-31' }, []);
  exactoPI(esperar, [d5.raiz.atributos.width, d5.raiz.atributos.height], ['10360', '110'], 'tamaño sin actividades');
  exactoPI(esperar, d5.textos.filter((t) => t.y === 15), [textoPI(6, 15, 'Sin actividades con fechas.')], 'el aviso del resumen');
  exactoPI(esperar, [d5.resaltados.length, d5.barras.length], [0, 0], 'sin resaltados ni barras');
  // 6. PI.26, caso (e): duración no numérica.
  const a6 = actividadesPI18();
  a6[0].duracion = 'dos';
  const d6 = dibujoCronogramaPI(cargarCronogramaPI(), RANGO_PI16, a6);
  exactoPI(esperar, rotulosFilas(d6), [['Actividad 1 (error)', 'g-texto g-texto-error'], ['Actividad 2', 'g-texto'], ['Actividad 3', 'g-texto']], 'rótulos con la actividad inválida');
  exactoPI(esperar, d6.barras.map((b) => b[4]), ['Actividad 2: termina el 04/01/2027', 'Actividad 3: termina el 13/01/2027'], 'solo dos barras');
  exactoPI(esperar, [d6.resaltados, fechasResumen(d6)], [[[140, 3, 76, 17], [346, 3, 76, 17]], ['31/12/2026', '13/01/2027']], 'el resumen ignora la actividad inválida');
  // 7. Actividad incompleta.
  const a7 = actividadesPI18();
  a7[2].duracion = '';
  const d7 = dibujoCronogramaPI(cargarCronogramaPI(), RANGO_PI16, a7);
  exactoPI(esperar, rotulosFilas(d7), [['Actividad 1', 'g-texto'], ['Actividad 2', 'g-texto'], ['Actividad 3', 'g-texto']], 'la incompleta no lleva error');
  exactoPI(esperar, d7.barras.length, 2, 'dos barras');
  // 8. PI.17, rango no válido.
  const C8 = cargarCronogramaPI();
  dibujoCronogramaPI(C8, RANGO_PI16, actividadesPI18());
  exactoPI(esperar, C8.contenedor.hijos.length, 1, 'el rango válido dibuja');
  [
    { inicial: '', final: '' },
    { inicial: '2027-01-01', final: '' },
    { inicial: '2027-02-30', final: '2027-01-10' },
    { inicial: '2026-12-28', final: 'mañana' },
    { inicial: '2027-01-10', final: '2027-01-05' },
    { inicial: '2027-01-01', final: '2028-01-01' }
  ].forEach((rango) => {
    dibujoCronogramaPI(C8, RANGO_PI16, actividadesPI18());
    exactoPI(esperar, C8.contenedor.hijos.length, 1, 'antes de ' + JSON.stringify(rango) + ' hay un dibujo');
    dibujoCronogramaPI(C8, rango, actividadesPI18());
    exactoPI(esperar, C8.contenedor.hijos.length, 0, 'el rango ' + JSON.stringify(rango) + ' deja el contenedor vacío');
  });
});

prueba('X.28', 'Cronograma: tramos de año y de mes en los bordes, cambio de hora, fechas en pantalla y el código sin Date y con una sola llamada al dibujo (PI.16)', (esperar) => {
  const C = cargarCronogramaPI();
  const textosEn = (d, y) => d.textos.filter((t) => t.y === y).sort((p, q) => p.x - q.x).map((t) => t.x + ':' + t.texto + ':' + t.clase).join(' ');
  const tramosCabecera = (d) => d.celdas.filter((c) => c[0] >= 140 && (c[1] === 22 || c[1] === 44)).sort(porYX);
  const solo = (inicial, final) => dibujoCronogramaPI(cargarCronogramaPI(), { inicial, final }, []);
  // 1. Una sola columna, un domingo.
  const d1 = solo('2027-01-03', '2027-01-03');
  exactoPI(esperar, d1.raiz.atributos.width, '440', 'ancho mínimo');
  exactoPI(esperar, [textosEn(d1, 37), textosEn(d1, 59), textosEn(d1, 81), textosEn(d1, 103)],
    ['142:27:g-texto', '142:Ene:g-texto', '154:DO:g-texto g-domingo', '154:3:g-texto g-domingo'], 'una columna: año de dos cifras y domingo');
  exactoPI(esperar, d1.lineas, [['g-rejilla', 140, 110, 140, 110], ['g-rejilla', 168, 110, 168, 110], ['g-rejilla', 0, 110, 168, 110]], 'sin actividades: la rejilla del cuerpo mide el ancho de las columnas y no el del svg');
  // 2. Cambio de año con una columna en cada año.
  const d2 = solo('2026-12-31', '2027-01-01');
  exactoPI(esperar, [textosEn(d2, 37), textosEn(d2, 59)], ['142:26:g-texto 170:27:g-texto', '142:Dic:g-texto 170:Ene:g-texto'], 'una columna en cada año');
  // 3. Dos columnas en el mismo año.
  exactoPI(esperar, textosEn(solo('2027-01-04', '2027-01-05'), 37), '142:2027:g-texto', 'dos columnas: año de cuatro cifras');
  // 4. Año bisiesto.
  const d4 = solo('2028-02-28', '2028-03-01');
  exactoPI(esperar, tramosCabecera(d4), [[140, 22, 84, 22], [140, 44, 56, 22], [196, 44, 28, 22]], 'tramos con el 29 de febrero');
  exactoPI(esperar, [textosEn(d4, 37), textosEn(d4, 59)], ['142:2028:g-texto', '142:Feb:g-texto 198:Mar:g-texto'], 'año y meses con el 29 de febrero');
  exactoPI(esperar, d4.textos.filter((t) => t.y === 103).sort((p, q) => p.x - q.x).map((t) => t.texto), ['28', '29', '1'], 'números de día');
  // 5. Cambio de hora.
  const d5 = solo('2027-03-13', '2027-03-29');
  exactoPI(esperar, d5.raiz.atributos.width, '616', 'ancho con 17 columnas');
  exactoPI(esperar, d5.textos.filter((t) => t.y === 81).sort((p, q) => p.x - q.x).map((t) => t.texto),
    ['SA', 'DO', 'LU', 'MA', 'MI', 'JU', 'VI', 'SA', 'DO', 'LU', 'MA', 'MI', 'JU', 'VI', 'SA', 'DO', 'LU'], 'días de la semana');
  exactoPI(esperar, d5.textos.filter((t) => t.clase === 'g-texto g-domingo').map((t) => t.x + ',' + t.y).sort(),
    ['182,103', '182,81', '378,103', '378,81', '574,103', '574,81'], 'solo los domingos (columnas 2, 9 y 16) en rojo');
  exactoPI(esperar, d5.textos.filter((t) => t.y === 103).sort((p, q) => p.x - q.x).map((t) => t.texto),
    ['13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29'], 'números de día');
  exactoPI(esperar, tramosCabecera(d5), [[140, 22, 476, 22], [140, 44, 476, 22]], 'un solo tramo de año y uno de mes');
  // 6. Fechas en pantalla y nombres de mes.
  exactoPI(esperar, [C.aFechaPantallaPI('2027-01-05'), C.aFechaPantallaPI('2028-02-29')], ['05/01/2027', '29/02/2028'], 'aFechaPantallaPI');
  exactoPI(esperar, C.MESES_CORTOS_PI, ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'], 'MESES_CORTOS_PI');
  // 7. CSS.
  const css = html.slice(html.indexOf('<style>'), html.indexOf('</style>'));
  [
    '    /* Priorización de Iniciativas (PI): el cronograma */',
    '    #matriz-pi .grafico { overflow-x: auto; }',
    '    .grafico svg.cronograma { max-width: none; }',
    '    .g-celda { fill: #fff; stroke: #d9e0e7; stroke-width: 1; }',
    '    .g-domingo { fill: #c0392b; }',
    '    .g-resaltado { fill: #fff176; }',
    '    .g-barra-cronograma { fill: #c0392b; }',
    '    .g-texto-error { fill: #7a1c14; }'
  ].forEach((linea) => exactoPI(esperar, css.split(linea + '\n').length - 1, 1, 'la regla aparece una vez: ' + linea.trim()));
  // 8. El código.
  const guion = scriptPorId('app');
  const cuenta = (parte) => guion.split(parte).length - 1;
  exactoPI(esperar, [cuenta('dibujarCronograma(resultado) {'), cuenta('.dibujarCronograma(')], [1, 1], 'el método existe una vez y una sola llamada lo dibuja en la Vista');
  const inicioMetodo = guion.indexOf('dibujarCronograma(resultado) {');
  const cuerpoMetodo = guion.slice(inicioMetodo, guion.indexOf('\n    };', inicioMetodo));
  ['Date', 'innerHTML', 'window', 'localStorage', 'setTimeout', 'setInterval', 'Math.random', 'eval('].forEach((prohibida) =>
    esperar(!cuerpoMetodo.includes(prohibida), 'el cuerpo de dibujarCronograma no debía contener ' + prohibida));
  const inicioFecha = guion.indexOf('function aFechaPantallaPI(');
  esperar(inicioFecha >= 0 && !guion.slice(inicioFecha, guion.indexOf('\n    }', inicioFecha)).includes('Date'), 'aFechaPantallaPI no debía usar Date');
});

// ---------------------------------------------------------------------------
// Commit 7 de la Construction II del Módulo 4: la Vista del Cronograma (X.29 a X.34). Los valores esperados se transcriben de la
// especificación del commit y de las pruebas PI.16 a PI.26 de "Elaboration I — Módulo 4" de VUP.md. La suite no ejecuta eventos ni el
// DOM real: comprueba las funciones puras, los constructores de nodos sobre el DOM simulado y el cableado leyendo el texto del script.
// ---------------------------------------------------------------------------

function cargarVistaCronogramaPI() {
  const contexto = vm.createContext({ console });
  const interfaz = vm.runInContext(
    scriptPorId('app') + '\n;({ MAXIMO_ACTIVIDADES_PI, MENSAJE_MAXIMO_ACTIVIDADES_PI, MENSAJES_ESTADO_CRONOGRAMA_PI, CONFIRMACIONES_CRONOGRAMA_PI, RUTA_DURACION_PI, estadoPantallaPI, actividadNuevaPI, iniciativaElegidaVigentePI, iniciativasConDescripcionPI, accionCronogramaPI, evaluarCronogramaPI, modeloCronogramaPI, formularioCronograma, formularioPI, formularioCasa, escribirCampoPI, evaluarPI });',
    contexto
  );
  // document se asigna después de cargar el script: así la rutina de arranque no se ejecuta.
  contexto.document = { createElement: nodoSimulado };
  return interfaz;
}
// Estado de la prueba PI.25: el de PI.18 con la iniciativa 1 elegida y la iniciativa 2 con su propio rango y una actividad.
const estadoPI25 = () => {
  const e = estadoPI18();
  e.iniciativaElegida = 0;
  e.iniciativas[1].rango = { inicial: '2027-02-01', final: '2027-02-10' };
  e.iniciativas[1].actividades = [{ descripcion: 'Otra', responsable: '', inicio: '2027-02-01', duracion: 2, avances: [] }];
  return e;
};
const TEXTO_SIN_INICIATIVA = 'Seleccione una Iniciativa Estratégica';
const TEXTO_SIN_RANGO = 'Por favor determine el rango temporal estimado.';
const TEXTO_DURACION = 'La duración debe ser un número entero mayor o igual que 1.';
const CONFIRMA_QUITAR = '¿Está seguro que desea quitar la última actividad? Se perderán también sus avances.';
const CONFIRMA_ELIMINAR = '¿Está seguro que desea eliminar todas las actividades de la iniciativa? Se perderán también sus avances.';
const CONFIRMA_BORRAR = '¿Está seguro que desea eliminar la línea de tiempo?';
const estadoConRango = (rango, elegida) => {
  const e = estadoPI18();
  e.iniciativaElegida = elegida === undefined ? 0 : elegida;
  e.iniciativas[0].rango = rango;
  return e;
};
const actividadesEnBlanco = (n) => Array.from({ length: n }, () => ({ descripcion: '', responsable: '', inicio: '', duracion: '', avances: [] }));

prueba('X.29', 'Cronograma: acciones, iniciativa elegida y actividad nueva (PI.18, PI.20, PI.25)', (esperar) => {
  const V = cargarVistaCronogramaPI();
  // 1. Las constantes, escritas a mano.
  exactoPI(esperar, V.MAXIMO_ACTIVIDADES_PI, 50, 'MAXIMO_ACTIVIDADES_PI');
  exactoPI(esperar, V.MENSAJE_MAXIMO_ACTIVIDADES_PI, 'Se llegó al número máximo de Actividades', 'MENSAJE_MAXIMO_ACTIVIDADES_PI');
  exactoPI(esperar, V.MENSAJES_ESTADO_CRONOGRAMA_PI, { sinIniciativa: TEXTO_SIN_INICIATIVA, sinRango: TEXTO_SIN_RANGO }, 'MENSAJES_ESTADO_CRONOGRAMA_PI');
  exactoPI(esperar, V.CONFIRMACIONES_CRONOGRAMA_PI, { quitarActividad: CONFIRMA_QUITAR, eliminarActividades: CONFIRMA_ELIMINAR, borrarLineaDeTiempo: CONFIRMA_BORRAR }, 'CONFIRMACIONES_CRONOGRAMA_PI');
  // 2. actividadNuevaPI.
  const n1 = V.actividadNuevaPI();
  const n2 = V.actividadNuevaPI();
  exactoPI(esperar, n1, { descripcion: '', responsable: '', inicio: '', duracion: '', avances: [] }, 'actividad en blanco');
  n1.avances.push({ fecha: '' });
  exactoPI(esperar, [n1 !== n2, n2.avances.length], [true, 0], 'cada llamada devuelve una actividad y un arreglo avances nuevos');
  // 3. iniciativasConDescripcionPI.
  const g3 = estadoGuiaPI();
  exactoPI(esperar, V.iniciativasConDescripcionPI(g3), [0, 1, 2], 'las tres con descripción');
  g3.iniciativas[1].descripcion = '   ';
  exactoPI(esperar, V.iniciativasConDescripcionPI(g3), [0, 2], 'una descripción de espacios no cuenta');
  g3.iniciativas[0].descripcion = '';
  g3.iniciativas[1].descripcion = '\t';
  exactoPI(esperar, V.iniciativasConDescripcionPI(g3), [2], 'solo la tercera');
  g3.iniciativas[2].descripcion = '';
  exactoPI(esperar, V.iniciativasConDescripcionPI(g3), [], 'ninguna');
  // 4. iniciativaElegidaVigentePI.
  const g4 = estadoGuiaPI();
  exactoPI(esperar, [0, 1, 2].map((k) => { g4.iniciativaElegida = k; return V.iniciativaElegidaVigentePI(g4); }), [0, 1, 2], 'índices vigentes');
  exactoPI(esperar, [null, 3, -1, 1.5, '1', NaN].map((k) => { g4.iniciativaElegida = k; return V.iniciativaElegidaVigentePI(g4); }), [null, null, null, null, null, null], 'índices no vigentes');
  g4.iniciativaElegida = 1;
  g4.iniciativas[1].descripcion = '  ';
  const antes4 = JSON.stringify(g4);
  exactoPI(esperar, V.iniciativaElegidaVigentePI(g4), null, 'elegida sin descripción');
  exactoPI(esperar, [JSON.stringify(g4), g4.iniciativaElegida], [antes4, 1], 'la función es pura y el índice guardado se conserva');
  g4.iniciativas[1].descripcion = 'Portal autoservicio';
  exactoPI(esperar, V.iniciativaElegidaVigentePI(g4), 1, 'al restaurar la descripción vuelve a estar elegida');
  // 5. accionCronogramaPI.
  const acciones = (pi, accion, respuesta) => { const c = contarConfirmaciones(respuesta); return { r: V.accionCronogramaPI(pi, accion, c), c }; };
  // a. Agregar con 3 actividades.
  const a = estadoPI25();
  const antesA = copiaPI(a);
  const ra = acciones(a, 'agregarActividad', true);
  exactoPI(esperar, [ra.r, a.iniciativas[0].actividades.length, ra.c.llamadas.length], ['agregado', 4, 0], 'agregar: resultado, cantidad y sin confirmación');
  exactoPI(esperar, a.iniciativas[0].actividades[3], { descripcion: '', responsable: '', inicio: '', duracion: '', avances: [] }, 'la cuarta actividad está en blanco');
  exactoPI(esperar, [a.iniciativas[0].actividades.slice(0, 3), a.iniciativas[1]], [antesA.iniciativas[0].actividades, antesA.iniciativas[1]], 'agregar no toca lo demás');
  // b. Máximo.
  const b = estadoPI25();
  b.iniciativas[0].actividades = b.iniciativas[0].actividades.concat(actividadesEnBlanco(46));
  exactoPI(esperar, [b.iniciativas[0].actividades.length, acciones(b, 'agregarActividad', true).r, b.iniciativas[0].actividades.length], [49, 'agregado', 50], 'de 49 a 50');
  const antesB = copiaPI(b);
  const rb = acciones(b, 'agregarActividad', true);
  exactoPI(esperar, [rb.r, b.iniciativas[0].actividades.length, rb.c.llamadas.length], ['maximo', 50, 0], 'con 50 llega al máximo (PI.20)');
  exactoPI(esperar, JSON.stringify(b), JSON.stringify(antesB), 'el máximo no cambia nada');
  // c. Quitar la última.
  const c = estadoPI25();
  const antesC = copiaPI(c);
  const rc = acciones(c, 'quitarActividad', true);
  exactoPI(esperar, [rc.r, c.iniciativas[0].actividades.map((x) => x.descripcion), rc.c.llamadas], ['quitado', ['Diseño', 'Desarrollo'], [CONFIRMA_QUITAR]], 'quitar la última con confirmación');
  exactoPI(esperar, [c.iniciativas[0].actividades[1].avances, c.iniciativas[1]], [antesC.iniciativas[0].actividades[1].avances, antesC.iniciativas[1]], 'los avances de Desarrollo y la otra iniciativa siguen');
  [false, undefined, 'true', 1, null].forEach((respuesta) => {
    const c2 = estadoPI25();
    const rc2 = acciones(c2, 'quitarActividad', respuesta);
    exactoPI(esperar, [rc2.r, JSON.stringify(c2), rc2.c.llamadas.length], ['cancelado', JSON.stringify(estadoPI25()), 1], 'quitar con la respuesta ' + String(respuesta));
  });
  // d. La última en blanco también confirma.
  const d = estadoPI25();
  d.iniciativas[0].actividades[2] = V.actividadNuevaPI();
  const rd = acciones(d, 'quitarActividad', true);
  exactoPI(esperar, [rd.r, d.iniciativas[0].actividades.length, rd.c.llamadas.length], ['quitado', 2, 1], 'quitar una actividad en blanco pide confirmación');
  // e. Quitar con 0 actividades.
  const e = estadoPI25();
  e.iniciativas[0].actividades = [];
  const re = acciones(e, 'quitarActividad', true);
  exactoPI(esperar, [re.r, re.c.llamadas.length], ['sinElementos', 0], 'quitar sin actividades');
  // f. Eliminar actividades.
  const f = estadoPI25();
  const rf1 = acciones(f, 'eliminarActividades', false);
  exactoPI(esperar, [rf1.r, f.iniciativas[0].actividades.length], ['cancelado', 3], 'eliminar cancelado');
  const rf2 = acciones(f, 'eliminarActividades', true);
  exactoPI(esperar, [rf2.r, f.iniciativas[0].actividades.length, f.iniciativas[0].rango, rf2.c.llamadas], ['eliminado', 0, { inicial: '2026-12-28', final: '2027-01-10' }, [CONFIRMA_ELIMINAR]], 'eliminar confirmado');
  exactoPI(esperar, f.iniciativas[1], estadoPI25().iniciativas[1], 'eliminar no toca la otra iniciativa');
  const rf3 = acciones(f, 'eliminarActividades', true);
  exactoPI(esperar, [rf3.r, rf3.c.llamadas.length], ['sinElementos', 0], 'eliminar con 0 actividades');
  const f50 = estadoPI25();
  f50.iniciativas[0].actividades = actividadesEnBlanco(50);
  acciones(f50, 'eliminarActividades', false);
  exactoPI(esperar, f50.iniciativas[0].actividades.length, 50, 'PI.20: con 50 y cancelar siguen 50');
  acciones(f50, 'eliminarActividades', true);
  exactoPI(esperar, f50.iniciativas[0].actividades.length, 0, 'PI.20: con 50 y confirmar quedan 0');
  // g. Borrar Linea de Tiempo (PI.25).
  const g = estadoPI25();
  const antesG = copiaPI(g);
  const rg1 = acciones(g, 'borrarLineaDeTiempo', false);
  exactoPI(esperar, [rg1.r, JSON.stringify(g)], ['cancelado', JSON.stringify(antesG)], 'borrar cancelado');
  const rg2 = acciones(g, 'borrarLineaDeTiempo', true);
  exactoPI(esperar, [rg2.r, g.iniciativas[0].rango, rg2.c.llamadas], ['borrado', { inicial: '', final: '' }, [CONFIRMA_BORRAR]], 'borrar confirmado');
  exactoPI(esperar, [g.iniciativas[0].actividades, g.iniciativas[1], g.iniciativaElegida], [antesG.iniciativas[0].actividades, antesG.iniciativas[1], 0], 'borrar no toca las actividades, la otra iniciativa ni la elegida');
  const rg3 = acciones(g, 'borrarLineaDeTiempo', true);
  exactoPI(esperar, [rg3.r, rg3.c.llamadas.length], ['borrado', 1], 'con el rango ya vacío también confirma');
  // h. Actúa sobre la iniciativa elegida.
  const h = estadoPI25();
  h.iniciativaElegida = 1;
  acciones(h, 'agregarActividad', true);
  exactoPI(esperar, [h.iniciativas[1].actividades.length, h.iniciativas[0].actividades.length], [2, 3], 'agregar actúa sobre la iniciativa 2');
  acciones(h, 'borrarLineaDeTiempo', true);
  exactoPI(esperar, [h.iniciativas[1].rango, h.iniciativas[0].rango], [{ inicial: '', final: '' }, { inicial: '2026-12-28', final: '2027-01-10' }], 'borrar vacía solo el rango de la elegida');
  // i. Sin iniciativa vigente y acción desconocida.
  [['null', (pi) => { pi.iniciativaElegida = null; }], ['7', (pi) => { pi.iniciativaElegida = 7; }], ['sin descripción', (pi) => { pi.iniciativaElegida = 1; pi.iniciativas[1].descripcion = ''; }]].forEach(([nombre, preparar]) => {
    ['agregarActividad', 'quitarActividad', 'eliminarActividades', 'borrarLineaDeTiempo'].forEach((accion) => {
      const i = estadoPI25();
      preparar(i);
      const antes = JSON.stringify(i);
      const ri = acciones(i, accion, true);
      exactoPI(esperar, [ri.r, ri.c.llamadas.length, JSON.stringify(i)], ['sinIniciativa', 0, antes], nombre + ': ' + accion + ' sin iniciativa vigente');
    });
    ['otra', 'agregar', ''].forEach((accion) => {
      const i = estadoPI25();
      preparar(i);
      const ri = acciones(i, accion, true);
      exactoPI(esperar, [ri.r, ri.c.llamadas.length], ['desconocida', 0], nombre + ': acción desconocida ' + JSON.stringify(accion));
    });
  });
  ['otra', 'agregar', ''].forEach((accion) => {
    const i = estadoPI25();
    const ri = acciones(i, accion, true);
    exactoPI(esperar, [ri.r, ri.c.llamadas.length, JSON.stringify(i)], ['desconocida', 0, JSON.stringify(estadoPI25())], 'con iniciativa vigente: acción desconocida ' + JSON.stringify(accion));
  });
});

prueba('X.30', 'Cronograma: escritura de la duración, el rango y las actividades tal como llegan (PI.20, PI.21, PI.26)', (esperar) => {
  const V = cargarVistaCronogramaPI();
  const aceptado = { aceptado: true, mensaje: null };
  const rechazado = { aceptado: false, mensaje: TEXTO_DURACION };
  // 1. La ruta de la duración.
  ['iniciativas.0.actividades.0.duracion', 'iniciativas.2.actividades.49.duracion', 'iniciativas.12.actividades.3.duracion'].forEach((ruta) =>
    exactoPI(esperar, V.RUTA_DURACION_PI.test(ruta), true, 'acepta ' + ruta));
  ['iniciativas.0.actividades.0.inicio', 'iniciativas.0.actividades.0.duracion.x', 'xiniciativas.0.actividades.0.duracion', 'iniciativas.a.actividades.0.duracion',
    'objetivos.0.actividades.0.duracion', 'iniciativas.0.actividades.duracion', 'iniciativas.0.actividades.0.duraciones', 'iniciativas.0.rango.inicial', ''].forEach((ruta) =>
    exactoPI(esperar, V.RUTA_DURACION_PI.test(ruta), false, 'rechaza ' + JSON.stringify(ruta)));
  // 2. PI.21: valores rechazados.
  const p = estadoPI18();
  p.iniciativaElegida = 0;
  const antes = JSON.stringify(p);
  ['0', '-2', '−2', '2.5', 'abc'].forEach((valor) => {
    exactoPI(esperar, V.escribirCampoPI(p, 'iniciativas.0.actividades.1.duracion', valor), rechazado, 'se rechaza ' + valor);
    exactoPI(esperar, [JSON.stringify(p), p.iniciativas[0].actividades[1].duracion], [antes, 5], 'la duración sigue en 5 tras ' + valor);
  });
  // 3. PI.21: valores aceptados, guardados tal como llegan.
  [['1', '1'], ['5', '5'], [' 7 ', ' 7 '], ['', '']].forEach(([valor, guardado]) => {
    exactoPI(esperar, V.escribirCampoPI(p, 'iniciativas.0.actividades.1.duracion', valor), aceptado, 'se acepta ' + JSON.stringify(valor));
    exactoPI(esperar, p.iniciativas[0].actividades[1].duracion, guardado, 'queda guardado ' + JSON.stringify(guardado));
  });
  // 4. PI.20: con 50 actividades.
  const q = estadoPI18();
  q.iniciativas[0].actividades = actividadesEnBlanco(50).map((x) => Object.assign(x, { duracion: 1 }));
  [0, 31, 49].forEach((k) => ['0', '2.5'].forEach((valor) => {
    exactoPI(esperar, V.escribirCampoPI(q, 'iniciativas.0.actividades.' + k + '.duracion', valor), rechazado, 'actividad ' + (k + 1) + ': se rechaza ' + valor);
    exactoPI(esperar, q.iniciativas[0].actividades[k].duracion, 1, 'actividad ' + (k + 1) + ': la duración no cambia');
  }));
  // 5. Lo que llega se guarda tal como llega (D5 y PI.26).
  const r = estadoPI18();
  [
    ['iniciativas.0.rango.inicial', '2027-02-30', (x) => x.iniciativas[0].rango.inicial],
    ['iniciativas.0.rango.final', 'mañana', (x) => x.iniciativas[0].rango.final],
    ['iniciativas.0.rango.inicial', '2026-13-01', (x) => x.iniciativas[0].rango.inicial],
    ['iniciativas.0.actividades.1.inicio', '2026-13-01', (x) => x.iniciativas[0].actividades[1].inicio],
    ['iniciativas.0.actividades.1.inicio', '', (x) => x.iniciativas[0].actividades[1].inicio],
    ['iniciativas.0.actividades.0.descripcion', '  Diseño  ', (x) => x.iniciativas[0].actividades[0].descripcion],
    ['iniciativas.0.actividades.0.responsable', ' Ana ', (x) => x.iniciativas[0].actividades[0].responsable]
  ].forEach(([ruta, valor, leer]) => {
    exactoPI(esperar, V.escribirCampoPI(r, ruta, valor), aceptado, 'se acepta ' + ruta + ' = ' + JSON.stringify(valor));
    exactoPI(esperar, leer(r), valor, 'queda tal cual ' + ruta);
  });
  // 6. La escala no cambia.
  V.escribirCampoPI(r, 'escala.fuerte', ' 12 ');
  exactoPI(esperar, r.escala.fuerte, '12', 'la escala se guarda sin espacios');
});

prueba('X.31', 'Cronograma: evaluación de la iniciativa elegida, mensajes del Excel y errores del Validador acotados (PI.17, PI.18, PI.21, PI.25, PI.26)', (esperar) => {
  const V = cargarVistaCronogramaPI();
  const evaluar = (pi) => V.evaluarCronogramaPI(pi);
  const fines = (ev) => ev.resultado.actividades.map((x) => x.fin);
  const barras = (ev) => ev.resultado.actividades.map((x) => x.barra);
  const sinIniciativa = { estado: 'sinIniciativa', iniciativa: null, mensaje: TEXTO_SIN_INICIATIVA, errores: [], detalle: [], resultado: null };
  // 1. PI.17 a.
  [null, 5].forEach((k) => {
    const pi = estadoPI18();
    pi.iniciativaElegida = k;
    const antes = JSON.stringify(pi);
    exactoPI(esperar, evaluar(pi), sinIniciativa, 'sin iniciativa elegida (' + k + ')');
    exactoPI(esperar, JSON.stringify(pi), antes, 'la evaluación no cambia pi');
  });
  const sd = estadoPI18();
  sd.iniciativaElegida = 1;
  sd.iniciativas[1].descripcion = '';
  exactoPI(esperar, evaluar(sd), sinIniciativa, 'elegida sin descripción');
  // 2. PI.17 b y PI.25: sin rango.
  [{ inicial: '', final: '' }, { inicial: '2026-12-28', final: '' }, { inicial: '', final: '2027-01-10' }, { inicial: '  ', final: '2027-01-10' }].forEach((rango) => {
    const ev = evaluar(estadoConRango(rango));
    exactoPI(esperar, [ev.estado, ev.iniciativa, ev.mensaje, ev.errores, ev.detalle, ev.resultado.estadoRango], ['sinRango', 0, TEXTO_SIN_RANGO, [], [], 'sinRango'], 'sin rango ' + JSON.stringify(rango));
    exactoPI(esperar, [fines(ev), barras(ev)], [FINES_PI18, [null, null, null]], 'sin rango: fines conservados y sin barras ' + JSON.stringify(rango));
  });
  // 3. PI.17 c, d, e y f.
  const inv = estadoConRango({ inicial: '2027-01-10', final: '2027-01-05' });
  const invAntes = JSON.stringify(inv);
  const evInv = evaluar(inv);
  exactoPI(esperar, [evInv.estado, evInv.mensaje, evInv.errores, evInv.detalle, evInv.resultado.estadoRango], ['rangoInvalido', '', ['La Fecha Inicial es Mayor que la Fecha Final'], [detalleCronograma(0, null)], 'invertido'], 'rango invertido');
  exactoPI(esperar, JSON.stringify(inv), invAntes, 'la evaluación no cambia pi (rango invertido)');
  [{ inicial: '2027-01-01', final: '2028-01-01' }, { inicial: '2028-01-01', final: '2028-12-31' }].forEach((rango) => {
    const ev = evaluar(estadoConRango(rango));
    exactoPI(esperar, [ev.estado, ev.errores, ev.detalle, ev.resultado.estadoRango], ['rangoInvalido', ['Esta plantilla solo permite proyectos de hasta 365 dias de duracion.'], [detalleCronograma(0, null)], 'excede365'], 'más de 365 días ' + JSON.stringify(rango));
  });
  const anio = evaluar(estadoConRango({ inicial: '2027-01-01', final: '2027-12-31' }));
  exactoPI(esperar, [anio.estado, anio.mensaje, anio.errores, anio.detalle, anio.resultado.estadoRango, anio.resultado.columnas.length], ['ok', '', [], [], 'valido', 365], 'exactamente 365 días');
  // 4. PI.18.
  const ok = evaluar(estadoConRango({ inicial: '2026-12-28', final: '2027-01-10' }));
  exactoPI(esperar, [ok.estado, ok.iniciativa, ok.mensaje, ok.errores, ok.detalle, ok.resultado.columnas.length], ['ok', 0, '', [], [], 14], 'PI.18: estado');
  exactoPI(esperar, [fines(ok), barras(ok), ok.resultado.resumen], [FINES_PI18, BARRAS_PI18, { inicio: '2026-12-28', fin: '2027-01-13', inicioResaltado: false, finResaltado: true }], 'PI.18: fines, barras y resumen');
  // 5. PI.26 a, b y c.
  const f1 = estadoConRango({ inicial: '2027-02-30', final: '2027-01-10' });
  const f1Antes = JSON.stringify(f1);
  const e1 = evaluar(f1);
  exactoPI(esperar, [e1.estado, e1.errores, e1.detalle, e1.resultado.estadoRango], ['rangoInvalido', ['Iniciativa 1: La Fecha Inicial no es una fecha válida.'], [detalleCronograma(0, null)], 'fechaInicialInvalida'], 'PI.26 a');
  exactoPI(esperar, [fines(e1), barras(e1)], [FINES_PI18, [null, null, null]], 'PI.26 a: fines conservados sin barras');
  exactoPI(esperar, JSON.stringify(f1), f1Antes, 'la evaluación no cambia pi (fecha inicial inválida)');
  exactoPI(esperar, evaluar(estadoConRango({ inicial: '2026-12-28', final: 'mañana' })).errores, ['Iniciativa 1: La Fecha Final no es una fecha válida.'], 'PI.26 b');
  exactoPI(esperar, evaluar(estadoConRango({ inicial: '2027-02-30', final: 'mañana' })).errores, ['Iniciativa 1: La Fecha Inicial y la Fecha Final no son fechas válidas.'], 'PI.26 c');
  // 6. PI.26 d.
  const d = estadoConRango({ inicial: '2026-12-28', final: '2027-01-10' });
  d.iniciativas[0].actividades[1].inicio = '2026-13-01';
  const dAntes = JSON.stringify(d);
  const ed = evaluar(d);
  exactoPI(esperar, [ed.estado, ed.errores, ed.detalle], ['ok', ['Iniciativa 1, Actividad 2: la fecha de inicio no es una fecha válida.'], [detalleCronograma(0, 1)]], 'PI.26 d');
  exactoPI(esperar, [ed.resultado.actividades.map((x) => x.estado), fines(ed)], [['completa', 'invalida', 'completa'], [FINES_PI18[0], null, FINES_PI18[2]]], 'PI.26 d: estados y fines');
  exactoPI(esperar, JSON.stringify(d), dAntes, 'la evaluación no cambia pi (actividad inválida)');
  // 7. PI.26 e.
  const e = estadoConRango({ inicial: '2026-12-28', final: '2027-01-10' });
  e.iniciativas[0].actividades[0].duracion = 'dos';
  const ee = evaluar(e);
  exactoPI(esperar, [ee.errores, ee.detalle, ee.resultado.resumen], [['Iniciativa 1, Actividad 1: la duración debe ser un número entero mayor o igual que 1.'], [detalleCronograma(0, 0)], { inicio: '2026-12-31', fin: '2027-01-13', inicioResaltado: true, finResaltado: true }], 'PI.26 e');
  // 8. PI.21: duración 1.
  const u = estadoConRango({ inicial: '2026-12-28', final: '2027-01-10' });
  u.iniciativas[0].actividades[1].duracion = '1';
  const eu = evaluar(u);
  exactoPI(esperar, [fines(eu)[1], barras(eu)[1]], ['2026-12-31', { desde: 4, hasta: 4 }], 'PI.21: duración 1');
  // 9. Solo la iniciativa elegida.
  const s = estadoConRango({ inicial: '2027-02-30', final: '2027-01-10' }, 0);
  s.iniciativas[1].rango = { inicial: '2027-02-30', final: '2027-03-01' };
  exactoPI(esperar, evaluar(s).errores, ['Iniciativa 1: La Fecha Inicial no es una fecha válida.'], 'elegida la 1: solo sus errores');
  s.iniciativaElegida = 1;
  const es = evaluar(s);
  exactoPI(esperar, [es.errores, es.detalle], [['Iniciativa 2: La Fecha Inicial no es una fecha válida.'], [detalleCronograma(1, null)]], 'elegida la 2: solo sus errores');
  s.iniciativas[1].rango = { inicial: '2027-02-01', final: '2027-02-10' };
  const es2 = evaluar(s);
  exactoPI(esperar, [es2.estado, es2.errores], ['ok', []], 'el error de otra iniciativa no entra');
  // 10. Unidades independientes (D1).
  const m = estadoPI18();
  m.iniciativaElegida = 0;
  m.objetivos[0].importancia = 'abc';
  const evM = V.evaluarPI({ datos: { PI: m } });
  exactoPI(esperar, Object.keys(evM), ['casa', 'cronograma', 'seguimiento'], 'evaluarPI devuelve casa, cronograma y seguimiento');
  exactoPI(esperar, [evM.casa.estado, evM.cronograma.estado, evM.cronograma.errores], ['invalida', 'ok', []], 'Casa inválida y cronograma ok');
  const w = estadoGuiaPI();
  w.iniciativaElegida = 0;
  w.iniciativas[0].rango = { inicial: '2027-01-10', final: '2027-01-05' };
  const evW = V.evaluarPI({ datos: { PI: w } });
  exactoPI(esperar, [evW.casa.estado, evW.cronograma.estado], ['ok', 'rangoInvalido'], 'Casa ok y cronograma inválido');
});

prueba('X.32', 'Cronograma: modelo de la pantalla, duración, fechas de fin y marcas de error (PI.16, PI.18, PI.20, PI.21, PI.25, PI.26)', (esperar) => {
  const V = cargarVistaCronogramaPI();
  const modelo = (pi) => V.modeloCronogramaPI(pi, V.evaluarCronogramaPI(pi));
  const marcas = (fin) => ({ fin, inicioInvalido: false, duracionInvalida: false });
  const RANGO = { inicial: '2026-12-28', final: '2027-01-10' };
  // 1. PI.18.
  exactoPI(esperar, modelo(estadoConRango(RANGO)), {
    mensaje: '', errores: [], duracion: 'Duración: 14 días', invalidos: { inicial: false, final: false },
    actividades: [marcas('30/12/2026'), marcas('04/01/2027'), marcas('13/01/2027')]
  }, 'PI.18');
  // 2. Duración en singular y en plural.
  exactoPI(esperar, modelo(estadoConRango({ inicial: '2027-01-03', final: '2027-01-03' })).duracion, 'Duración: 1 día', 'un día');
  exactoPI(esperar, modelo(estadoConRango({ inicial: '2027-01-01', final: '2027-01-17' })).duracion, 'Duración: 17 días', '17 días');
  exactoPI(esperar, modelo(estadoConRango({ inicial: '2027-01-01', final: '2027-12-31' })).duracion, 'Duración: 365 días', '365 días');
  [{ inicial: '2026-12-28', final: '' }, { inicial: '2027-01-10', final: '2027-01-05' }, { inicial: '2027-02-30', final: '2027-01-10' }, { inicial: '2027-01-01', final: '2028-01-01' }].forEach((rango) =>
    exactoPI(esperar, modelo(estadoConRango(rango)).duracion, '', 'sin duración con ' + JSON.stringify(rango)));
  exactoPI(esperar, modelo(estadoConRango(RANGO, null)).duracion, '', 'sin duración sin iniciativa elegida');
  // 3. PI.21.
  const t = estadoConRango(RANGO);
  t.iniciativas[0].actividades[1].duracion = '1';
  exactoPI(esperar, modelo(t).actividades[1].fin, '31/12/2026', 'PI.21: fin con duración 1');
  // 4. PI.25.
  const v = modelo(estadoConRango({ inicial: '', final: '' }));
  exactoPI(esperar, [v.duracion, v.mensaje, v.actividades.map((x) => x.fin)], ['', TEXTO_SIN_RANGO, ['30/12/2026', '04/01/2027', '13/01/2027']], 'PI.25: rango vacío');
  // 5. Incompletas.
  const i1 = estadoConRango(RANGO);
  i1.iniciativas[0].actividades[2].duracion = '';
  exactoPI(esperar, modelo(i1).actividades[2], marcas(''), 'duración en blanco');
  const i2 = estadoConRango(RANGO);
  i2.iniciativas[0].actividades[2].inicio = '';
  exactoPI(esperar, modelo(i2).actividades[2], marcas(''), 'inicio en blanco');
  // 6. PI.26.
  exactoPI(esperar, modelo(estadoConRango({ inicial: '2027-02-30', final: '2027-01-10' })).invalidos, { inicial: true, final: false }, 'inicial inválida');
  exactoPI(esperar, modelo(estadoConRango({ inicial: '2026-12-28', final: 'mañana' })).invalidos, { inicial: false, final: true }, 'final inválida');
  exactoPI(esperar, modelo(estadoConRango({ inicial: '2027-02-30', final: 'mañana' })).invalidos, { inicial: true, final: true }, 'las dos inválidas');
  [{ inicial: '', final: '' }, { inicial: '2026-12-28', final: '' }, { inicial: '', final: '2027-01-10' }].forEach((rango) =>
    exactoPI(esperar, modelo(estadoConRango(rango)).invalidos, { inicial: false, final: false }, 'un blanco no es inválido ' + JSON.stringify(rango)));
  const p1 = estadoConRango(RANGO);
  p1.iniciativas[0].actividades[1].inicio = '2026-13-01';
  exactoPI(esperar, modelo(p1).actividades, [marcas('30/12/2026'), { fin: '', inicioInvalido: true, duracionInvalida: false }, marcas('13/01/2027')], 'inicio inválido de la actividad 2');
  const p2 = estadoConRango(RANGO);
  p2.iniciativas[0].actividades[0].duracion = 'dos';
  exactoPI(esperar, modelo(p2).actividades[0], { fin: '', inicioInvalido: false, duracionInvalida: true }, 'duración inválida de la actividad 1');
  // 7. Sin iniciativa elegida.
  exactoPI(esperar, modelo(estadoConRango(RANGO, null)), {
    mensaje: TEXTO_SIN_INICIATIVA, errores: [], duracion: '', invalidos: { inicial: false, final: false }, actividades: []
  }, 'sin iniciativa elegida');
  // 8. PI.20.
  const g = estadoConRango({ inicial: '2027-01-01', final: '2027-12-31' });
  g.iniciativas[0].actividades = actividadesEnBlanco(50).map((x, k) => Object.assign(x, k < 49 ? { inicio: '2027-01-01', duracion: 1 } : { inicio: '2027-03-15', duracion: 10 }));
  const mg = modelo(g);
  exactoPI(esperar, [mg.actividades.length, mg.actividades[0].fin, mg.actividades[49].fin, mg.duracion], [50, '01/01/2027', '24/03/2027', 'Duración: 365 días'], 'PI.20: 50 actividades');
  // 9. Formato dd/mm/aaaa.
  exactoPI(esperar, modelo(estadoConRango(RANGO)).actividades.every((x) => /^\d{2}\/\d{2}\/\d{4}$/.test(x.fin)), true, 'las fechas de fin salen en dd/mm/aaaa');
});

prueba('X.33', 'Cronograma: subnav, selector, rango, tabla de actividades y botones (PI.17, PI.20, PI.25, PI.26)', (esperar) => {
  const V = cargarVistaCronogramaPI();
  const atr = (n, clave) => n.atributos[clave];
  const hay = (n, clave) => n.atributos[clave] !== undefined;
  const nodosDe = (nodos) => { const raiz = nodoSimulado('div'); raiz.append(...nodos); return aplanarNodos(raiz); };
  const lista = (pi) => nodosDe(V.formularioCronograma(pi));
  const por = (nodos, clave, valor) => nodos.filter((n) => atr(n, clave) === valor);
  const opciones = (nodos) => nodos.filter((n) => n.etiqueta === 'option').map((o) => [atr(o, 'value'), o.textContent, hay(o, 'selected')]);
  const estadoDe = (nodos) => por(nodos, 'data-cronograma', 'mensaje')[0];
  const erroresDe = (nodos) => por(nodos, 'data-cronograma', 'errores')[0];
  const inputsRango = (nodos) => nodos.filter((n) => n.etiqueta === 'input' && hay(n, 'data-campo') && atr(n, 'data-campo').includes('.rango.'));
  const filasDe = (nodos) => { const cuerpo = nodos.find((n) => n.etiqueta === 'tbody'); return cuerpo ? cuerpo.hijos : []; };
  const finesDe = (nodos) => filasDe(nodos).map((fila) => aplanarNodos(fila).find((n) => atr(n, 'data-cronograma') === 'fin').textContent);
  const botones = (nodos) => nodos.filter((n) => n.etiqueta === 'button').map((b) => [b.textContent, atr(b, 'data-accion'), atr(b, 'type'), hay(b, 'disabled')]);
  const RANGO = { inicial: '2026-12-28', final: '2027-01-10' };
  // 1. Sin iniciativa elegida.
  const n1 = lista(estadoGuiaPI());
  exactoPI(esperar, por(n1, 'data-cronograma', 'iniciativa').map((s) => [s.etiqueta, atr(s, 'aria-label')]), [['select', 'Iniciativa del cronograma']], 'un solo select de iniciativa');
  exactoPI(esperar, opciones(n1), [['', TEXTO_SIN_INICIATIVA, true], ['0', 'Iniciativa 1: Plan de expansión', false], ['1', 'Iniciativa 2: Portal autoservicio', false], ['2', 'Iniciativa 3: Capacitación', false]], 'opciones del selector');
  const m1 = estadoDe(n1);
  exactoPI(esperar, [m1.etiqueta, m1.className, atr(m1, 'role'), m1.textContent, hay(m1, 'hidden')], ['p', 'aviso', 'status', TEXTO_SIN_INICIATIVA, false], 'mensaje de ausencia');
  const er1 = erroresDe(n1);
  exactoPI(esperar, [er1.etiqueta, er1.className, er1.hijos.length], ['div', 'cronograma-errores', 0], 'contenedor de errores vacío');
  exactoPI(esperar, ['input', 'table', 'button'].map((e) => n1.filter((n) => n.etiqueta === e).length).concat([n1.filter((n) => hay(n, 'data-mensaje')).length, por(n1, 'data-cronograma', 'duracion').length]), [0, 0, 0, 0, 0], 'sin campos, tabla, botones ni mensajes de actividades');
  // 2. El número es el de la lista completa.
  const g2 = estadoGuiaPI();
  g2.iniciativas[1].descripcion = '  ';
  exactoPI(esperar, opciones(lista(g2)), [['', TEXTO_SIN_INICIATIVA, true], ['0', 'Iniciativa 1: Plan de expansión', false], ['2', 'Iniciativa 3: Capacitación', false]], 'opciones sin la iniciativa sin descripción');
  // 3. Iniciativa 0 elegida (PI.18).
  const n3 = lista(estadoConRango(RANGO));
  exactoPI(esperar, opciones(n3).map((o) => [o[0], o[2]]), [['', false], ['0', true], ['1', false], ['2', false]], 'la opción 0 elegida');
  const m3 = estadoDe(n3);
  exactoPI(esperar, [m3.textContent, hay(m3, 'hidden')], ['', true], 'sin mensaje de ausencia');
  const d3 = por(n3, 'data-cronograma', 'duracion')[0];
  exactoPI(esperar, [d3.textContent, hay(d3, 'hidden')], ['Duración: 14 días', false], 'duración visible');
  exactoPI(esperar, inputsRango(n3).map((i) => [atr(i, 'type'), atr(i, 'data-campo'), atr(i, 'value'), atr(i, 'aria-label'), hay(i, 'aria-invalid')]),
    [['date', 'iniciativas.0.rango.inicial', '2026-12-28', 'Fecha Inicial del rango temporal', false], ['date', 'iniciativas.0.rango.final', '2027-01-10', 'Fecha Final del rango temporal', false]], 'campos del rango');
  exactoPI(esperar, n3.filter((n) => n.etiqueta === 'th').map((h) => h.textContent), ['N.º', 'Actividad', 'Responsable', 'Inicio', 'Duración (días)', 'Fin', 'Seguimiento'], 'encabezados de la tabla');
  exactoPI(esperar, filasDe(n3).length, 3, 'tres filas');
  const fila2 = aplanarNodos(filasDe(n3)[1]);
  exactoPI(esperar, filasDe(n3)[1].hijos[0].hijos[0], '2', 'número de la fila 2');
  const campoDe = (nodos, l, nombre) => nodos.find((n) => atr(n, 'data-campo') === 'iniciativas.0.actividades.' + l + '.' + nombre);
  const campo = (nodos, nombre) => campoDe(nodos, 1, nombre);
  exactoPI(esperar, ['descripcion', 'responsable', 'inicio', 'duracion'].map((c) => [atr(campo(fila2, c), 'type'), atr(campo(fila2, c), 'value')]), [['text', 'Desarrollo'], ['text', 'Luis'], ['date', '2026-12-31'], ['text', '5']], 'campos de la fila 2');
  exactoPI(esperar, [atr(campo(fila2, 'duracion'), 'inputmode'), campo(fila2, 'duracion').className, atr(campo(fila2, 'descripcion'), 'aria-label'), atr(campo(fila2, 'duracion'), 'aria-label')], ['numeric', 'duracion-pi', 'Descripción de la actividad 2', 'Duración en días de la actividad 2'], 'atributos de la fila 2');
  const fin2 = fila2.find((n) => atr(n, 'data-cronograma') === 'fin');
  exactoPI(esperar, [fin2.etiqueta, fin2.className, atr(fin2, 'data-actividad'), fin2.textContent], ['span', 'fin-pi', '1', '04/01/2027'], 'Fin de la fila 2');
  exactoPI(esperar, finesDe(n3), ['30/12/2026', '04/01/2027', '13/01/2027'], 'fines de las tres filas');
  // 4. Botones.
  exactoPI(esperar, botones(n3), [
    ['Borrar Linea de Tiempo', 'borrarLineaDeTiempo', 'button', false], ['Seguimiento', 'abrirSeguimiento', 'button', false], ['Seguimiento', 'abrirSeguimiento', 'button', false], ['Seguimiento', 'abrirSeguimiento', 'button', false], ['+ Agregar actividad', 'agregarActividad', 'button', false],
    ['− Quitar la última actividad', 'quitarActividad', 'button', false], ['Eliminar Actividades', 'eliminarActividades', 'button', false]
  ], 'botones con la iniciativa 0 elegida');
  const mens = n3.filter((n) => hay(n, 'data-mensaje'));
  exactoPI(esperar, mens.map((x) => [x.etiqueta, atr(x, 'data-mensaje'), x.className, atr(x, 'role'), hay(x, 'hidden'), x.textContent]), [['p', 'actividades', 'aviso', 'alert', true, '']], 'un solo mensaje de actividades');
  // 5. Con 0 actividades.
  const s5 = estadoConRango(RANGO);
  s5.iniciativas[0].actividades = [];
  const n5 = lista(s5);
  const vacio = n5.find((n) => n.className === 'pista' && n.textContent === 'Todavía no hay actividades.');
  exactoPI(esperar, [n5.filter((n) => n.etiqueta === 'table').length, vacio !== undefined && vacio.etiqueta === 'p'], [0, true], 'sin tabla y con el texto de ausencia');
  exactoPI(esperar, botones(n5).map((b) => [b[1], b[3]]), [['borrarLineaDeTiempo', false], ['agregarActividad', false], ['quitarActividad', true], ['eliminarActividades', true]], 'botones con 0 actividades');
  // 6. Con 50 actividades.
  const s6 = estadoConRango(RANGO);
  s6.iniciativas[0].actividades = actividadesEnBlanco(50);
  const n6 = lista(s6);
  const spans6 = n6.filter((n) => atr(n, 'data-cronograma') === 'fin');
  exactoPI(esperar, [filasDe(n6).length, atr(spans6[49], 'data-actividad'), botones(n6).find((b) => b[1] === 'agregarActividad')[3]], [50, '49', false], 'PI.20: 50 filas y el + sigue habilitado');
  // 7. Sin rango (PI.17 b).
  const n7 = lista(estadoConRango({ inicial: '2026-12-28', final: '' }));
  const m7 = estadoDe(n7);
  const d7 = por(n7, 'data-cronograma', 'duracion')[0];
  exactoPI(esperar, [m7.textContent, hay(m7, 'hidden'), hay(d7, 'hidden'), d7.textContent], [TEXTO_SIN_RANGO, false, true, ''], 'sin rango: mensaje y duración');
  exactoPI(esperar, [atr(inputsRango(n7)[1], 'value'), finesDe(n7), botones(n7)[0][3]], ['', ['30/12/2026', '04/01/2027', '13/01/2027'], false], 'sin rango: campo final vacío, fines conservados y el botón de borrar habilitado');
  exactoPI(esperar, botones(lista(estadoConRango({ inicial: '', final: '' })))[0], ['Borrar Linea de Tiempo', 'borrarLineaDeTiempo', 'button', false], 'PI.25: con el rango totalmente vacío el botón de borrar sigue habilitado');
  // 8. Rango no válido.
  const n8 = lista(estadoConRango({ inicial: '2027-02-30', final: '2027-01-10' }));
  const er8 = erroresDe(n8);
  exactoPI(esperar, inputsRango(n8).map((i) => atr(i, 'aria-invalid')), ['true', undefined], 'PI.26 a: solo la fecha inicial marcada');
  exactoPI(esperar, [er8.hijos.length, er8.hijos[0].etiqueta, atr(er8.hijos[0], 'role'), er8.hijos[0].hijos.map((li) => li.textContent)], [1, 'ul', 'alert', ['Iniciativa 1: La Fecha Inicial no es una fecha válida.']], 'PI.26 a: la lista roja');
  exactoPI(esperar, [hay(estadoDe(n8), 'hidden'), hay(por(n8, 'data-cronograma', 'duracion')[0], 'hidden'), por(n8, 'data-cronograma', 'duracion')[0].textContent], [true, true, ''], 'PI.26 a: mensaje y duración ocultos');
  const n8c = lista(estadoConRango({ inicial: '2027-02-30', final: 'mañana' }));
  exactoPI(esperar, inputsRango(n8c).map((i) => atr(i, 'aria-invalid')), ['true', 'true'], 'PI.26 c: las dos marcadas');
  const n8i = lista(estadoConRango({ inicial: '2027-01-10', final: '2027-01-05' }));
  exactoPI(esperar, [erroresDe(n8i).hijos[0].hijos.map((li) => li.textContent), inputsRango(n8i).map((i) => hay(i, 'aria-invalid'))], [['La Fecha Inicial es Mayor que la Fecha Final'], [false, false]], 'PI.17 c: invertido, sin marcas');
  // 9. Actividad inválida.
  const s9 = estadoConRango(RANGO);
  s9.iniciativas[0].actividades[1].inicio = '2026-13-01';
  const n9 = lista(s9);
  const f9 = aplanarNodos(filasDe(n9)[1]);
  exactoPI(esperar, [atr(campo(f9, 'inicio'), 'aria-invalid'), hay(campo(f9, 'duracion'), 'aria-invalid'), finesDe(n9)], ['true', false, ['30/12/2026', '', '13/01/2027']], 'PI.26 d: marcas y fines');
  exactoPI(esperar, erroresDe(n9).hijos[0].hijos.map((li) => li.textContent), ['Iniciativa 1, Actividad 2: la fecha de inicio no es una fecha válida.'], 'PI.26 d: el error');
  const s9e = estadoConRango(RANGO);
  s9e.iniciativas[0].actividades[0].duracion = 'dos';
  const n9e = lista(s9e);
  const f9e = aplanarNodos(filasDe(n9e)[0]);
  exactoPI(esperar, [atr(campoDe(f9e, 0, 'duracion'), 'aria-invalid'), hay(campoDe(f9e, 0, 'inicio'), 'aria-invalid'), finesDe(n9e)[0]], ['true', false, ''], 'PI.26 e: marcas y fin');
  // 10. Nada choca con la Casa ni con las reglas CSS.
  const formaCampo = /^iniciativas\.0\.(rango\.(inicial|final)|actividades\.(\d+)\.(descripcion|responsable|inicio|duracion))$/;
  [[n1, 0], [n3, 3], [n8, 3]].forEach(([nodos, cantidad], k) => {
    const caso = 'caso ' + (k + 1);
    esperar(nodos.every((n) => !String(n.className || '').split(/\s+/).some((t) => ['errores', 'resultados', 'grafico'].includes(t))), caso + ': ninguna clase errores, resultados ni grafico');
    esperar(nodos.every((n) => ['data-casa', 'data-objetivo', 'data-nivel', 'data-ficha-lista', 'data-ficha'].every((a) => !hay(n, a))), caso + ': ningún gancho de la Casa');
    esperar(nodos.filter((n) => hay(n, 'data-campo')).every((n) => { const m = formaCampo.exec(atr(n, 'data-campo')); return m !== null && (m[3] === undefined || Number(m[3]) < cantidad); }), caso + ': todo data-campo tiene la forma esperada');
    esperar(nodos.filter((n) => hay(n, 'data-accion')).every((n) => ['borrarLineaDeTiempo', 'agregarActividad', 'quitarActividad', 'eliminarActividades', 'abrirSeguimiento'].includes(atr(n, 'data-accion'))), caso + ': todo data-accion es de las cinco');
    esperar(nodos.filter((n) => hay(n, 'data-mensaje')).every((n) => atr(n, 'data-mensaje') === 'actividades'), caso + ': el único data-mensaje es actividades');
  });
  // 11. El subnav y los dos grupos de pantalla.
  try {
    const pi = estadoConRango(RANGO);
    V.estadoPantallaPI.pantalla = 'casa';
    const a = V.formularioPI(pi);
    exactoPI(esperar, a.length, 4, 'formularioPI devuelve cuatro nodos');
    exactoPI(esperar, [a[0].etiqueta, a[0].className, atr(a[0], 'role'), atr(a[0], 'aria-label')], ['div', 'subnav-pi', 'group', 'Pantallas de Priorización de Iniciativas'], 'el subnav');
    exactoPI(esperar, a[0].hijos.map((b) => [b.etiqueta, atr(b, 'type'), atr(b, 'data-accion'), atr(b, 'data-pantalla'), b.textContent, atr(b, 'aria-current')]),
      [['button', 'button', 'pantallaPI', 'casa', 'Casa', 'true'], ['button', 'button', 'pantallaPI', 'cronograma', 'Cronograma', 'false']], 'botones del subnav con la Casa activa');
    exactoPI(esperar, [atr(a[1], 'data-pantalla-grupo'), hay(a[1], 'hidden'), atr(a[2], 'data-pantalla-grupo'), hay(a[2], 'hidden')], ['casa', false, 'cronograma', true], 'grupos con la Casa activa');
    exactoPI(esperar, [a[1].hijos.length, a[2].hijos.length], [V.formularioCasa(pi).length, V.formularioCronograma(pi).length], 'los grupos traen los formularios completos');
    V.estadoPantallaPI.pantalla = 'cronograma';
    const b = V.formularioPI(pi);
    exactoPI(esperar, b[0].hijos.map((x) => atr(x, 'aria-current')), ['false', 'true'], 'botones del subnav con el Cronograma activo');
    exactoPI(esperar, [hay(b[1], 'hidden'), hay(b[2], 'hidden')], [true, false], 'grupos con el Cronograma activo');
  } finally {
    V.estadoPantallaPI.pantalla = 'casa';
  }
});

prueba('X.34', 'El cronograma en el código: una sola llamada al dibujo, el cableado, las pantallas, el CSS y los nombres nuevos', (esperar) => {
  const guion = scriptPorId('app');
  const cuenta = (parte) => guion.split(parte).length - 1;
  const cuerpoDe = (nombre) => {
    const resto = guion.slice(guion.indexOf('function ' + nombre + '(') + 10);
    return resto.slice(0, resto.search(/\n    (function |const )/));
  };
  // 1. Los literales aparecen una sola vez.
  ['Se llegó al número máximo de Actividades', TEXTO_SIN_INICIATIVA, TEXTO_SIN_RANGO, CONFIRMA_BORRAR, CONFIRMA_QUITAR, CONFIRMA_ELIMINAR,
    'Borrar Linea de Tiempo', 'Eliminar Actividades', '+ Agregar actividad', '− Quitar la última actividad', 'Todavía no hay actividades.', 'Rango temporal estimado'
  ].forEach((literal) => exactoPI(esperar, cuenta(literal), 1, 'aparece una vez: ' + literal));
  // 2. La única llamada al dibujo.
  exactoPI(esperar, cuenta('.dibujarCronograma('), 1, '.dibujarCronograma( aparece una vez');
  esperar(cuerpoDe('sincronizarCronogramaPI').includes('.dibujarCronograma('), 'esa llamada debía estar en sincronizarCronogramaPI');
  // 3. El cableado.
  [
    "if (evento.type === 'change' && objetivo.dataset.cronograma === 'iniciativa') {",
    'elegirIniciativaCronogramaPI(objetivo.value);',
    "if (RUTA_DURACION_PI.test(campo) && evento.type === 'input') return;",
    "mostrarMensajePI(campo.startsWith('escala.') ? 'escala' : (campo.includes('.avances.') ? 'avances' : 'actividades'), escritura.mensaje);",
    'alEscribirCronogramaPI(campo);',
    "case 'pantallaPI':",
    'mostrarPantallaPI(boton.dataset.pantalla);',
    "case 'agregarActividad':",
    "case 'quitarActividad':",
    "case 'eliminarActividades':",
    "case 'borrarLineaDeTiempo':",
    'ejecutarAccionCronogramaPI(boton.dataset.accion);',
    "case 'PI': nodos = formularioPI(datos); break;",
    "if (matriz === 'PI') sincronizarPantallaPI();",
    'return { casa: evaluarCasaPI(estado.datos.PI), cronograma: evaluarCronogramaPI(estado.datos.PI), seguimiento: evaluarSeguimientoPI(estado.datos.PI, indiceActividad) };'
  ].forEach((linea) => exactoPI(esperar, cuenta(linea), 1, 'aparece una vez: ' + linea));
  exactoPI(esperar, cuenta("matriz !== 'PI') seccionDe(matriz).querySelector('.grafico').replaceChildren();"), 2, 'el vaciado del gráfico excluye a PI en sus dos ramas');
  // 4. Orden dentro de despacharEvento.
  const posEscritura = guion.indexOf('const escritura = escribirCampoPI(');
  const posAl = guion.indexOf('alEscribirCronogramaPI(campo);');
  const posGuardado = guion.lastIndexOf('guardarEstado(estado);', posAl);
  esperar(posEscritura >= 0 && posEscritura < posGuardado && posGuardado < posAl, 'alEscribirCronogramaPI va después de escribir y de guardar');
  esperar(posAl < guion.indexOf("if (!campo.includes('.ficha.')) actualizarMatriz(matriz);"), 'alEscribirCronogramaPI va antes del recálculo de la Casa');
  const posEscala = guion.indexOf("if (campo.startsWith('escala.') && evento.type === 'input') return;");
  const posDuracion = guion.indexOf("if (RUTA_DURACION_PI.test(campo) && evento.type === 'input') return;");
  esperar(posEscala >= 0 && posEscala < posDuracion && posDuracion < posEscritura, 'el guardia de la duración va después del de la escala y antes de escribir');
  // 5. Cuerpos de las funciones de pantalla.
  const tiene = (nombre, presentes, ausentes) => {
    const cuerpo = cuerpoDe(nombre);
    presentes.forEach((parte) => esperar(cuerpo.includes(parte), nombre + ' debía contener ' + parte));
    ausentes.forEach((parte) => esperar(!cuerpo.includes(parte), nombre + ' no debía contener ' + parte));
  };
  tiene('alEscribirCronogramaPI', [], ['actualizarMatriz(', 'renderFormulario(', 'guardarEstado(']);
  tiene('mostrarPantallaPI', ['reconstruirCronogramaPI();'], ['guardarEstado(', 'actualizarMatriz(']);
  tiene('sincronizarCronogramaPI', ['replaceChildren('], ['formularioCronograma(', 'guardarEstado(', 'actualizarMatriz(']);
  tiene('sincronizarPantallaPI', ['sincronizarCronogramaPI(', "'.errores'", "'.resultados'", "'.grafico'", '[data-pantalla-grupo="casa"]', '[data-pantalla-grupo="cronograma"]', 'aria-current'], ['guardarEstado(']);
  tiene('reconstruirCronogramaPI', ['formularioCronograma(estado.datos.PI)'], ['guardarEstado(']);
  tiene('elegirIniciativaCronogramaPI', ['limpiarMensajesPI();', 'guardarEstado(estado);', 'reconstruirCronogramaPI();'], ['actualizarMatriz(']);
  tiene('ejecutarAccionCronogramaPI', ['limpiarMensajesPI();', 'guardarEstado(estado);', 'reconstruirCronogramaPI();', 'confirmarAccion'], ['actualizarMatriz(']);
  // 6. Las funciones puras y los constructores no tocan el navegador.
  ['actividadNuevaPI', 'iniciativaElegidaVigentePI', 'iniciativasConDescripcionPI', 'accionCronogramaPI', 'evaluarCronogramaPI', 'modeloCronogramaPI', 'formularioCronograma', 'formularioPI'].forEach((nombre) =>
    tiene(nombre, [], ['Date', 'document', 'window', 'localStorage', 'innerHTML', 'setTimeout', 'setInterval', 'Math.random', 'eval(', 'confirm(']));
  // 7. Los 21 nombres nuevos se declaran una vez.
  ['MAXIMO_ACTIVIDADES_PI', 'MENSAJE_MAXIMO_ACTIVIDADES_PI', 'MENSAJES_ESTADO_CRONOGRAMA_PI', 'CONFIRMACIONES_CRONOGRAMA_PI', 'RUTA_DURACION_PI', 'estadoPantallaPI'].forEach((nombre) =>
    exactoPI(esperar, cuenta('\n    const ' + nombre + ' '), 1, 'const declarada una vez: ' + nombre));
  ['actividadNuevaPI', 'iniciativaElegidaVigentePI', 'iniciativasConDescripcionPI', 'accionCronogramaPI', 'evaluarCronogramaPI', 'modeloCronogramaPI', 'formularioCronograma', 'formularioPI',
    'sincronizarPantallaPI', 'mostrarPantallaPI', 'reconstruirCronogramaPI', 'sincronizarCronogramaPI', 'elegirIniciativaCronogramaPI', 'ejecutarAccionCronogramaPI', 'alEscribirCronogramaPI'].forEach((nombre) =>
    exactoPI(esperar, cuenta('\n    function ' + nombre + '('), 1, 'función declarada una vez: ' + nombre));
  // 8. El CSS.
  const css = html.slice(html.indexOf('<style>'), html.indexOf('</style>'));
  [
    '    /* Priorización de Iniciativas (PI): la pantalla del cronograma */',
    '    .subnav-pi { display: flex; gap: 0.35rem; margin: 0 0 1rem; }',
    '    .subnav-pi button[aria-current="true"] { background: #1f4e79; color: #fff; border-color: #1f4e79; }',
    '    .cronograma-errores ul { margin: 0.5rem 0; padding: 0.5rem 0.5rem 0.5rem 1.75rem; background: #fdecea; border: 1px solid #f1a9a0; border-radius: 4px; color: #7a1c14; }',
    '    .cronograma-rango label { display: inline-block; margin: 0 1rem 0.5rem 0; }',
    '    input.duracion-pi { width: 4.5rem; }',
    '    .fin-pi { white-space: nowrap; font-variant-numeric: tabular-nums; }'
  ].forEach((linea) => exactoPI(esperar, css.split(linea + '\n').length - 1, 1, 'la regla aparece una vez: ' + linea.trim()));
  esperar(css.indexOf('/* Priorización de Iniciativas (PI): la pantalla del cronograma */') > css.indexOf('.g-texto-error { fill: #7a1c14; }'), 'el bloque nuevo viene después de la última regla del cronograma');
  // 9. Comentarios desactualizados.
  ['Por ahora solo existe la Casa', 'el seguimiento llega en un commit posterior', 'El cronograma y el seguimiento llegan en commits posteriores'].forEach((viejo) =>
    exactoPI(esperar, cuenta(viejo), 0, 'ya no existe: ' + viejo));
  // 10. El marcado no cambia.
  const marcado = html.replace(/<style>[\s\S]*?<\/style>/, '').replace(/<script[\s\S]*?<\/script>/g, '');
  ['subnav-pi', 'data-cronograma', 'data-pantalla-grupo'].forEach((parte) => esperar(!marcado.includes(parte), 'el marcado no debía contener ' + parte));
});

// ---------------------------------------------------------------------------
// Commit 8 de la Construction II del Módulo 4: la Vista del Seguimiento (X.35 a X.39). Los valores esperados se transcriben de la
// especificación del commit y de las pruebas PI.21 a PI.27 de "Elaboration I — Módulo 4" de VUP.md. La suite no ejecuta eventos ni el
// DOM real: comprueba las funciones puras, los constructores de nodos sobre el DOM simulado y el cableado leyendo el texto del script.
// ---------------------------------------------------------------------------

function cargarVistaSeguimientoPI() {
  const contexto = vm.createContext({ console });
  const interfaz = vm.runInContext(
    scriptPorId('app') + '\n;({ MAXIMO_AVANCES_PI, MENSAJE_MAXIMO_AVANCES_PI, CONFIRMACION_QUITAR_AVANCE_PI, TEXTOS_SEGUIMIENTO_PI, RUTA_FECHA_AVANCE_PI, RUTA_PORCENTAJE_AVANCE_PI, estadoPantallaPI, avanceNuevoPI, actividadSeguimientoVigentePI, accionSeguimientoPI, evaluarSeguimientoPI, porcentajeSeguimientoPI, modeloSeguimientoPI, pestanaActivaPI, formularioSeguimiento, formularioCronograma, formularioPI, escribirCampoPI, evaluarPI });',
    contexto
  );
  // document se asigna después de cargar el script: así la rutina de arranque no corre.
  contexto.document = { createElement: nodoSimulado };
  return interfaz;
}
// Estado de la prueba PI.22: los tres casos de avances, uno por actividad de la iniciativa 1 (el caso A ya viene en estadoPI18).
const estadoPI22 = () => {
  const e = estadoPI25();
  e.iniciativas[0].actividades[0].avances = [
    { fecha: '2026-12-30', comentario: 'Revisión', porcentaje: 20 }, { fecha: '2026-12-28', comentario: 'Sin dato', porcentaje: '' }, { fecha: '2026-12-29', comentario: 'Entrega', porcentaje: 30 }
  ];
  e.iniciativas[0].actividades[2].avances = [{ fecha: '2027-01-09', comentario: 'Primera', porcentaje: 60 }, { fecha: '2027-01-12', comentario: 'Segunda', porcentaje: 70 }];
  return e;
};
const avancesEnBlanco = (n) => Array.from({ length: n }, () => ({ fecha: '', comentario: '', porcentaje: '' }));
const TXT_SIN_FECHAS = 'Defina la Fecha de Inicio y/o la Fecha Final';
const TXT_LIMITES = 'Ingrese Fechas entre los límites de la Fecha de Inicio y la Fecha Final mostrados en la parte superior';
const TXT_FECHA_AVANCE = 'La fecha del avance no es una fecha válida.';
const TXT_PORCENTAJE = 'El % ejecutado debe ser un número mayor o igual que 0.';
const TXT_QUITAR_AVANCE = '¿Está seguro que desea quitar el último avance?';
const AVISO_FECHA = 'La fecha no existe en el calendario.';
const AVISO_FUERA = 'La fecha queda fuera de las fechas de la actividad.';
const AVISO_CIEN = 'El acumulado pasa de 100 %.';
const ERR_FECHA_A2 = 'Iniciativa 1, Actividad 2, Avance 2: la fecha no existe en el calendario.';
const ERR_PORCENTAJE_A2 = 'Iniciativa 1, Actividad 2, Avance 2: el % ejecutado debe ser un número mayor o igual que 0.';
const renglon = (acumulado, restante, avisos, fechaInvalida, porcentajeInvalido) => ({
  acumulado, restante, avisos: avisos || [], fechaInvalida: fechaInvalida === true, porcentajeInvalido: porcentajeInvalido === true
});
const CERRADO = { estado: 'cerrado', iniciativa: null, actividad: null, errores: [], detalle: [], resultado: null };

prueba('X.35', 'Seguimiento: constantes, actividad vigente, acciones, evaluación y modelo con los casos A, B y C (PI.21, PI.22, PI.23, PI.25, PI.26, PI.27)', (esperar) => {
  const V = cargarVistaSeguimientoPI();
  // 1. Las constantes, escritas a mano.
  exactoPI(esperar, V.MAXIMO_AVANCES_PI, 20, 'MAXIMO_AVANCES_PI');
  exactoPI(esperar, V.MENSAJE_MAXIMO_AVANCES_PI, 'Se llegó al número máximo de Avances', 'MENSAJE_MAXIMO_AVANCES_PI');
  exactoPI(esperar, V.CONFIRMACION_QUITAR_AVANCE_PI, TXT_QUITAR_AVANCE, 'CONFIRMACION_QUITAR_AVANCE_PI');
  exactoPI(esperar, V.TEXTOS_SEGUIMIENTO_PI, {
    sinFechas: TXT_SIN_FECHAS, sinAvances: 'Todavía no hay avances.', sinCalcular: 'Sin calcular', fechaInvalida: AVISO_FECHA, fueraDeFechas: AVISO_FUERA, pasaDe100: AVISO_CIEN
  }, 'TEXTOS_SEGUIMIENTO_PI');
  // 2. avanceNuevoPI y pestanaActivaPI.
  const a1 = V.avanceNuevoPI();
  exactoPI(esperar, [a1, a1 !== V.avanceNuevoPI()], [{ fecha: '', comentario: '', porcentaje: '' }, true], 'avance en blanco y objetos distintos');
  exactoPI(esperar, ['casa', 'cronograma', 'seguimiento'].map((p) => V.pestanaActivaPI(p)), ['casa', 'cronograma', 'cronograma'], 'pestaña marcada del subnav');
  // 3. porcentajeSeguimientoPI.
  exactoPI(esperar, [30, 75, 0, 100, 130, -30, 0.1 + 0.2, 33.333333, 66.666666, -0.001, 12.5, 1234.5].map((v) => V.porcentajeSeguimientoPI(v)),
    ['30.00 %', '75.00 %', '0.00 %', '100.00 %', '130.00 %', '−30.00 %', '0.30 %', '33.33 %', '66.67 %', '0.00 %', '12.50 %', '1234.50 %'], 'texto de un porcentaje');
  // 4. actividadSeguimientoVigentePI.
  const p4 = estadoPI22();
  const antes4 = JSON.stringify(p4);
  exactoPI(esperar, [0, 1, 2].map((i) => V.actividadSeguimientoVigentePI(p4, i)), [0, 1, 2], 'índices vigentes');
  exactoPI(esperar, [3, -1, 1.5, '1', null, undefined, NaN].map((i) => V.actividadSeguimientoVigentePI(p4, i)), [null, null, null, null, null, null, null], 'índices no vigentes');
  exactoPI(esperar, JSON.stringify(p4), antes4, 'la función es pura');
  [['duración vacía', 'duracion', '', 5], ['inicio vacío', 'inicio', '', '2026-12-31'], ['inicio inexistente', 'inicio', '2026-13-01', '2026-12-31'],
    ['duración no numérica', 'duracion', 'dos', 5], ['duración 0', 'duracion', 0, 5]].forEach(([nombre, campo, malo, bueno]) => {
    const p = estadoPI22();
    p.iniciativas[0].actividades[1][campo] = malo;
    exactoPI(esperar, [V.actividadSeguimientoVigentePI(p, 1), V.actividadSeguimientoVigentePI(p, 0)], [null, 0], nombre + ': la actividad deja de ser vigente');
    p.iniciativas[0].actividades[1][campo] = bueno;
    exactoPI(esperar, V.actividadSeguimientoVigentePI(p, 1), 1, nombre + ': al restaurarla vuelve a ser vigente');
  });
  const sinRango = estadoPI22();
  sinRango.iniciativas[0].rango = { inicial: '', final: '' };
  exactoPI(esperar, V.actividadSeguimientoVigentePI(sinRango, 1), 1, 'PI.25: no depende del rango');
  const elegida1 = estadoPI22();
  elegida1.iniciativaElegida = 1;
  exactoPI(esperar, [V.actividadSeguimientoVigentePI(elegida1, 0), V.actividadSeguimientoVigentePI(elegida1, 1)], [0, null], 'con la iniciativa 2 elegida');
  const ninguna = estadoPI22();
  ninguna.iniciativaElegida = null;
  exactoPI(esperar, V.actividadSeguimientoVigentePI(ninguna, 1), null, 'sin iniciativa elegida');
  const sinDescripcion = estadoPI22();
  sinDescripcion.iniciativas[0].descripcion = '  ';
  exactoPI(esperar, V.actividadSeguimientoVigentePI(sinDescripcion, 1), null, 'iniciativa elegida sin descripción');
  // 5. accionSeguimientoPI.
  const accion = (pi, indice, nombre, respuesta) => { const c = contarConfirmaciones(respuesta); return { r: V.accionSeguimientoPI(pi, indice, nombre, c), c }; };
  const a = estadoPI22();
  const antesA = copiaPI(a);
  const ra = accion(a, 1, 'agregarAvance', true);
  exactoPI(esperar, [ra.r, a.iniciativas[0].actividades[1].avances.length, ra.c.llamadas.length], ['agregado', 4, 0], 'agregar: resultado, cantidad y sin confirmación');
  exactoPI(esperar, a.iniciativas[0].actividades[1].avances[3], { fecha: '', comentario: '', porcentaje: '' }, 'el cuarto avance está en blanco');
  exactoPI(esperar, [a.iniciativas[0].actividades[1].avances.slice(0, 3), a.iniciativas[0].actividades[0], a.iniciativas[0].actividades[2], a.iniciativas[1]],
    [antesA.iniciativas[0].actividades[1].avances, antesA.iniciativas[0].actividades[0], antesA.iniciativas[0].actividades[2], antesA.iniciativas[1]], 'agregar no toca lo demás');
  const b = estadoPI22();
  b.iniciativas[0].actividades[1].avances = avancesEnBlanco(19);
  exactoPI(esperar, [accion(b, 1, 'agregarAvance', true).r, b.iniciativas[0].actividades[1].avances.length], ['agregado', 20], 'de 19 a 20');
  const antesB = JSON.stringify(b);
  const rb = accion(b, 1, 'agregarAvance', true);
  exactoPI(esperar, [rb.r, b.iniciativas[0].actividades[1].avances.length, JSON.stringify(b), rb.c.llamadas.length], ['maximo', 20, antesB, 0], 'PI.23: con 20 llega al máximo');
  const c = estadoPI22();
  const rc = accion(c, 1, 'quitarAvance', true);
  exactoPI(esperar, [rc.r, c.iniciativas[0].actividades[1].avances, rc.c.llamadas], ['quitado', avancesA(false).slice(0, 2), [TXT_QUITAR_AVANCE]], 'quitar el último con confirmación');
  [false, undefined, 'true', 1, null].forEach((respuesta) => {
    const c2 = estadoPI22();
    const rc2 = accion(c2, 1, 'quitarAvance', respuesta);
    exactoPI(esperar, [rc2.r, JSON.stringify(c2), rc2.c.llamadas.length], ['cancelado', JSON.stringify(estadoPI22()), 1], 'quitar con la respuesta ' + String(respuesta));
  });
  const d = estadoPI22();
  d.iniciativas[0].actividades[1].avances[2] = V.avanceNuevoPI();
  const rd = accion(d, 1, 'quitarAvance', true);
  exactoPI(esperar, [rd.r, d.iniciativas[0].actividades[1].avances.length, rd.c.llamadas.length], ['quitado', 2, 1], 'quitar un avance en blanco pide confirmación');
  const e = estadoPI22();
  e.iniciativas[0].actividades[1].avances = [];
  const re = accion(e, 1, 'quitarAvance', true);
  exactoPI(esperar, [re.r, re.c.llamadas.length], ['sinElementos', 0], 'quitar sin avances');
  const f = estadoPI22();
  accion(f, 2, 'agregarAvance', true);
  exactoPI(esperar, f.iniciativas[0].actividades.map((x) => x.avances.length), [3, 3, 3], 'actúa sobre la actividad indicada');
  [[7, () => {}], [-1, () => {}], [null, () => {}], [1.5, () => {}], [1, (p) => { p.iniciativas[0].actividades[1].duracion = ''; }], [1, (p) => { p.iniciativaElegida = null; }]].forEach(([indice, preparar], k) => {
    ['agregarAvance', 'quitarAvance'].forEach((nombre) => {
      const g = estadoPI22();
      preparar(g);
      const antes = JSON.stringify(g);
      const rg = accion(g, indice, nombre, true);
      exactoPI(esperar, [rg.r, rg.c.llamadas.length, JSON.stringify(g)], ['sinActividad', 0, antes], 'caso ' + (k + 1) + ': ' + nombre + ' sin actividad vigente');
    });
  });
  [1, 99].forEach((indice) => ['otra', 'agregar', ''].forEach((nombre) => {
    const h = estadoPI22();
    const rh = accion(h, indice, nombre, true);
    exactoPI(esperar, [rh.r, rh.c.llamadas.length, JSON.stringify(h)], ['desconocida', 0, JSON.stringify(estadoPI22())], 'acción desconocida ' + JSON.stringify(nombre) + ' con el índice ' + indice);
  }));
  const i = estadoPI22();
  i.iniciativaElegida = 1;
  const antesI = copiaPI(i);
  const ri = accion(i, 0, 'agregarAvance', true);
  exactoPI(esperar, [ri.r, i.iniciativas[1].actividades[0].avances, i.iniciativas[0]], ['agregado', [{ fecha: '', comentario: '', porcentaje: '' }], antesI.iniciativas[0]], 'actúa sobre la iniciativa elegida');
  // 6. evaluarSeguimientoPI.
  const evaluar = (pi, indice) => V.evaluarSeguimientoPI(pi, indice);
  const cols = (ev, campo) => ev.resultado.renglones.map((x) => x[campo]);
  const p6 = estadoPI22();
  const antes6 = JSON.stringify(p6);
  [null, 5, -1].forEach((indice) => exactoPI(esperar, evaluar(p6, indice), CERRADO, 'cerrado con el índice ' + indice));
  const sinElegida = estadoPI22();
  sinElegida.iniciativaElegida = null;
  exactoPI(esperar, evaluar(sinElegida, 1), CERRADO, 'cerrado sin iniciativa elegida');
  const eA = evaluar(p6, 1);
  exactoPI(esperar, [eA.estado, eA.iniciativa, eA.actividad, eA.errores, eA.detalle, eA.resultado.estado, cols(eA, 'acumulado'), cols(eA, 'restante')],
    ['ok', 0, 1, [], [], 'ok', [30, 75, 100], [70, 25, 0]], 'caso A');
  const eB = evaluar(p6, 0);
  exactoPI(esperar, [eB.estado, cols(eB, 'acumulado'), cols(eB, 'restante')], ['ok', [20, 20, 50], [80, 80, 50]], 'caso B');
  const eC = evaluar(p6, 2);
  exactoPI(esperar, [eC.estado, cols(eC, 'acumulado'), cols(eC, 'restante'), cols(eC, 'pasaDe100')], ['ok', [60, 130], [40, -30], [false, true]], 'caso C');
  exactoPI(esperar, JSON.stringify(p6), antes6, 'evaluarSeguimientoPI no cambia pi');
  const pf = estadoPI22();
  pf.iniciativas[0].actividades[1].avances[1].fecha = '2027-02-30';
  const eF = evaluar(pf, 1);
  exactoPI(esperar, [eF.estado, eF.errores, eF.detalle, cols(eF, 'fechaInvalida'), cols(eF, 'acumulado'), cols(eF, 'restante')],
    ['ok', [ERR_FECHA_A2], [detalleSeguimiento(0, 1, 1)], [false, true, false], [30, 75, 100], [70, 25, 0]], 'PI.26 f');
  const pg = estadoPI22();
  pg.iniciativas[0].actividades[1].avances[1].porcentaje = 'abc';
  const eG = evaluar(pg, 1);
  exactoPI(esperar, [eG.estado, eG.errores, eG.detalle, cols(eG, 'acumulado'), cols(eG, 'restante')],
    ['invalido', [ERR_PORCENTAJE_A2], [detalleSeguimiento(0, 1, 1)], [null, null, null], [null, null, null]], 'PI.26 g');
  const eG3 = evaluar(pg, 2);
  exactoPI(esperar, [eG3.estado, eG3.errores, cols(eG3, 'acumulado')], ['ok', [], [60, 130]], 'PI.26 g: la actividad 3 no se afecta');
  pg.iniciativas[0].actividades[1].avances[1].porcentaje = 45;
  exactoPI(esperar, cols(evaluar(pg, 1), 'acumulado'), [30, 75, 100], 'PI.26 g: al restaurar el porcentaje');
  // Cada actividad recibe solo sus errores.
  const ph = estadoPI22();
  ph.iniciativas[0].actividades[1].avances[1].fecha = '2027-02-30';
  ph.iniciativas[0].actividades[2].avances[0].fecha = '2027-02-30';
  ph.iniciativas[0].actividades[0].avances[2].porcentaje = 'abc';
  ph.iniciativas[0].rango = { inicial: '2027-01-10', final: '2027-01-05' };
  ph.objetivos[0].importancia = 'abc';
  ph.iniciativas[1].actividades[0].avances = [{ fecha: '2027-02-30', comentario: '', porcentaje: 10 }];
  const antesH = JSON.stringify(ph);
  exactoPI(esperar, evaluar(ph, 1).errores, [ERR_FECHA_A2], 'errores de la actividad 2');
  const eH3 = evaluar(ph, 2);
  exactoPI(esperar, [eH3.errores, eH3.detalle], [['Iniciativa 1, Actividad 3, Avance 1: la fecha no existe en el calendario.'], [detalleSeguimiento(0, 2, 0)]], 'errores de la actividad 3');
  exactoPI(esperar, evaluar(ph, 0).errores, ['Iniciativa 1, Actividad 1, Avance 3: el % ejecutado debe ser un número mayor o igual que 0.'], 'errores de la actividad 1');
  exactoPI(esperar, validarPI(ph).errores.includes('Iniciativa 2, Actividad 1, Avance 1: la fecha no existe en el calendario.'), true, 'el Validador sí da el error de la iniciativa 2');
  exactoPI(esperar, JSON.stringify(ph), antesH, 'evaluarSeguimientoPI no cambia pi con errores');
  // 7. modeloSeguimientoPI.
  const modelo = (pi, indice) => V.modeloSeguimientoPI(pi, V.evaluarSeguimientoPI(pi, indice));
  exactoPI(esperar, modelo(p6, null), { iniciativa: '', actividad: '', inicio: '', fin: '', limites: null, errores: [], renglones: [] }, 'modelo cerrado');
  exactoPI(esperar, modelo(p6, 1), {
    iniciativa: 'Iniciativa 1: Plan de expansión', actividad: 'Actividad 2: Desarrollo', inicio: '31/12/2026', fin: '04/01/2027', limites: { inicio: '2026-12-31', fin: '2027-01-04' }, errores: [],
    renglones: [renglon('30.00 %', '70.00 %'), renglon('75.00 %', '25.00 %'), renglon('100.00 %', '0.00 %')]
  }, 'modelo del caso A');
  const mB = modelo(p6, 0);
  exactoPI(esperar, [mB.actividad, mB.inicio, mB.fin, mB.limites, mB.renglones], ['Actividad 1: Diseño', '28/12/2026', '30/12/2026', { inicio: '2026-12-28', fin: '2026-12-30' },
    [renglon('20.00 %', '80.00 %'), renglon('20.00 %', '80.00 %'), renglon('50.00 %', '50.00 %')]], 'modelo del caso B: sin avisos');
  const mC = modelo(p6, 2);
  exactoPI(esperar, [mC.actividad, mC.inicio, mC.fin, mC.limites, mC.renglones], ['Actividad 3: Pruebas', '08/01/2027', '13/01/2027', { inicio: '2027-01-08', fin: '2027-01-13' },
    [renglon('60.00 %', '40.00 %'), renglon('130.00 %', '−30.00 %', [AVISO_CIEN])]], 'modelo del caso C');
  const mF = modelo(pf, 1);
  exactoPI(esperar, [mF.renglones, mF.errores], [[renglon('30.00 %', '70.00 %'), renglon('75.00 %', '25.00 %', [AVISO_FECHA], true), renglon('100.00 %', '0.00 %')], [ERR_FECHA_A2]], 'modelo de PI.26 f');
  const pg2 = estadoPI22();
  pg2.iniciativas[0].actividades[1].avances[1].porcentaje = 'abc';
  const mG = modelo(pg2, 1);
  exactoPI(esperar, [mG.renglones, mG.errores], [[renglon('Sin calcular', 'Sin calcular'), renglon('Sin calcular', 'Sin calcular', [], false, true), renglon('Sin calcular', 'Sin calcular')], [ERR_PORCENTAJE_A2]], 'modelo de PI.26 g');
  const p27 = estadoPI22();
  p27.iniciativas[0].actividades[1].duracion = 2;
  const m27 = modelo(p27, 1);
  exactoPI(esperar, [m27.fin, m27.limites.fin, m27.renglones.map((x) => x.avisos), m27.renglones.map((x) => x.acumulado), m27.renglones.map((x) => x.restante)],
    ['01/01/2027', '2027-01-01', [[], [AVISO_FUERA], [AVISO_FUERA]], ['30.00 %', '75.00 %', '100.00 %'], ['70.00 %', '25.00 %', '0.00 %']], 'PI.27: duración 2');
  p27.iniciativas[0].actividades[1].duracion = 5;
  exactoPI(esperar, modelo(p27, 1).renglones.map((x) => x.avisos), [[], [], []], 'PI.27: al volver a 5 los avisos desaparecen');
  p27.iniciativas[0].actividades[1].inicio = '2027-01-02';
  const m27b = modelo(p27, 1);
  exactoPI(esperar, [m27b.inicio, m27b.fin, m27b.renglones.map((x) => x.avisos)], ['02/01/2027', '06/01/2027', [[AVISO_FUERA], [], []]], 'PI.27: inicio 02/01/2027');
  const ph2 = estadoPI22();
  ph2.iniciativas[0].actividades[2].avances[1].fecha = '2027-02-30';
  exactoPI(esperar, modelo(ph2, 2).renglones[1], renglon('130.00 %', '−30.00 %', [AVISO_FECHA, AVISO_CIEN], true), 'dos avisos: fecha y acumulado');
  ph2.iniciativas[0].actividades[2].avances[1].fecha = '2027-01-20';
  exactoPI(esperar, modelo(ph2, 2).renglones[1], renglon('130.00 %', '−30.00 %', [AVISO_FUERA, AVISO_CIEN]), 'dos avisos: fuera de fechas y acumulado');
  const sd = estadoPI22();
  sd.iniciativas[0].actividades[1].descripcion = '';
  exactoPI(esperar, modelo(sd, 1).actividad, 'Actividad 2 (sin descripción)', 'actividad sin descripción');
  // 8. evaluarPI.
  const pe = estadoPI22();
  exactoPI(esperar, Object.keys(V.evaluarPI({ datos: { PI: pe } })), ['casa', 'cronograma', 'seguimiento'], 'claves de evaluarPI');
  exactoPI(esperar, [V.evaluarPI({ datos: { PI: pe } }).seguimiento, V.evaluarPI({ datos: { PI: pe } }, 1).seguimiento.estado], [CERRADO, 'ok'], 'seguimiento sin y con índice');
  pe.objetivos[0].importancia = 'abc';
  pe.iniciativas[0].rango = { inicial: '2027-01-10', final: '2027-01-05' };
  const evE = V.evaluarPI({ datos: { PI: pe } }, 1);
  exactoPI(esperar, [evE.casa.estado, evE.cronograma.estado, evE.seguimiento.estado, evE.seguimiento.errores], ['invalida', 'rangoInvalido', 'ok', []], 'unidades independientes');
});

prueba('X.36', 'Seguimiento: escritura de la fecha y del % ejecutado, rechazadas o tal como llegan (PI.23, PI.26)', (esperar) => {
  const V = cargarVistaSeguimientoPI();
  const aceptado = { aceptado: true, mensaje: null };
  const rechazo = (mensaje) => ({ aceptado: false, mensaje });
  const ruta = (l, m, campo) => 'iniciativas.0.actividades.' + l + '.avances.' + m + '.' + campo;
  const dato = (pi, l, m, campo) => pi.iniciativas[0].actividades[l].avances[m][campo];
  // 1. Las rutas.
  ['iniciativas.0.actividades.1.avances.0.fecha', 'iniciativas.12.actividades.49.avances.19.fecha'].forEach((r) => exactoPI(esperar, V.RUTA_FECHA_AVANCE_PI.test(r), true, 'fecha acepta ' + r));
  const captura = V.RUTA_FECHA_AVANCE_PI.exec('iniciativas.3.actividades.7.avances.2.fecha');
  exactoPI(esperar, [captura[1], captura[2]], ['3', '7'], 'la fecha captura la iniciativa y la actividad');
  ['iniciativas.0.actividades.1.avances.0.comentario', 'iniciativas.0.actividades.1.avances.0.porcentaje', 'iniciativas.0.actividades.1.avances.fecha', 'xiniciativas.0.actividades.1.avances.0.fecha',
    'iniciativas.0.actividades.1.avances.0.fecha.x', 'iniciativas.0.actividades.1.inicio', 'iniciativas.0.rango.inicial', 'iniciativas.a.actividades.1.avances.0.fecha', ''].forEach((r) =>
    exactoPI(esperar, V.RUTA_FECHA_AVANCE_PI.test(r), false, 'fecha rechaza ' + JSON.stringify(r)));
  ['iniciativas.0.actividades.1.avances.0.porcentaje', 'iniciativas.12.actividades.49.avances.19.porcentaje'].forEach((r) => exactoPI(esperar, V.RUTA_PORCENTAJE_AVANCE_PI.test(r), true, 'porcentaje acepta ' + r));
  ['iniciativas.0.actividades.1.avances.0.fecha', 'iniciativas.0.actividades.1.avances.0.comentario', 'iniciativas.0.actividades.1.avances.0.porcentaje.x', 'iniciativas.0.actividades.1.porcentaje',
    'xiniciativas.0.actividades.1.avances.0.porcentaje', ''].forEach((r) => exactoPI(esperar, V.RUTA_PORCENTAJE_AVANCE_PI.test(r), false, 'porcentaje rechaza ' + JSON.stringify(r)));
  // 2. PI.23: fechas contra los límites de la actividad 2 (31/12/2026 al 04/01/2027).
  const p2 = estadoPI22();
  const antes2 = JSON.stringify(p2);
  ['2026-12-30', '2027-01-05'].forEach((v) => {
    exactoPI(esperar, V.escribirCampoPI(p2, ruta(1, 0, 'fecha'), v), rechazo(TXT_LIMITES), 'se rechaza ' + v);
    exactoPI(esperar, JSON.stringify(p2), antes2, 'el estado sigue igual tras ' + v);
  });
  ['2026-12-31', '2027-01-04'].forEach((v) => {
    exactoPI(esperar, V.escribirCampoPI(p2, ruta(1, 0, 'fecha'), v), aceptado, 'se acepta ' + v);
    exactoPI(esperar, dato(p2, 1, 0, 'fecha'), v, 'queda guardada ' + v);
  });
  exactoPI(esperar, [V.escribirCampoPI(p2, ruta(1, 0, 'fecha'), ''), dato(p2, 1, 0, 'fecha')], [aceptado, ''], 'el blanco se acepta');
  // 3. Fechas que no existen o no tienen la forma.
  const p3 = estadoPI22();
  const antes3 = JSON.stringify(p3);
  ['2027-02-30', 'mañana', '2026-13-01', '01/01/2027'].forEach((v) => {
    exactoPI(esperar, V.escribirCampoPI(p3, ruta(1, 0, 'fecha'), v), rechazo(TXT_FECHA_AVANCE), 'se rechaza ' + v);
    exactoPI(esperar, JSON.stringify(p3), antes3, 'el estado sigue igual tras ' + v);
  });
  // 4. Los límites son los de la actividad de la ruta.
  const p4 = estadoPI22();
  p4.iniciativas[0].rango = { inicial: '', final: '' };
  exactoPI(esperar, [V.escribirCampoPI(p4, ruta(1, 2, 'fecha'), '2027-01-02'), dato(p4, 1, 2, 'fecha')], [aceptado, '2027-01-02'], 'con el rango en blanco se acepta');
  exactoPI(esperar, [V.escribirCampoPI(p4, ruta(2, 0, 'fecha'), '2027-01-09'), dato(p4, 2, 0, 'fecha')], [aceptado, '2027-01-09'], 'actividad 3: dentro de sus fechas');
  exactoPI(esperar, V.escribirCampoPI(p4, ruta(2, 0, 'fecha'), '2027-01-04'), rechazo(TXT_LIMITES), 'actividad 3: fuera de sus fechas');
  exactoPI(esperar, [V.escribirCampoPI(p4, ruta(0, 0, 'fecha'), '2026-12-29'), V.escribirCampoPI(p4, ruta(0, 0, 'fecha'), '2026-12-31')], [aceptado, rechazo(TXT_LIMITES)], 'actividad 1: 29 sí y 31 no');
  const p4b = estadoPI22();
  p4b.iniciativas[0].actividades[1].duracion = '';
  const antes4b = JSON.stringify(p4b);
  exactoPI(esperar, [V.escribirCampoPI(p4b, ruta(1, 0, 'fecha'), '2027-01-01'), JSON.stringify(p4b)], [rechazo(TXT_SIN_FECHAS), antes4b], 'actividad incompleta: se rechaza con el literal del Excel');
  exactoPI(esperar, V.escribirCampoPI(p4b, ruta(1, 0, 'fecha'), ''), aceptado, 'actividad incompleta: el blanco se acepta');
  // 5. PI.23: el % ejecutado.
  const p5 = estadoPI22();
  const antes5 = JSON.stringify(p5);
  ['-5', 'abc', '1,5x', '--3'].forEach((v) => {
    exactoPI(esperar, V.escribirCampoPI(p5, ruta(1, 1, 'porcentaje'), v), rechazo(TXT_PORCENTAJE), 'se rechaza ' + v);
    exactoPI(esperar, JSON.stringify(p5), antes5, 'el estado sigue igual tras ' + v);
  });
  ['0', '45', '130', ' 7 ', '30.5', ''].forEach((v) => {
    exactoPI(esperar, V.escribirCampoPI(p5, ruta(1, 1, 'porcentaje'), v), aceptado, 'se acepta ' + JSON.stringify(v));
    exactoPI(esperar, dato(p5, 1, 1, 'porcentaje'), v, 'queda tal como llegó ' + JSON.stringify(v));
  });
  // 6. El comentario solo se guarda.
  const p6 = estadoPI22();
  ['  Entrega final  ', '', 'con "comillas"'].forEach((v) => {
    exactoPI(esperar, V.escribirCampoPI(p6, ruta(1, 2, 'comentario'), v), aceptado, 'el comentario se acepta ' + JSON.stringify(v));
    exactoPI(esperar, dato(p6, 1, 2, 'comentario'), v, 'queda tal como llega ' + JSON.stringify(v));
  });
  // 7. Una escritura cambia solo su campo.
  const p7 = estadoPI22();
  V.escribirCampoPI(p7, ruta(1, 0, 'fecha'), '2027-01-02');
  V.escribirCampoPI(p7, ruta(2, 1, 'porcentaje'), '35');
  V.escribirCampoPI(p7, ruta(0, 0, 'comentario'), 'Nuevo');
  const esperado7 = estadoPI22();
  esperado7.iniciativas[0].actividades[1].avances[0].fecha = '2027-01-02';
  esperado7.iniciativas[0].actividades[2].avances[1].porcentaje = '35';
  esperado7.iniciativas[0].actividades[0].avances[0].comentario = 'Nuevo';
  exactoPI(esperar, JSON.stringify(p7), JSON.stringify(esperado7), 'exactamente tres campos cambiados');
  // 8. Lo anterior no cambia.
  const p8 = estadoPI22();
  exactoPI(esperar, V.escribirCampoPI(p8, 'iniciativas.0.actividades.1.duracion', '0'), rechazo('La duración debe ser un número entero mayor o igual que 1.'), 'la duración se sigue rechazando');
  exactoPI(esperar, [V.escribirCampoPI(p8, 'escala.fuerte', ' 12 '), p8.escala.fuerte], [aceptado, '12'], 'la escala sigue guardándose sin espacios');
});

prueba('X.37', 'Seguimiento: pantalla, columna del cronograma y subnav sobre el DOM simulado (PI.21, PI.22, PI.23, PI.26, PI.27)', (esperar) => {
  const V = cargarVistaSeguimientoPI();
  const atr = (n, clave) => n.atributos[clave];
  const hay = (n, clave) => n.atributos[clave] !== undefined;
  const nodosDe = (nodos) => { const raiz = nodoSimulado('div'); raiz.append(...nodos); return aplanarNodos(raiz); };
  const lista = (pi, indice) => nodosDe(V.formularioSeguimiento(pi, indice));
  const por = (nodos, clave, valor) => nodos.filter((n) => atr(n, clave) === valor);
  const textosDe = (nodos, clave, valor) => por(nodos, clave, valor).map((n) => n.textContent);
  const botones = (nodos) => nodos.filter((n) => n.etiqueta === 'button').map((b) => [b.textContent, atr(b, 'data-accion'), atr(b, 'type'), hay(b, 'disabled')]);
  const filasDe = (nodos) => { const cuerpo = nodos.find((n) => n.etiqueta === 'tbody'); return cuerpo ? cuerpo.hijos : []; };
  const campo = (nodos, l, m, nombre) => nodos.find((n) => atr(n, 'data-campo') === 'iniciativas.0.actividades.' + l + '.avances.' + m + '.' + nombre);
  const columnas = (nodos, nombre) => textosDe(nodos, 'data-seguimiento', nombre).filter((t, i) => i < 1000);
  // 1. Sin actividad abierta.
  const base = estadoPI22();
  exactoPI(esperar, [V.formularioSeguimiento(base, null).length, V.formularioSeguimiento(base, 9).length], [0, 0], 'sin actividad abierta no hay nodos');
  const sinElegida = estadoPI22();
  sinElegida.iniciativaElegida = null;
  exactoPI(esperar, V.formularioSeguimiento(sinElegida, 1).length, 0, 'sin iniciativa elegida no hay nodos');
  // 2. Caso A.
  const nodosA = V.formularioSeguimiento(base, 1);
  exactoPI(esperar, nodosA.map((n) => [n.etiqueta, n.className]), [['p', 'ayuda'], ['button', ''], ['div', 'grupo'], ['div', 'cronograma-errores'], ['div', 'grupo']], 'los cinco nodos');
  const nA = nodosDe(nodosA);
  exactoPI(esperar, nodosA[0].textContent, 'Seguimiento de la actividad. Registre cada avance con su fecha, un comentario y el % ejecutado en ese avance (30 significa 30 %). El % acumulado y el % restante se calculan solos, en el orden de los renglones.', 'texto de la ayuda');
  exactoPI(esperar, botones(nA), [['Volver al cronograma', 'volverCronograma', 'button', false], ['+ Agregar avance', 'agregarAvance', 'button', false], ['− Quitar el último avance', 'quitarAvance', 'button', false]], 'botones');
  const datos = por(nA, 'data-seguimiento', 'iniciativa').concat(por(nA, 'data-seguimiento', 'actividad'), por(nA, 'data-seguimiento', 'inicio'), por(nA, 'data-seguimiento', 'fin'));
  exactoPI(esperar, datos.map((n) => [n.etiqueta, n.className, atr(n, 'data-seguimiento'), n.textContent]), [
    ['p', 'seguimiento-dato', 'iniciativa', 'Iniciativa 1: Plan de expansión'], ['p', 'seguimiento-dato', 'actividad', 'Actividad 2: Desarrollo'],
    ['p', 'seguimiento-dato', 'inicio', 'Fecha de inicio: 31/12/2026'], ['p', 'seguimiento-dato', 'fin', 'Fecha de fin: 04/01/2027']
  ], 'los cuatro datos de la actividad');
  const errores = por(nA, 'data-seguimiento', 'errores')[0];
  exactoPI(esperar, [errores.etiqueta, errores.className, errores.hijos.length], ['div', 'cronograma-errores', 0], 'contenedor de errores vacío');
  exactoPI(esperar, nA.filter((n) => n.etiqueta === 'h3').map((n) => n.textContent), ['Avances'], 'un solo título');
  const tabla = nA.find((n) => n.etiqueta === 'table');
  exactoPI(esperar, [tabla.className, nA.filter((n) => n.etiqueta === 'th').map((n) => n.textContent), filasDe(nA).length],
    ['tabla-seguimiento-pi', ['N.º', 'Fecha', 'Comentario', '% ejecutado', '% acumulado', '% restante', 'Avisos'], 3], 'tabla y encabezados');
  const fecha1 = campo(nA, 1, 0, 'fecha');
  const comentario1 = campo(nA, 1, 0, 'comentario');
  const porcentaje1 = campo(nA, 1, 0, 'porcentaje');
  exactoPI(esperar, [fecha1, comentario1, porcentaje1].map((c) => [atr(c, 'type'), atr(c, 'value'), atr(c, 'data-campo'), atr(c, 'aria-label')]), [
    ['date', '2027-01-01', 'iniciativas.0.actividades.1.avances.0.fecha', 'Fecha del avance 1'],
    ['text', 'Primera entrega', 'iniciativas.0.actividades.1.avances.0.comentario', 'Comentario del avance 1'],
    ['text', '30', 'iniciativas.0.actividades.1.avances.0.porcentaje', '% ejecutado del avance 1']
  ], 'campos de la fila 1');
  exactoPI(esperar, [atr(fecha1, 'min'), atr(fecha1, 'max'), hay(fecha1, 'aria-invalid')], ['2026-12-31', '2027-01-04', false], 'límites de la fecha');
  exactoPI(esperar, [comentario1.className, atr(comentario1, 'placeholder'), atr(comentario1, 'autocomplete'), porcentaje1.className, atr(porcentaje1, 'inputmode'), atr(porcentaje1, 'autocomplete')],
    ['texto texto-pi', 'Comentario', 'off', 'porcentaje-pi', 'decimal', 'off'], 'atributos del comentario y del %');
  exactoPI(esperar, [columnas(nA, 'acumulado'), columnas(nA, 'restante'), columnas(nA, 'avisos')], [['30.00 %', '75.00 %', '100.00 %'], ['70.00 %', '25.00 %', '0.00 %'], ['', '', '']], 'columnas calculadas');
  exactoPI(esperar, aplanarNodos(filasDe(nA)[2]).filter((n) => hay(n, 'data-avance')).map((n) => [n.etiqueta, n.className, atr(n, 'data-seguimiento'), atr(n, 'data-avance')]),
    [['span', 'cifra-pi', 'acumulado', '2'], ['span', 'cifra-pi', 'restante', '2'], ['span', 'aviso-seguimiento', 'avisos', '2']], 'celdas calculadas de la fila 3');
  const mensajes = nA.filter((n) => hay(n, 'data-mensaje'));
  exactoPI(esperar, mensajes.map((n) => [n.etiqueta, atr(n, 'data-mensaje'), n.className, atr(n, 'role'), hay(n, 'hidden'), n.textContent]), [['p', 'avances', 'aviso', 'alert', true, '']], 'un solo mensaje de avances');
  // 3. Casos B y C.
  const nB = lista(base, 0);
  exactoPI(esperar, [columnas(nB, 'acumulado'), columnas(nB, 'restante'), columnas(nB, 'avisos'), textosDe(nB, 'data-seguimiento', 'inicio'), textosDe(nB, 'data-seguimiento', 'fin')],
    [['20.00 %', '20.00 %', '50.00 %'], ['80.00 %', '80.00 %', '50.00 %'], ['', '', ''], ['Fecha de inicio: 28/12/2026'], ['Fecha de fin: 30/12/2026']], 'caso B');
  const nC = lista(base, 2);
  exactoPI(esperar, [columnas(nC, 'acumulado'), columnas(nC, 'restante'), columnas(nC, 'avisos')], [['60.00 %', '130.00 %'], ['40.00 %', '−30.00 %'], ['', AVISO_CIEN]], 'caso C');
  const dosAvisos = estadoPI22();
  dosAvisos.iniciativas[0].actividades[2].avances[1].fecha = '2027-02-30';
  exactoPI(esperar, columnas(lista(dosAvisos, 2), 'avisos')[1], AVISO_FECHA + ' ' + AVISO_CIEN, 'dos avisos separados por un espacio');
  // 4. Sin avances y con 20.
  const sinAvances = estadoPI22();
  sinAvances.iniciativas[0].actividades[1].avances = [];
  const nS = lista(sinAvances, 1);
  const pista = nS.find((n) => n.className === 'pista');
  exactoPI(esperar, [nS.filter((n) => n.etiqueta === 'table').length, pista.etiqueta, pista.textContent], [0, 'p', 'Todavía no hay avances.'], 'sin tabla y con el texto de ausencia');
  exactoPI(esperar, botones(nS).slice(1), [['+ Agregar avance', 'agregarAvance', 'button', false], ['− Quitar el último avance', 'quitarAvance', 'button', true]], 'botones sin avances');
  const veinte = estadoPI22();
  veinte.iniciativas[0].actividades[1].avances = avancesEnBlanco(20);
  const n20 = lista(veinte, 1);
  exactoPI(esperar, [filasDe(n20).length, botones(n20)[1][3], columnas(n20, 'acumulado')[19], columnas(n20, 'restante')[0]], [20, false, '0.00 %', '100.00 %'], 'con 20 avances: el + sigue habilitado');
  // 5. PI.26 f y g.
  const pf = estadoPI22();
  pf.iniciativas[0].actividades[1].avances[1].fecha = '2027-02-30';
  const nF = lista(pf, 1);
  exactoPI(esperar, [0, 1, 2].map((m) => atr(campo(nF, 1, m, 'fecha'), 'aria-invalid')), [undefined, 'true', undefined], 'PI.26 f: solo la fecha de la fila 2 marcada');
  exactoPI(esperar, [0, 1, 2].map((m) => hay(campo(nF, 1, m, 'porcentaje'), 'aria-invalid')), [false, false, false], 'PI.26 f: ningún % marcado');
  exactoPI(esperar, [columnas(nF, 'avisos'), columnas(nF, 'acumulado'), columnas(nF, 'restante'), atr(campo(nF, 1, 1, 'fecha'), 'value')],
    [['', AVISO_FECHA, ''], ['30.00 %', '75.00 %', '100.00 %'], ['70.00 %', '25.00 %', '0.00 %'], '2027-02-30'], 'PI.26 f: avisos, cifras intactas y fecha conservada');
  const errF = por(nF, 'data-seguimiento', 'errores')[0];
  exactoPI(esperar, [errF.hijos.length, errF.hijos[0].etiqueta, atr(errF.hijos[0], 'role'), errF.hijos[0].hijos.map((li) => li.textContent)], [1, 'ul', 'alert', [ERR_FECHA_A2]], 'PI.26 f: la lista roja');
  const pg = estadoPI22();
  pg.iniciativas[0].actividades[1].avances[1].porcentaje = 'abc';
  const nG = lista(pg, 1);
  exactoPI(esperar, [0, 1, 2].map((m) => atr(campo(nG, 1, m, 'porcentaje'), 'aria-invalid')), [undefined, 'true', undefined], 'PI.26 g: solo el % de la fila 2 marcado');
  exactoPI(esperar, [atr(campo(nG, 1, 1, 'porcentaje'), 'value'), columnas(nG, 'acumulado'), columnas(nG, 'restante')],
    ['abc', ['Sin calcular', 'Sin calcular', 'Sin calcular'], ['Sin calcular', 'Sin calcular', 'Sin calcular']], 'PI.26 g: valor conservado y Sin calcular');
  exactoPI(esperar, por(nG, 'data-seguimiento', 'errores')[0].hijos[0].hijos.map((li) => li.textContent), [ERR_PORCENTAJE_A2], 'PI.26 g: la lista roja');
  // 6. PI.27.
  const p27 = estadoPI22();
  p27.iniciativas[0].actividades[1].duracion = 2;
  const n27 = lista(p27, 1);
  exactoPI(esperar, [columnas(n27, 'avisos'), textosDe(n27, 'data-seguimiento', 'fin'), atr(campo(n27, 1, 0, 'fecha'), 'max'), columnas(n27, 'acumulado')],
    [['', AVISO_FUERA, AVISO_FUERA], ['Fecha de fin: 01/01/2027'], '2027-01-01', ['30.00 %', '75.00 %', '100.00 %']], 'PI.27: duración 2');
  // 7. Nada choca con la Casa ni con las reglas CSS.
  const formaCampo = /^iniciativas\.0\.actividades\.\d+\.avances\.\d+\.(fecha|comentario|porcentaje)$/;
  [['caso A', nA], ['caso C', nC], ['PI.26 f', nF], ['PI.26 g', nG], ['sin avances', nS]].forEach(([caso, nodos]) => {
    esperar(nodos.every((n) => !String(n.className || '').split(/\s+/).some((t) => ['errores', 'resultados', 'grafico'].includes(t))), caso + ': ninguna clase errores, resultados ni grafico');
    esperar(nodos.every((n) => ['data-casa', 'data-objetivo', 'data-nivel', 'data-ficha-lista', 'data-ficha', 'data-cronograma'].every((a) => !hay(n, a))), caso + ': ningún gancho de otra pantalla');
    esperar(nodos.filter((n) => hay(n, 'data-campo')).every((n) => formaCampo.test(atr(n, 'data-campo'))), caso + ': todo data-campo tiene la forma esperada');
    esperar(nodos.filter((n) => hay(n, 'data-accion')).every((n) => ['volverCronograma', 'agregarAvance', 'quitarAvance'].includes(atr(n, 'data-accion'))), caso + ': todo data-accion es de los tres');
    esperar(nodos.filter((n) => hay(n, 'data-mensaje')).every((n) => atr(n, 'data-mensaje') === 'avances'), caso + ': el único data-mensaje es avances');
  });
  // 8. La columna nueva del cronograma.
  const nCr = nodosDe(V.formularioCronograma(base));
  const tablaCr = nCr.find((n) => n.etiqueta === 'table');
  exactoPI(esperar, [tablaCr.className, nCr.filter((n) => n.etiqueta === 'th').map((n) => n.textContent)], ['tabla-actividades-pi', ['N.º', 'Actividad', 'Responsable', 'Inicio', 'Duración (días)', 'Fin', 'Seguimiento']], 'tabla de actividades');
  exactoPI(esperar, filasDe(nCr).map((fila) => fila.hijos.length), [7, 7, 7], 'siete celdas por fila');
  const botonesSeg = (nodos) => nodos.filter((n) => atr(n, 'data-accion') === 'abrirSeguimiento').map((b) => [b.textContent, atr(b, 'type'), atr(b, 'data-accion'), atr(b, 'data-actividad'), atr(b, 'aria-label'), hay(b, 'disabled')]);
  exactoPI(esperar, botonesSeg(nCr), [
    ['Seguimiento', 'button', 'abrirSeguimiento', '0', 'Seguimiento de la actividad 1', false], ['Seguimiento', 'button', 'abrirSeguimiento', '1', 'Seguimiento de la actividad 2', false],
    ['Seguimiento', 'button', 'abrirSeguimiento', '2', 'Seguimiento de la actividad 3', false]
  ], 'un botón por fila');
  const incompleta = estadoPI22();
  incompleta.iniciativas[0].actividades[1].duracion = '';
  exactoPI(esperar, botonesSeg(nodosDe(V.formularioCronograma(incompleta))).length, 3, 'también en la fila de una actividad incompleta');
  exactoPI(esperar, botonesSeg(nodosDe(V.formularioCronograma(incompleta))).map((b) => b[5]), [false, false, false], 'ninguno de los tres botones Seguimiento está deshabilitado, tampoco el de la actividad incompleta');
  // 9. El subnav y los grupos de pantalla.
  try {
    const pi = estadoPI22();
    const grupos = (nodos) => nodos.slice(1).map((g) => [atr(g, 'data-pantalla-grupo'), hay(g, 'hidden')]);
    V.estadoPantallaPI.pantalla = 'casa';
    V.estadoPantallaPI.actividad = null;
    const a = V.formularioPI(pi);
    exactoPI(esperar, a.length, 4, 'formularioPI devuelve cuatro nodos');
    exactoPI(esperar, a[0].hijos.map((b) => [b.textContent, atr(b, 'data-pantalla'), atr(b, 'aria-current')]), [['Casa', 'casa', 'true'], ['Cronograma', 'cronograma', 'false']], 'subnav con la Casa activa');
    exactoPI(esperar, [grupos(a), a[3].hijos.length], [[['casa', false], ['cronograma', true], ['seguimiento', true]], 0], 'grupos con la Casa activa');
    V.estadoPantallaPI.pantalla = 'seguimiento';
    V.estadoPantallaPI.actividad = 1;
    const b = V.formularioPI(pi);
    exactoPI(esperar, b[0].hijos.map((x) => atr(x, 'aria-current')), ['false', 'true'], 'con el Seguimiento abierto el subnav deja marcado Cronograma');
    exactoPI(esperar, [grupos(b), b[3].hijos.length], [[['casa', true], ['cronograma', true], ['seguimiento', false]], V.formularioSeguimiento(pi, 1).length], 'grupos con el Seguimiento activo');
    V.estadoPantallaPI.pantalla = 'cronograma';
    V.estadoPantallaPI.actividad = null;
    const c = V.formularioPI(pi);
    exactoPI(esperar, [c[0].hijos.map((x) => atr(x, 'aria-current')), grupos(c)], [['false', 'true'], [['casa', true], ['cronograma', false], ['seguimiento', true]]], 'con el Cronograma activo');
  } finally {
    V.estadoPantallaPI.pantalla = 'casa';
    V.estadoPantallaPI.actividad = null;
  }
});

prueba('X.38', 'Seguimiento: los avances siguen tras recargar y se recalculan idénticos (PI.24)', (esperar) => {
  const V = cargarVistaSeguimientoPI();
  const ciclo = (datosPI) => {
    const almacen = {};
    const sim = { getItem: (k) => (k in almacen ? almacen[k] : null), setItem: (k, v) => { almacen[k] = String(v); }, removeItem: (k) => { delete almacen[k]; } };
    const primera = cargarApp({ localStorage: sim }).Persistencia;
    const guardado = primera.cargar();
    guardado.matrizActiva = 'PI';
    guardado.datos.PI = JSON.parse(JSON.stringify(datosPI));
    esperar(primera.guardar(guardado) === true, 'guardar debía devolver true');
    return { recargado: cargarApp({ localStorage: sim }).Persistencia.cargar(), almacen };
  };
  // 1. El estado completo y lo que no se guarda.
  const pi = estadoPI22();
  const { recargado, almacen } = ciclo(pi);
  exactoPI(esperar, JSON.stringify(recargado.datos.PI), JSON.stringify(pi), 'datos.PI recargado idéntico al guardado');
  exactoPI(esperar, Object.keys(recargado.datos.PI), ['objetivos', 'iniciativas', 'valoraciones', 'escala', 'iniciativaElegida'], 'claves de datos.PI');
  const texto = Object.values(almacen).join('');
  exactoPI(esperar, ['"pantalla"', '"actividad"', 'seguimiento'].map((parte) => texto.includes(parte)), [false, false, false], 'el almacén no menciona la pantalla ni una actividad abierta');
  // 2. El seguimiento se recalcula idéntico.
  const seg = (datos, l) => JSON.stringify(V.evaluarPI({ datos: { PI: datos } }, l).seguimiento);
  [0, 1, 2].forEach((l) => exactoPI(esperar, seg(recargado.datos.PI, l), seg(pi, l), 'seguimiento idéntico, actividad ' + (l + 1)));
  exactoPI(esperar, [0, 1, 2].map((l) => V.evaluarPI({ datos: { PI: recargado.datos.PI } }, l).seguimiento.resultado.renglones.map((r) => r.acumulado)), [[20, 20, 50], [30, 75, 100], [60, 130]], 'acumulados de los casos B, A y C');
  // 3. Los datos inválidos de PI.26 se conservan tal cual.
  const malo = estadoPI22();
  malo.iniciativas[0].actividades[1].avances[1].fecha = '2027-02-30';
  malo.iniciativas[0].actividades[2].avances[0].porcentaje = 'abc';
  const cicloMalo = ciclo(malo).recargado;
  exactoPI(esperar, JSON.stringify(cicloMalo.datos.PI), JSON.stringify(malo), 'los datos inválidos se conservan tal cual');
  exactoPI(esperar, V.evaluarPI({ datos: { PI: cicloMalo.datos.PI } }, 1).seguimiento.errores, [ERR_FECHA_A2], 'errores de la actividad 2 tras recargar');
  exactoPI(esperar, V.evaluarPI({ datos: { PI: cicloMalo.datos.PI } }, 2).seguimiento.errores, ['Iniciativa 1, Actividad 3, Avance 1: el % ejecutado debe ser un número mayor o igual que 0.'], 'errores de la actividad 3 tras recargar');
  [0, 1, 2].forEach((l) => exactoPI(esperar, seg(cicloMalo.datos.PI, l), seg(malo, l), 'evaluación completa idéntica, actividad ' + (l + 1)));
});

prueba('X.39', 'El seguimiento en el código: un solo cálculo, el cableado, las pantallas, el CSS y los nombres nuevos', (esperar) => {
  const guion = scriptPorId('app');
  const cuenta = (parte) => guion.split(parte).length - 1;
  const cuerpoDe = (nombre) => {
    const resto = guion.slice(guion.indexOf('function ' + nombre + '(') + 10);
    return resto.slice(0, resto.search(/\n    (function |const )/));
  };
  // 1. Los literales aparecen una sola vez (el literal del Excel, dos).
  ['Se llegó al número máximo de Avances', TXT_QUITAR_AVANCE, 'Todavía no hay avances.', 'Sin calcular', AVISO_FECHA, AVISO_FUERA, AVISO_CIEN, 'Volver al cronograma', '+ Agregar avance', '− Quitar el último avance'
  ].forEach((literal) => exactoPI(esperar, cuenta(literal), 1, 'aparece una vez: ' + literal));
  exactoPI(esperar, cuenta(TXT_SIN_FECHAS), 2, 'el literal del Excel aparece dos veces (el Validador y la constante)');
  // 2. Un solo cálculo del seguimiento.
  exactoPI(esperar, cuenta('.calcularSeguimiento('), 1, '.calcularSeguimiento( aparece una vez');
  esperar(cuerpoDe('evaluarSeguimientoPI').includes('.calcularSeguimiento('), 'esa llamada debía estar en evaluarSeguimientoPI');
  // 3. El cableado.
  [
    "if (evento.type === 'focusout') {",
    'restaurarFechaAvancePI(objetivo);',
    "if ((RUTA_FECHA_AVANCE_PI.test(campo) || RUTA_PORCENTAJE_AVANCE_PI.test(campo)) && evento.type === 'input') return;",
    'if (RUTA_FECHA_AVANCE_PI.test(campo) && objetivo.validity.badInput) return;',
    "if (campo.includes('.avances.')) {",
    "objetivo.setAttribute('data-rechazada', 'true');",
    'marcarInvalidoPI(objetivo, true);',
    'alEscribirSeguimientoPI(campo);',
    "case 'abrirSeguimiento':",
    'abrirSeguimientoPI(Number(boton.dataset.actividad));',
    "case 'volverCronograma':",
    'cerrarSeguimientoPI();',
    "case 'agregarAvance':",
    "case 'quitarAvance':",
    'ejecutarAccionSeguimientoPI(boton.dataset.accion);',
    "const estadoPantallaPI = { pantalla: 'casa', actividad: null };",
    "['click', 'input', 'change', 'focusout'].forEach((tipo) =>",
    "seccion.querySelector('[data-pantalla-grupo=\"seguimiento\"]').hidden = pantalla !== 'seguimiento';",
    "el('div', { 'data-pantalla-grupo': 'seguimiento', hidden: estadoPantallaPI.pantalla !== 'seguimiento' }, formularioSeguimiento(datos, estadoPantallaPI.actividad))",
    'return { casa: evaluarCasaPI(estado.datos.PI), cronograma: evaluarCronogramaPI(estado.datos.PI), seguimiento: evaluarSeguimientoPI(estado.datos.PI, indiceActividad) };'
  ].forEach((linea) => exactoPI(esperar, cuenta(linea), 1, 'aparece una vez: ' + linea));
  // 4. Orden dentro de despacharEvento.
  const pos = (parte) => guion.indexOf(parte);
  esperar(pos("if (evento.type === 'focusout') {") < pos("if (evento.type === 'input' || evento.type === 'change') {"), 'focusout se atiende antes que input y change');
  const gDuracion = pos("if (RUTA_DURACION_PI.test(campo) && evento.type === 'input') return;");
  const gAvances = pos("if ((RUTA_FECHA_AVANCE_PI.test(campo) || RUTA_PORCENTAJE_AVANCE_PI.test(campo)) && evento.type === 'input') return;");
  const gBadInput = pos('if (RUTA_FECHA_AVANCE_PI.test(campo) && objetivo.validity.badInput) return;');
  const escritura = pos('const escritura = escribirCampoPI(');
  esperar(gDuracion >= 0 && gDuracion < gAvances && gAvances < gBadInput && gBadInput < escritura, 'orden de los guardias de input y de badInput');
  esperar(pos("objetivo.setAttribute('data-rechazada', 'true');") < pos('objetivo.value = String(obtenerPorRuta(estado.datos.PI, campo));'), 'la fecha rechazada se marca antes de restaurar el valor');
  const alSeg = pos('alEscribirSeguimientoPI(campo);');
  esperar(escritura < alSeg && escritura < guion.lastIndexOf('guardarEstado(estado);', alSeg) && guion.lastIndexOf('guardarEstado(estado);', alSeg) < alSeg, 'alEscribirSeguimientoPI va después de escribir y de guardar');
  esperar(alSeg < pos('alEscribirCronogramaPI(campo);') && alSeg < pos("if (!campo.includes('.ficha.')) actualizarMatriz(matriz);"), 'el seguimiento se decide antes que el cronograma y la Casa');
  // 5. Cuerpos de las funciones de pantalla.
  const tiene = (nombre, presentes, ausentes) => {
    const cuerpo = cuerpoDe(nombre);
    presentes.forEach((parte) => esperar(cuerpo.includes(parte), nombre + ' debía contener ' + parte));
    ausentes.forEach((parte) => esperar(!cuerpo.includes(parte), nombre + ' no debía contener ' + parte));
  };
  exactoPI(esperar, cuerpoDe('sincronizarSeguimientoPI').split('marcarInvalidoPI(').length - 1, 2, 'sincronizarSeguimientoPI marca dos campos por renglón: la fecha y el %');
  ['renglon.fechaInvalida', 'renglon.porcentajeInvalido'].forEach((marca) => esperar(cuerpoDe('sincronizarSeguimientoPI').includes(marca), 'sincronizarSeguimientoPI debía usar ' + marca));
  tiene('sincronizarSeguimientoPI', ['replaceChildren(', 'marcarInvalidoPI(', "removeAttribute('data-rechazada')"], ['formularioSeguimiento(', 'reconstruirSeguimientoPI(', 'guardarEstado(', 'actualizarMatriz(', 'MotorGraficos']);
  tiene('abrirSeguimientoPI', ['limpiarMensajesPI();', 'actividadSeguimientoVigentePI(', 'if (actividadSeguimientoVigentePI(estado.datos.PI, indice) === null) {', "mostrarMensajePI('actividades', TEXTOS_SEGUIMIENTO_PI.sinFechas);\n        return;", 'reconstruirSeguimientoPI();', 'sincronizarPantallaPI();', '.focus()'], ['guardarEstado(', 'actualizarMatriz(']);
  tiene('cerrarSeguimientoPI', ["mostrarPantallaPI('cronograma')", '.focus()'], ['guardarEstado(', 'actualizarMatriz(']);
  tiene('reconstruirSeguimientoPI', ['formularioSeguimiento(estado.datos.PI, estadoPantallaPI.actividad)'], ['guardarEstado(']);
  tiene('ejecutarAccionSeguimientoPI', ['limpiarMensajesPI();', "mostrarMensajePI('avances', MENSAJE_MAXIMO_AVANCES_PI)", 'guardarEstado(estado);', 'reconstruirSeguimientoPI();', 'confirmarAccion'], ['actualizarMatriz(']);
  tiene('alEscribirSeguimientoPI', ["campo.endsWith('.comentario')", 'sincronizarSeguimientoPI('], ['guardarEstado(', 'actualizarMatriz(', 'renderFormulario(', 'reconstruirSeguimientoPI(']);
  tiene('restaurarFechaAvancePI', ['objetivo.value === guardado', '!objetivo.validity.badInput', "objetivo.getAttribute('data-rechazada') !== 'true'", "objetivo.removeAttribute('data-rechazada');", 'objetivo.value = guardado;', 'sincronizarSeguimientoPI('], ['guardarEstado(']);
  tiene('sincronizarPantallaPI', ['evaluarSeguimientoPI(', "if (evaluacion.estado === 'cerrado') mostrarPantallaPI('cronograma');", 'sincronizarSeguimientoPI(', '[data-pantalla-grupo="seguimiento"]', 'pestanaActivaPI('], ['guardarEstado(']);
  tiene('mostrarPantallaPI', ['estadoPantallaPI.actividad = null;'], ['guardarEstado(', 'actualizarMatriz(']);
  // 6. Las funciones puras y el constructor no tocan el navegador.
  ['avanceNuevoPI', 'actividadSeguimientoVigentePI', 'accionSeguimientoPI', 'evaluarSeguimientoPI', 'porcentajeSeguimientoPI', 'modeloSeguimientoPI', 'pestanaActivaPI', 'formularioSeguimiento'].forEach((nombre) =>
    tiene(nombre, [], ['Date', 'document', 'window', 'localStorage', 'innerHTML', 'setTimeout', 'setInterval', 'Math.random', 'eval(', 'confirm(']));
  // 7. Los 21 nombres nuevos se declaran una vez.
  ['MAXIMO_AVANCES_PI', 'MENSAJE_MAXIMO_AVANCES_PI', 'CONFIRMACION_QUITAR_AVANCE_PI', 'TEXTOS_SEGUIMIENTO_PI', 'RUTA_FECHA_AVANCE_PI', 'RUTA_PORCENTAJE_AVANCE_PI'].forEach((nombre) =>
    exactoPI(esperar, cuenta('\n    const ' + nombre + ' '), 1, 'const declarada una vez: ' + nombre));
  ['avanceNuevoPI', 'actividadSeguimientoVigentePI', 'accionSeguimientoPI', 'evaluarSeguimientoPI', 'porcentajeSeguimientoPI', 'modeloSeguimientoPI', 'pestanaActivaPI', 'formularioSeguimiento',
    'sincronizarSeguimientoPI', 'abrirSeguimientoPI', 'cerrarSeguimientoPI', 'reconstruirSeguimientoPI', 'ejecutarAccionSeguimientoPI', 'alEscribirSeguimientoPI', 'restaurarFechaAvancePI'].forEach((nombre) =>
    exactoPI(esperar, cuenta('\n    function ' + nombre + '('), 1, 'función declarada una vez: ' + nombre));
  // 8. El CSS.
  const css = html.slice(html.indexOf('<style>'), html.indexOf('</style>'));
  [
    '    /* Priorización de Iniciativas (PI): el seguimiento y el ancho de la tabla de actividades */',
    '    .tabla-actividades-pi input.texto-pi { width: 12rem; }',
    '    .tabla-seguimiento-pi input.texto-pi { width: 14rem; }',
    '    input.porcentaje-pi { width: 5rem; }',
    '    .cifra-pi { white-space: nowrap; font-variant-numeric: tabular-nums; }',
    '    .aviso-seguimiento { color: #7a1c14; font-size: 0.85rem; }',
    '    .seguimiento-dato { margin: 0.2rem 0; }'
  ].forEach((linea) => exactoPI(esperar, css.split(linea + '\n').length - 1, 1, 'la regla aparece una vez: ' + linea.trim()));
  esperar(css.indexOf('/* Priorización de Iniciativas (PI): el seguimiento y el ancho de la tabla de actividades */') > css.indexOf('.fin-pi { white-space: nowrap; font-variant-numeric: tabular-nums; }'), 'el bloque nuevo viene después de la última regla del cronograma');
  // 9. El marcado no cambia.
  const marcado = html.replace(/<style>[\s\S]*?<\/style>/, '').replace(/<script[\s\S]*?<\/script>/g, '');
  ['data-seguimiento', 'tabla-seguimiento-pi', 'tabla-actividades-pi', 'volverCronograma'].forEach((parte) => esperar(!marcado.includes(parte), 'el marcado no debía contener ' + parte));
});

// ---------------------------------------------------------------------------
// Commit 9 de la Construction II del Módulo 4: el Exportador de PI (X.40 y X.41). Los valores esperados se transcriben de la
// especificación del commit y de las pruebas PI.6, PI.18, PI.22 y PI.26 de "Elaboration I — Módulo 4" de VUP.md. La suite arma las hojas en
// memoria con la copia de SheetJS embebida y reemplaza la escritura del archivo; que el archivo se descargue lo verifica el juez en un navegador.
// ---------------------------------------------------------------------------

function cargarExportadorPI() {
  const contexto = vm.createContext({ console });
  vm.runInContext(scriptPorId('sheetjs'), contexto);
  const capturas = [];
  const capturadora = (libro, nombre) => { capturas.push({ libro, nombre }); };
  contexto.XLSX.writeFile = capturadora;
  const interfaz = vm.runInContext(
    scriptPorId('app') + '\n;({ MENSAJES_EXPORTAR_PI, ETIQUETAS_EXPORTAR_PI, Exportador, Validador, evaluarExportacionPI, apilarBloquesPI, hojasExportacionPI, mensajeExportarConErroresPI, evaluarCasaPI, evaluarCronogramaPI, evaluarSeguimientoPI, exportarPI, exportarActiva, fijarEstado: (nuevo) => { estado = nuevo; } });',
    contexto
  );
  // document se asigna después de cargar el script: así la rutina de arranque no corre. Solo conoce el aviso de la sección de PI.
  const aviso = { textContent: '', hidden: true };
  const seccion = {
    querySelector: (selector) => (selector === '[data-mensaje="exportar"]' ? aviso : null),
    querySelectorAll: (selector) => (selector === '[data-mensaje]' ? [aviso] : [])
  };
  contexto.document = { getElementById: (id) => (id === 'matriz-pi' ? seccion : null) };
  return Object.assign({}, interfaz, { XLSX: contexto.XLSX, capturas, capturadora, aviso });
}
const sinNulosAlFinal = (filas) => filas.map((fila) => {
  const copia = fila.slice();
  while (copia.length > 0 && copia[copia.length - 1] === null) copia.pop();
  return copia;
});
const filasDeHoja = (E, libro, nombre) => sinNulosAlFinal(E.XLSX.utils.sheet_to_json(libro.Sheets[nombre], { header: 1 }).map((fila) => Array.from(fila, (celda) => (celda === undefined ? null : celda))));
const tiposDeCeldas = (E, libro) => libro.SheetNames.flatMap((nombre) => Object.keys(libro.Sheets[nombre]).filter((clave) => clave[0] !== '!').map((clave) => libro.Sheets[nombre][clave].t));
function libroDePI(E, pi) {
  E.capturas.length = 0;
  const nombre = E.Exportador.exportarXLSX('PI', pi, E.evaluarExportacionPI(pi));
  const captura = E.capturas[E.capturas.length - 1];
  return { nombre, nombreEscrito: captura.nombre, libro: captura.libro, datos: filasDeHoja(E, captura.libro, 'Datos'), resultados: filasDeHoja(E, captura.libro, 'Resultados') };
}
const I1 = 'Iniciativa 1: Plan de expansión';
const I2 = 'Iniciativa 2: Portal autoservicio';
const I3 = 'Iniciativa 3: Capacitación';
const ENCABEZADOS_DATOS_PI = {
  objetivos: ['N.º', 'Objetivo', 'Importancia', 'Definición', 'Medición', 'Responsable(s)'],
  iniciativas: ['N.º', 'Iniciativa', 'Por qué', 'Dónde', 'Cuándo', 'Quién', 'Cómo', 'Costo', 'Inicio del rango', 'Fin del rango'],
  actividades: ['Iniciativa', 'N.º', 'Actividad', 'Responsable', 'Inicio', 'Duración (días)'],
  avances: ['Iniciativa', 'Actividad', 'N.º', 'Fecha', 'Comentario', '% ejecutado']
};
const ENCABEZADO_SEGUIMIENTO_PI = ['Iniciativa', 'Actividad', 'Estado del seguimiento', 'N.º', 'Fecha', '% ejecutado', '% acumulado', '% restante', 'Avisos'];
const estadoExportarPI = () => {
  const e = estadoPI22();
  e.objetivos[1].ficha = { definicion: 'Llegar a 12 distritos', medicion: '', responsables: 'Operaciones' };
  e.iniciativas[2].ficha = { porQue: 'Falta de personal', donde: '', cuando: '', quien: 'RR. HH.', como: '', costo: '12000 soles' };
  return e;
};
const estadoConErroresMixtos = () => {
  const e = estadoPI22();
  e.iniciativas[0].actividades[1].avances[1].porcentaje = 'abc';
  e.iniciativas[0].actividades[2].avances[0].fecha = '2027-02-30';
  e.iniciativas[1].rango = { inicial: '2027-02-10', final: '2027-02-01' };
  e.iniciativas[0].actividades[0].duracion = 'dos';
  return e;
};
const estadoConErroresEnTodo = () => {
  const e = estadoPI22();
  e.objetivos[0].importancia = 'xyz';
  e.iniciativas[1].rango = { inicial: '2027-02-10', final: '2027-02-01' };
  e.iniciativas[0].actividades[1].avances[1].porcentaje = 'abc';
  return e;
};
const estadoModuloVacio = () => {
  const e = estadoGuiaPI();
  e.objetivos = [];
  e.iniciativas = [];
  e.valoraciones = [];
  return e;
};

prueba('X.40', 'Exportador de PI: hojas "Datos" y "Resultados" con el caso guía, la Casa en cada estado, los errores y los valores que no son número (PI.6, PI.18, PI.22, PI.26)', (esperar) => {
  const E = cargarExportadorPI();
  const igualFilas = (real, esperado, detalle) => exactoPI(esperar, real, sinNulosAlFinal(esperado), detalle);
  const tiposValidos = (libro) => tiposDeCeldas(E, libro).every((t) => t === 's' || t === 'n');
  const bloqueDesde = (filas, titulo) => filas.slice(filas.findIndex((f) => f.length === 1 && f[0] === titulo));
  // 1. El caso guía.
  const guia = estadoExportarPI();
  const antesGuia = JSON.stringify(guia);
  const g = libroDePI(E, guia);
  exactoPI(esperar, [g.nombre, g.nombreEscrito, g.libro.SheetNames], ['Mtx-PI.xlsx', 'Mtx-PI.xlsx', ['Datos', 'Resultados']], 'nombre del archivo y hojas');
  exactoPI(esperar, JSON.stringify(guia), antesGuia, 'exportar no cambia pi');
  igualFilas(g.datos, [
    ['Objetivos'], ENCABEZADOS_DATOS_PI.objetivos,
    [1, 'Reducir tiempo de atención', 5, null, null, null], [2, 'Ampliar cobertura', 3, 'Llegar a 12 distritos', null, 'Operaciones'], [3, 'Mejorar clima laboral', 2, null, null, null],
    [], ['Iniciativas'], ENCABEZADOS_DATOS_PI.iniciativas,
    [1, 'Plan de expansión', null, null, null, null, null, null, '28/12/2026', '10/01/2027'],
    [2, 'Portal autoservicio', null, null, null, null, null, null, '01/02/2027', '10/02/2027'],
    [3, 'Capacitación', 'Falta de personal', null, null, 'RR. HH.', null, '12000 soles', null, null],
    [], ['Valoraciones'], ['Objetivo', 'I1 Plan de expansión', 'I2 Portal autoservicio', 'I3 Capacitación'],
    ['O1 Reducir tiempo de atención', null, 'Fuerte', 'Débil'], ['O2 Ampliar cobertura', 'Fuerte', 'Débil', null], ['O3 Mejorar clima laboral', null, null, 'Fuerte'],
    [], ['Escala'], ['Nivel', 'Valor'], ['Fuerte', 9], ['Moderada', 5], ['Débil', 3],
    [], ['Iniciativa elegida'], ['Iniciativa'], [I1],
    [], ['Actividades'], ENCABEZADOS_DATOS_PI.actividades,
    [I1, 1, 'Diseño', 'Ana', '28/12/2026', 3], [I1, 2, 'Desarrollo', 'Luis', '31/12/2026', 5], [I1, 3, 'Pruebas', 'Rosa', '08/01/2027', 6], [I2, 1, 'Otra', null, '01/02/2027', 2],
    [], ['Avances'], ENCABEZADOS_DATOS_PI.avances,
    [I1, 'Actividad 1: Diseño', 1, '30/12/2026', 'Revisión', 20], [I1, 'Actividad 1: Diseño', 2, '28/12/2026', 'Sin dato', null], [I1, 'Actividad 1: Diseño', 3, '29/12/2026', 'Entrega', 30],
    [I1, 'Actividad 2: Desarrollo', 1, '01/01/2027', 'Primera entrega', 30], [I1, 'Actividad 2: Desarrollo', 2, '02/01/2027', 'Segunda entrega', 45], [I1, 'Actividad 2: Desarrollo', 3, '04/01/2027', 'Cierre', 25],
    [I1, 'Actividad 3: Pruebas', 1, '09/01/2027', 'Primera', 60], [I1, 'Actividad 3: Pruebas', 2, '12/01/2027', 'Segunda', 70]
  ], 'hoja Datos del caso guía');
  igualFilas(g.resultados, [
    ['Casa'], ['Dato', 'Valor'], ['Estado', 'Completa'], ['Total de importancias (E4)', 10], ['Suma de los puntajes ponderados (F108)', 11.4],
    [], ['Objetivos'], ['N.º', 'Objetivo', 'Importancia', 'Peso (%)'], [1, 'Reducir tiempo de atención', 5, 50], [2, 'Ampliar cobertura', 3, 30], [3, 'Mejorar clima laboral', 2, 20],
    [], ['Iniciativas'], ['N.º', 'Iniciativa', 'Puntaje ponderado (fila 108)', 'Porcentaje (fila 109, %)', 'Valor máximo asignado (fila 110)', 'Suma bruta', 'Posición'],
    [1, 'Plan de expansión', 2.7, 23.684211, 9, 27, 3], [2, 'Portal autoservicio', 5.4, 47.368421, 9, 54, 1], [3, 'Capacitación', 3.3, 28.947368, 9, 33, 2],
    [], ['Orden de prioridad'], ['Posición', 'N.º', 'Iniciativa', 'Porcentaje (%)'],
    [1, 2, 'Portal autoservicio', 47.368421], [2, 3, 'Capacitación', 28.947368], [3, 1, 'Plan de expansión', 23.684211],
    [], ['Cronograma por iniciativa'], ['Iniciativa', 'Estado del rango', 'Duración (días)', 'Inicio más temprano', 'Fin más tardío'],
    [I1, 'Válido', 14, '28/12/2026', '13/01/2027'], [I2, 'Válido', 10, '01/02/2027', '02/02/2027'], [I3, 'Sin rango', null, null, null],
    [], ['Cronograma por actividad'], ['Iniciativa', 'Actividad', 'Estado', 'Fecha de fin'],
    [I1, 'Actividad 1: Diseño', 'Completa', '30/12/2026'], [I1, 'Actividad 2: Desarrollo', 'Completa', '04/01/2027'], [I1, 'Actividad 3: Pruebas', 'Completa', '13/01/2027'], [I2, 'Actividad 1: Otra', 'Completa', '02/02/2027'],
    [], ['Seguimiento'], ENCABEZADO_SEGUIMIENTO_PI,
    [I1, 'Actividad 1: Diseño', 'Calculado', 1, '30/12/2026', 20, 20, 80, null], [I1, 'Actividad 1: Diseño', 'Calculado', 2, '28/12/2026', null, 20, 80, null], [I1, 'Actividad 1: Diseño', 'Calculado', 3, '29/12/2026', 30, 50, 50, null],
    [I1, 'Actividad 2: Desarrollo', 'Calculado', 1, '01/01/2027', 30, 30, 70, null], [I1, 'Actividad 2: Desarrollo', 'Calculado', 2, '02/01/2027', 45, 75, 25, null], [I1, 'Actividad 2: Desarrollo', 'Calculado', 3, '04/01/2027', 25, 100, 0, null],
    [I1, 'Actividad 3: Pruebas', 'Calculado', 1, '09/01/2027', 60, 60, 40, null], [I1, 'Actividad 3: Pruebas', 'Calculado', 2, '12/01/2027', 70, 130, -30, 'El acumulado pasa de 100 %.']
  ], 'hoja Resultados del caso guía');
  esperar(tiposValidos(g.libro), 'ninguna celda del caso guía es de un tipo distinto de texto o número');
  // 2. Casa sin orden (PI.11).
  const sinOrden = estadoGuiaPI();
  sinOrden.valoraciones = [[null, null, null], [null, null, null], [null, null, null]];
  const so = libroDePI(E, sinOrden);
  igualFilas(so.resultados, [
    ['Casa'], ['Dato', 'Valor'], ['Estado', 'Sin orden'], ['Total de importancias (E4)', 10], ['Aviso', 'Asigne importancia a algún objetivo y valore al menos un cruce para ver el orden'],
    [], ['Objetivos'], ['N.º', 'Objetivo', 'Importancia', 'Peso (%)'], [1, 'Reducir tiempo de atención', 5, 50], [2, 'Ampliar cobertura', 3, 30], [3, 'Mejorar clima laboral', 2, 20],
    [], ['Cronograma por iniciativa'], ['Iniciativa', 'Estado del rango', 'Duración (días)', 'Inicio más temprano', 'Fin más tardío'],
    [I1, 'Sin rango', null, null, null], [I2, 'Sin rango', null, null, null], [I3, 'Sin rango', null, null, null]
  ], 'Resultados de la Casa sin orden');
  exactoPI(esperar, so.datos.filter((f) => f.length === 1 && ['Actividades', 'Avances', 'Iniciativa elegida'].includes(f[0])), [], 'Datos sin bloques de actividades, avances ni iniciativa elegida');
  // 3. Casa vacía (PI.1).
  const sinIniciativas = estadoGuiaPI();
  sinIniciativas.iniciativas = [];
  sinIniciativas.valoraciones = [[], [], []];
  const si = libroDePI(E, sinIniciativas);
  exactoPI(esperar, si.resultados, [['Casa'], ['Dato', 'Valor'], ['Estado', 'Vacía'], ['Falta completar', 'Iniciativas']], 'Casa vacía por falta de iniciativas');
  exactoPI(esperar, si.datos.filter((f) => f.length === 1), [['Objetivos'], ['Escala']], 'Datos de la Casa vacía: solo objetivos y escala');
  const sinObjetivos = estadoGuiaPI();
  sinObjetivos.objetivos = [];
  sinObjetivos.valoraciones = [];
  exactoPI(esperar, libroDePI(E, sinObjetivos).resultados.slice(0, 4), [['Casa'], ['Dato', 'Valor'], ['Estado', 'Vacía'], ['Falta completar', 'Objetivos']], 'Casa vacía por falta de objetivos');
  // 4. Casa inválida (PI.13).
  const inv = estadoPI22();
  inv.objetivos[0].importancia = 'xyz';
  const iv = libroDePI(E, inv);
  exactoPI(esperar, iv.resultados.slice(0, 5), [['Casa'], ['Dato', 'Valor'], ['Estado', 'Inválida'], [], ['Cronograma por iniciativa']], 'Resultados de la Casa inválida');
  exactoPI(esperar, [iv.datos[2], iv.libro.Sheets.Datos.C3.t], [[1, 'Reducir tiempo de atención', 'xyz'], 's'], 'la importancia tecleada sale como texto');
  exactoPI(esperar, bloqueDesde(iv.resultados, 'Errores'), [['Errores'], ['Parte', 'Iniciativa', 'Error'], ['Casa', null, 'Objetivo 1: la importancia debe ser un número mayor o igual que 0.']], 'bloque Errores de la Casa inválida');
  esperar(iv.resultados.some((f) => f.length === 1 && f[0] === 'Seguimiento') && iv.resultados.some((f) => f.length === 1 && f[0] === 'Cronograma por actividad'), 'las otras unidades siguen en Resultados (D1)');
  // 5. Cronograma y seguimiento inválidos a la vez (PI.26).
  const mix = libroDePI(E, estadoConErroresMixtos());
  exactoPI(esperar, mix.datos.filter((f) => f[0] === I1 && f[2] === 'Diseño'), [[I1, 1, 'Diseño', 'Ana', '28/12/2026', 'dos']], 'la duración tecleada sale como texto');
  exactoPI(esperar, mix.datos.filter((f) => f[5] === 'abc'), [[I1, 'Actividad 2: Desarrollo', 2, '02/01/2027', 'Segunda entrega', 'abc']], 'el % tecleado sale como texto');
  exactoPI(esperar, mix.datos.filter((f) => f[3] === '2027-02-30'), [[I1, 'Actividad 3: Pruebas', 1, '2027-02-30', 'Primera', 60]], 'la fecha que no existe sale como el texto escrito');
  exactoPI(esperar, mix.resultados.filter((f) => f[0] === I2 && f[1] === 'Invertido'), [[I2, 'Invertido', null, '01/02/2027', '02/02/2027']], 'rango invertido');
  exactoPI(esperar, mix.resultados.filter((f) => f[0] === I1 && f[1] === 'Actividad 1: Diseño'), [[I1, 'Actividad 1: Diseño', 'Inválida']], 'actividad inválida sin fin ni seguimiento');
  exactoPI(esperar, mix.resultados.filter((f) => f[1] === 'Actividad 2: Desarrollo' && f[2] === 'Porcentaje inválido').map((f) => f.slice(3)), [[1, '01/01/2027', 30], [2, '02/01/2027', 'abc'], [3, '04/01/2027', 25]], 'seguimiento con un % inválido: sin acumulado ni restante');
  exactoPI(esperar, mix.resultados.filter((f) => f[1] === 'Actividad 3: Pruebas' && f[2] === 'Calculado').map((f) => f.slice(3)),
    [[1, '2027-02-30', 60, 60, 40, 'La fecha no existe en el calendario.'], [2, '12/01/2027', 70, 130, -30, 'El acumulado pasa de 100 %.']], 'seguimiento con una fecha que no existe: acumulado intacto y aviso');
  exactoPI(esperar, bloqueDesde(mix.resultados, 'Errores'), [
    ['Errores'], ['Parte', 'Iniciativa', 'Error'],
    ['Cronograma', I1, 'Iniciativa 1, Actividad 1: la duración debe ser un número entero mayor o igual que 1.'], ['Cronograma', I2, 'La Fecha Inicial es Mayor que la Fecha Final'],
    ['Seguimiento', I1, 'Iniciativa 1, Actividad 2, Avance 2: el % ejecutado debe ser un número mayor o igual que 0.'], ['Seguimiento', I1, 'Iniciativa 1, Actividad 3, Avance 1: la fecha no existe en el calendario.']
  ], 'bloque Errores con parte, iniciativa y mensaje');
  esperar(tiposValidos(mix.libro), 'ninguna celda de los datos inválidos es de un tipo distinto de texto o número');
  // 6. Una iniciativa sin descripción con actividades.
  const suelta = estadoPI22();
  suelta.iniciativas.push(iniciativaPI('', { inicial: '2027-03-01', final: '2027-03-05' }, [{ descripcion: 'Suelta', responsable: '', inicio: '2027-03-01', duracion: 2, avances: [{ fecha: '2027-03-02', comentario: '', porcentaje: 10 }] }]));
  suelta.valoraciones.forEach((fila) => fila.push(null));
  const sl = libroDePI(E, suelta);
  exactoPI(esperar, [sl.datos.filter((f) => f[0] === 'Iniciativa 4 (sin descripción)').length, sl.resultados.filter((f) => f[0] === 'Iniciativa 4 (sin descripción)').length], [2, 0], 'la iniciativa sin descripción se respalda en Datos y no sale en Resultados');
  // 7. Una sola validación y coincidencia con las pantallas.
  const grande = estadoPI22();
  let llamadas = 0;
  const original = E.Validador.validar;
  E.Validador.validar = function validarContando(...argumentos) { llamadas++; return original.apply(E.Validador, argumentos); };
  let e;
  try { e = E.evaluarExportacionPI(grande); } finally { E.Validador.validar = original; }
  exactoPI(esperar, llamadas, 1, 'una sola llamada a validar');
  exactoPI(esperar, Object.keys(e), ['vacio', 'casa', 'iniciativas', 'errores', 'partesConErrores'], 'claves de la evaluación de la exportación');
  exactoPI(esperar, [e.vacio, e.iniciativas.length, e.iniciativas[2].cronograma.estado, e.iniciativas[2].seguimientos, e.errores, e.partesConErrores], [false, 3, 'sinRango', [], [], []], 'forma de la evaluación');
  exactoPI(esperar, E.evaluarExportacionPI(suelta).iniciativas[3], null, 'la iniciativa sin descripción es null');
  exactoPI(esperar, JSON.stringify(e.iniciativas[0].cronograma), JSON.stringify(E.evaluarCronogramaPI(grande)), 'el cronograma exportado es el de la pantalla');
  exactoPI(esperar, JSON.stringify(e.iniciativas[0].seguimientos), JSON.stringify([0, 1, 2].map((l) => E.evaluarSeguimientoPI(grande, l))), 'los seguimientos exportados son los de la pantalla');
  const comoSegunda = estadoPI22();
  comoSegunda.iniciativaElegida = 1;
  exactoPI(esperar, [JSON.stringify(e.iniciativas[1].cronograma), JSON.stringify(e.iniciativas[1].seguimientos)], [JSON.stringify(E.evaluarCronogramaPI(comoSegunda)), JSON.stringify([E.evaluarSeguimientoPI(comoSegunda, 0)])], 'la iniciativa 2 se evalúa como si fuera la elegida');
  exactoPI(esperar, JSON.stringify(grande), JSON.stringify(estadoPI22()), 'la iniciativa elegida no cambió');
  // 8. Los tres evaluadores aceptan la validación hecha.
  const mixta = estadoConErroresMixtos();
  const validacion = E.Validador.validar('PI', mixta);
  exactoPI(esperar, [JSON.stringify(E.evaluarCasaPI(mixta, validacion)), JSON.stringify(E.evaluarCronogramaPI(mixta, validacion)), JSON.stringify(E.evaluarSeguimientoPI(mixta, 1, validacion))],
    [JSON.stringify(E.evaluarCasaPI(mixta)), JSON.stringify(E.evaluarCronogramaPI(mixta)), JSON.stringify(E.evaluarSeguimientoPI(mixta, 1))], 'con y sin la validación hecha');
  // 9. Módulo vacío y partes con errores.
  const todasEnBlanco = estadoGuiaPI();
  todasEnBlanco.objetivos[0].descripcion = '  ';
  todasEnBlanco.objetivos[1].descripcion = '';
  todasEnBlanco.objetivos[2].descripcion = '';
  todasEnBlanco.iniciativas.forEach((x) => { x.descripcion = ''; });
  const soloIniciativas = estadoGuiaPI();
  soloIniciativas.objetivos = [];
  soloIniciativas.valoraciones = [];
  exactoPI(esperar, [estadoModuloVacio(), todasEnBlanco, sinIniciativas, soloIniciativas].map((x) => E.evaluarExportacionPI(x).vacio), [true, true, false, false], 'solo el módulo vacío cuenta como vacío');
  exactoPI(esperar, [inv, estadoConErroresMixtos(), estadoConErroresEnTodo()].map((x) => E.evaluarExportacionPI(x).partesConErrores), [['casa'], ['cronograma', 'seguimiento'], ['casa', 'cronograma', 'seguimiento']], 'partes con errores');
  exactoPI(esperar, [['casa'], ['cronograma', 'seguimiento'], ['casa', 'cronograma', 'seguimiento']].map((p) => E.mensajeExportarConErroresPI(p)), [
    'El archivo se exportó, pero hay datos con errores en: Casa. La hoja Resultados muestra el estado de cada parte.',
    'El archivo se exportó, pero hay datos con errores en: Cronograma y Seguimiento. La hoja Resultados muestra el estado de cada parte.',
    'El archivo se exportó, pero hay datos con errores en: Casa, Cronograma y Seguimiento. La hoja Resultados muestra el estado de cada parte.'
  ], 'avisos de exportado con errores');
  exactoPI(esperar, [E.MENSAJES_EXPORTAR_PI.vacio, E.MENSAJES_EXPORTAR_PI.fallo], ['Complete los datos antes de exportar.', 'No se pudo exportar el archivo: '], 'avisos de vacío y de fallo');
  // 10. apilarBloquesPI.
  exactoPI(esperar, E.apilarBloquesPI([['A', ['x', 'y'], [[1, 2], [3, 4]]], ['B', ['z'], []], ['C', ['w'], [[5]]]]), [['A'], ['x', 'y'], [1, 2], [3, 4], [], ['C'], ['w'], [5]], 'apilar con un bloque vacío en medio');
  exactoPI(esperar, E.apilarBloquesPI([['B', ['z'], []]]), [], 'apilar solo bloques vacíos');
  // 11. Cifras con decimales.
  const dec = estadoPI22();
  dec.iniciativas[0].actividades[0].avances = [
    { fecha: '2026-12-28', comentario: '', porcentaje: 0.1 }, { fecha: '2026-12-29', comentario: '', porcentaje: 0.2 }, { fecha: '2026-12-30', comentario: '', porcentaje: 33.333333 }
  ];
  exactoPI(esperar, libroDePI(E, dec).resultados.filter((f) => f[1] === 'Actividad 1: Diseño' && f[2] === 'Calculado').map((f) => f.slice(3)),
    [[1, '28/12/2026', 0.1, 0.1, 99.9], [2, '29/12/2026', 0.2, 0.3, 99.7], [3, '30/12/2026', 33.333333, 33.633333, 66.366667]], 'sin el ruido de la coma flotante');
  // 12. PI.27.
  const p27 = estadoPI22();
  p27.iniciativas[0].actividades[1].duracion = 2;
  const r27 = libroDePI(E, p27).resultados;
  exactoPI(esperar, r27.filter((f) => f[1] === 'Actividad 2: Desarrollo' && f[2] === 'Calculado').map((f) => f.slice(3)),
    [[1, '01/01/2027', 30, 30, 70], [2, '02/01/2027', 45, 75, 25, 'La fecha queda fuera de las fechas de la actividad.'], [3, '04/01/2027', 25, 100, 0, 'La fecha queda fuera de las fechas de la actividad.']], 'PI.27: avisos de fuera de fechas');
  exactoPI(esperar, r27.filter((f) => f[0] === I1 && f[1] === 'Actividad 2: Desarrollo' && f[2] === 'Completa'), [[I1, 'Actividad 2: Desarrollo', 'Completa', '01/01/2027']], 'PI.27: fin de la actividad');
  // 13. Objetivos sin descripción y con importancia en blanco.
  const obj = estadoPI22();
  obj.objetivos.push({ descripcion: '', ficha: fichaObjetivoPI(), importancia: '' }, { descripcion: 'Mejorar imagen', ficha: fichaObjetivoPI(), importancia: '' });
  obj.valoraciones.push([null, null, null], [null, null, null]);
  const ob = libroDePI(E, obj);
  const iObjetivos = ob.resultados.findIndex((f) => f.length === 1 && f[0] === 'Objetivos');
  exactoPI(esperar, ob.resultados.slice(iObjetivos + 1, iObjetivos + 6), [['N.º', 'Objetivo', 'Importancia', 'Peso (%)'], [1, 'Reducir tiempo de atención', 5, 50], [2, 'Ampliar cobertura', 3, 30], [3, 'Mejorar clima laboral', 2, 20], [5, 'Mejorar imagen', 0, 0]], 'objetivos que cuentan');
  exactoPI(esperar, ob.datos.slice(5, 7), [[4], [5, 'Mejorar imagen']], 'los objetivos nuevos se respaldan tal como están');
  // 14. Sin la librería.
  let sinLibreria = '';
  try { app.Exportador.exportarXLSX('PI', estadoPI22(), E.evaluarExportacionPI(estadoPI22())); } catch (error) { sinLibreria = error.message; }
  esperar(sinLibreria.includes('librería'), 'sin XLSX debía fallar con un mensaje que nombre la librería');
});

prueba('X.41', 'El exportador de PI en el código: botón habilitado, rama de exportarActiva, aviso en el marcado, una sola validación y los nombres nuevos', (esperar) => {
  const guion = scriptPorId('app');
  const cuenta = (parte) => guion.split(parte).length - 1;
  const cuerpoDe = (nombre) => {
    const resto = guion.slice(guion.indexOf('function ' + nombre + '(') + 10);
    return resto.slice(0, resto.search(/\n    (function |const )/));
  };
  // 1. El botón y la rama.
  exactoPI(esperar, [cuenta("document.getElementById('btn-exportar').disabled = matriz === 'GE' || matriz === 'PE';"), cuenta('PI todavía no se exporta')], [1, 0], 'el botón solo se deshabilita en GE y en PE');
  const activa = cuerpoDe('exportarActiva');
  esperar(activa.includes("if (matriz === 'PI') {\n        exportarPI();\n        return;\n      }"), 'exportarActiva debía tener la rama de PI');
  esperar(activa.indexOf("if (matriz === 'PI') {") >= 0 && activa.indexOf("if (matriz === 'PI') {") < activa.indexOf('contextoMatriz = matriz;'), 'la rama de PI va antes de fijar contextoMatriz');
  // 2. exportarPI.
  const exportar = cuerpoDe('exportarPI');
  ['limpiarMensajesPI();', 'evaluarExportacionPI(estado.datos.PI)', "Exportador.exportarXLSX('PI', estado.datos.PI, exportacion);", 'exportacion.vacio', 'exportacion.partesConErrores', 'mensajeExportarConErroresPI(', 'catch (error)'].forEach((parte) =>
    esperar(exportar.includes(parte), 'exportarPI debía contener ' + parte));
  ['Vista.mostrarErrores(', 'mostrarErrores(', 'guardarEstado(', 'actualizarMatriz(', 'renderFormulario(', 'confirm(', 'document', 'window'].forEach((parte) =>
    esperar(!exportar.includes(parte), 'exportarPI no debía contener ' + parte));
  exactoPI(esperar, exportar.split("mostrarMensajePI('exportar',").length - 1, 3, 'tres avisos en exportarPI');
  // 3. El párrafo del aviso.
  const marcado = html.replace(/<style>[\s\S]*?<\/style>/, '').replace(/<script[\s\S]*?<\/script>/g, '');
  exactoPI(esperar, marcado.split('data-mensaje="exportar"').length - 1, 1, 'data-mensaje="exportar" aparece una vez en el marcado');
  const inicioSeccion = html.indexOf('<section id="matriz-pi"');
  const seccionPI = html.slice(inicioSeccion, html.indexOf('</section>', inicioSeccion));
  esperar(seccionPI.includes('<h2>PI</h2>\n      <p class="aviso" role="alert" hidden data-mensaje="exportar"></p>\n      <div class="formulario"></div>'), 'el párrafo va después del título y antes del formulario');
  // 4. Una sola validación y ninguna decisión nueva del Motor.
  exactoPI(esperar, cuerpoDe('evaluarExportacionPI').split("Validador.validar('PI', pi)").length - 1, 1, 'evaluarExportacionPI valida una sola vez');
  ['function evaluarCasaPI(pi, validacionHecha) {', 'function evaluarCronogramaPI(pi, validacionHecha) {', 'function evaluarSeguimientoPI(pi, indice, validacionHecha) {'].forEach((firma) =>
    exactoPI(esperar, cuenta(firma), 1, 'firma única: ' + firma));
  exactoPI(esperar, [cuenta("const validacion = validacionHecha || Validador.validar('PI', pi);"), cuenta("Validador.validar('PI', pi)")], [3, 4], 'validaciones del script');
  [['.calcularSeguimiento(', 'evaluarSeguimientoPI'], ['.calcularCronograma(', 'evaluarCronogramaPI'], ['.calcularCasa(', 'evaluarCasaPI']].forEach(([llamada, evaluador]) => {
    exactoPI(esperar, cuenta(llamada), 1, llamada + ' aparece una vez');
    esperar(cuerpoDe(evaluador).includes(llamada), llamada + ' debía estar dentro de ' + evaluador);
  });
  // 5. El libro.
  const casoPI = "        case 'PI': {\n          // Commit 9 de la Construction II del Módulo 4: ver hojasExportacionPI.\n          const hojas = hojasExportacionPI(datos, resultado);\n          entrada = hojas.entrada;\n          salida = hojas.salida;\n          break;\n        }\n";
  exactoPI(esperar, cuenta(casoPI), 1, "el caso 'PI' de hojasExportacion aparece una vez");
  ['evaluarExportacionPI', 'apilarBloquesPI', 'hojasExportacionPI', 'mensajeExportarConErroresPI'].forEach((nombre) => {
    const cuerpo = cuerpoDe(nombre);
    ['Date', 'document', 'window', 'localStorage', 'innerHTML', 'setTimeout', 'setInterval', 'Math.random', 'eval(', 'confirm(', 'Vista.', 'estado.'].forEach((parte) =>
      esperar(!cuerpo.includes(parte), nombre + ' no debía contener ' + parte));
  });
  // 6. Los siete nombres y los literales.
  ['MENSAJES_EXPORTAR_PI', 'ETIQUETAS_EXPORTAR_PI'].forEach((nombre) => exactoPI(esperar, cuenta('\n    const ' + nombre + ' '), 1, 'const declarada una vez: ' + nombre));
  ['evaluarExportacionPI', 'apilarBloquesPI', 'hojasExportacionPI', 'mensajeExportarConErroresPI', 'exportarPI'].forEach((nombre) => exactoPI(esperar, cuenta('\n    function ' + nombre + '('), 1, 'función declarada una vez: ' + nombre));
  ['Complete los datos antes de exportar.', 'No se pudo exportar el archivo: '].forEach((literal) => exactoPI(esperar, cuenta(literal), 2, 'aparece dos veces: ' + literal));
  ['El archivo se exportó, pero hay datos con errores en: ', '. La hoja Resultados muestra el estado de cada parte.', 'Falta completar', 'Peso (%)', 'Porcentaje (fila 109, %)', 'Porcentaje inválido'].forEach((literal) =>
    exactoPI(esperar, cuenta(literal), 1, 'aparece una vez: ' + literal));
  // 7. Sin CSS.
  esperar(!html.slice(html.indexOf('<style>'), html.indexOf('</style>')).includes('exportar'), 'el CSS no debía mencionar exportar');
  // 8. Comentarios.
  exactoPI(esperar, cuenta('commit 9 de la Construction II del Módulo 4'), 1, 'la frase del encabezado de la zona aparece una vez');
  // 9. Comportamiento de exportarPI y de exportarActiva sobre la sección simulada.
  const E = cargarExportadorPI();
  const poner = (pi) => E.fijarEstado({ matrizActiva: 'PI', datos: { PI: pi } });
  const nombresCapturas = () => E.capturas.map((c) => c.nombre);
  poner(estadoModuloVacio());
  E.exportarPI();
  exactoPI(esperar, [E.aviso.textContent, E.aviso.hidden, E.capturas.length], ['Complete los datos antes de exportar.', false, 0], '(a) módulo vacío');
  poner(estadoPI22());
  E.exportarPI();
  exactoPI(esperar, [E.aviso.textContent, E.aviso.hidden, E.capturas.length, nombresCapturas()], ['', true, 1, ['Mtx-PI.xlsx']], '(b) módulo válido: escribe y limpia el aviso');
  poner(estadoConErroresEnTodo());
  E.exportarPI();
  exactoPI(esperar, [E.aviso.textContent, E.aviso.hidden, E.capturas.length], ['El archivo se exportó, pero hay datos con errores en: Casa, Cronograma y Seguimiento. La hoja Resultados muestra el estado de cada parte.', false, 2], '(c) con errores en las tres partes');
  poner(estadoPI22());
  E.exportarPI();
  exactoPI(esperar, [E.aviso.textContent, E.aviso.hidden, E.capturas.length], ['', true, 3], '(d) la siguiente exportación limpia el aviso');
  E.XLSX.writeFile = () => { throw new Error('disco lleno'); };
  E.exportarPI();
  exactoPI(esperar, [E.aviso.textContent, E.aviso.hidden], ['No se pudo exportar el archivo: disco lleno', false], '(e) fallo al escribir');
  E.XLSX.writeFile = E.capturadora;
  const antes = E.capturas.length;
  E.exportarActiva();
  exactoPI(esperar, [E.capturas.length - antes, E.capturas[E.capturas.length - 1].nombre, E.aviso.textContent], [1, 'Mtx-PI.xlsx', ''], '(f) exportarActiva con PI activa exporta por la rama de PI');
});

// ---------------------------------------------------------------------------
// Commit 1 de la Construction III del Módulo 4: la prueba X.42 cierra ocho huecos de cobertura del Exportador de PI que el juez encontró con
// sus mutaciones al verificar el commit 9. No cambia index.html. Los valores esperados se calculan a mano a partir de las pruebas PI.6,
// PI.12, PI.17, PI.18 y PI.26 de "Elaboration I — Módulo 4" de VUP.md.
// ---------------------------------------------------------------------------

// Estado de la verificación 1: cuatro iniciativas con un rango en cada estado y tres actividades, una completa, una incompleta y una inválida.
const estadoEtiquetasCronogramaPI = () => {
  const e = estadoGuiaPI();
  const actividad = (descripcion, inicio, duracion) => ({ descripcion, responsable: '', inicio, duracion, avances: [] });
  e.iniciativas[0].rango = { inicial: '2027-01-01', final: '2028-06-01' };
  e.iniciativas[1].rango = { inicial: 'xx', final: '2027-01-10' };
  e.iniciativas[2].rango = { inicial: '2027-01-01', final: 'yy' };
  e.iniciativas.push(iniciativaPI('Auditoría', { inicial: '2027-01-01', final: '2027-01-31' }, [actividad('Diseño', '2027-01-02', 3), actividad('Pruebas', '', 3), actividad('Entrega', '2027-01-02', 'zz')]));
  e.valoraciones.forEach((fila) => fila.push(null));
  return e;
};
// Estado de la verificación 2: el caso guía con espacios sobrantes en dos descripciones de objetivos y en dos de iniciativas.
const estadoDescripcionesConEspaciosPI = () => {
  const e = estadoGuiaPI();
  e.objetivos[0].descripcion = '  Reducir tiempo de atención  ';
  e.objetivos[1].descripcion = ' Ampliar cobertura';
  e.iniciativas[0].descripcion = '  Plan de expansión ';
  e.iniciativas[1].descripcion = 'Portal autoservicio  ';
  return e;
};

prueba('X.42', 'Exportador de PI: etiquetas del cronograma y de las actividades, descripciones recortadas en Resultados y lo que falta en una Casa vacía (PI.6, PI.12, PI.17, PI.18, PI.26)', (esperar) => {
  const E = cargarExportadorPI();
  // Las filas que siguen al título de un bloque (una sola celda) y a su encabezado de columnas.
  const bloqueDe = (filas, titulo, cantidad) => {
    const inicio = filas.findIndex((fila) => fila.length === 1 && fila[0] === titulo);
    return filas.slice(inicio + 2, inicio + 2 + cantidad);
  };
  // 1. Las etiquetas del estado del rango y de las actividades.
  const et = libroDePI(E, estadoEtiquetasCronogramaPI());
  exactoPI(esperar, bloqueDe(et.resultados, 'Cronograma por iniciativa', 4).map((fila) => fila.slice(0, 3)), [
    ['Iniciativa 1: Plan de expansión', 'Excede 365 días'], ['Iniciativa 2: Portal autoservicio', 'Fecha inicial inválida'],
    ['Iniciativa 3: Capacitación', 'Fecha final inválida'], ['Iniciativa 4: Auditoría', 'Válido', 31]
  ], 'estado del rango de cada iniciativa');
  exactoPI(esperar, bloqueDe(et.resultados, 'Cronograma por actividad', 3), [
    ['Iniciativa 4: Auditoría', 'Actividad 1: Diseño', 'Completa', '04/01/2027'], ['Iniciativa 4: Auditoría', 'Actividad 2: Pruebas', 'Incompleta'],
    ['Iniciativa 4: Auditoría', 'Actividad 3: Entrega', 'Inválida']
  ], 'estado de cada actividad');
  // 2. Las descripciones con espacios: Datos las conserva y Resultados las recorta.
  const es = libroDePI(E, estadoDescripcionesConEspaciosPI());
  exactoPI(esperar, bloqueDe(es.datos, 'Objetivos', 3).map((fila) => fila.slice(0, 3)), [[1, '  Reducir tiempo de atención  ', 5], [2, ' Ampliar cobertura', 3], [3, 'Mejorar clima laboral', 2]], 'Datos conserva los espacios de los objetivos');
  exactoPI(esperar, bloqueDe(es.datos, 'Iniciativas', 3).map((fila) => fila.slice(0, 2)), [[1, '  Plan de expansión '], [2, 'Portal autoservicio  '], [3, 'Capacitación']], 'Datos conserva los espacios de las iniciativas');
  exactoPI(esperar, es.resultados.slice(0, 23), [
    ['Casa'], ['Dato', 'Valor'], ['Estado', 'Completa'], ['Total de importancias (E4)', 10], ['Suma de los puntajes ponderados (F108)', 11.4],
    [], ['Objetivos'], ['N.º', 'Objetivo', 'Importancia', 'Peso (%)'], [1, 'Reducir tiempo de atención', 5, 50], [2, 'Ampliar cobertura', 3, 30], [3, 'Mejorar clima laboral', 2, 20],
    [], ['Iniciativas'], ['N.º', 'Iniciativa', 'Puntaje ponderado (fila 108)', 'Porcentaje (fila 109, %)', 'Valor máximo asignado (fila 110)', 'Suma bruta', 'Posición'],
    [1, 'Plan de expansión', 2.7, 23.684211, 9, 27, 3], [2, 'Portal autoservicio', 5.4, 47.368421, 9, 54, 1], [3, 'Capacitación', 3.3, 28.947368, 9, 33, 2],
    [], ['Orden de prioridad'], ['Posición', 'N.º', 'Iniciativa', 'Porcentaje (%)'],
    [1, 2, 'Portal autoservicio', 47.368421], [2, 3, 'Capacitación', 28.947368], [3, 1, 'Plan de expansión', 23.684211]
  ], 'Resultados con las descripciones recortadas');
  // 3. Lo que falta en una Casa vacía (esta combinación no se alcanza desde la pantalla: exportarPI no exporta un módulo vacío).
  const vacio = estadoGuiaPI();
  vacio.objetivos = [];
  vacio.iniciativas = [];
  vacio.valoraciones = [];
  exactoPI(esperar, libroDePI(E, vacio).resultados, [['Casa'], ['Dato', 'Valor'], ['Estado', 'Vacía'], ['Falta completar', 'Objetivos, Iniciativas']], 'Casa vacía sin objetivos ni iniciativas');
});

// ---------------------------------------------------------------------------
// Requisito transversal "formato de las exportaciones a Excel", Construction I, commit 1: la instantánea de lo que escribe el Exportador
// (X.43 a X.47). tests/instantanea_exportacion.js arma 28 casos por el camino real de la aplicación (evaluarMatriz y evaluarExportacionPI) y
// serializa de cada hoja el rango "!ref", cada celda existente (dirección, tipo "t", valor "v" y formato "z" si existe), las demás propiedades
// "!" y el orden de las hojas y el nombre de archivo. tests/instantanea_exportacion.json es la línea base con la librería de hojas que tenía
// index.html al generarla. Es una evaluación de regresión: cualquier cambio de valor, tipo, rango o celda vacía debe hacerla fallar, nombrando
// matriz, caso, hoja, celda, valor esperado y valor obtenido. Para regenerar la línea base a propósito: node tests/instantanea_exportacion.js --escribir.
// Construction II, commit 2 (regla H4): los libros de PI llevan ahora formato de número (z), !cols, !rows y !merges de la capa de estilos, que
// el JSON no guarda (no se regeneró). En los casos de PI estas comparaciones miran existencia de celdas, tipo, valor y rango, y no z ni las
// propiedades "!" distintas de "!ref"; hasta el commit 3 en los casos de las otras ocho matrices seguían mirando todo, y eso probaba que ningún
// estilo se filtró fuera de PI. Los estilos de PI los prueban X.52 a X.58.
// Construction II, commit 4: las otras ocho matrices llevan también formato de número (z) y !cols; la regla H4 vale ahora para las nueve: estas
// comparaciones miran existencia de celdas, tipo, valor y rango, y nunca z ni las propiedades "!" distintas de "!ref". Los estilos de las otras
// ocho los prueban X.64 a X.71.
// ---------------------------------------------------------------------------

const instantaneaExportacion = require('./instantanea_exportacion');
const NUEVE_MATRICES_EXPORTABLES = ['BCG', 'EFI', 'EFE', 'MPC', 'PEYEA', 'MIE', 'AE', 'RADAR', 'PI'];
let instantaneaEsperada = null;
let errorInstantaneaEsperada = null;
try { instantaneaEsperada = JSON.parse(fs.readFileSync(instantaneaExportacion.RUTA_JSON, 'utf8')); } catch (error) { errorInstantaneaEsperada = error.message; }
let instantaneaObtenida = null;
let errorInstantaneaObtenida = null;
try { instantaneaObtenida = instantaneaExportacion.generarInstantanea(); } catch (error) { errorInstantaneaObtenida = error.message; }

const casoDe = (instantanea, caso) => (instantanea && Array.isArray(instantanea.casos) ? instantanea.casos.find((c) => c.matriz === caso.matriz && c.caso === caso.caso) : undefined);
const verCelda = (celda) => (celda === undefined ? '(sin celda)' : JSON.stringify(celda));
// Regla H4 (en las nueve matrices desde la Construction II, commit 4): solo cuentan el tipo y el valor de una celda, no su formato z.
const comparableDe = (matriz, celda) => (celda !== undefined ? { t: celda.t, v: celda.v } : celda);
// Lista de diferencias entre un caso esperado (del JSON) y uno obtenido (regenerado), cada una con su matriz, caso, hoja, celda y los dos valores.
function diferenciasDeCaso(esperado, obtenido) {
  const diferencias = [];
  const donde = esperado.matriz + ' / ' + esperado.caso;
  if (esperado.archivo !== obtenido.archivo) diferencias.push(donde + ', nombre de archivo: se esperaba ' + JSON.stringify(esperado.archivo) + ' y salió ' + JSON.stringify(obtenido.archivo));
  const nombresEsperados = esperado.hojas.map((h) => h.nombre);
  const nombresObtenidos = obtenido.hojas.map((h) => h.nombre);
  if (JSON.stringify(nombresEsperados) !== JSON.stringify(nombresObtenidos)) diferencias.push(donde + ', nombres de hoja: se esperaba ' + JSON.stringify(nombresEsperados) + ' y salió ' + JSON.stringify(nombresObtenidos));
  esperado.hojas.forEach((hojaEsperada) => {
    const hojaObtenida = obtenido.hojas.find((h) => h.nombre === hojaEsperada.nombre);
    if (hojaObtenida === undefined) { diferencias.push(donde + ', hoja ' + hojaEsperada.nombre + ': falta la hoja'); return; }
    const en = donde + ', hoja ' + hojaEsperada.nombre;
    if (hojaEsperada.ref !== hojaObtenida.ref) diferencias.push(en + ', rango !ref: se esperaba ' + JSON.stringify(hojaEsperada.ref) + ' y salió ' + JSON.stringify(hojaObtenida.ref));
    const direcciones = Object.keys(hojaEsperada.celdas);
    Object.keys(hojaObtenida.celdas).forEach((d) => { if (!(d in hojaEsperada.celdas)) direcciones.push(d); });
    direcciones.forEach((d) => {
      const e = hojaEsperada.celdas[d];
      const o = hojaObtenida.celdas[d];
      if (JSON.stringify(comparableDe(esperado.matriz, e)) !== JSON.stringify(comparableDe(esperado.matriz, o))) diferencias.push(en + ', celda ' + d + ': se esperaba ' + verCelda(e) + ' y salió ' + verCelda(o));
    });
  });
  obtenido.hojas.forEach((hojaObtenida) => {
    if (!esperado.hojas.some((h) => h.nombre === hojaObtenida.nombre)) diferencias.push(donde + ', hoja ' + hojaObtenida.nombre + ': sobra la hoja');
  });
  return diferencias;
}
// Celdas de texto con valor vacío de una instantánea: es un defecto (CP-179: las celdas sin dato están vacías, no tienen un texto vacío).
function celdasDeTextoVacio(instantanea) {
  const lista = [];
  instantanea.casos.forEach((c) => c.hojas.forEach((h) => Object.keys(h.celdas).forEach((d) => {
    if (h.celdas[d].t === 's' && h.celdas[d].v === '') lista.push(c.matriz + ' / ' + c.caso + ', hoja ' + h.nombre + ', celda ' + d);
  })));
  return lista;
}
const informarLimitado = (esperar, diferencias) => {
  diferencias.slice(0, 12).forEach((d) => esperar(false, d));
  if (diferencias.length > 12) esperar(false, 'y ' + (diferencias.length - 12) + ' diferencias más');
};

instantaneaExportacion.CASOS.forEach((caso, k) => {
  prueba('X.43.' + (k + 1), 'Instantánea del Exportador: ' + caso.matriz + ' / ' + caso.caso, (esperar) => {
    esperar(errorInstantaneaEsperada === null, 'no se pudo leer tests/instantanea_exportacion.json: ' + errorInstantaneaEsperada);
    esperar(errorInstantaneaObtenida === null, 'no se pudo regenerar la instantánea: ' + errorInstantaneaObtenida);
    if (errorInstantaneaEsperada !== null || errorInstantaneaObtenida !== null) return;
    const esperado = casoDe(instantaneaEsperada, caso);
    const obtenido = casoDe(instantaneaObtenida, caso);
    esperar(esperado !== undefined, caso.matriz + ' / ' + caso.caso + ': el JSON no trae el caso');
    esperar(obtenido !== undefined, caso.matriz + ' / ' + caso.caso + ': la regeneración no trae el caso');
    if (esperado === undefined || obtenido === undefined) return;
    informarLimitado(esperar, diferenciasDeCaso(esperado, obtenido));
    // Una celda de texto vacía que aparezca hoy en la regeneración es un defecto aunque el JSON también la tuviera.
    celdasDeTextoVacio({ casos: [obtenido] }).forEach((d) => esperar(false, d + ': celda de texto con valor vacío (defecto: una celda sin dato no debe existir)'));
  });
});

prueba('X.44', 'Instantánea del Exportador: el JSON contiene las nueve matrices y exactamente los casos del generador', (esperar) => {
  esperar(errorInstantaneaEsperada === null, 'no se pudo leer tests/instantanea_exportacion.json: ' + errorInstantaneaEsperada);
  if (errorInstantaneaEsperada !== null) return;
  const casos = instantaneaEsperada.casos;
  esperar(Array.isArray(casos), 'el JSON debía traer la lista "casos"');
  if (!Array.isArray(casos)) return;
  const matrices = Array.from(new Set(casos.map((c) => c.matriz)));
  NUEVE_MATRICES_EXPORTABLES.forEach((m) => esperar(matrices.includes(m), 'falta la matriz ' + m + ' en el JSON'));
  matrices.forEach((m) => esperar(NUEVE_MATRICES_EXPORTABLES.includes(m), 'matriz inesperada en el JSON: ' + m));
  esperar(matrices.length === 9, 'el JSON debía traer nueve matrices y trae ' + matrices.length);
  const identificador = (c) => c.matriz + ' / ' + c.caso;
  const delJSON = casos.map(identificador);
  const delGenerador = instantaneaExportacion.CASOS.map(identificador);
  delGenerador.forEach((id) => esperar(delJSON.includes(id), 'el JSON no trae el caso ' + id));
  delJSON.forEach((id) => esperar(delGenerador.includes(id), 'el JSON trae un caso que el generador no define: ' + id));
  esperar(new Set(delJSON).size === delJSON.length, 'el JSON repite algún caso');
});

prueba('X.45', 'Instantánea del Exportador: ninguna celda del JSON es de texto con valor vacío', (esperar) => {
  esperar(errorInstantaneaEsperada === null, 'no se pudo leer tests/instantanea_exportacion.json: ' + errorInstantaneaEsperada);
  if (errorInstantaneaEsperada !== null) return;
  celdasDeTextoVacio(instantaneaEsperada).forEach((d) => esperar(false, d + ': celda de texto con valor vacío'));
});

prueba('X.46', 'Instantánea del Exportador: las hojas de cada caso se llaman "Datos" y "Resultados", en ese orden', (esperar) => {
  esperar(errorInstantaneaEsperada === null, 'no se pudo leer tests/instantanea_exportacion.json: ' + errorInstantaneaEsperada);
  if (errorInstantaneaEsperada !== null) return;
  instantaneaEsperada.casos.forEach((c) => {
    const nombres = c.hojas.map((h) => h.nombre);
    esperar(JSON.stringify(nombres) === JSON.stringify(['Datos', 'Resultados']), c.matriz + ' / ' + c.caso + ': las hojas son ' + JSON.stringify(nombres));
  });
});

prueba('X.47', 'Instantánea del Exportador: el archivo de cada caso se llama Mtx, un guion, la sigla de la matriz y .xlsx', (esperar) => {
  esperar(errorInstantaneaEsperada === null, 'no se pudo leer tests/instantanea_exportacion.json: ' + errorInstantaneaEsperada);
  if (errorInstantaneaEsperada !== null) return;
  instantaneaEsperada.casos.forEach((c) => {
    esperar(c.archivo === 'Mtx-' + c.matriz + '.xlsx', c.matriz + ' / ' + c.caso + ': el archivo es ' + JSON.stringify(c.archivo) + ' y debía ser ' + JSON.stringify('Mtx-' + c.matriz + '.xlsx'));
  });
});

// ---------------------------------------------------------------------------
// Requisito transversal "formato de las exportaciones a Excel", Construction I, commit 2: el escritor de la librería (X.48 a X.50, pruebas FE.1 a
// FE.3 de VUP.md). La instantánea de X.43 a X.47 mide el libro en memoria, lo que recibe writeFile; estas tres escriben cada libro con XLSX.write
// (tipo "binary", que funciona dentro del contexto vm), lo vuelven a leer con XLSX.read de la misma librería y comparan el libro leído con el mismo
// tests/instantanea_exportacion.json. Con SheetJS 0.20.3 la ida y vuelta coincidía celda por celda y rango por rango con ese JSON (paso A del commit 2).
// ---------------------------------------------------------------------------

let instantaneaArchivo = null;
let errorInstantaneaArchivo = null;
try { instantaneaArchivo = instantaneaExportacion.generarInstantaneaArchivo('binary'); } catch (error) { errorInstantaneaArchivo = error.message; }

// Recorre cada hoja de cada caso del JSON junto con la hoja del libro escrito y vuelto a leer; informa lo que no se pueda emparejar.
function recorrerArchivo(esperar, comprobarHoja) {
  esperar(errorInstantaneaEsperada === null, 'no se pudo leer tests/instantanea_exportacion.json: ' + errorInstantaneaEsperada);
  esperar(errorInstantaneaArchivo === null, 'no se pudo escribir y volver a leer el libro: ' + errorInstantaneaArchivo);
  if (errorInstantaneaEsperada !== null || errorInstantaneaArchivo !== null) return;
  const diferencias = [];
  instantaneaExportacion.CASOS.forEach((caso) => {
    const esperado = casoDe(instantaneaEsperada, caso);
    const leido = casoDe(instantaneaArchivo, caso);
    const donde = caso.matriz + ' / ' + caso.caso;
    if (esperado === undefined) { diferencias.push(donde + ': el JSON no trae el caso'); return; }
    if (leido === undefined) { diferencias.push(donde + ': el libro escrito y vuelto a leer no trae el caso'); return; }
    esperado.hojas.forEach((hojaEsperada) => {
      const hojaLeida = leido.hojas.find((h) => h.nombre === hojaEsperada.nombre);
      if (hojaLeida === undefined) { diferencias.push(donde + ', hoja ' + hojaEsperada.nombre + ': falta tras escribir y volver a leer'); return; }
      comprobarHoja(donde + ', hoja ' + hojaEsperada.nombre, hojaEsperada, hojaLeida, diferencias, caso);
    });
  });
  informarLimitado(esperar, diferencias);
}

prueba('X.48', 'Escritura de la librería (FE.1): valores y tipos de celda tras escribir y volver a leer, en los casos de la instantánea', (esperar) => {
  recorrerArchivo(esperar, (en, hojaEsperada, hojaLeida, diferencias, caso) => {
    Object.keys(hojaEsperada.celdas).forEach((d) => {
      const e = hojaEsperada.celdas[d];
      const o = hojaLeida.celdas[d];
      if (JSON.stringify(comparableDe(caso.matriz, e)) !== JSON.stringify(comparableDe(caso.matriz, o))) diferencias.push(en + ', celda ' + d + ': se esperaba ' + verCelda(e) + ' y salió ' + verCelda(o));
    });
  });
});

prueba('X.49', 'Escritura de la librería (FE.2): las celdas sin dato no existen tras escribir y volver a leer y ninguna celda de texto tiene valor vacío', (esperar) => {
  recorrerArchivo(esperar, (en, hojaEsperada, hojaLeida, diferencias) => {
    Object.keys(hojaLeida.celdas).forEach((d) => {
      if (!(d in hojaEsperada.celdas)) diferencias.push(en + ', celda ' + d + ': se esperaba ' + verCelda(undefined) + ' y salió ' + verCelda(hojaLeida.celdas[d]) + ' (una celda sin dato no debe existir)');
      if (hojaLeida.celdas[d].t === 's' && hojaLeida.celdas[d].v === '') diferencias.push(en + ', celda ' + d + ': se esperaba una celda con dato y salió ' + verCelda(hojaLeida.celdas[d]) + ' (celda de texto con valor vacío)');
    });
  });
});

prueba('X.50', 'Escritura de la librería (FE.3): el rango !ref de cada hoja de cada caso, incluidos A1:J45 y A1:I47 de la guía D-PI4, es el de la instantánea', (esperar) => {
  recorrerArchivo(esperar, (en, hojaEsperada, hojaLeida, diferencias, caso) => {
    if (hojaEsperada.ref !== hojaLeida.ref) diferencias.push(en + ', rango !ref: se esperaba ' + JSON.stringify(hojaEsperada.ref) + ' y salió ' + JSON.stringify(hojaLeida.ref));
  });
  if (errorInstantaneaArchivo !== null) return;
  const guia = casoDe(instantaneaArchivo, { matriz: 'PI', caso: 'Guía D-PI4 completo' });
  esperar(guia !== undefined, 'PI / Guía D-PI4 completo: el libro escrito y vuelto a leer no trae el caso');
  if (guia === undefined) return;
  const refs = guia.hojas.map((h) => h.nombre + ' ' + h.ref);
  esperar(JSON.stringify(refs) === JSON.stringify(['Datos A1:J45', 'Resultados A1:I47']), 'PI / Guía D-PI4 completo: se esperaba ["Datos A1:J45","Resultados A1:I47"] y salió ' + JSON.stringify(refs));
});

// ---------------------------------------------------------------------------
// Requisito transversal "formato de las exportaciones a Excel", Construction II, commit 1: AE sin marca (X.51). Una variable sin marca (null, el
// estado normal hasta que el usuario elige SÍ o NO) no debe escribir nada en la columna Marca (G) de Resultados: una celda sin dato no existe
// (CP-179). Antes del arreglo, el Exportador escribía una celda de texto con valor vacío. Los dos casos son los últimos de la instantánea
// (X.43.27 y X.43.28); sus marcas se repiten aquí a propósito, para que el valor esperado no salga del propio generador.
// ---------------------------------------------------------------------------

prueba('X.51', 'AE sin marca: la columna Marca de Resultados no tiene celda en las variables sin marca y trae SÍ o NO en las demás, en el JSON y en la regeneración', (esperar) => {
  esperar(errorInstantaneaEsperada === null, 'no se pudo leer tests/instantanea_exportacion.json: ' + errorInstantaneaEsperada);
  esperar(errorInstantaneaObtenida === null, 'no se pudo regenerar la instantánea: ' + errorInstantaneaObtenida);
  if (errorInstantaneaEsperada !== null || errorInstantaneaObtenida !== null) return;
  const casosAE = [
    { matriz: 'AE', caso: 'Sin ninguna marca (cuatro variables, la columna Marca de Resultados sin celdas)', marcas: [null, null, null, null] },
    { matriz: 'AE', caso: 'Marcas mezcladas (SÍ, sin marca, NO, sin marca)', marcas: ['SI', null, 'NO', null] }
  ];
  const origenes = [['JSON', instantaneaEsperada], ['regeneración', instantaneaObtenida]];
  casosAE.forEach((definicion) => origenes.forEach(([origen, instantanea]) => {
    const donde = definicion.matriz + ' / ' + definicion.caso + ' (' + origen + ')';
    const caso = casoDe(instantanea, definicion);
    esperar(caso !== undefined, donde + ': no trae el caso');
    if (caso === undefined) return;
    const hoja = caso.hojas.find((h) => h.nombre === 'Resultados');
    esperar(hoja !== undefined, donde + ': falta la hoja Resultados');
    if (hoja === undefined) return;
    const en = donde + ', hoja Resultados';
    esperar(hoja.ref === 'A1:G8', en + ', rango !ref: se esperaba "A1:G8" y salió ' + JSON.stringify(hoja.ref));
    const esperadas = { G1: { t: 's', v: 'Marca' } };
    definicion.marcas.forEach((marca, i) => {
      if (marca !== null) esperadas['G' + (i + 2)] = { t: 's', v: marca === 'SI' ? 'SÍ' : 'NO' };
    });
    Object.keys(esperadas).forEach((d) => {
      esperar(JSON.stringify(hoja.celdas[d]) === JSON.stringify(esperadas[d]), en + ', celda ' + d + ': se esperaba ' + verCelda(esperadas[d]) + ' y salió ' + verCelda(hoja.celdas[d]));
    });
    Object.keys(hoja.celdas).filter((d) => d[0] === 'G' && !(d in esperadas)).forEach((d) => {
      esperar(false, en + ', celda ' + d + ': se esperaba ' + verCelda(undefined) + ' y salió ' + verCelda(hoja.celdas[d]) + ' (una variable sin marca no debe escribir celda)');
    });
  }));
});

// ---------------------------------------------------------------------------
// Requisito transversal "formato de las exportaciones a Excel", Construction II, commit 2: la capa de estilos de PI (X.52 a X.58, pruebas FE.4 a
// FE.9 de VUP.md). La función pura mapaDeEstilos recibe la matriz y las hojas (con la descripción de sus bloques) y devuelve, por hoja, el estilo
// de cada celda existente por dirección, los anchos de columna, las alturas de fila y los rangos combinados; aplicarEstilos lo escribe en el libro
// de la librería. Un estilo del mapa es un objeto neutro con las claves relleno, texto, negrita, ajustar, vertical, horizontal, formato y bordes
// (arriba, abajo, izquierda y derecha, cada uno con estilo y color). Los valores esperados de estas pruebas se escriben aquí a propósito, sin
// leerlos de las constantes de index.html, y las filas de los bloques se buscan en las propias filas, sin leerlas de la descripción de bloques
// (X.52 comprueba además que la descripción coincide). Usan los seis casos de PI de la instantánea y los casos extra que arma esta sección.
// ---------------------------------------------------------------------------

let entornoEstilos = null;
let errorEntornoEstilos = null;
try { entornoEstilos = instantaneaExportacion.generarLibros(); } catch (error) { errorEntornoEstilos = error.message; }

const PARTE_DE_BLOQUE = {
  Datos: { Objetivos: 'casa', Iniciativas: 'casa', Valoraciones: 'casa', Escala: 'casa', 'Iniciativa elegida': 'cronograma', Actividades: 'cronograma', Avances: 'seguimiento' },
  Resultados: {
    Casa: 'casa', Objetivos: 'casa', Iniciativas: 'casa', 'Orden de prioridad': 'casa', 'Cronograma por iniciativa': 'cronograma',
    'Cronograma por actividad': 'cronograma', Seguimiento: 'seguimiento', Errores: 'errores'
  }
};
const COLORES_DE_PARTE = { casa: { oscuro: '1F4E79', claro: 'DDEBF7' }, cronograma: { oscuro: '548235', claro: 'E2EFDA' }, seguimiento: { oscuro: 'C55A11', claro: 'FCE4D6' }, errores: { oscuro: 'C00000', claro: 'FFC7CE' } };
const COLORES_DE_ESTADO = { verde: { relleno: 'C6EFCE', texto: '006100' }, rojo: { relleno: 'FFC7CE', texto: '9C0006' }, amarillo: { relleno: 'FFEB9C', texto: '9C5700' } };
const ESTADOS_DE_PI = {
  Completa: 'verde', Válido: 'verde', Calculado: 'verde',
  Inválida: 'rojo', 'Fecha inicial inválida': 'rojo', 'Fecha final inválida': 'rojo', Invertido: 'rojo', 'Excede 365 días': 'rojo', 'Porcentaje inválido': 'rojo',
  Vacía: 'amarillo', 'Sin orden': 'amarillo', 'Sin rango': 'amarillo', Incompleta: 'amarillo'
};
const COLUMNA_DE_ESTADO = { 'Cronograma por iniciativa': 'Estado del rango', 'Cronograma por actividad': 'Estado', Seguimiento: 'Estado del seguimiento' };
const HOJAS_DE_ESTILO = [['Datos', 'entrada'], ['Resultados', 'salida']];
const letraDeColumna = (c) => { let n = c + 1; let s = ''; while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; };
const direccionDe = (fila, columna) => letraDeColumna(columna) + fila;          // fila desde 1, columna desde 0
const hayDato = (filas, fila, columna) => filas[fila - 1] !== undefined && filas[fila - 1][columna] !== null && filas[fila - 1][columna] !== undefined;

// Bloques de una hoja buscados en las filas: un bloque es una racha de filas no vacías (título, encabezado, datos).
function bloquesDeLasFilas(filas) {
  const bloques = [];
  let r = 0;
  while (r < filas.length) {
    if (filas[r].length === 0) { r++; continue; }
    let fin = r;
    while (fin + 1 < filas.length && filas[fin + 1].length > 0) fin++;
    bloques.push({ titulo: filas[r][0], filaTitulo: r + 1, filaEncabezado: r + 2, primeraFila: r + 3, ultimaFila: fin + 1, columnas: filas[r + 1].length, encabezado: filas[r + 1].slice() });
    r = fin + 1;
  }
  return bloques;
}
const sinNulos = (valor) => (valor === null || valor === undefined);
const celdasExistentes = (filas) => {
  const lista = [];
  filas.forEach((fila, r) => fila.forEach((valor, c) => { if (!sinNulos(valor)) lista.push({ direccion: direccionDe(r + 1, c), fila: r + 1, columna: c, valor }); }));
  return lista;
};
// Construction II, commit 5 (regla de decimales por columna, FE.16): oráculo propio de las pruebas. Un grupo es una lista de filas (desde 1) de una
// misma columna; si alguna celda numérica finita del grupo no es entera, todas las numéricas del grupo muestran 0.00. Las regiones salen de las
// cantidades reales de cada matriz (regionesDe8, con el diseño de disenoDe8) o de los bloques hallados en las filas (regionesDePI), nunca de la
// propiedad bloques del código ni del texto de una celda. Una región son las filas del cuerpo de una tabla o las de sus líneas de resumen sueltas.
const rangoDeFilas = (desde, hasta) => Array.from({ length: Math.max(0, hasta - desde + 1) }, (_, i) => desde + i);
function celdasConFormatoEsperadas(filas, regiones) {
  const conFormato = new Set();
  regiones.forEach((region) => {
    for (let c = 0; c < region.columnas; c++) {
      const numericas = region.filas.filter((r) => filas[r - 1] !== undefined && typeof filas[r - 1][c] === 'number' && Number.isFinite(filas[r - 1][c]));
      if (numericas.some((r) => !Number.isInteger(filas[r - 1][c]))) numericas.forEach((r) => conFormato.add(direccionDe(r, c)));
    }
  });
  return conFormato;
}
const regionesDePI = (filas) => bloquesDeLasFilas(filas).map((b) => ({ filas: rangoDeFilas(b.primeraFila, b.ultimaFila), columnas: b.columnas }));
function regionesDe8(hoja) {
  const regiones = hoja.tablas.map((tabla) => ({ filas: rangoDeFilas(tabla.enc + 1, tabla.ult), columnas: tabla.cols }));
  const sueltas = hoja.resumen.filter((r) => !hoja.tablas.some((tabla) => r >= tabla.enc && r <= tabla.ult));
  if (sueltas.length > 0) regiones.push({ filas: sueltas, columnas: hoja.tablas[0].cols });
  return regiones;
}
// Largo del texto que se ve: un número de un grupo con formato se ve con dos decimales, sea entero o no; un no entero siempre; lo demás, su texto.
const largoVisible = (valor, conFormato) => (typeof valor === 'number' ? (conFormato || !Number.isInteger(valor) ? valor.toFixed(2) : String(valor)) : String(valor)).length;
const canonicoEstilo = (v) => JSON.stringify(v, (clave, valor) => (valor !== null && typeof valor === 'object' && !Array.isArray(valor)
  ? Object.keys(valor).sort().reduce((salida, k) => { salida[k] = valor[k]; return salida; }, {}) : valor));

// Casos: los seis de PI de la instantánea y los extra que arma esta sección (se arman con el estado y la evaluación reales).
function hojasDeUnPI(pi) {
  const a = entornoEstilos.app;
  a.fijarEstado({ datos: { PI: pi } });
  return a.hojasExportacion('PI', pi, a.evaluarExportacionPI(pi));
}
const casosPIDeEstilos = [];
let errorCasosEstilos = null;
function agregarCasoEstilo(nombre, hojas, extra) {
  casosPIDeEstilos.push(Object.assign({ nombre, hojas, mapa: typeof entornoEstilos.app.mapaDeEstilos === 'function' ? entornoEstilos.app.mapaDeEstilos('PI', hojas) : null }, extra || {}));
}
try {
  if (errorEntornoEstilos !== null) throw new Error(errorEntornoEstilos);
  const a = entornoEstilos.app;
  entornoEstilos.libros.filter((l) => l.matriz === 'PI').forEach((l) => agregarCasoEstilo(l.caso, a.hojasExportacion('PI', l.datos, l.resultado), { libro: l.libro, instantanea: true }));
  const base = instantaneaExportacion.piD4;
  const extra = (nombre, modificar) => { const pi = base(); modificar(pi); agregarCasoEstilo(nombre, hojasDeUnPI(pi)); };
  extra('Trampa: objetivos, iniciativas y actividades cuyo texto es un estado', (pi) => {
    pi.objetivos[0].descripcion = 'Completa'; pi.objetivos[1].descripcion = 'Válido'; pi.objetivos[2].descripcion = 'Calculado';
    pi.iniciativas[0].descripcion = 'Inválida'; pi.iniciativas[1].descripcion = 'Sin rango'; pi.iniciativas[2].descripcion = 'Vacía';
    pi.iniciativas[0].actividades[0].descripcion = 'Completa'; pi.iniciativas[0].actividades[1].descripcion = 'Incompleta'; pi.iniciativas[0].actividades[2].descripcion = 'Invertido';
    pi.iniciativas[0].actividades[0].avances[0].comentario = 'Calculado';
  });
  extra('Empate en el primer lugar (todos los cruces fuertes)', (pi) => { pi.valoraciones = pi.valoraciones.map((fila) => fila.map(() => 'fuerte')); });
  extra('Textos muy largos', (pi) => {
    pi.objetivos[0].descripcion = 'Objetivo largo '.repeat(40).trim(); pi.objetivos[0].ficha.definicion = 'Definición con muchas palabras. '.repeat(30);
    pi.iniciativas[1].descripcion = 'Iniciativa larga '.repeat(30).trim(); pi.iniciativas[0].actividades[0].responsable = 'R'.repeat(120);
  });
  extra('Sin actividades ni avances (bloques omitidos)', (pi) => { pi.iniciativas.forEach((i) => { i.actividades = []; }); });
  extra('Sin iniciativas', (pi) => { pi.iniciativas = []; pi.valoraciones = pi.valoraciones.map(() => []); });
  extra('Sin objetivos', (pi) => { pi.objetivos = []; pi.valoraciones = []; });
  extra('Un solo objetivo y una sola iniciativa con textos mínimos', (pi) => {
    pi.objetivos = [pi.objetivos[0]]; pi.objetivos[0].descripcion = 'A'; pi.iniciativas = [pi.iniciativas[0]]; pi.iniciativas[0].descripcion = 'B';
    pi.iniciativas[0].actividades = []; pi.valoraciones = [['fuerte']]; pi.iniciativaElegida = 0;
  });
  extra('Iniciativa sin descripción y fichas vacías', (pi) => { pi.iniciativas[1].descripcion = ''; pi.objetivos.forEach((o) => { o.ficha = { definicion: '', medicion: '', responsables: '' }; }); });
} catch (error) { errorCasosEstilos = error.message; }

// Recorre cada caso y cada hoja con sus filas, el mapa de esa hoja y los bloques hallados en las filas; informa las fallas con caso, hoja y celda.
function recorrerEstilos(esperar, comprobar) {
  esperar(errorCasosEstilos === null, 'no se pudieron armar los casos de estilos: ' + errorCasosEstilos);
  if (errorCasosEstilos !== null) return;
  esperar(typeof entornoEstilos.app.mapaDeEstilos === 'function', 'falta la función mapaDeEstilos en index.html');
  if (typeof entornoEstilos.app.mapaDeEstilos !== 'function') return;
  const fallas = [];
  casosPIDeEstilos.forEach((caso) => HOJAS_DE_ESTILO.forEach(([hoja, clave]) => {
    const filas = caso.hojas[clave];
    const mapaHoja = caso.mapa[hoja];
    const donde = 'PI / ' + caso.nombre + ', hoja ' + hoja;
    if (mapaHoja === undefined) { fallas.push(donde + ': el mapa no trae la hoja'); return; }
    comprobar({ caso, hoja, clave, filas, mapaHoja, bloques: bloquesDeLasFilas(filas), donde, fallar: (texto) => fallas.push(donde + ', ' + texto) });
  }));
  informarLimitado(esperar, fallas);
}
const estiloDe = (mapaHoja, direccion) => (mapaHoja.celdas || {})[direccion];

prueba('X.52', 'Estilos de PI (FE.4): mapa de estilos por parte, con Errores en rojo, y los bloques salen de las filas aunque falten bloques', (esperar) => {
  recorrerEstilos(esperar, ({ filas, mapaHoja, bloques, hoja, clave, caso, fallar }) => {
    // La descripción de bloques de hojasExportacion coincide con los bloques hallados en las filas.
    const descritos = caso.hojas.bloques ? caso.hojas.bloques[clave] : undefined;
    if (JSON.stringify(descritos) !== JSON.stringify(bloques)) fallar('la descripción de bloques no coincide con las filas: se esperaba ' + JSON.stringify(bloques) + ' y salió ' + JSON.stringify(descritos));
    // Toda celda existente tiene estilo y ninguna celda que no existe lo tiene.
    const existentes = new Set(celdasExistentes(filas).map((c) => c.direccion));
    existentes.forEach((d) => { if (estiloDe(mapaHoja, d) === undefined) fallar('celda ' + d + ': existe y no tiene estilo'); });
    Object.keys(mapaHoja.celdas || {}).forEach((d) => { if (!existentes.has(d)) fallar('celda ' + d + ': el mapa le da estilo y la celda no existe'); });
    bloques.forEach((b) => {
      const parte = PARTE_DE_BLOQUE[hoja][b.titulo];
      if (parte === undefined) { fallar('bloque "' + b.titulo + '": no tiene parte esperada'); return; }
      const colores = COLORES_DE_PARTE[parte];
      const titulo = estiloDe(mapaHoja, direccionDe(b.filaTitulo, 0));
      const tituloVisto = titulo === undefined ? undefined : { relleno: titulo.relleno, texto: titulo.texto, negrita: titulo.negrita };
      if (JSON.stringify(tituloVisto) !== JSON.stringify({ relleno: colores.oscuro, texto: 'FFFFFF', negrita: true })) fallar('celda ' + direccionDe(b.filaTitulo, 0) + ' (título "' + b.titulo + '", parte ' + parte + '): se esperaba ' + JSON.stringify({ relleno: colores.oscuro, texto: 'FFFFFF', negrita: true }) + ' y salió ' + JSON.stringify(tituloVisto));
      for (let c = 0; c < b.columnas; c++) {
        const d = direccionDe(b.filaEncabezado, c);
        const e = estiloDe(mapaHoja, d);
        const visto = e === undefined ? undefined : { relleno: e.relleno, negrita: e.negrita, ajustar: e.ajustar, abajo: e.bordes && e.bordes.abajo };
        const esperado = { relleno: colores.claro, negrita: true, ajustar: true, abajo: { estilo: 'thick', color: colores.oscuro } };
        if (canonicoEstilo(visto) !== canonicoEstilo(esperado)) fallar('celda ' + d + ' (encabezado de "' + b.titulo + '"): se esperaba ' + canonicoEstilo(esperado) + ' y salió ' + canonicoEstilo(visto));
      }
      for (let r = b.primeraFila; r <= b.ultimaFila; r++) {
        for (let c = 0; c < b.columnas; c++) {
          if (!hayDato(filas, r, c)) continue;
          const d = direccionDe(r, c);
          const e = estiloDe(mapaHoja, d);
          if (e === undefined) continue;
          if (e.ajustar !== true || e.vertical !== 'top') fallar('celda ' + d + ' (datos de "' + b.titulo + '"): se esperaba texto ajustado y alineación vertical arriba y salió ' + canonicoEstilo({ ajustar: e.ajustar, vertical: e.vertical }));
          const esTotal = b.titulo === 'Casa' && /^(Total de importancias|Suma de los puntajes ponderados)/.test(filas[r - 1][0]);
          if (!esTotal) {
            ['arriba', 'abajo', 'izquierda', 'derecha'].forEach((lado) => {
              const borde = e.bordes && e.bordes[lado];
              if (canonicoEstilo(borde) !== canonicoEstilo({ estilo: 'thin', color: 'BFBFBF' })) fallar('celda ' + d + ' (datos de "' + b.titulo + '"), borde ' + lado + ': se esperaba {"color":"BFBFBF","estilo":"thin"} y salió ' + canonicoEstilo(borde));
            });
          }
          if (parte === 'errores' && e.relleno !== 'FDECEC') fallar('celda ' + d + ' (fila de Errores): se esperaba el relleno FDECEC y salió ' + JSON.stringify(e.relleno));
        }
      }
    });
  });
  // Los cuatro colores aparecen en el conjunto de casos, y las hojas de un caso incompleto no traen todos los bloques.
  const rellenosDeTitulo = new Set();
  let hayCasoIncompleto = false;
  casosPIDeEstilos.forEach((caso) => {
    if (caso.mapa === null) return;
    HOJAS_DE_ESTILO.forEach(([hoja, clave]) => {
      bloquesDeLasFilas(caso.hojas[clave]).forEach((b) => { const e = estiloDe(caso.mapa[hoja] || {}, direccionDe(b.filaTitulo, 0)); if (e) rellenosDeTitulo.add(e.relleno); });
    });
    if (bloquesDeLasFilas(caso.hojas.entrada).length < 7 || bloquesDeLasFilas(caso.hojas.salida).length < 8) hayCasoIncompleto = true;
  });
  Object.keys(COLORES_DE_PARTE).forEach((parte) => esperar(rellenosDeTitulo.has(COLORES_DE_PARTE[parte].oscuro), 'ningún caso trae una banda de título de la parte ' + parte + ' con el relleno ' + COLORES_DE_PARTE[parte].oscuro));
  esperar(hayCasoIncompleto, 'debía haber al menos un caso incompleto, con bloques omitidos');
});

prueba('X.53', 'Estilos de PI (FE.5): cada texto de estado recibe su color solo en las cuatro columnas de estado, y ningún otro texto lo recibe', (esperar) => {
  const a = entornoEstilos && entornoEstilos.app;
  // (a) Función pura con una hoja Resultados armada a mano que trae los trece textos de estado y varios textos iguales a un estado en otras columnas.
  esperar(a && typeof a.mapaDeEstilos === 'function', 'falta la función mapaDeEstilos en index.html');
  if (a && typeof a.mapaDeEstilos === 'function') {
    const todos = Object.keys(ESTADOS_DE_PI);
    const casaEstados = ['Vacía', 'Inválida', 'Sin orden', 'Completa'];
    const rangos = ['Válido', 'Sin rango', 'Fecha inicial inválida', 'Fecha final inválida', 'Invertido', 'Excede 365 días'];
    const actividades = ['Completa', 'Incompleta', 'Inválida'];
    const seguimientos = ['Calculado', 'Porcentaje inválido'];
    const salida = [['Casa'], ['Dato', 'Valor'], ...casaEstados.map((t) => ['Estado', t]), ['Falta completar', 'Completa'], [],
      ['Objetivos'], ['N.º', 'Objetivo', 'Importancia', 'Peso (%)'], ...todos.map((t, k) => [k + 1, t, 3, 10]), [],
      ['Cronograma por iniciativa'], ['Iniciativa', 'Estado del rango', 'Duración (días)', 'Inicio más temprano', 'Fin más tardío'], ...rangos.map((t) => ['Válido', t, null, null, null]), [],
      ['Cronograma por actividad'], ['Iniciativa', 'Actividad', 'Estado', 'Fecha de fin'], ...actividades.map((t) => ['Completa', 'Completa', t, null]), [],
      ['Seguimiento'], ['Iniciativa', 'Actividad', 'Estado del seguimiento', 'N.º', 'Fecha', '% ejecutado', '% acumulado', '% restante', 'Avisos'],
      ...seguimientos.map((t) => ['Calculado', 'Calculado', t, 1, null, null, null, null, 'Completa'])];
    const hojas = { entrada: [], salida, bloques: { entrada: [], salida: bloquesDeLasFilas(salida) } };
    const mapa = a.mapaDeEstilos('PI', hojas);
    const mapaHoja = (mapa && mapa.Resultados) || { celdas: {} };
    const posiciones = new Set();
    bloquesDeLasFilas(salida).forEach((b) => {
      if (b.titulo === 'Casa') for (let r = b.primeraFila; r <= b.ultimaFila; r++) if (salida[r - 1][0] === 'Estado') posiciones.add(direccionDe(r, 1));
      const nombreColumna = COLUMNA_DE_ESTADO[b.titulo];
      if (nombreColumna !== undefined) { const c = b.encabezado.indexOf(nombreColumna); for (let r = b.primeraFila; r <= b.ultimaFila; r++) posiciones.add(direccionDe(r, c)); }
    });
    esperar(posiciones.size === casaEstados.length + rangos.length + actividades.length + seguimientos.length, 'la hoja armada a mano debía tener 15 celdas de estado y tiene ' + posiciones.size);
    const fallas = [];
    celdasExistentes(salida).forEach((c) => {
      const e = estiloDe(mapaHoja, c.direccion) || {};
      const colorEsperado = posiciones.has(c.direccion) ? COLORES_DE_ESTADO[ESTADOS_DE_PI[c.valor]] : undefined;
      if (colorEsperado !== undefined) {
        if (e.relleno !== colorEsperado.relleno || e.texto !== colorEsperado.texto) fallas.push('hoja armada a mano, celda ' + c.direccion + ' (estado "' + c.valor + '"): se esperaba ' + JSON.stringify(colorEsperado) + ' y salió ' + JSON.stringify({ relleno: e.relleno, texto: e.texto }));
      } else if (Object.values(COLORES_DE_ESTADO).some((k) => e.texto === k.texto || e.relleno === k.relleno && !(e.relleno === 'FFC7CE'))) {
        fallas.push('hoja armada a mano, celda ' + c.direccion + ' (texto "' + c.valor + '", no es columna de estado): lleva color de estado ' + JSON.stringify({ relleno: e.relleno, texto: e.texto }));
      }
    });
    informarLimitado(esperar, fallas);
  }
  // (b) Los casos reales, incluido el caso trampa: en Datos y en Resultados un texto igual a un estado fuera de las columnas de estado no se pinta.
  recorrerEstilos(esperar, ({ hoja, filas, mapaHoja, bloques, fallar }) => {
    const posiciones = new Set();
    if (hoja === 'Resultados') {
      bloques.forEach((b) => {
        if (b.titulo === 'Casa') for (let r = b.primeraFila; r <= b.ultimaFila; r++) if (filas[r - 1][0] === 'Estado') posiciones.add(direccionDe(r, 1));
        const nombreColumna = COLUMNA_DE_ESTADO[b.titulo];
        if (nombreColumna !== undefined) { const c = b.encabezado.indexOf(nombreColumna); for (let r = b.primeraFila; r <= b.ultimaFila; r++) posiciones.add(direccionDe(r, c)); }
      });
    }
    celdasExistentes(filas).forEach((c) => {
      const e = estiloDe(mapaHoja, c.direccion) || {};
      const esEstado = posiciones.has(c.direccion) && ESTADOS_DE_PI[c.valor] !== undefined;
      if (esEstado) {
        const k = COLORES_DE_ESTADO[ESTADOS_DE_PI[c.valor]];
        if (e.relleno !== k.relleno || e.texto !== k.texto) fallar('celda ' + c.direccion + ' (estado "' + c.valor + '"): se esperaba ' + JSON.stringify(k) + ' y salió ' + JSON.stringify({ relleno: e.relleno, texto: e.texto }));
      } else {
        const textosDeEstado = Object.values(COLORES_DE_ESTADO).map((k) => k.texto);
        const rellenosDeEstado = ['C6EFCE', 'FFEB9C'];
        if (textosDeEstado.includes(e.texto) || rellenosDeEstado.includes(e.relleno)) fallar('celda ' + c.direccion + ' (texto ' + JSON.stringify(c.valor) + ', fuera de las columnas de estado): lleva color de estado ' + JSON.stringify({ relleno: e.relleno, texto: e.texto }));
      }
    });
  });
  // El caso trampa trae de verdad textos de estado fuera de las columnas de estado, en las dos hojas.
  const trampa = casosPIDeEstilos.find((c) => c.nombre.startsWith('Trampa'));
  esperar(trampa !== undefined, 'falta el caso trampa');
  if (trampa !== undefined) {
    const datos = celdasExistentes(trampa.hojas.entrada).filter((c) => ESTADOS_DE_PI[c.valor] !== undefined).length;
    const resultados = celdasExistentes(trampa.hojas.salida).filter((c) => ESTADOS_DE_PI[c.valor] !== undefined).length;
    esperar(datos >= 4 && resultados >= 6, 'el caso trampa debía traer textos de estado como datos en Datos (al menos 4) y en Resultados (al menos 6) y trae ' + datos + ' y ' + resultados);
  }
});

prueba('X.54', 'Estilos de PI (FE.6): los dos totales de la Casa llevan negrita, relleno claro y borde superior grueso, y toda fila con Posición 1 lleva el relleno de primer lugar', (esperar) => {
  let totales = 0;
  let primeras = 0;
  let maxPrimeras = 0;
  recorrerEstilos(esperar, ({ hoja, filas, mapaHoja, bloques, fallar }) => {
    if (hoja !== 'Resultados') return;
    bloques.forEach((b) => {
      for (let r = b.primeraFila; r <= b.ultimaFila; r++) {
        const etiqueta = filas[r - 1][0];
        const esTotal = b.titulo === 'Casa' && (etiqueta === 'Total de importancias (E4)' || etiqueta === 'Suma de los puntajes ponderados (F108)');
        for (let c = 0; c < b.columnas; c++) {
          if (!hayDato(filas, r, c)) continue;
          const d = direccionDe(r, c);
          const e = estiloDe(mapaHoja, d) || {};
          if (esTotal && c < 2) {
            totales++;
            const visto = { negrita: e.negrita, relleno: e.relleno, arriba: e.bordes && e.bordes.arriba };
            const esperado = { negrita: true, relleno: 'DDEBF7', arriba: { estilo: 'thick', color: '1F4E79' } };
            if (canonicoEstilo(visto) !== canonicoEstilo(esperado)) fallar('celda ' + d + ' (total "' + etiqueta + '"): se esperaba ' + canonicoEstilo(esperado) + ' y salió ' + canonicoEstilo(visto));
          } else if (b.titulo === 'Casa' && e.negrita === true) {
            fallar('celda ' + d + ' (fila "' + etiqueta + '" de la Casa): no es un total y lleva negrita');
          }
        }
        if (b.titulo === 'Orden de prioridad') {
          const posicion = b.encabezado.indexOf('Posición');
          const esPrimera = filas[r - 1][posicion] === 1;
          if (esPrimera) primeras++;
          for (let c = 0; c < b.columnas; c++) {
            if (!hayDato(filas, r, c)) continue;
            const d = direccionDe(r, c);
            const e = estiloDe(mapaHoja, d) || {};
            const visto = { relleno: e.relleno, texto: e.texto, negrita: e.negrita };
            if (esPrimera && canonicoEstilo(visto) !== canonicoEstilo({ relleno: 'FFE699', texto: '7F6000', negrita: true })) fallar('celda ' + d + ' (Posición 1): se esperaba el relleno FFE699, el texto 7F6000 y negrita, y salió ' + canonicoEstilo(visto));
            if (!esPrimera && (e.relleno === 'FFE699' || e.texto === '7F6000')) fallar('celda ' + d + ' (Posición ' + filas[r - 1][posicion] + '): lleva el color de primer lugar sin ser primera');
          }
        }
      }
      if (b.titulo === 'Orden de prioridad') {
        const posicion = b.encabezado.indexOf('Posición');
        let n = 0;
        for (let r = b.primeraFila; r <= b.ultimaFila; r++) if (filas[r - 1][posicion] === 1) n++;
        maxPrimeras = Math.max(maxPrimeras, n);
      }
    });
  });
  esperar(totales >= 4, 'debía haber al menos dos filas de total con sus dos celdas en los casos y hay ' + totales + ' celdas');
  esperar(primeras >= 1, 'debía haber al menos una fila con Posición 1');
  esperar(maxPrimeras >= 2, 'debía haber un caso con empate en la posición 1 (dos o más filas) y el máximo es ' + maxPrimeras);
});

prueba('X.55', 'Estilos de PI (FE.7): formato 0.00 en todo número de una columna de un bloque si alguno de ellos no es entero (y solo entonces), con el valor completo igual al de la instantánea', (esperar) => {
  recorrerEstilos(esperar, ({ filas, mapaHoja, caso, hoja, fallar }) => {
    const formateadas = celdasConFormatoEsperadas(filas, regionesDePI(filas));
    celdasExistentes(filas).forEach((c) => {
      const e = estiloDe(mapaHoja, c.direccion) || {};
      const esperado = typeof c.valor === 'number' && formateadas.has(c.direccion) ? '0.00' : undefined;
      if (e.formato !== esperado) fallar('celda ' + c.direccion + ' (valor ' + JSON.stringify(c.valor) + '): se esperaba el formato ' + JSON.stringify(esperado) + ' y salió ' + JSON.stringify(e.formato));
    });
  });
  esperar(errorInstantaneaEsperada === null, 'no se pudo leer tests/instantanea_exportacion.json: ' + errorInstantaneaEsperada);
  if (errorInstantaneaEsperada !== null || errorCasosEstilos !== null) return;
  let conDecimales = 0;
  const fallas = [];
  casosPIDeEstilos.filter((c) => c.instantanea).forEach((caso) => {
    const esperado = casoDe(instantaneaEsperada, { matriz: 'PI', caso: caso.nombre });
    if (esperado === undefined) { fallas.push('PI / ' + caso.nombre + ': el JSON no trae el caso'); return; }
    HOJAS_DE_ESTILO.forEach(([hoja, clave]) => {
      const hojaJSON = esperado.hojas.find((h) => h.nombre === hoja);
      celdasExistentes(caso.hojas[clave]).forEach((c) => {
        if (typeof c.valor === 'number' && !Number.isInteger(c.valor)) conDecimales++;
        const guardada = hojaJSON.celdas[c.direccion];
        if (guardada === undefined || guardada.v !== c.valor) fallas.push('PI / ' + caso.nombre + ', hoja ' + hoja + ', celda ' + c.direccion + ': el valor escrito es ' + JSON.stringify(c.valor) + ' y el de la instantánea es ' + JSON.stringify(guardada && guardada.v));
        const celdaLibro = caso.libro.Sheets[hoja][c.direccion];
        if (celdaLibro === undefined || celdaLibro.v !== c.valor) fallas.push('PI / ' + caso.nombre + ', hoja ' + hoja + ', celda ' + c.direccion + ': el libro trae el valor ' + JSON.stringify(celdaLibro && celdaLibro.v) + ' y se esperaba ' + JSON.stringify(c.valor));
      });
    });
  });
  informarLimitado(esperar, fallas);
  esperar(conDecimales >= 10, 'los casos de la instantánea debían traer al menos 10 números no enteros y traen ' + conDecimales);
});

prueba('X.56', 'Estilos de PI (FE.8): anchos entre 10 y 46, bandas combinadas a lo ancho de su bloque, sin combinadas de una celda ni solapadas', (esperar) => {
  let anchoMinimo = Infinity;
  let anchoMaximo = 0;
  recorrerEstilos(esperar, ({ filas, mapaHoja, bloques, fallar }) => {
    // Anchos: el texto más largo de la columna sin contar las filas de título, más 3, entre 10 y 46.
    const titulos = new Set(bloques.map((b) => b.filaTitulo));
    const formateadas = celdasConFormatoEsperadas(filas, regionesDePI(filas));
    const columnas = filas.reduce((m, f) => Math.max(m, f.length), 0);
    const anchos = mapaHoja.columnas || [];
    if (anchos.length !== columnas) fallar('el mapa trae ' + anchos.length + ' anchos de columna y la hoja tiene ' + columnas + ' columnas');
    for (let c = 0; c < columnas; c++) {
      let mayor = 0;
      filas.forEach((fila, r) => { if (!titulos.has(r + 1) && !sinNulos(fila[c])) mayor = Math.max(mayor, largoVisible(fila[c], formateadas.has(direccionDe(r + 1, c)))); });
      const esperado = Math.min(46, Math.max(10, mayor + 3));
      if (anchos[c] !== esperado) fallar('columna ' + letraDeColumna(c) + ': se esperaba el ancho ' + esperado + ' y salió ' + JSON.stringify(anchos[c]));
      if (typeof anchos[c] === 'number') { anchoMinimo = Math.min(anchoMinimo, anchos[c]); anchoMaximo = Math.max(anchoMaximo, anchos[c]); }
    }
    // Combinadas: una por bloque de más de una columna, de la A a la última columna del bloque, en la fila de título; ninguna de una celda ni solapada.
    const combinadas = mapaHoja.combinadas || [];
    const esperadas = bloques.filter((b) => b.columnas > 1).map((b) => 'A' + b.filaTitulo + ':' + letraDeColumna(b.columnas - 1) + b.filaTitulo);
    if (JSON.stringify(combinadas.slice().sort()) !== JSON.stringify(esperadas.slice().sort())) fallar('combinadas: se esperaba ' + JSON.stringify(esperadas) + ' y salió ' + JSON.stringify(combinadas));
    const rangos = combinadas.map((texto) => {
      const m = /^([A-Z]+)(\d+):([A-Z]+)(\d+)$/.exec(texto);
      if (!m) { fallar('combinada con formato inesperado: ' + texto); return null; }
      const col = (letras) => letras.split('').reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0) - 1;
      return { texto, c1: col(m[1]), r1: Number(m[2]), c2: col(m[3]), r2: Number(m[4]) };
    }).filter((x) => x !== null);
    rangos.forEach((x) => { if (x.c1 === x.c2 && x.r1 === x.r2) fallar('la combinada ' + x.texto + ' es de una sola celda'); });
    rangos.forEach((x, i) => rangos.slice(i + 1).forEach((y) => { if (x.c1 <= y.c2 && y.c1 <= x.c2 && x.r1 <= y.r2 && y.r1 <= x.r2) fallar('las combinadas ' + x.texto + ' y ' + y.texto + ' se solapan'); }));
    // Alturas: solo las filas de título, de 22 puntos.
    const filasConAltura = mapaHoja.filas || {};
    const esperadasAlturas = {};
    bloques.forEach((b) => { esperadasAlturas[b.filaTitulo] = 22; });
    if (canonicoEstilo(filasConAltura) !== canonicoEstilo(esperadasAlturas)) fallar('alturas de fila: se esperaba ' + canonicoEstilo(esperadasAlturas) + ' y salió ' + canonicoEstilo(filasConAltura));
  });
  esperar(anchoMinimo === 10, 'algún ancho debía llegar al mínimo de 10 y el menor es ' + anchoMinimo);
  esperar(anchoMaximo === 46, 'algún ancho debía llegar al máximo de 46 (casos con textos muy largos) y el mayor es ' + anchoMaximo);
});

prueba('X.57', 'Estilos de PI (FE.9): las columnas N.º y Posición van centradas, encabezado y datos, y ninguna otra columna', (esperar) => {
  let centradas = 0;
  recorrerEstilos(esperar, ({ filas, mapaHoja, bloques, fallar }) => {
    bloques.forEach((b) => {
      for (let c = 0; c < b.columnas; c++) {
        const centrada = b.encabezado[c] === 'N.º' || b.encabezado[c] === 'Posición';
        for (let r = b.filaEncabezado; r <= b.ultimaFila; r++) {
          if (!hayDato(filas, r, c)) continue;
          const e = estiloDe(mapaHoja, direccionDe(r, c)) || {};
          if (centrada) centradas++;
          if (centrada && e.horizontal !== 'center') fallar('celda ' + direccionDe(r, c) + ' (columna "' + b.encabezado[c] + '" de "' + b.titulo + '"): se esperaba la alineación horizontal "center" y salió ' + JSON.stringify(e.horizontal));
          if (!centrada && e.horizontal === 'center') fallar('celda ' + direccionDe(r, c) + ' (columna "' + b.encabezado[c] + '" de "' + b.titulo + '"): está centrada y no debía');
        }
      }
    });
  });
  esperar(centradas >= 20, 'debía haber al menos 20 celdas centradas en los casos y hay ' + centradas);
});

// Traducción esperada de un estilo del mapa al formato de la librería (xlsx-js-style), escrita aparte de index.html para comprobar la aplicación.
// El relleno va con seis dígitos y el color de fuente y de bordes con ocho (FF y los seis): la librería solo antepone FF al relleno.
function estiloDeLibreria(e) {
  const s = {};
  if (e.relleno) s.fill = { patternType: 'solid', fgColor: { rgb: e.relleno } };
  if (e.texto || e.negrita) s.font = Object.assign({}, e.negrita ? { bold: true } : {}, e.texto ? { color: { rgb: 'FF' + e.texto } } : {});
  if (e.bordes) {
    s.border = {};
    [['arriba', 'top'], ['abajo', 'bottom'], ['izquierda', 'left'], ['derecha', 'right']].forEach(([lado, clave]) => { if (e.bordes[lado]) s.border[clave] = { style: e.bordes[lado].estilo, color: { rgb: 'FF' + e.bordes[lado].color } }; });
  }
  if (e.ajustar || e.vertical || e.horizontal) s.alignment = Object.assign({}, e.ajustar ? { wrapText: true } : {}, e.vertical ? { vertical: e.vertical } : {}, e.horizontal ? { horizontal: e.horizontal } : {});
  return s;
}

prueba('X.58', 'Estilos de PI (FE.9, aplicación): el libro de PI lleva el estilo, el formato, !cols, !rows y !merges del mapa y nada más', (esperar) => {
  esperar(errorEntornoEstilos === null, 'no se pudieron generar los libros: ' + errorEntornoEstilos);
  if (errorEntornoEstilos !== null) return;
  esperar(typeof entornoEstilos.app.aplicarEstilos === 'function', 'falta la función aplicarEstilos en index.html');
  const fallas = [];
  let celdasAplicadas = 0;
  casosPIDeEstilos.filter((c) => c.instantanea).forEach((caso) => {
    if (caso.mapa === null) return;
    HOJAS_DE_ESTILO.forEach(([hoja, clave]) => {
      const hojaLibro = caso.libro.Sheets[hoja];
      const mapaHoja = caso.mapa[hoja];
      const donde = 'PI / ' + caso.nombre + ', hoja ' + hoja;
      const existentes = celdasExistentes(caso.hojas[clave]);
      existentes.forEach((c) => {
        const celda = hojaLibro[c.direccion];
        const e = estiloDe(mapaHoja, c.direccion);
        if (celda === undefined || e === undefined) { fallas.push(donde + ', celda ' + c.direccion + ': falta la celda del libro o su estilo en el mapa'); return; }
        celdasAplicadas++;
        if (canonicoEstilo(celda.s) !== canonicoEstilo(estiloDeLibreria(e))) fallas.push(donde + ', celda ' + c.direccion + ': se esperaba el estilo ' + canonicoEstilo(estiloDeLibreria(e)) + ' y salió ' + canonicoEstilo(celda.s));
        if (celda.z !== e.formato) fallas.push(donde + ', celda ' + c.direccion + ': se esperaba el formato ' + JSON.stringify(e.formato) + ' y salió ' + JSON.stringify(celda.z));
      });
      Object.keys(hojaLibro).filter((d) => d[0] !== '!').forEach((d) => {
        if (estiloDe(mapaHoja, d) === undefined && (hojaLibro[d].s !== undefined || hojaLibro[d].z !== undefined)) fallas.push(donde + ', celda ' + d + ': lleva estilo o formato y el mapa no se lo da');
      });
      const columnas = JSON.stringify((hojaLibro['!cols'] || []).map((k) => k.wch));
      if (columnas !== JSON.stringify(mapaHoja.columnas)) fallas.push(donde + ', !cols: se esperaba ' + JSON.stringify(mapaHoja.columnas) + ' y salió ' + columnas);
      const alturas = {};
      (hojaLibro['!rows'] || []).forEach((k, i) => { if (k) alturas[i + 1] = k.hpt; });
      if (canonicoEstilo(alturas) !== canonicoEstilo(mapaHoja.filas)) fallas.push(donde + ', !rows: se esperaba ' + canonicoEstilo(mapaHoja.filas) + ' y salió ' + canonicoEstilo(alturas));
      const combinadas = (hojaLibro['!merges'] || []).map((m) => letraDeColumna(m.s.c) + (m.s.r + 1) + ':' + letraDeColumna(m.e.c) + (m.e.r + 1));
      if (JSON.stringify(combinadas.slice().sort()) !== JSON.stringify(mapaHoja.combinadas.slice().sort())) fallas.push(donde + ', !merges: se esperaba ' + JSON.stringify(mapaHoja.combinadas) + ' y salió ' + JSON.stringify(combinadas));
    });
  });
  informarLimitado(esperar, fallas);
  esperar(celdasAplicadas >= 800, 'debían comprobarse al menos 800 celdas de PI y se comprobaron ' + celdasAplicadas);
  // Las otras ocho matrices llevan estilos desde la Construction II, commit 4: las comprueban X.64 a X.71.
});

// ---------------------------------------------------------------------------
// Requisito transversal "formato de las exportaciones a Excel", Construction II, commit 3: los números no finitos (X.59 a X.63, pruebas FE.10 a
// FE.14 de VUP.md). Un valor tecleado de 309 o más dígitos (por ejemplo 1 seguido de 400 ceros) pasa aNumero y Number() lo vuelve Infinity; y
// valores finitos muy grandes (1e308) desbordan los cálculos y dan Infinity o -Infinity. El Exportador no debe escribir en una celda numérica un
// valor que no es un número: en Datos conserva lo tecleado como texto y, en cualquier hoja, el guardián sanearNoFinitos deja el texto "Infinity",
// "-Infinity" o "NaN". Los valores esperados se escriben aquí a propósito, sin leerlos de index.html. Todo va por el camino real
// (Exportador.exportarXLSX con XLSX.writeFile capturado) y con el estado y la evaluación reales de la aplicación.
// ---------------------------------------------------------------------------

const DIGITOS_401 = '1' + '0'.repeat(400);   // 401 dígitos: Number() da Infinity
const DIGITOS_309 = '1' + '0'.repeat(308);   // 309 dígitos: 1e308, finito
const DIGITOS_308 = '1' + '0'.repeat(307);   // 308 dígitos: 1e307, finito
let entorno3 = null;
let errorEntorno3 = null;
try { entorno3 = instantaneaExportacion.cargarEntorno(); } catch (error) { errorEntorno3 = error.message; }
const librosDe3 = [];   // los libros de X.59 a X.61 con las celdas de texto que se esperan en ellos, para la ida y vuelta de X.62

// Copia en texto que distingue Infinity, -Infinity y NaN (JSON los vuelve null): sirve para comprobar que datos y resultado no cambian.
const copiaDe3 = (valor) => JSON.stringify(valor, (clave, x) => (typeof x === 'number' && !Number.isFinite(x) ? '#' + String(x) : x));
const celdasDe3 = (libro) => {
  const lista = [];
  libro.SheetNames.forEach((hoja) => Object.keys(libro.Sheets[hoja]).filter((d) => d[0] !== '!').forEach((d) => lista.push({ hoja, direccion: d, celda: libro.Sheets[hoja][d] })));
  return lista;
};
const describirCelda3 = (celda) => {
  if (celda === undefined) return 'ninguna celda';
  if (typeof celda.v === 'string') return 'un texto de ' + celda.v.length + ' caracteres' + (celda.v.length <= 20 ? ' ("' + celda.v + '")' : '') + ' (tipo ' + celda.t + ')';
  return 'el valor ' + String(celda.v) + ' (tipo ' + celda.t + ')';
};
const describirEsperado3 = (texto) => (texto.length <= 20 ? 'el texto "' + texto + '"' : 'el texto tecleado de ' + texto.length + ' caracteres');
// Lo que debe cumplir todo libro: ninguna celda numérica no finita y ninguna de tipo error.
function celdasMalas3(libro, donde) {
  const fallas = [];
  celdasDe3(libro).forEach((c) => {
    if (typeof c.celda.v === 'number' && !Number.isFinite(c.celda.v)) fallas.push(donde + ', hoja ' + c.hoja + ', celda ' + c.direccion + ': es un número no finito (' + String(c.celda.v) + ', tipo ' + c.celda.t + ')');
    if (c.celda.t === 'e') fallas.push(donde + ', hoja ' + c.hoja + ', celda ' + c.direccion + ': es una celda de error');
  });
  return fallas;
}
// Exporta PI por el camino real: devuelve el libro capturado y si datos y resultado quedaron iguales.
function exportarPI3(modificar) {
  const a = entorno3.app;
  const pi = instantaneaExportacion.piD4();
  modificar(pi);
  a.fijarEstado({ datos: { PI: pi } });
  const exportacion = a.evaluarExportacionPI(pi);
  if (exportacion.vacio) return null;
  const antes = copiaDe3([pi, exportacion]);
  const n = entorno3.capturas.length;
  a.Exportador.exportarXLSX('PI', pi, exportacion);
  if (entorno3.capturas.length !== n + 1) throw new Error('PI: el Exportador no llamó una vez a XLSX.writeFile');
  return { libro: entorno3.capturas[n].libro, intactos: antes === copiaDe3([pi, exportacion]) };
}
// Exporta otra matriz por el camino real; null si la validación no la deja llegar al Exportador.
function exportarMatriz3(matriz, datos) {
  const a = entorno3.app;
  a.fijarEstado({ datos: { [matriz]: datos } });
  const evaluacion = a.evaluarMatriz(matriz);
  if (evaluacion.estado !== 'ok') return { estado: evaluacion.estado, libro: null, intactos: true };
  const antes = copiaDe3([evaluacion.datos, evaluacion.resultado]);
  const n = entorno3.capturas.length;
  a.Exportador.exportarXLSX(matriz, evaluacion.datos, evaluacion.resultado);
  if (entorno3.capturas.length !== n + 1) throw new Error(matriz + ': el Exportador no llamó una vez a XLSX.writeFile');
  return { estado: 'ok', libro: entorno3.capturas[n].libro, intactos: antes === copiaDe3([evaluacion.datos, evaluacion.resultado]) };
}
// Comprueba que una celda es exactamente este texto (tipo "s") o este número (tipo "n").
function comprobarTexto3(fallas, donde, libro, hoja, direccion, texto) {
  const celda = libro.Sheets[hoja] === undefined ? undefined : libro.Sheets[hoja][direccion];
  if (celda === undefined || celda.t !== 's' || celda.v !== texto) fallas.push(donde + ', hoja ' + hoja + ', celda ' + direccion + ': se esperaba ' + describirEsperado3(texto) + ' (tipo s) y salió ' + describirCelda3(celda));
}
function comprobarNumero3(fallas, donde, libro, hoja, direccion, numero) {
  const celda = libro.Sheets[hoja] === undefined ? undefined : libro.Sheets[hoja][direccion];
  if (celda === undefined || celda.t !== 'n' || celda.v !== numero) fallas.push(donde + ', hoja ' + hoja + ', celda ' + direccion + ': se esperaba el número ' + numero + ' (tipo n) y salió ' + describirCelda3(celda));
}
// Registra un libro y sus celdas de texto esperadas para X.62.
const guardarLibro3 = (nombre, libro, textos, numeros) => librosDe3.push({ nombre, libro, textos, numeros: numeros || [] });

prueba('X.59', 'Exportador de PI (FE.10): un valor tecleado de 401 dígitos (importancia, duración, % de avance) sale en Datos como el texto tecleado y no como Infinity; el de 308 dígitos sigue siendo número', (esperar) => {
  esperar(errorEntorno3 === null, 'no se pudo cargar el entorno: ' + errorEntorno3);
  if (errorEntorno3 !== null) return;
  const fallas = [];
  const casos = [
    { nombre: 'importancia de 401 dígitos en el objetivo 1', modificar: (pi) => { pi.objetivos[0].importancia = DIGITOS_401; }, textos: [['Datos', 'C3', DIGITOS_401]], numeros: [] },
    { nombre: 'duración de 401 dígitos en la actividad 1 de la iniciativa 1', modificar: (pi) => { pi.iniciativas[0].actividades[0].duracion = DIGITOS_401; }, textos: [['Datos', 'F31', DIGITOS_401]], numeros: [] },
    {
      // La columna % ejecutado de Resultados sale de la misma conversión que Datos: también ahí queda el texto tecleado.
      nombre: 'porcentajes de avance de 401 dígitos en la actividad 1 de la iniciativa 1',
      modificar: (pi) => { pi.iniciativas[0].actividades[0].avances.forEach((avance) => { avance.porcentaje = DIGITOS_401; }); },
      textos: [['Datos', 'F38', DIGITOS_401], ['Datos', 'F39', DIGITOS_401], ['Datos', 'F40', DIGITOS_401], ['Resultados', 'F40', DIGITOS_401], ['Resultados', 'F41', DIGITOS_401], ['Resultados', 'F42', DIGITOS_401]],
      numeros: []
    },
    { nombre: 'importancia de 308 dígitos (1e307, finita) en el objetivo 1', modificar: (pi) => { pi.objetivos[0].importancia = DIGITOS_308; }, textos: [], numeros: [['Datos', 'C3', 1e307]] }
  ];
  casos.forEach((caso) => {
    const donde = 'PI / ' + caso.nombre;
    const salida = exportarPI3(caso.modificar);
    if (salida === null) { fallas.push(donde + ': el módulo está vacío y no se exporta'); return; }
    caso.textos.forEach(([hoja, direccion, texto]) => comprobarTexto3(fallas, donde, salida.libro, hoja, direccion, texto));
    caso.numeros.forEach(([hoja, direccion, numero]) => comprobarNumero3(fallas, donde, salida.libro, hoja, direccion, numero));
    celdasMalas3(salida.libro, donde).forEach((f) => fallas.push(f));
    if (!salida.intactos) fallas.push(donde + ': el Exportador cambió los datos o el resultado');
    guardarLibro3(donde, salida.libro, caso.textos, caso.numeros);
  });
  informarLimitado(esperar, fallas);
});

prueba('X.60', 'Exportador de RADAR (FE.11): una calificación de 401 dígitos (estado ok) sale en Datos como el texto tecleado; las otras 55 calificaciones no cambian', (esperar) => {
  esperar(errorEntorno3 === null, 'no se pudo cargar el entorno: ' + errorEntorno3);
  if (errorEntorno3 !== null) return;
  const tamanos = [4, 4, 4, 5, 4, 3, 4, 4, 4, 4, 4, 4, 4, 4];
  const calificaciones = (primera) => {
    const lista = [];
    tamanos.forEach((tamano, k) => { for (let i = 0; i < tamano; i++) lista.push(String((k * 2 + i * 3 + 1) % 6)); });
    if (primera !== null) lista[0] = primera;
    return { calificaciones: lista };
  };
  const base = exportarMatriz3('RADAR', calificaciones(null));
  const grande = exportarMatriz3('RADAR', calificaciones(DIGITOS_401));
  esperar(base.estado === 'ok', 'RADAR completo debía llegar al Exportador y su estado es ' + base.estado);
  esperar(grande.estado === 'ok', 'RADAR con una calificación de 401 dígitos debía llegar al Exportador (estado ok) y su estado es ' + grande.estado);
  if (base.libro === null || grande.libro === null) return;
  const fallas = [];
  const donde = 'RADAR / calificación 1 de 401 dígitos';
  comprobarTexto3(fallas, donde, grande.libro, 'Datos', 'E2', DIGITOS_401);
  const hojaBase = base.libro.Sheets.Datos;
  const hojaGrande = grande.libro.Sheets.Datos;
  const direcciones = Object.keys(hojaBase).filter((d) => d[0] !== '!');
  esperar(Object.keys(hojaGrande).filter((d) => d[0] !== '!').length === direcciones.length, donde + ': Datos debía tener ' + direcciones.length + ' celdas y tiene ' + Object.keys(hojaGrande).filter((d) => d[0] !== '!').length);
  let iguales = 0;
  direcciones.filter((d) => d !== 'E2').forEach((d) => {
    const a = hojaBase[d];
    const b = hojaGrande[d];
    if (b === undefined || a.t !== b.t || a.v !== b.v) fallas.push(donde + ', hoja Datos, celda ' + d + ': debía quedar igual (' + describirCelda3(a) + ') y salió ' + describirCelda3(b));
    else iguales++;
  });
  esperar(['E3', 'E4', 'E57'].every((d) => hojaGrande[d] !== undefined && hojaGrande[d].t === 'n'), donde + ': las calificaciones E3, E4 y E57 debían seguir siendo números');
  const calificacionesIguales = Array.from({ length: 55 }, (_, i) => 'E' + (i + 3)).filter((d) => hojaBase[d] !== undefined && hojaGrande[d] !== undefined && hojaBase[d].v === hojaGrande[d].v && hojaBase[d].t === hojaGrande[d].t).length;
  esperar(calificacionesIguales === 55, donde + ': debían quedar iguales las 55 calificaciones restantes (E3 a E57) y quedaron ' + calificacionesIguales);
  celdasMalas3(grande.libro, donde).forEach((f) => fallas.push(f));
  if (!grande.intactos) fallas.push(donde + ': el Exportador cambió los datos o el resultado');
  informarLimitado(esperar, fallas);
  guardarLibro3(donde, grande.libro, [['Datos', 'E2', DIGITOS_401]]);
});

prueba('X.61', 'Guardián de números no finitos (FE.12): reemplaza Infinity, -Infinity y NaN por su texto, en sitio y sin tocar nada más; y por el camino real, los desbordes de PI y BCG salen como texto', (esperar) => {
  esperar(errorEntorno3 === null, 'no se pudo cargar el entorno: ' + errorEntorno3);
  if (errorEntorno3 !== null) return;
  const sanear = entorno3.app.sanearNoFinitos;
  esperar(typeof sanear === 'function', 'falta la función sanearNoFinitos en index.html');
  if (typeof sanear === 'function') {
    const mezcla = [Infinity, -Infinity, NaN, 1.5, 0, -2, '', null, 'abc', true, 'Infinity'];
    const esperada = ['Infinity', '-Infinity', 'NaN', 1.5, 0, -2, '', null, 'abc', true, 'Infinity'];
    const grandes = [1e308, 1e16, -1e16, 123456789012345680000, Number.MAX_VALUE, Number.MIN_VALUE, 1e15 + 2, -0.5];
    const filas = [mezcla, [], grandes, ['Infinity', 'x']];
    filas.bloques = [{ titulo: 'Bloque', filaTitulo: 1 }];
    const referencias = filas.slice();
    const bloques = filas.bloques;
    const bloque0 = filas.bloques[0];
    const devuelto = sanear(filas);
    esperar(devuelto === filas, 'sanearNoFinitos debía devolver el mismo arreglo de filas y devolvió otro objeto');
    esperar(filas.length === 4 && referencias.every((f, i) => filas[i] === f), 'cada fila debía seguir siendo el mismo objeto (se modifica en sitio, sin .map)');
    esperar(filas.bloques === bloques && filas.bloques[0] === bloque0 && filas.bloques.length === 1, 'la propiedad bloques del arreglo debía sobrevivir intacta');
    esperar(mezcla.length === esperada.length && esperada.every((valor, i) => Object.is(mezcla[i], valor)),
      'la fila mezclada debía quedar como ' + JSON.stringify(esperada) + ' y quedó como ' + JSON.stringify(mezcla.map((x) => (typeof x === 'number' && !Number.isFinite(x) ? String(x) + ' (número)' : x))));
    esperar(filas[1].length === 0, 'una fila vacía debía seguir vacía');
    const grandesEsperadas = [1e308, 1e16, -1e16, 123456789012345680000, Number.MAX_VALUE, Number.MIN_VALUE, 1e15 + 2, -0.5];
    esperar(grandes.length === 8 && grandesEsperadas.every((valor, i) => typeof grandes[i] === 'number' && Object.is(grandes[i], valor)), 'los números finitos (también los muy grandes y los negativos) debían quedar como números sin cambio, y quedaron ' + JSON.stringify(grandes));
    esperar(filas[3][0] === 'Infinity' && filas[3][1] === 'x', 'el texto "Infinity" ya escrito debía quedar igual');
  }
  const bcg = (ingresos) => ({ tamanoPor: 'ingresos', divisiones: [
    { nombre: 'A', ingresos, utilidades: '10', participacionRelativa: '1.5', crecimiento: '5' },
    { nombre: 'B', ingresos, utilidades: '10', participacionRelativa: '0.5', crecimiento: '5' }
  ] });
  const casos = [
    { nombre: 'PI, las tres importancias en 1e308', exportar: () => exportarPI3((pi) => { pi.objetivos.forEach((o) => { o.importancia = DIGITOS_309; }); }), textos: ['B4', 'C9', 'C10', 'C11', 'F15', 'F16', 'F17'].map((d) => ['Resultados', d, 'Infinity']) },
    { nombre: 'PI, los tres valores de la escala en 1e308', exportar: () => exportarPI3((pi) => { pi.escala = { fuerte: 1e308, moderada: 1e308, debil: 1e308 }; }), textos: ['B5', 'C15', 'E15', 'F15', 'C16', 'E16', 'F16', 'C17', 'E17', 'F17'].map((d) => ['Resultados', d, 'Infinity']) },
    {
      nombre: 'PI, porcentajes de avance en 1e308 (la columna % restante da -Infinity)',
      exportar: () => exportarPI3((pi) => { pi.iniciativas[0].actividades[0].avances.forEach((avance) => { avance.porcentaje = DIGITOS_309; }); }),
      textos: [['Resultados', 'G40', 'Infinity'], ['Resultados', 'G41', 'Infinity'], ['Resultados', 'G42', 'Infinity'], ['Resultados', 'H40', '-Infinity'], ['Resultados', 'H41', '-Infinity'], ['Resultados', 'H42', '-Infinity']]
    },
    { nombre: 'BCG, dos divisiones con ingresos de 1e307 (el total da Infinity)', exportar: () => exportarMatriz3('BCG', bcg(DIGITOS_308)), textos: [['Resultados', 'B5', 'Infinity']] }
  ];
  const fallas = [];
  casos.forEach((caso) => {
    const salida = caso.exportar();
    if (salida === null || salida.libro === null) { fallas.push(caso.nombre + ': no llegó al Exportador'); return; }
    caso.textos.forEach(([hoja, direccion, texto]) => comprobarTexto3(fallas, caso.nombre, salida.libro, hoja, direccion, texto));
    celdasMalas3(salida.libro, caso.nombre).forEach((f) => fallas.push(f));
    if (!salida.intactos) fallas.push(caso.nombre + ': el Exportador cambió los datos o el resultado');
    guardarLibro3(caso.nombre, salida.libro, caso.textos);
  });
  informarLimitado(esperar, fallas);
});

prueba('X.62', 'Ida y vuelta (FE.13): los libros de X.59 a X.61 se escriben con XLSX.write y se releen con las celdas de texto como tipo s, sin celdas de error y con el mismo rango', (esperar) => {
  esperar(errorEntorno3 === null, 'no se pudo cargar el entorno: ' + errorEntorno3);
  if (errorEntorno3 !== null) return;
  esperar(librosDe3.length >= 9, 'debía haber al menos 9 libros de X.59 a X.61 y hay ' + librosDe3.length);
  const XLSX = entorno3.XLSX;
  const fallas = [];
  let textosLeidos = 0;
  librosDe3.forEach((registro) => {
    let leido;
    try { leido = XLSX.read(XLSX.write(registro.libro, { bookType: 'xlsx', type: 'binary' }), { type: 'binary' }); } catch (error) { fallas.push(registro.nombre + ': no se pudo escribir y releer: ' + error.message); return; }
    registro.textos.forEach(([hoja, direccion, texto]) => { comprobarTexto3(fallas, registro.nombre + ' (releído)', leido, hoja, direccion, texto); textosLeidos++; });
    registro.numeros.forEach(([hoja, direccion, numero]) => comprobarNumero3(fallas, registro.nombre + ' (releído)', leido, hoja, direccion, numero));
    celdasMalas3(leido, registro.nombre + ' (releído)').forEach((f) => fallas.push(f));
    esperar(JSON.stringify(leido.SheetNames) === JSON.stringify(registro.libro.SheetNames), registro.nombre + ': las hojas releídas son ' + JSON.stringify(leido.SheetNames));
    registro.libro.SheetNames.forEach((hoja) => {
      const antes = registro.libro.Sheets[hoja]['!ref'];
      const despues = leido.Sheets[hoja] === undefined ? undefined : leido.Sheets[hoja]['!ref'];
      if (antes !== despues) fallas.push(registro.nombre + ', hoja ' + hoja + ': el rango era ' + antes + ' y al releer es ' + despues);
    });
  });
  informarLimitado(esperar, fallas);
  esperar(textosLeidos >= 25, 'debían releerse al menos 25 celdas de texto y se releyeron ' + textosLeidos);
});

// Barrido con semilla fija: valores normales, de 308, 309 y 401 dígitos, negativos, decimales con coma y textos, en PI y en BCG.
function generador3(semilla) {
  let a = semilla >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const solapadas3 = (a, b) => a.s.r <= b.e.r && b.s.r <= a.e.r && a.s.c <= b.e.c && b.s.c <= a.e.c;

prueba('X.63', 'Barrido de PI y BCG (FE.14, semilla 20261212): ninguna celda no finita ni de error ni de texto vacío, y en PI toda celda lleva estilo y ninguna combinada es de una celda ni se solapa', (esperar) => {
  esperar(errorEntorno3 === null, 'no se pudo cargar el entorno: ' + errorEntorno3);
  if (errorEntorno3 !== null) return;
  const azar = generador3(20261212);
  const elegir = (lista) => lista[Math.floor(azar() * lista.length)];
  const valoresPI = ['5', '12.5', '0', '-3', '2,5', '7.25', '100', 'abc', '', DIGITOS_308, DIGITOS_309, DIGITOS_401];
  const escalas = [9, 5, 3, 1, 2.5, 0, -1, 1e307, 1e308];
  const ingresos = ['500', '300', '150', '50', '1234,56', '0', DIGITOS_308, DIGITOS_309, '-3'];
  const utilidades = ['100', '30', '-5', '0', '0,125', DIGITOS_308, DIGITOS_309];
  const participaciones = ['1.80', '0.40', '2,5', '1.5', '0.3', '0'];
  const crecimientos = ['15', '12', '-3.5', '0', '4', DIGITOS_308];
  const fallas = [];
  let exportadas = 0;
  let conExtremos = 0;
  const comprobarPI = (libro, donde) => {
    celdasDe3(libro).forEach((c) => {
      if (c.celda.s === undefined || c.celda.s === null || typeof c.celda.s !== 'object') fallas.push(donde + ', hoja ' + c.hoja + ', celda ' + c.direccion + ': no lleva estilo');
    });
    libro.SheetNames.forEach((hoja) => {
      const combinadas = libro.Sheets[hoja]['!merges'] || [];
      combinadas.forEach((m, i) => {
        if (m.s.r === m.e.r && m.s.c === m.e.c) fallas.push(donde + ', hoja ' + hoja + ': hay una combinada de una celda (fila ' + (m.s.r + 1) + ', columna ' + (m.s.c + 1) + ')');
        combinadas.slice(i + 1).forEach((otra) => { if (solapadas3(m, otra)) fallas.push(donde + ', hoja ' + hoja + ': dos combinadas se solapan (filas ' + (m.s.r + 1) + ' y ' + (otra.s.r + 1) + ')'); });
      });
    });
  };
  const comprobarLibro = (libro, donde) => {
    celdasMalas3(libro, donde).forEach((f) => fallas.push(f));
    celdasDe3(libro).forEach((c) => { if (c.celda.t === 's' && c.celda.v === '') fallas.push(donde + ', hoja ' + c.hoja + ', celda ' + c.direccion + ': es una celda de texto vacía'); });
  };
  for (let i = 1; i <= 150; i++) {
    const usados = [];
    const pon = (lista, prob) => { if (azar() < prob) { const v = elegir(lista); usados.push(v); return v; } return undefined; };
    const donde = 'PI, variante ' + i;
    const salida = exportarPI3((pi) => {
      pi.objetivos.forEach((o) => { const v = pon(valoresPI, 0.35); if (v !== undefined) o.importancia = v; });
      pi.iniciativas[0].actividades.forEach((act) => {
        const d = pon(valoresPI, 0.3); if (d !== undefined) act.duracion = d;
        act.avances.forEach((av) => { const p = pon(valoresPI, 0.3); if (p !== undefined) av.porcentaje = p; });
      });
      const f = pon(escalas, 0.2); if (f !== undefined) pi.escala = { fuerte: f, moderada: elegir(escalas), debil: elegir(escalas) };
    });
    if (salida === null) continue;
    exportadas++;
    if (usados.some((v) => typeof v === 'string' && v.length >= 308)) conExtremos++;
    comprobarLibro(salida.libro, donde);
    comprobarPI(salida.libro, donde);
    if (!salida.intactos) fallas.push(donde + ': el Exportador cambió los datos o el resultado');
  }
  let exportadasBCG = 0;
  for (let i = 1; i <= 150; i++) {
    const usados = [];
    const pon = (lista) => { const v = elegir(lista); usados.push(v); return v; };
    const cuantas = 2 + Math.floor(azar() * 3);
    const datos = { tamanoPor: elegir(['ingresos', 'utilidades']), divisiones: Array.from({ length: cuantas }, (_, k) => ({
      nombre: 'D' + (k + 1), ingresos: pon(ingresos), utilidades: pon(utilidades), participacionRelativa: pon(participaciones), crecimiento: pon(crecimientos)
    })) };
    const donde = 'BCG, variante ' + i;
    const salida = exportarMatriz3('BCG', datos);
    if (salida.libro === null) continue;
    exportadasBCG++;
    if (usados.some((v) => v.length >= 308)) conExtremos++;
    comprobarLibro(salida.libro, donde);
    if (!salida.intactos) fallas.push(donde + ': el Exportador cambió los datos o el resultado');
  }
  informarLimitado(esperar, fallas);
  esperar(exportadas + exportadasBCG >= 150, 'debían exportarse al menos 150 variantes y se exportaron ' + (exportadas + exportadasBCG) + ' (PI ' + exportadas + ', BCG ' + exportadasBCG + ')');
  esperar(exportadas >= 100 && exportadasBCG >= 30, 'el barrido debía cubrir al menos 100 variantes de PI y 30 de BCG y cubrió ' + exportadas + ' y ' + exportadasBCG);
  esperar(conExtremos >= 60, 'debían usarse valores de 308 o más dígitos en al menos 60 variantes y se usaron en ' + conExtremos);
});

// ---------------------------------------------------------------------------
// Requisito transversal "formato de las exportaciones a Excel", Construction II, commit 4: los estilos de las otras ocho matrices (BCG, EFI, EFE,
// MPC, PEYEA, MIE, AE y RADAR), pruebas X.64 a X.71 (FE.4 a FE.9 y FE.15 de VUP.md). Las ocho hojas son tablas apiladas sin fila de título: la
// primera fila de cada tabla es su encabezado. Los valores esperados (colores, direcciones, anchos) se escriben aquí a propósito, sin leerlos de
// index.html: el "oráculo" de abajo arma, solo con las cantidades reales de cada caso (divisiones, factores, empresas, variables) y los valores
// del cálculo, el diseño de cada hoja (dónde está cada encabezado, cada línea de resumen, cada fila de primer lugar y cada estado) y el estilo
// que debe llevar cada celda existente. Nunca decide por el texto de una celda: los casos de trampa llaman a las personas como las etiquetas del
// programa ("Total ingresos", "Diagnóstico", "Total", "Posición", "Corte Y", "Completo", "Inválido") y no deben recibir ese estilo.
// ---------------------------------------------------------------------------

const FINO8 = () => ({ arriba: { estilo: 'thin', color: 'BFBFBF' }, abajo: { estilo: 'thin', color: 'BFBFBF' }, izquierda: { estilo: 'thin', color: 'BFBFBF' }, derecha: { estilo: 'thin', color: 'BFBFBF' } });
const COLOR_ESTADO8 = { verde: { relleno: 'C6EFCE', texto: '006100' }, amarillo: { relleno: 'FFEB9C', texto: '9C5700' }, rojo: { relleno: 'FFC7CE', texto: '9C0006' } };
// Estados del cálculo de RADAR (no son textos de celda) y el color que les toca: completo verde, incompleto y vacío amarillo, inválido rojo.
const ESTADO_RADAR8 = { completo: 'verde', incompleto: 'amarillo', 'vacío': 'amarillo', 'inválido': 'rojo' };
const RELLENOS_DE_ESTADO8 = ['C6EFCE', 'FFEB9C', 'FFC7CE'];

// Diseño de cada hoja a partir de las cantidades reales. Una tabla: encabezado "enc", última fila "ult" y "cols" columnas (filas desde 1).
function disenoDe8(matriz, datos, resultado) {
  const tabla = (enc, filas, cols, extra) => Object.assign({ enc, ult: enc + filas, cols }, extra || {});
  switch (matriz) {
    case 'BCG': { const k = datos.divisiones.length; return { Datos: { tablas: [tabla(1, k, 5)], resumen: [] }, Resultados: { tablas: [tabla(1, k, 4)], resumen: [k + 3, k + 4] } }; }
    case 'EFI':
    case 'EFE': { const n = datos.factores.length; return { Datos: { tablas: [tabla(1, n, 4)], resumen: [] }, Resultados: { tablas: [tabla(1, n, 5)], resumen: [n + 3, n + 4, n + 5] } }; }
    case 'MPC': {
      const f = datos.factores.length;
      const e = datos.empresas.length;
      const primer = [];
      resultado.ranking.forEach((r, i) => { if (r.posicion === 1) primer.push(f + 5 + i); });
      return {
        Datos: { tablas: [tabla(1, f, 2 + e)], resumen: [] },
        Resultados: { tablas: [tabla(1, f + 1, 2 + e), tabla(f + 4, resultado.ranking.length, 3, { oscuro: '548235', centradas: [2], primer })], resumen: [f + 2] }
      };
    }
    case 'PEYEA': { const m = ['FF', 'FI', 'VC', 'EE'].reduce((suma, eje) => suma + datos[eje].length, 0); return { Datos: { tablas: [tabla(1, m, 3)], resumen: [] }, Resultados: { tablas: [tabla(1, 4, 2)], resumen: [7, 8, 9] } }; }
    case 'MIE': return { Datos: { tablas: [tabla(1, 2, 2)], resumen: [] }, Resultados: { tablas: [tabla(1, 4, 2)], resumen: [4, 5] } };
    case 'AE': { const n = datos.variables.length; return { Datos: { tablas: [tabla(1, n, n + 1)], resumen: [] }, Resultados: { tablas: [tabla(1, n, 7)], resumen: [n + 3, n + 4] } }; }
    case 'RADAR': return { Datos: { tablas: [tabla(1, 56, 5)], resumen: [] }, Resultados: { tablas: [tabla(1, 14, 5, { columnaEstado: 3, estados: resultado.map((c) => c.estado) })], resumen: [] } };
    default: throw new Error('matriz sin diseño: ' + matriz);
  }
}

// Estilo esperado de cada celda existente: { dirección: { rol, estilo } }, con el rol encabezado, cuerpo, resumen, primer o estado.
function celdasEsperadas8(hoja, filas) {
  const celdas = {};
  const formateadas = celdasConFormatoEsperadas(filas, regionesDe8(hoja));
  const base = (r, c, tabla) => {
    const estilo = { ajustar: true, vertical: 'top', bordes: FINO8() };
    if (formateadas.has(direccionDe(r, c))) estilo.formato = '0.00';
    if ((tabla.centradas || []).includes(c)) estilo.horizontal = 'center';
    return estilo;
  };
  const resumir = (estilo) => { estilo.negrita = true; estilo.relleno = 'DDEBF7'; estilo.bordes.arriba = { estilo: 'thick', color: '1F4E79' }; return estilo; };
  hoja.tablas.forEach((tabla) => {
    for (let r = tabla.enc; r <= tabla.ult; r++) {
      for (let c = 0; c < tabla.cols; c++) {
        if (!hayDato(filas, r, c)) continue;
        const valor = filas[r - 1][c];
        let rol = 'cuerpo';
        let estilo;
        if (r === tabla.enc) {
          rol = 'encabezado';
          estilo = { relleno: tabla.oscuro || '1F4E79', texto: 'FFFFFF', negrita: true, ajustar: true, vertical: 'center', bordes: FINO8() };
          if ((tabla.centradas || []).includes(c)) estilo.horizontal = 'center';
        } else {
          estilo = base(r, c, tabla);
          if (hoja.resumen.includes(r)) { rol = 'resumen'; resumir(estilo); }
          if ((tabla.primer || []).includes(r)) { rol = 'primer'; estilo.relleno = 'FFE699'; estilo.texto = '7F6000'; estilo.negrita = true; }
          if (tabla.columnaEstado === c) {
            const color = COLOR_ESTADO8[ESTADO_RADAR8[tabla.estados[r - tabla.enc - 1]]];
            rol = 'estado'; estilo.relleno = color.relleno; estilo.texto = color.texto;
          }
        }
        celdas[direccionDe(r, c)] = { rol, estilo };
      }
    }
  });
  // Líneas de resumen que quedan debajo de la tabla, después de una fila en blanco.
  hoja.resumen.forEach((r) => {
    (filas[r - 1] || []).forEach((valor, c) => {
      const d = direccionDe(r, c);
      if (sinNulos(valor) || celdas[d] !== undefined) return;
      const estilo = resumir({ ajustar: true, vertical: 'top', bordes: FINO8() });
      if (formateadas.has(d)) estilo.formato = '0.00';
      celdas[d] = { rol: 'resumen', estilo };
    });
  });
  return celdas;
}
// Anchos esperados: texto visible más largo de cada columna más 3, entre 10 y 46 (un número de un grupo con formato se ve con dos decimales).
function anchosEsperados8(filas, hoja) {
  const formateadas = celdasConFormatoEsperadas(filas, regionesDe8(hoja));
  const columnas = filas.reduce((mayor, fila) => Math.max(mayor, fila.length), 0);
  return Array.from({ length: columnas }, (_, c) => {
    let largo = 0;
    filas.forEach((fila, r) => { if (!sinNulos(fila[c])) largo = Math.max(largo, largoVisible(fila[c], formateadas.has(direccionDe(r + 1, c)))); });
    return Math.min(46, Math.max(10, largo + 3));
  });
}

// Casos: los 22 de las otras ocho matrices de la instantánea y los de trampa, armados con el estado y la evaluación reales.
const CASOS8 = [];
let errorCasos8 = null;
const MATRICES8 = ['BCG', 'EFI', 'EFE', 'MPC', 'PEYEA', 'MIE', 'AE', 'RADAR'];
function agregarCaso8(matriz, nombre, datos, resultado, libro, a) {
  const hojas = a.hojasExportacion(matriz, datos, resultado);
  CASOS8.push({ matriz, nombre, datos, resultado, hojas, libro, mapa: typeof a.mapaDeEstilos === 'function' ? a.mapaDeEstilos(matriz, hojas) : null, diseno: disenoDe8(matriz, datos, resultado) });
}
// Arma un caso por el camino real de entorno3: evalúa, exporta (el libro queda capturado) y devuelve null si la validación no lo deja pasar.
function armarCaso8(matriz, nombre, estadoDatos) {
  const a = entorno3.app;
  a.fijarEstado({ datos: estadoDatos });
  const evaluacion = a.evaluarMatriz(matriz);
  if (evaluacion.estado !== 'ok') return null;
  const n = entorno3.capturas.length;
  a.Exportador.exportarXLSX(matriz, evaluacion.datos, evaluacion.resultado);
  const hojas = a.hojasExportacion(matriz, evaluacion.datos, evaluacion.resultado);
  return { matriz, nombre, datos: evaluacion.datos, resultado: evaluacion.resultado, hojas, libro: entorno3.capturas[n].libro, mapa: typeof a.mapaDeEstilos === 'function' ? a.mapaDeEstilos(matriz, hojas) : null, diseno: disenoDe8(matriz, evaluacion.datos, evaluacion.resultado) };
}
const unoDe8 = (matriz, nombre, estadoDatos) => {
  const caso = armarCaso8(matriz, nombre, estadoDatos);
  if (caso === null) throw new Error('el caso de trampa "' + matriz + ' / ' + nombre + '" no llega al Exportador');
  CASOS8.push(caso);
};
try {
  if (errorEntornoEstilos !== null) throw new Error(errorEntornoEstilos);
  if (errorEntorno3 !== null) throw new Error(errorEntorno3);
  entornoEstilos.libros.filter((l) => l.matriz !== 'PI').forEach((l) => agregarCaso8(l.matriz, l.caso, l.datos, l.resultado, l.libro, entornoEstilos.app));
  const efi = (nombres) => nombres.map((nombre, i) => ({ nombre, tipo: i < 3 ? 'fortaleza' : 'debilidad', peso: [0.2, 0.15, 0.1, 0.25, 0.2, 0.1][i], clasificacion: [4, 4, 3, 1, 2, 1][i] }));
  const efe = (nombres) => nombres.map((nombre, i) => ({ nombre, tipo: i < 3 ? 'oportunidad' : 'amenaza', peso: [0.25, 0.2, 0.1, 0.25, 0.15, 0.05][i], clasificacion: [4, 3, 2, 3, 2, 1][i] }));
  unoDe8('BCG', 'Trampa: divisiones llamadas Completo, Total ingresos, Inválido y Corte Y', { BCG: { tamanoPor: 'ingresos', divisiones: ['Completo', 'Total ingresos', 'Inválido', 'Corte Y'].map((nombre, i) => ({ nombre, ingresos: String([500, 300, 150, 50][i]), utilidades: String([100, 30, 60, 10][i]), participacionRelativa: ['1.80', '0.40', '1.50', '0.30'][i], crecimiento: String([15, 12, 4, 2][i]) })) } });
  unoDe8('EFI', 'Trampa: factores llamados Inválido, Diagnóstico, Completo, Total EFI, Suma de pesos y Vacío', { EFI: { factores: efi(['Inválido', 'Diagnóstico', 'Completo', 'Total EFI', 'Suma de pesos', 'Vacío']) } });
  unoDe8('EFE', 'Trampa: factores llamados Incompleto, Total EFE, Diagnóstico y Estado', { EFE: { factores: efe(['Incompleto', 'Total EFE', 'Diagnóstico', 'Estado', 'Completo', 'Inválido']) } });
  unoDe8('MPC', 'Trampa con empate: factores Total, Posición y N.º; empresas Vacío, Posición y N.º (las dos primeras empatan en el primer lugar)', { MPC: {
    factores: [{ nombre: 'Total', peso: 0.3 }, { nombre: 'Posición', peso: 0.25 }, { nombre: 'N.º', peso: 0.25 }, { nombre: 'Completo', peso: 0.2 }],
    empresas: [{ nombre: 'Vacío', clasificaciones: [4, 4, 4, 4] }, { nombre: 'Posición', clasificaciones: [4, 4, 4, 4] }, { nombre: 'N.º', clasificaciones: [2, 3, 1, 2] }]
  } });
  unoDe8('MPC', 'Trampa sin empate: empresas llamadas 1, 2 y 3', { MPC: {
    factores: [{ nombre: 'Total', peso: 0.5 }, { nombre: 'Peso', peso: 0.5 }],
    empresas: [{ nombre: '1', clasificaciones: [1, 2] }, { nombre: '2', clasificaciones: [4, 4] }, { nombre: '3', clasificaciones: [3, 2] }]
  } });
  unoDe8('PEYEA', 'Trampa: factores llamados Cuadrante, Completo, Total y Valor', { PEYEA: {
    FF: [{ nombre: 'Cuadrante', valor: '4.5' }, { nombre: 'Completo', valor: '3' }], FI: [{ nombre: 'Total', valor: '1.5' }, { nombre: 'Valor', valor: '5' }],
    VC: [{ nombre: 'X (VC + FI)', valor: '-2' }, { nombre: 'Y (EE + FF)', valor: '-1' }], EE: [{ nombre: 'Inválido', valor: '-3' }, { nombre: 'Diagnóstico', valor: '-4' }]
  } });
  unoDe8('AE', 'Trampa: variables llamadas Incompleto, Corte Y, Completo y Corte X, la primera con 60 caracteres', { AE: {
    variables: ['Incompleto'.padEnd(60, 'o'), 'Corte Y', 'Completo', 'Corte X'], matriz: [[null, '4', '0', '4'], ['1', null, '2', '4'], ['0', '1', null, '0'], ['0', '2', '0', null]], marcas: ['SI', 'NO', null, 'SI']
  } });
} catch (error) { errorCasos8 = error.message; }

// Recorre los casos y las dos hojas con sus filas, su mapa, su diseño y las celdas esperadas; informa las fallas con matriz, caso, hoja y celda.
function recorrerOcho(esperar, comprobar) {
  esperar(errorCasos8 === null, 'no se pudieron armar los casos de las otras ocho matrices: ' + errorCasos8);
  if (errorCasos8 !== null) return;
  esperar(typeof entornoEstilos.app.mapaDeEstilos === 'function', 'falta la función mapaDeEstilos en index.html');
  const fallas = [];
  CASOS8.forEach((caso) => HOJAS_DE_ESTILO.forEach(([hoja, clave]) => {
    const filas = caso.hojas[clave];
    const donde = caso.matriz + ' / ' + caso.nombre + ', hoja ' + hoja;
    const mapaHoja = caso.mapa === null ? undefined : caso.mapa[hoja];
    if (mapaHoja === undefined) { fallas.push(donde + ': el mapa de estilos no trae la hoja'); return; }
    comprobar({ caso, hoja, clave, filas, mapaHoja, esperadas: celdasEsperadas8(caso.diseno[hoja], filas), donde, fallar: (texto) => fallas.push(donde + ', ' + texto) });
  }));
  informarLimitado(esperar, fallas);
  esperar(CASOS8.length >= 29, 'debían recorrerse al menos 29 casos de las ocho matrices y se recorrieron ' + CASOS8.length);
}
const verEstilo8 = (e) => (e === undefined ? '(sin estilo)' : canonicoEstilo(e));

prueba('X.64', 'Estilos de las otras ocho (FE.4): el mapa es puro, toda celda existente tiene estilo y ninguna inexistente lo tiene, los encabezados llevan el relleno de su tabla y el cuerpo solo bordes finos', (esperar) => {
  recorrerOcho(esperar, ({ caso, filas, mapaHoja, esperadas, hoja, clave, fallar }) => {
    // El mapa solo cubre celdas que existen y todas las que existen.
    const existentes = new Set(celdasExistentes(filas).map((c) => c.direccion));
    existentes.forEach((d) => { if (estiloDe(mapaHoja, d) === undefined) fallar('celda ' + d + ': existe y no tiene estilo'); });
    Object.keys(mapaHoja.celdas || {}).forEach((d) => { if (!existentes.has(d)) fallar('celda ' + d + ': el mapa le da estilo y la celda no existe'); });
    // Encabezados (azul 1F4E79, y verde 548235 en el ranking de MPC) y cuerpo sin relleno.
    Object.keys(esperadas).filter((d) => esperadas[d].rol === 'encabezado' || esperadas[d].rol === 'cuerpo').forEach((d) => {
      const visto = estiloDe(mapaHoja, d);
      if (canonicoEstilo(visto) !== canonicoEstilo(esperadas[d].estilo)) fallar('celda ' + d + ' (' + esperadas[d].rol + '): se esperaba ' + canonicoEstilo(esperadas[d].estilo) + ' y salió ' + verEstilo8(visto));
    });
    // La descripción de bloques viaja con las filas.
    const hojas = caso.hojas;
    if (!hojas.bloques || !Array.isArray(hojas.bloques[clave]) || hojas.bloques[clave].length === 0 || hojas[clave].bloques !== hojas.bloques[clave]) fallar('hojasExportacion debía devolver la descripción de bloques de esta hoja, también como propiedad bloques de las filas');
  });
  if (errorCasos8 !== null || typeof entornoEstilos.app.mapaDeEstilos !== 'function') return;
  // Pureza: dos llamadas dan lo mismo, no modifican las hojas ni sus bloques, y la función no nombra la librería ni el documento.
  const a = entornoEstilos.app;
  const fallas = [];
  CASOS8.forEach((caso) => {
    const antes = copiaDe3([caso.hojas.entrada, caso.hojas.salida, caso.hojas.entrada.bloques, caso.hojas.salida.bloques, caso.hojas.bloques]);
    const uno = a.mapaDeEstilos(caso.matriz, caso.hojas);
    const dos = a.mapaDeEstilos(caso.matriz, caso.hojas);
    if (JSON.stringify(uno) !== JSON.stringify(dos)) fallas.push(caso.matriz + ' / ' + caso.nombre + ': dos llamadas a mapaDeEstilos dieron mapas distintos');
    if (antes !== copiaDe3([caso.hojas.entrada, caso.hojas.salida, caso.hojas.entrada.bloques, caso.hojas.salida.bloques, caso.hojas.bloques])) fallas.push(caso.matriz + ' / ' + caso.nombre + ': mapaDeEstilos modificó las hojas o sus bloques');
  });
  informarLimitado(esperar, fallas);
  const fuente = a.mapaDeEstilos.toString();
  esperar(!/XLSX|document|window/.test(fuente), 'mapaDeEstilos no debe nombrar la librería ni el documento');
});

prueba('X.65', 'Estilos de las otras ocho (FE.5): solo la columna Estado de RADAR lleva color de estado (Completo verde, Incompleto y Vacío amarillo, Inválido rojo) y ninguna otra celda, aunque su texto coincida', (esperar) => {
  let estadosVistos = 0;
  recorrerOcho(esperar, ({ caso, filas, mapaHoja, esperadas, hoja, fallar }) => {
    Object.keys(esperadas).filter((d) => esperadas[d].rol === 'estado').forEach((d) => {
      estadosVistos++;
      const visto = estiloDe(mapaHoja, d);
      if (canonicoEstilo(visto) !== canonicoEstilo(esperadas[d].estilo)) fallar('celda ' + d + ' (texto "' + filas[Number(d.replace(/[A-Z]+/, '')) - 1][3] + '", estado de RADAR): se esperaba ' + canonicoEstilo(esperadas[d].estilo) + ' y salió ' + verEstilo8(visto));
    });
    // Ninguna otra celda lleva un relleno de estado (verde, amarillo o rojo de la tabla de estados), ni el texto de ese color.
    Object.keys(mapaHoja.celdas || {}).forEach((d) => {
      const e = mapaHoja.celdas[d];
      const esDeEstado = esperadas[d] !== undefined && esperadas[d].rol === 'estado';
      if (!esDeEstado && (RELLENOS_DE_ESTADO8.includes(e.relleno) || ['006100', '9C5700', '9C0006'].includes(e.texto))) {
        fallar('celda ' + d + ' (valor ' + JSON.stringify(filas[Number(d.replace(/[A-Z]+/, '')) - 1][letraDeColumna0(d)]) + '): lleva color de estado ' + JSON.stringify({ relleno: e.relleno, texto: e.texto }) + ' y no es la columna Estado de RADAR');
      }
    });
  });
  esperar(estadosVistos >= 4 * 14 / 2, 'debían comprobarse celdas de estado de RADAR de los cuatro estados y se comprobaron ' + estadosVistos);
  // Los cuatro textos de estado aparecen en los casos de RADAR de la instantánea (medido: Completo, Incompleto, Vacío e Inválido).
  const textos = new Set();
  CASOS8.filter((c) => c.matriz === 'RADAR').forEach((c) => c.hojas.salida.slice(1).forEach((fila) => textos.add(fila[3])));
  ['Completo', 'Incompleto', 'Vacío', 'Inválido'].forEach((t) => esperar(textos.has(t), 'los casos de RADAR debían traer el estado "' + t + '"'));
  // Trampas: nombres de persona que coinciden con un estado.
  ['BCG', 'EFI', 'EFE', 'MPC', 'AE'].forEach((m) => esperar(CASOS8.some((c) => c.matriz === m && /Trampa/.test(c.nombre)), 'falta el caso de trampa de ' + m));
});
// Letra de la columna (desde 0) de una dirección como "AB12".
function letraDeColumna0(direccion) {
  const letras = /^([A-Z]+)/.exec(direccion)[1];
  let c = 0;
  for (const letra of letras) c = c * 26 + (letra.charCodeAt(0) - 64);
  return c - 1;
}

prueba('X.66', 'Estilos de las otras ocho (FE.6): las líneas de resumen de D4 llevan negrita, relleno DDEBF7 y borde superior grueso 1F4E79, y solo ellas; el primer lugar del ranking de MPC lleva FFE699 y nada más', (esperar) => {
  recorrerOcho(esperar, ({ caso, filas, mapaHoja, esperadas, hoja, fallar }) => {
    Object.keys(esperadas).filter((d) => esperadas[d].rol === 'resumen' || esperadas[d].rol === 'primer').forEach((d) => {
      const visto = estiloDe(mapaHoja, d);
      if (canonicoEstilo(visto) !== canonicoEstilo(esperadas[d].estilo)) fallar('celda ' + d + ' (' + esperadas[d].rol + ', valor ' + JSON.stringify(filas[Number(d.replace(/[A-Z]+/, '')) - 1][letraDeColumna0(d)]) + '): se esperaba ' + canonicoEstilo(esperadas[d].estilo) + ' y salió ' + verEstilo8(visto));
    });
    // Ninguna otra celda es negrita, ni lleva el relleno de resumen ni el de primer lugar, ni borde superior grueso.
    Object.keys(mapaHoja.celdas || {}).forEach((d) => {
      const e = mapaHoja.celdas[d];
      const rol = esperadas[d] === undefined ? undefined : esperadas[d].rol;
      const valor = filas[Number(d.replace(/[A-Z]+/, '')) - 1][letraDeColumna0(d)];
      if (e.negrita && !['encabezado', 'resumen', 'primer'].includes(rol)) fallar('celda ' + d + ' (valor ' + JSON.stringify(valor) + '): está en negrita y no es encabezado, resumen ni primer lugar');
      if (e.relleno === 'DDEBF7' && rol !== 'resumen') fallar('celda ' + d + ' (valor ' + JSON.stringify(valor) + '): lleva el relleno de resumen y no es una línea de resumen');
      if (e.relleno === 'FFE699' && rol !== 'primer') fallar('celda ' + d + ' (valor ' + JSON.stringify(valor) + '): lleva el relleno de primer lugar y no es del primer lugar');
      if (e.bordes && e.bordes.arriba && e.bordes.arriba.estilo === 'thick' && rol !== 'resumen') fallar('celda ' + d + ' (valor ' + JSON.stringify(valor) + '): lleva borde superior grueso y no es una línea de resumen');
    });
  });
  if (errorCasos8 !== null) return;
  // Direcciones de resumen de los casos guía, escritas a mano (BCG k=4, EFI y EFE n=6, MPC f=4 y e=3, PEYEA, MIE y AE n=4); RADAR no tiene.
  const guias = [
    ['BCG', 'Guía 1.1 (cuatro divisiones, tamaño por ingresos)', 'Resultados', ['A7', 'B7', 'A8', 'B8']],
    ['EFI', 'Guía 2.1 (seis factores, total 2.45)', 'Resultados', ['A9', 'B9', 'A10', 'B10', 'A11', 'B11']],
    ['EFE', 'Guía 2.2 (seis factores, total 2.90)', 'Resultados', ['A9', 'B9', 'A10', 'B10', 'A11', 'B11']],
    ['MPC', 'Guía 3.1 (tres empresas, cuatro factores)', 'Resultados', ['A6', 'B6', 'C6', 'D6', 'E6']],
    ['PEYEA', 'Guía 4.1 (perfil agresivo, valores negativos en VC y EE)', 'Resultados', ['A7', 'B7', 'A8', 'B8', 'A9', 'B9']],
    ['MIE', 'Guía 5.1 (totales 2.45 y 2.90, celda central)', 'Resultados', ['A4', 'B4', 'A5', 'B5']],
    ['AE', 'Guía X.6 (cuatro variables, marcas SÍ y NO)', 'Resultados', ['A7', 'B7', 'A8', 'B8']],
    ['RADAR', 'Completo (56 calificaciones)', 'Resultados', []]
  ];
  guias.forEach(([matriz, nombre, hoja, direcciones]) => {
    const caso = CASOS8.find((c) => c.matriz === matriz && c.nombre === nombre);
    esperar(caso !== undefined && caso.mapa !== null && caso.mapa[hoja] !== undefined, matriz + ' / ' + nombre + ': falta el caso o su mapa');
    if (caso === undefined || caso.mapa === null || caso.mapa[hoja] === undefined) return;
    const conResumen = Object.keys(caso.mapa[hoja].celdas).filter((d) => caso.mapa[hoja].celdas[d].negrita && caso.mapa[hoja].celdas[d].relleno === 'DDEBF7').sort();
    esperar(JSON.stringify(conResumen) === JSON.stringify(direcciones.slice().sort()), matriz + ' / ' + nombre + ', hoja ' + hoja + ': las celdas de resumen debían ser ' + JSON.stringify(direcciones) + ' y son ' + JSON.stringify(conResumen));
    // Ninguna hoja Datos tiene líneas de resumen.
    const datosConResumen = Object.keys((caso.mapa.Datos || { celdas: {} }).celdas).filter((d) => caso.mapa.Datos.celdas[d].relleno === 'DDEBF7');
    esperar(datosConResumen.length === 0, matriz + ' / ' + nombre + ', hoja Datos: no debía tener líneas de resumen y tiene ' + JSON.stringify(datosConResumen));
  });
  // Primer lugar de MPC: la guía (una fila) y el caso con empate (dos filas con Posición 1).
  const empate = CASOS8.find((c) => c.matriz === 'MPC' && /empate/.test(c.nombre));
  esperar(empate !== undefined && empate.resultado.ranking.filter((r) => r.posicion === 1).length >= 2, 'el caso de MPC con empate debía tener al menos dos empresas en el primer lugar');
  const guiaMPC = CASOS8.find((c) => c.matriz === 'MPC' && c.nombre.startsWith('Guía 3.1'));
  if (guiaMPC !== undefined && guiaMPC.mapa !== null && guiaMPC.mapa.Resultados !== undefined) {
    const primeros = Object.keys(guiaMPC.mapa.Resultados.celdas).filter((d) => guiaMPC.mapa.Resultados.celdas[d].relleno === 'FFE699').sort();
    esperar(JSON.stringify(primeros) === JSON.stringify(['A9', 'B9', 'C9']), 'MPC / guía, Resultados: el primer lugar debía pintar A9, B9 y C9 y pinta ' + JSON.stringify(primeros));
  }
});

prueba('X.67', 'Estilos de las otras ocho (FE.7): todo número de una columna de una tabla (o de sus líneas de resumen sueltas) con algún no entero lleva el formato 0.00, ningún otro número ni texto lo lleva, y el valor del libro es el completo de la fila', (esperar) => {
  let decimales = 0;
  recorrerOcho(esperar, ({ caso, filas, mapaHoja, hoja, fallar }) => {
    const formateadas = celdasConFormatoEsperadas(filas, regionesDe8(caso.diseno[hoja]));
    celdasExistentes(filas).forEach((c) => {
      const e = estiloDe(mapaHoja, c.direccion);
      const debeTener = typeof c.valor === 'number' && formateadas.has(c.direccion);
      if (debeTener && !Number.isInteger(c.valor)) decimales++;
      if (e === undefined) return;
      if (debeTener && e.formato !== '0.00') fallar('celda ' + c.direccion + ' (valor ' + c.valor + '): debía llevar el formato 0.00 y lleva ' + JSON.stringify(e.formato));
      if (!debeTener && e.formato !== undefined) fallar('celda ' + c.direccion + ' (valor ' + JSON.stringify(c.valor) + '): no debía llevar formato y lleva ' + JSON.stringify(e.formato));
    });
    // El valor del libro no se redondea: es el de la fila.
    if (caso.libro !== undefined && caso.libro !== null && caso.libro.Sheets[hoja] !== undefined) {
      celdasExistentes(filas).forEach((c) => {
        const celda = caso.libro.Sheets[hoja][c.direccion];
        if (celda === undefined || celda.v !== c.valor) fallar('celda ' + c.direccion + ': el libro debía traer el valor completo ' + JSON.stringify(c.valor) + ' y trae ' + JSON.stringify(celda === undefined ? undefined : celda.v));
      });
    }
  });
  esperar(decimales >= 100, 'debían comprobarse al menos 100 celdas con decimales y se comprobaron ' + decimales);
});

prueba('X.68', 'Estilos de las otras ocho (FE.8): anchos entre 10 y 46 según el texto visible más largo más 3, sin combinadas ni alturas de fila', (esperar) => {
  recorrerOcho(esperar, ({ caso, filas, mapaHoja, hoja, fallar }) => {
    const esperados = anchosEsperados8(filas, caso.diseno[hoja]);
    if (JSON.stringify(mapaHoja.columnas) !== JSON.stringify(esperados)) fallar('anchos de columna: se esperaba ' + JSON.stringify(esperados) + ' y salió ' + JSON.stringify(mapaHoja.columnas));
    (mapaHoja.columnas || []).forEach((w, i) => { if (!(w >= 10 && w <= 46)) fallar('columna ' + (i + 1) + ': el ancho ' + w + ' está fuera de 10 a 46'); });
    if (Object.keys(mapaHoja.filas || {}).length !== 0) fallar('no debía fijar alturas de fila y fija ' + JSON.stringify(mapaHoja.filas));
    if ((mapaHoja.combinadas || []).length !== 0) fallar('no debía combinar celdas y combina ' + JSON.stringify(mapaHoja.combinadas));
    if (caso.libro !== undefined && caso.libro !== null && caso.libro.Sheets[hoja] !== undefined) {
      const h = caso.libro.Sheets[hoja];
      const cols = JSON.stringify((h['!cols'] || []).map((k) => k.wch));
      if (cols !== JSON.stringify(esperados)) fallar('!cols del libro: se esperaba ' + JSON.stringify(esperados) + ' y salió ' + cols);
      if (h['!rows'] !== undefined) fallar('el libro trae !rows');
      if (h['!merges'] !== undefined) fallar('el libro trae !merges');
    }
  });
  // El ancho llega al tope con un nombre largo (AE con una variable de 60 caracteres) y al mínimo con columnas cortas.
  const largo = CASOS8.find((c) => c.matriz === 'AE' && /60 caracteres/.test(c.nombre));
  esperar(largo !== undefined && largo.mapa !== null && largo.mapa.Resultados !== undefined && largo.mapa.Resultados.columnas[0] === 46, 'AE con una variable de 60 caracteres: la columna A de Resultados debía medir 46');
  const mie = CASOS8.find((c) => c.matriz === 'MIE');
  esperar(mie !== undefined && mie.mapa !== null && mie.mapa.Datos !== undefined && Math.min(...mie.mapa.Datos.columnas) >= 10, 'MIE: ninguna columna podía medir menos de 10');
});

prueba('X.69', 'Estilos de las otras ocho (FE.9): solo la columna Posición del ranking de MPC (encabezado y datos) va centrada; ninguna otra columna, aunque una empresa se llame Posición o N.º', (esperar) => {
  let centradas = 0;
  recorrerOcho(esperar, ({ caso, filas, mapaHoja, esperadas, hoja, fallar }) => {
    Object.keys(mapaHoja.celdas || {}).forEach((d) => {
      const e = mapaHoja.celdas[d];
      const debe = esperadas[d] !== undefined && esperadas[d].estilo.horizontal === 'center';
      if (debe) centradas++;
      if (debe && e.horizontal !== 'center') fallar('celda ' + d + ': debía ir centrada y su alineación horizontal es ' + JSON.stringify(e.horizontal));
      if (!debe && e.horizontal !== undefined) fallar('celda ' + d + ' (valor ' + JSON.stringify(filas[Number(d.replace(/[A-Z]+/, '')) - 1][letraDeColumna0(d)]) + '): no debía llevar alineación horizontal y lleva ' + JSON.stringify(e.horizontal));
    });
  });
  // Las celdas centradas son las de la columna C del ranking de MPC: encabezado y una fila por empresa.
  const total = CASOS8.filter((c) => c.matriz === 'MPC').reduce((suma, c) => suma + 1 + c.resultado.ranking.length, 0);
  esperar(centradas === total, 'debían centrarse ' + total + ' celdas (la columna Posición de cada ranking de MPC) y se centraron ' + centradas);
  // Trampa: empresas llamadas Posición y N.º y factores con esos nombres no centran sus columnas de Datos ni de la primera tabla.
  const trampa = CASOS8.find((c) => c.matriz === 'MPC' && /empate/.test(c.nombre));
  esperar(trampa !== undefined, 'falta el caso de trampa de MPC con empresas llamadas Posición y N.º');
  if (trampa !== undefined && trampa.mapa !== null && trampa.mapa.Datos !== undefined) {
    ['A1', 'B1', 'C1', 'D1', 'E1', 'A2', 'B2', 'C2'].forEach((d) => esperar(trampa.mapa.Datos.celdas[d] !== undefined && trampa.mapa.Datos.celdas[d].horizontal === undefined, 'MPC / trampa, hoja Datos, celda ' + d + ': no debía ir centrada'));
    esperar(trampa.hojas.entrada[0].includes('Posición') && trampa.hojas.entrada[0].includes('N.º'), 'la trampa debía tener empresas llamadas Posición y N.º en los encabezados de Datos');
  }
});

// Verificación de un libro completo contra el oráculo (X.70 y X.71): celdas, valores, tipos, estilos, formatos, anchos y nada más.
function verificarLibro8(caso, donde, fallas) {
  HOJAS_DE_ESTILO.forEach(([hoja, clave]) => {
    const filas = caso.hojas[clave];
    const h = caso.libro.Sheets[hoja];
    const en = donde + ', hoja ' + hoja;
    if (h === undefined) { fallas.push(en + ': el libro no trae la hoja'); return; }
    const esperadas = celdasEsperadas8(caso.diseno[hoja], filas);
    const existentes = celdasExistentes(filas);
    const enLibro = Object.keys(h).filter((d) => d[0] !== '!');
    if (enLibro.length !== existentes.length) fallas.push(en + ': debía tener ' + existentes.length + ' celdas y tiene ' + enLibro.length);
    existentes.forEach((c) => {
      const celda = h[c.direccion];
      if (celda === undefined) { fallas.push(en + ', celda ' + c.direccion + ': falta la celda'); return; }
      const tipo = typeof c.valor === 'number' ? 'n' : (typeof c.valor === 'boolean' ? 'b' : 's');
      if (celda.t !== tipo || celda.v !== c.valor) fallas.push(en + ', celda ' + c.direccion + ': se esperaba ' + JSON.stringify(c.valor) + ' (tipo ' + tipo + ') y salió ' + JSON.stringify(celda.v) + ' (tipo ' + celda.t + ')');
      if (celda.t === 's' && celda.v === '') fallas.push(en + ', celda ' + c.direccion + ': es una celda de texto vacía');
      const esperada = esperadas[c.direccion];
      if (esperada === undefined) { fallas.push(en + ', celda ' + c.direccion + ': el oráculo no le da estilo'); return; }
      if (celda.s === undefined || canonicoEstilo(celda.s) !== canonicoEstilo(estiloDeLibreria(esperada.estilo))) fallas.push(en + ', celda ' + c.direccion + ' (' + esperada.rol + '): se esperaba el estilo ' + canonicoEstilo(estiloDeLibreria(esperada.estilo)) + ' y salió ' + (celda.s === undefined ? '(sin estilo)' : canonicoEstilo(celda.s)));
      if (celda.z !== esperada.estilo.formato) fallas.push(en + ', celda ' + c.direccion + ': se esperaba el formato ' + JSON.stringify(esperada.estilo.formato) + ' y salió ' + JSON.stringify(celda.z));
    });
    const anchos = JSON.stringify((h['!cols'] || []).map((k) => k.wch));
    if (anchos !== JSON.stringify(anchosEsperados8(filas, caso.diseno[hoja]))) fallas.push(en + ', !cols: se esperaba ' + JSON.stringify(anchosEsperados8(filas, caso.diseno[hoja])) + ' y salió ' + anchos);
    if (h['!rows'] !== undefined) fallas.push(en + ': trae !rows');
    if (h['!merges'] !== undefined) fallas.push(en + ': trae !merges');
  });
}

prueba('X.70', 'Estilos de las otras ocho (aplicación): el libro lleva el estilo, el formato y !cols del mapa y nada más, sin !rows ni !merges, y escrito y releído conserva rango, valores y tipos', (esperar) => {
  esperar(errorCasos8 === null, 'no se pudieron armar los casos de las otras ocho matrices: ' + errorCasos8);
  if (errorCasos8 !== null) return;
  const fallas = [];
  let libros = 0;
  CASOS8.filter((c) => c.libro !== undefined && c.libro !== null).forEach((caso) => {
    libros++;
    const donde = caso.matriz + ' / ' + caso.nombre;
    verificarLibro8(caso, donde, fallas);
    // Escritura y relectura con la librería: mismo rango y mismos valores y tipos en cada celda.
    let leido;
    try { leido = entorno3.XLSX.read(entorno3.XLSX.write(caso.libro, { bookType: 'xlsx', type: 'binary' }), { type: 'binary' }); } catch (error) { fallas.push(donde + ': no se pudo escribir y releer: ' + error.message); return; }
    HOJAS_DE_ESTILO.forEach(([hoja, clave]) => {
      const original = caso.libro.Sheets[hoja];
      const releida = leido.Sheets[hoja];
      if (releida === undefined) { fallas.push(donde + ', hoja ' + hoja + ': no se pudo releer'); return; }
      if (original['!ref'] !== releida['!ref']) fallas.push(donde + ', hoja ' + hoja + ': el rango era ' + original['!ref'] + ' y al releer es ' + releida['!ref']);
      celdasExistentes(caso.hojas[clave]).forEach((c) => {
        const celda = releida[c.direccion];
        const tipo = typeof c.valor === 'number' ? 'n' : 's';
        if (celda === undefined || celda.t !== tipo || celda.v !== c.valor) fallas.push(donde + ', hoja ' + hoja + ', celda ' + c.direccion + ' (releída): se esperaba ' + JSON.stringify(c.valor) + ' (tipo ' + tipo + ') y salió ' + JSON.stringify(celda === undefined ? undefined : celda.v) + ' (tipo ' + (celda === undefined ? '-' : celda.t) + ')');
      });
      const sobran = Object.keys(releida).filter((d) => d[0] !== '!').length - Object.keys(original).filter((d) => d[0] !== '!').length;
      if (sobran !== 0) fallas.push(donde + ', hoja ' + hoja + ': al releer cambia el número de celdas en ' + sobran);
    });
  });
  informarLimitado(esperar, fallas);
  esperar(libros >= 29, 'debían comprobarse al menos 29 libros y se comprobaron ' + libros);
  // Los libros de PI siguen llevando lo de X.58 (esa prueba los comprueba): aquí solo se recuerda que la capa no los toca.
  esperar(casosPIDeEstilos.filter((c) => c.instantanea).length === 6, 'debían seguir los seis libros de PI de la instantánea');
});

prueba('X.71', 'Barrido de las otras ocho (FE.15, semilla 20261220): al menos 200 libros con valores normales y de borde y nombres que coinciden con etiquetas y estados cumplen todas las reglas por posición', (esperar) => {
  esperar(errorEntorno3 === null, 'no se pudo cargar el entorno: ' + errorEntorno3);
  if (errorEntorno3 !== null) return;
  const azar = generador3(20261220);
  const entero = (min, max) => min + Math.floor(azar() * (max - min + 1));
  const elegir = (lista) => lista[Math.floor(azar() * lista.length)];
  const nombres = ['Completo', 'Incompleto', 'Vacío', 'Inválido', 'Total', 'Total ingresos', 'Total EFI', 'Diagnóstico', 'Cuadrante', 'Corte Y', 'Corte X', 'Posición', 'N.º', 'Estado', 'Marca', '1', '', 'A', 'Señalización y publicidad del año', 'Factor largo '.repeat(6)];
  // Pesos que suman 1: veinte partes de 0.05 repartidas entre n factores.
  const pesos = (n) => { const partes = Array(n).fill(1); for (let i = n; i < 20; i++) partes[entero(0, n - 1)]++; return partes.map((p) => p * 0.05); };
  const factores = (n, tipos) => pesos(n).map((peso, i) => ({ nombre: elegir(nombres), tipo: tipos[i % 2 === 0 || i < 2 ? i % 2 : entero(0, 1)], peso, clasificacion: entero(1, 4) }));
  const generar = {
    BCG: () => ({ BCG: { tamanoPor: elegir(['ingresos', 'utilidades']), divisiones: Array.from({ length: entero(2, 5) }, () => ({
      nombre: elegir(nombres), ingresos: elegir(['500', '300', '150', '50', '1234,56', '0.5', '75.333']), utilidades: elegir(['100', '30', '0', '-5', '45.5', '0,125']),
      participacionRelativa: elegir(['1.80', '0.40', '2,5', '0.9', '1']), crecimiento: elegir(['15', '12', '-3.5', '0', '4'])
    })) } }),
    EFI: () => ({ EFI: { factores: factores(entero(4, 7), ['fortaleza', 'debilidad']) } }),
    EFE: () => ({ EFE: { factores: factores(entero(4, 7), ['oportunidad', 'amenaza']) } }),
    MPC: () => { const f = entero(2, 5); return { MPC: { factores: pesos(f).map((peso) => ({ nombre: elegir(nombres), peso })), empresas: Array.from({ length: entero(2, 4) }, () => ({ nombre: elegir(nombres), clasificaciones: Array.from({ length: f }, () => entero(1, 4)) })) } }; },
    PEYEA: () => { const eje = (min, max) => Array.from({ length: entero(2, 5) }, () => ({ nombre: elegir(nombres), valor: elegir([String(entero(min, max)), String(entero(min, max)) + '.5', String(entero(min, max)).replace('.', ',')]) })); return { PEYEA: { FF: eje(1, 6), FI: eje(1, 6), VC: eje(-6, -1), EE: eje(-6, -1) } }; },
    MIE: () => ({ EFI: { factores: factores(entero(4, 6), ['fortaleza', 'debilidad']) }, EFE: { factores: factores(entero(4, 6), ['oportunidad', 'amenaza']) } }),
    AE: () => { const n = entero(3, 7); return { AE: { variables: Array.from({ length: n }, () => elegir(nombres)), matriz: Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? null : String(entero(0, 4))))), marcas: Array.from({ length: n }, () => elegir(['SI', 'NO', null])) } }; },
    RADAR: () => ({ RADAR: { calificaciones: Array.from({ length: 56 }, () => elegir([null, null, '0', '1', '2', '3', '4', '5', '2.5', 'abc', '6'])) } })
  };
  const fallas = [];
  let exportados = 0;
  const porMatriz = {};
  MATRICES8.forEach((matriz) => {
    for (let i = 1; i <= 70; i++) {
      const estadoDatos = generar[matriz]();
      const caso = armarCaso8(matriz, 'variante ' + i, estadoDatos);
      if (caso === null) continue;
      exportados++;
      porMatriz[matriz] = (porMatriz[matriz] || 0) + 1;
      verificarLibro8(caso, matriz + ', variante ' + i, fallas);
    }
  });
  informarLimitado(esperar, fallas);
  esperar(exportados >= 200, 'debían exportarse al menos 200 libros y se exportaron ' + exportados + ' (' + JSON.stringify(porMatriz) + ')');
  MATRICES8.forEach((m) => esperar((porMatriz[m] || 0) >= 10, m + ': debían exportarse al menos 10 variantes y se exportaron ' + (porMatriz[m] || 0)));
});

// ---------------------------------------------------------------------------
// Requisito transversal "formato de las exportaciones a Excel", Construction II, commit 5: formato de decimales por columna en las nueve
// matrices, pruebas X.72 a X.75 (FE.16 de VUP.md). Regla (decisión de Gerson, 2026-12-11): dentro de un grupo de números, si alguno no es
// entero todos llevan 0.00 y conservan su valor; si todos son enteros ninguno lleva formato. Un grupo es una columna del cuerpo de una tabla (o
// de un bloque de PI) o una columna de las líneas de resumen sueltas de una hoja; no cuentan encabezados, textos ni números no finitos. Los
// valores esperados se escriben aquí a mano (tabla de grupos mixtos, direcciones, anchos) o salen del oráculo de cantidades de arriba
// (celdasConFormatoEsperadas con regionesDe8 y regionesDePI), nunca de index.html ni del texto de una celda.
// ---------------------------------------------------------------------------

// Grupos que mezclan enteros y no enteros en los 28 casos de la instantánea (hecho H3 del commit 5, reproducido): [matriz, comienzo del nombre
// del caso, hoja, grupo, letras de columna]. El grupo es "t1" o "t2" (primera o segunda tabla de la hoja, de la fila siguiente al encabezado a su
// última fila), "resumen" (las líneas de resumen sueltas, debajo de una fila en blanco) o el título de un bloque de PI. Todo número de esas
// columnas lleva 0.00. En los demás grupos solo lleva 0.00 el número no entero, como antes.
const GRUPOS_MIXTOS5 = [
  ['BCG', 'Borde', 'Datos', 't1', ['B', 'C', 'E']],
  ['BCG', 'Textos con aspecto', 'Datos', 't1', ['D']],
  ['BCG', 'Textos con aspecto', 'Resultados', 't1', ['C']],
  ['EFI', 'Guía 2.1', 'Resultados', 'resumen', ['B']],
  ['EFI', 'Borde', 'Resultados', 'resumen', ['B']],
  ['EFE', 'Guía 2.2', 'Resultados', 't1', ['E']],
  ['EFE', 'Guía 2.2', 'Resultados', 'resumen', ['B']],
  ['EFE', 'Borde', 'Resultados', 'resumen', ['B']],
  ['MPC', 'Guía 3.1', 'Resultados', 't1', ['B', 'C', 'E']],
  ['MPC', 'Guía 3.1', 'Resultados', 't2', ['B']],
  ['MPC', 'Borde', 'Resultados', 't1', ['B']],
  ['PEYEA', 'Borde', 'Datos', 't1', ['C']],
  ['PEYEA', 'Borde', 'Resultados', 'resumen', ['B']],
  ['AE', 'Guía X.6', 'Resultados', 't1', ['E', 'F']],
  ['AE', 'Borde', 'Resultados', 't1', ['E', 'F']],
  ['AE', 'Borde', 'Resultados', 'resumen', ['B']],
  ['AE', 'Ancho', 'Resultados', 't1', ['E', 'F']],
  ['AE', 'Sin ninguna marca', 'Resultados', 't1', ['E', 'F']],
  ['AE', 'Marcas mezcladas', 'Resultados', 't1', ['E', 'F']],
  ['RADAR', 'Completo', 'Resultados', 't1', ['E']],
  ['RADAR', 'Mixto', 'Resultados', 't1', ['E']],
  ['RADAR', 'Una calificación', 'Resultados', 't1', ['E']],
  ['RADAR', 'Valores inválidos', 'Datos', 't1', ['E']],
  ['PI', 'Guía D-PI4', 'Resultados', 'Casa', ['B']],
  ['PI', 'CP-180 paso 3', 'Resultados', 'Casa', ['B']],
  ['PI', 'Errores mixtos', 'Resultados', 'Casa', ['B']]
];
// Enteros que ganan el formato en los 28 casos, por matriz (H3 del commit 5; total 88).
const ENTEROS_CON_FORMATO5 = { BCG: 8, EFI: 2, EFE: 3, MPC: 6, PEYEA: 6, MIE: 0, AE: 35, RADAR: 25, PI: 3 };

// Los 28 casos de la instantánea con la misma forma: matriz, nombre, hojas, mapa, libro y, en las ocho, el diseño por cantidades.
function casosInstantanea5() {
  const ocho = CASOS8.filter((c) => !/^Trampa/.test(c.nombre));
  const pi = casosPIDeEstilos.filter((c) => c.instantanea).map((c) => Object.assign({ matriz: 'PI' }, c));
  return ocho.concat(pi);
}
// Filas (desde 1) de un grupo de una hoja de un caso.
function filasDeGrupo5(caso, clave, hoja, grupo) {
  if (caso.matriz === 'PI') {
    const bloque = bloquesDeLasFilas(caso.hojas[clave]).find((b) => b.titulo === grupo);
    return bloque === undefined ? [] : rangoDeFilas(bloque.primeraFila, bloque.ultimaFila);
  }
  const diseno = caso.diseno[hoja];
  if (grupo === 'resumen') return diseno.resumen.filter((r) => !diseno.tablas.some((t) => r >= t.enc && r <= t.ult));
  const tabla = diseno.tablas[Number(grupo.slice(1)) - 1];
  return tabla === undefined ? [] : rangoDeFilas(tabla.enc + 1, tabla.ult);
}
// Celdas que deben llevar 0.00 según la tabla escrita a mano: todo número finito de las columnas listadas y todo número no entero.
function formateadasPorTabla5(caso, hoja, clave) {
  const filas = caso.hojas[clave];
  const set = new Set();
  GRUPOS_MIXTOS5.filter((g) => g[0] === caso.matriz && caso.nombre.startsWith(g[1]) && g[2] === hoja).forEach(([, , , grupo, letras]) => {
    filasDeGrupo5(caso, clave, hoja, grupo).forEach((r) => letras.forEach((letra) => {
      const c = letraDeColumna0(letra + '1');
      const v = filas[r - 1] === undefined ? undefined : filas[r - 1][c];
      if (typeof v === 'number' && Number.isFinite(v)) set.add(direccionDe(r, c));
    }));
  });
  celdasExistentes(filas).forEach((c) => { if (typeof c.valor === 'number' && Number.isFinite(c.valor) && !Number.isInteger(c.valor)) set.add(c.direccion); });
  return set;
}

prueba('X.72', 'Formato de decimales por columna (FE.16, la regla): en los 28 casos todo número de un grupo con algún no entero lleva 0.00 (enteros incluidos), ningún otro entero, texto ni celda vacía lo lleva, el valor es el de la fila y el cálculo de los grupos no modifica las hojas ni sus bloques', (esperar) => {
  esperar(errorCasos8 === null && errorCasosEstilos === null, 'no se pudieron armar los casos: ' + errorCasos8 + ' ' + errorCasosEstilos);
  if (errorCasos8 !== null || errorCasosEstilos !== null) return;
  const casos = casosInstantanea5();
  esperar(casos.length === 28, 'debían recorrerse los 28 casos de la instantánea y se recorrieron ' + casos.length);
  // Todo grupo de la tabla escrita a mano encuentra su caso.
  GRUPOS_MIXTOS5.forEach(([matriz, prefijo, hoja, grupo]) => esperar(casos.some((c) => c.matriz === matriz && c.nombre.startsWith(prefijo)), 'la tabla de grupos mixtos nombra ' + matriz + ' / ' + prefijo + ' (' + hoja + ', ' + grupo + ') y no hay tal caso'));
  const fallas = [];
  const ganan = {};
  casos.forEach((caso) => HOJAS_DE_ESTILO.forEach(([hoja, clave]) => {
    const filas = caso.hojas[clave];
    const donde = caso.matriz + ' / ' + caso.nombre + ', hoja ' + hoja;
    const mapaHoja = caso.mapa === null ? undefined : caso.mapa[hoja];
    if (mapaHoja === undefined) { fallas.push(donde + ': el mapa de estilos no trae la hoja'); return; }
    const formateadas = formateadasPorTabla5(caso, hoja, clave);
    celdasExistentes(filas).forEach((c) => {
      const esperado = formateadas.has(c.direccion) ? '0.00' : undefined;
      const e = estiloDe(mapaHoja, c.direccion);
      const celda = caso.libro.Sheets[hoja][c.direccion];
      if (e === undefined || celda === undefined) { fallas.push(donde + ', celda ' + c.direccion + ': falta el estilo del mapa o la celda del libro'); return; }
      if (esperado === '0.00' && Number.isInteger(c.valor)) ganan[caso.matriz] = (ganan[caso.matriz] || 0) + 1;
      const que = esperado === undefined ? 'no debía llevar formato' : 'debía llevar el formato 0.00';
      if (e.formato !== esperado) fallas.push(donde + ', celda ' + c.direccion + ' (valor ' + JSON.stringify(c.valor) + '): ' + que + ' y el mapa trae ' + JSON.stringify(e.formato));
      if (celda.z !== esperado) fallas.push(donde + ', celda ' + c.direccion + ' (valor ' + JSON.stringify(c.valor) + '): ' + que + ' y el libro trae ' + JSON.stringify(celda.z));
      if (celda.v !== c.valor) fallas.push(donde + ', celda ' + c.direccion + ': el libro debía traer el valor completo ' + JSON.stringify(c.valor) + ' y trae ' + JSON.stringify(celda.v));
    });
  }));
  // Pureza: con hojas recién armadas (aún sin pasar por mapaDeEstilos), la función no modifica las filas ni la descripción de bloques de ninguna de las nueve matrices.
  entornoEstilos.libros.forEach((l) => {
    const hojas = entornoEstilos.app.hojasExportacion(l.matriz, l.datos, l.resultado);
    const instantanea = () => JSON.stringify([hojas.entrada, hojas.salida, hojas.entrada.bloques, hojas.salida.bloques, hojas.bloques]);
    const antes = instantanea();
    entornoEstilos.app.mapaDeEstilos(l.matriz, hojas);
    if (antes !== instantanea()) fallas.push(l.matriz + ' / ' + l.caso + ': mapaDeEstilos modificó las hojas o sus bloques');
  });
  informarLimitado(esperar, fallas);
  Object.keys(ENTEROS_CON_FORMATO5).forEach((m) => esperar((ganan[m] || 0) === ENTEROS_CON_FORMATO5[m], m + ': debían ganar el formato ' + ENTEROS_CON_FORMATO5[m] + ' números enteros en los casos de la instantánea y ganan ' + (ganan[m] || 0)));
});

prueba('X.73', 'Formato de decimales por columna (FE.16, sin contagio): Posición, Motricidad, Clasificación, N.º y los textos de trampa no se contagian de la columna de al lado, y cada línea de resumen forma su propio grupo', (esperar) => {
  esperar(errorCasos8 === null && errorCasosEstilos === null && errorEntorno3 === null, 'no se pudieron armar los casos: ' + errorCasos8 + ' ' + errorCasosEstilos + ' ' + errorEntorno3);
  if (errorCasos8 !== null || errorCasosEstilos !== null || errorEntorno3 !== null) return;
  const casos = casosInstantanea5();
  const fallas = [];
  const rango = (letra, desde, hasta) => rangoDeFilas(desde, hasta).map((r) => letra + r);
  const exigir = (caso, hoja, direcciones, conFormato, etiqueta) => direcciones.forEach((d) => {
    const celda = caso.libro.Sheets[hoja][d];
    const donde = caso.matriz + ' / ' + caso.nombre + ', hoja ' + hoja + ', celda ' + d + ' (' + etiqueta + ')';
    if (celda === undefined) { fallas.push(donde + ': la celda no existe'); return; }
    const e = estiloDe(caso.mapa[hoja] || {}, d);
    const esperado = conFormato ? '0.00' : undefined;
    const que = conFormato ? 'debía llevar el formato 0.00' : 'no debía llevar formato';
    if (e === undefined || e.formato !== esperado) fallas.push(donde + ', valor ' + JSON.stringify(celda.v) + ': ' + que + ' y el mapa trae ' + JSON.stringify(e === undefined ? '(sin estilo)' : e.formato));
    if (celda.z !== esperado) fallas.push(donde + ', valor ' + JSON.stringify(celda.v) + ': ' + que + ' y el libro trae ' + JSON.stringify(celda.z));
  });
  const caso = (matriz, prefijo) => { const c = casos.find((x) => x.matriz === matriz && x.nombre.startsWith(prefijo)); if (c === undefined) fallas.push('falta el caso ' + matriz + ' / ' + prefijo); return c; };
  const con = (c, f) => { if (c !== undefined) f(c); };
  // (1) MPC: la Posición del ranking comparte la letra C con "Mi empresa (ponderado)", que tiene decimales; los pesos y los ponderados, con la fila Total, sí.
  con(caso('MPC', 'Guía 3.1'), (c) => {
    exigir(c, 'Resultados', rango('C', 2, 6), true, 'Mi empresa (ponderado), con su Total');
    exigir(c, 'Resultados', rango('C', 9, 11), false, 'Posición del ranking');
    exigir(c, 'Resultados', rango('B', 2, 6), true, 'Peso, con su Total de 1');
    exigir(c, 'Resultados', rango('B', 9, 11), true, 'Total del ranking (3.1, 3 y 2.9)');
    exigir(c, 'Datos', rango('B', 2, 5), true, 'Peso de Datos');
  });
  // (2) AE: los dos cortes (4.5 y 4) forman su grupo; Motricidad y Dependencia (enteros) no se contagian aunque comparten la letra B.
  con(caso('AE', 'Borde'), (c) => {
    exigir(c, 'Resultados', ['B8', 'B9'], true, 'Corte Y y Corte X');
    exigir(c, 'Resultados', rango('B', 2, 6), false, 'Motricidad');
    exigir(c, 'Resultados', rango('C', 2, 6), false, 'Dependencia');
    exigir(c, 'Resultados', rango('E', 2, 6), true, 'Proyección x, con sus enteros');
    exigir(c, 'Resultados', rango('F', 2, 6), true, 'Proyección y, con sus enteros');
    exigir(c, 'Datos', rango('B', 3, 6), false, 'matriz de influencias (enteros; B2 es la diagonal y no existe)');
  });
  // (3) PI Casa: el Total de importancias (10) y la Suma de los puntajes ponderados (11.4) comparten la columna Valor; con los dos, el 10 lleva 0.00; con solo el 10, no.
  const filaDe = (c, etiqueta) => { const filas = c.hojas.salida; const r = filas.findIndex((f) => f[0] === etiqueta); return r < 0 ? 0 : r + 1; };
  con(caso('PI', 'Guía D-PI4'), (c) => {
    const total = filaDe(c, 'Total de importancias (E4)');
    const suma = filaDe(c, 'Suma de los puntajes ponderados (F108)');
    esperar(total > 0 && suma > 0 && c.hojas.salida[total - 1][1] === 10 && c.hojas.salida[suma - 1][1] === 11.4, 'PI / guía: el Total de importancias debía valer 10 y la Suma de los puntajes ponderados 11.4');
    if (total > 0 && suma > 0) exigir(c, 'Resultados', ['B' + total, 'B' + suma], true, 'Total de importancias (10) y Suma de los puntajes ponderados (11.4)');
  });
  con(caso('PI', 'Casa sin orden'), (c) => {
    const total = filaDe(c, 'Total de importancias (E4)');
    const suma = filaDe(c, 'Suma de los puntajes ponderados (F108)');
    esperar(total > 0 && c.hojas.salida[total - 1][1] === 10 && (suma === 0 || typeof c.hojas.salida[suma - 1][1] !== 'number'), 'PI / Casa sin orden: la Casa debía traer solo el Total de importancias (10) como número');
    if (total > 0) exigir(c, 'Resultados', ['B' + total], false, 'Total de importancias (10), único número de la columna Valor de la Casa');
  });
  // (4) EFI y EFE: Clasificación (enteros) al lado de Peso y Ponderado (decimales) no se contagia.
  ['EFI', 'EFE'].forEach((m) => con(caso(m, 'Guía'), (c) => {
    exigir(c, 'Datos', rango('C', 2, 7), true, 'Peso de Datos');
    exigir(c, 'Datos', rango('D', 2, 7), false, 'Clasificación de Datos');
    exigir(c, 'Resultados', rango('C', 2, 7), true, 'Peso');
    exigir(c, 'Resultados', rango('D', 2, 7), false, 'Clasificación');
    exigir(c, 'Resultados', rango('E', 2, 7), true, 'Ponderado');
  }));
  // (5) PI: las columnas N.º y Posición nunca llevan formato.
  casos.filter((c) => c.matriz === 'PI').forEach((c) => HOJAS_DE_ESTILO.forEach(([hoja, clave]) => bloquesDeLasFilas(c.hojas[clave]).forEach((b) => b.encabezado.forEach((titulo, k) => {
    if (titulo !== 'N.º' && titulo !== 'Posición') return;
    exigir(c, hoja, rangoDeFilas(b.primeraFila, b.ultimaFila).filter((r) => hayDato(c.hojas[clave], r, k)).map((r) => direccionDe(r, k)), false, 'columna ' + titulo + ' de "' + b.titulo + '"');
  }))));
  // (6) Trampas de texto: una empresa llamada "Peso" y otra "Total" con calificaciones enteras, y una división llamada "Total ingresos" con totales enteros.
  const mpc = armarCaso8('MPC', 'Trampa de formato: empresas llamadas Peso y Total con calificaciones enteras', { MPC: {
    factores: [{ nombre: 'Calidad', peso: 0.6 }, { nombre: 'Precio', peso: 0.4 }],
    empresas: [{ nombre: 'Peso', clasificaciones: [4, 3] }, { nombre: 'Total', clasificaciones: [2, 4] }]
  } });
  esperar(mpc !== null, 'el caso de trampa de MPC (empresas Peso y Total) no llega al Exportador');
  if (mpc !== null) {
    mpc.matriz = 'MPC';
    exigir(mpc, 'Datos', ['B2', 'B3'], true, 'Peso de Datos (0.6 y 0.4)');
    exigir(mpc, 'Datos', ['C2', 'C3'], false, 'calificaciones de la empresa llamada "Peso"');
    exigir(mpc, 'Datos', ['D2', 'D3'], false, 'calificaciones de la empresa llamada "Total"');
    exigir(mpc, 'Datos', ['A1', 'B1', 'C1', 'D1'], false, 'encabezados de Datos, entre ellos los nombres "Peso" y "Total"');
  }
  const bcg = armarCaso8('BCG', 'Trampa de formato: división llamada Total ingresos con totales enteros', { BCG: { tamanoPor: 'ingresos', divisiones: ['Total ingresos', 'B', 'C', 'D'].map((nombre, i) => ({
    nombre, ingresos: String([500, 300, 150, 50][i]), utilidades: String([100, 30, 60, 10][i]), participacionRelativa: ['1.80', '0.40', '1.50', '0.30'][i], crecimiento: String([15, 12, 4, 2][i])
  })) } });
  esperar(bcg !== null, 'el caso de trampa de BCG (división Total ingresos) no llega al Exportador');
  if (bcg !== null) {
    exigir(bcg, 'Datos', rango('D', 2, 5), true, 'Participación relativa, con decimales');
    exigir(bcg, 'Datos', rango('B', 2, 5), false, 'Ingresos enteros');
    exigir(bcg, 'Datos', rango('E', 2, 5), false, 'Crecimiento entero');
    exigir(bcg, 'Resultados', ['B7', 'B8'], false, 'Total ingresos y Total utilidades enteros');
    exigir(bcg, 'Resultados', rango('C', 2, 5), false, '% de ingresos enteros');
  }
  informarLimitado(esperar, fallas);
});

prueba('X.74', 'Formato de decimales por columna (FE.16, anchos): el ancho sigue el texto que se ve (un entero de un grupo con formato cuenta con dos decimales), en los 28 casos y en un caso con un entero de nueve dígitos junto a un decimal', (esperar) => {
  esperar(errorCasos8 === null && errorCasosEstilos === null && errorEntorno3 === null, 'no se pudieron armar los casos: ' + errorCasos8 + ' ' + errorCasosEstilos + ' ' + errorEntorno3);
  if (errorCasos8 !== null || errorCasosEstilos !== null || errorEntorno3 !== null) return;
  // Ancho esperado de cada columna: texto visible más largo (sin las filas de título de PI) más 3, entre 10 y 46.
  const anchosDe = (filas, formateadas, filasTitulo) => {
    const columnas = filas.reduce((m, f) => Math.max(m, f.length), 0);
    return Array.from({ length: columnas }, (_, c) => {
      let mayor = 0;
      filas.forEach((fila, r) => { if (!filasTitulo.has(r + 1) && !sinNulos(fila[c])) mayor = Math.max(mayor, largoVisible(fila[c], formateadas.has(direccionDe(r + 1, c)))); });
      return Math.min(46, Math.max(10, mayor + 3));
    });
  };
  const fallas = [];
  casosInstantanea5().forEach((caso) => HOJAS_DE_ESTILO.forEach(([hoja, clave]) => {
    const filas = caso.hojas[clave];
    const donde = caso.matriz + ' / ' + caso.nombre + ', hoja ' + hoja;
    const titulos = new Set(caso.matriz === 'PI' ? bloquesDeLasFilas(filas).map((b) => b.filaTitulo) : []);
    const esperados = anchosDe(filas, formateadasPorTabla5(caso, hoja, clave), titulos);
    const mapa = caso.mapa === null || caso.mapa[hoja] === undefined ? undefined : caso.mapa[hoja].columnas;
    if (JSON.stringify(mapa) !== JSON.stringify(esperados)) fallas.push(donde + ': anchos del mapa, se esperaba ' + JSON.stringify(esperados) + ' y salió ' + JSON.stringify(mapa));
    const libro = JSON.stringify((caso.libro.Sheets[hoja]['!cols'] || []).map((k) => k.wch));
    if (libro !== JSON.stringify(esperados)) fallas.push(donde + ': !cols del libro, se esperaba ' + JSON.stringify(esperados) + ' y salió ' + libro);
  }));
  informarLimitado(esperar, fallas);
  // En los 28 casos ninguna columna se ensancha por el formato (sus encabezados ya son más largos); el caso construido de abajo sí la ensancha.
  // Caso construido: un entero de nueve dígitos junto a un decimal en la columna Ingresos de Datos de BCG: "123456789.00" mide 12 y la columna 15 (y no 12).
  const ancho = armarCaso8('BCG', 'Ancho: ingresos de nueve dígitos junto a un decimal', { BCG: { tamanoPor: 'ingresos', divisiones: [['A', '123456789'], ['B', '300.5'], ['C', '150'], ['D', '50']].map(([nombre, ingresos], i) => ({
    nombre, ingresos, utilidades: String([100, 30, 60, 10][i]), participacionRelativa: ['1.80', '0.40', '1.50', '0.30'][i], crecimiento: String([15, 12, 4, 2][i])
  })) } });
  esperar(ancho !== null, 'el caso de ingresos de nueve dígitos no llega al Exportador');
  if (ancho !== null) {
    const datos = ancho.mapa.Datos;
    esperar(ancho.hojas.entrada[1][1] === 123456789 && ancho.hojas.entrada[2][1] === 300.5, 'BCG / ancho: Datos B2 debía valer 123456789 y B3 300.5 y valen ' + JSON.stringify([ancho.hojas.entrada[1][1], ancho.hojas.entrada[2][1]]));
    esperar(datos.columnas[1] === 15, 'BCG / ancho, hoja Datos, columna B (Ingresos): el entero de nueve dígitos se ve "123456789.00" (12 caracteres), así que debía medir 15 y mide ' + datos.columnas[1]);
    esperar((ancho.libro.Sheets.Datos['!cols'] || [])[1] !== undefined && ancho.libro.Sheets.Datos['!cols'][1].wch === 15, 'BCG / ancho, hoja Datos: el !cols del libro debía traer 15 en la columna B');
    // Las columnas de enteros sin decimales no cambian: Utilidades (C) y Crecimiento (E) miden lo del texto más largo más 3, con mínimo 10 (los encabezados "Utilidades" y "Crecimiento del mercado (%)" ya fijan sus anchos).
    esperar(datos.columnas[2] === 13 && datos.columnas[4] === 30, 'BCG / ancho, hoja Datos: las columnas C y E (enteros sin decimales) debían medir 13 y 30 y miden ' + JSON.stringify([datos.columnas[2], datos.columnas[4]]));
  }
});

// Exporta PI por el camino real y devuelve el libro capturado y las filas de las dos hojas (para el barrido de X.75).
function exportarPI5(modificar) {
  const a = entorno3.app;
  const pi = instantaneaExportacion.piD4();
  modificar(pi);
  a.fijarEstado({ datos: { PI: pi } });
  const exportacion = a.evaluarExportacionPI(pi);
  if (exportacion.vacio) return null;
  const n = entorno3.capturas.length;
  a.Exportador.exportarXLSX('PI', pi, exportacion);
  if (entorno3.capturas.length !== n + 1) throw new Error('PI: el Exportador no llamó una vez a XLSX.writeFile');
  return { libro: entorno3.capturas[n].libro, hojas: a.hojasExportacion('PI', pi, exportacion) };
}
// Cuenta los grupos de una hoja: los que llevan formato (algún no entero) y los que no, y los enteros que llevan formato.
function contarGrupos5(filas, regiones, cuenta) {
  regiones.forEach((region) => {
    for (let c = 0; c < region.columnas; c++) {
      const numeros = region.filas.map((r) => (filas[r - 1] === undefined ? undefined : filas[r - 1][c])).filter((v) => typeof v === 'number' && Number.isFinite(v));
      if (numeros.length === 0) continue;
      if (numeros.some((v) => !Number.isInteger(v))) { cuenta.conFormato++; cuenta.enterosFormateados += numeros.filter((v) => Number.isInteger(v)).length; } else cuenta.sinFormato++;
    }
  });
}

prueba('X.75', 'Barrido de decimales por columna (FE.16, semilla 20261221): al menos 200 libros de las ocho y 60 de PI, con enteros solos, decimales mezclados y nombres iguales a etiquetas, cumplen la regla, los anchos y los valores por posición', (esperar) => {
  esperar(errorEntorno3 === null && errorCasos8 === null, 'no se pudo cargar el entorno: ' + errorEntorno3 + ' ' + errorCasos8);
  if (errorEntorno3 !== null || errorCasos8 !== null) return;
  const azar = generador3(20261221);
  const entero = (min, max) => min + Math.floor(azar() * (max - min + 1));
  const elegir = (lista) => lista[Math.floor(azar() * lista.length)];
  const nombres = ['Completo', 'Incompleto', 'Vacío', 'Inválido', 'Total', 'Peso', 'Total ingresos', 'Diagnóstico', 'Cuadrante', 'Corte Y', 'Posición', 'N.º', 'Estado', '1', '', 'A', 'Factor largo '.repeat(6)];
  const pesos = (n) => { const partes = Array(n).fill(1); for (let i = n; i < 20; i++) partes[entero(0, n - 1)]++; return partes.map((p) => p * 0.05); };
  const factores = (n, tipos) => pesos(n).map((peso, i) => ({ nombre: elegir(nombres), tipo: tipos[i % 2 === 0 || i < 2 ? i % 2 : entero(0, 1)], peso, clasificacion: entero(1, 4) }));
  const generar = {
    BCG: (solos) => ({ BCG: { tamanoPor: elegir(['ingresos', 'utilidades']), divisiones: Array.from({ length: entero(2, 5) }, () => ({
      nombre: elegir(nombres), ingresos: elegir(solos ? ['500', '300', '150', '50', '1000'] : ['500', '1234,56', '0.5', '75.333', '123456789']), utilidades: elegir(solos ? ['100', '30', '0', '-5'] : ['100', '45.5', '0,125', '-5']),
      participacionRelativa: elegir(solos ? ['1', '2', '3'] : ['1.80', '0.4', '2,5', '1']), crecimiento: elegir(solos ? ['15', '12', '0', '4'] : ['15', '-3.5', '0', '4.25'])
    })) } }),
    EFI: () => ({ EFI: { factores: factores(entero(4, 7), ['fortaleza', 'debilidad']) } }),
    EFE: () => ({ EFE: { factores: factores(entero(4, 7), ['oportunidad', 'amenaza']) } }),
    MPC: () => { const f = entero(2, 5); return { MPC: { factores: pesos(f).map((peso) => ({ nombre: elegir(nombres), peso })), empresas: Array.from({ length: entero(2, 4) }, () => ({ nombre: elegir(nombres), clasificaciones: Array.from({ length: f }, () => entero(1, 4)) })) } }; },
    PEYEA: (solos) => { const eje = (min, max) => Array.from({ length: entero(2, 5) }, () => ({ nombre: elegir(nombres), valor: solos ? String(entero(min, max)) : elegir([String(entero(min, max)), String(entero(min, max)) + '.5', String(entero(min, max))]) })); return { PEYEA: { FF: eje(1, 6), FI: eje(1, 6), VC: eje(-6, -1), EE: eje(-6, -1) } }; },
    MIE: () => ({ EFI: { factores: factores(entero(4, 6), ['fortaleza', 'debilidad']) }, EFE: { factores: factores(entero(4, 6), ['oportunidad', 'amenaza']) } }),
    AE: () => { const n = entero(3, 7); return { AE: { variables: Array.from({ length: n }, () => elegir(nombres)), matriz: Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? null : String(entero(0, 4))))), marcas: Array.from({ length: n }, () => elegir(['SI', 'NO', null])) } }; },
    RADAR: (solos) => ({ RADAR: { calificaciones: Array.from({ length: 56 }, () => elegir(solos ? [null, '0', '1', '2', '3', '4', '5'] : [null, '0', '1', '2', '3', '4', '5', '2.5', '4.5', 'abc'])) } })
  };
  const fallas = [];
  const cuenta = { conFormato: 0, sinFormato: 0, enterosFormateados: 0 };
  const porMatriz = {};
  MATRICES8.forEach((matriz) => {
    for (let i = 1; i <= 80; i++) {
      const caso = armarCaso8(matriz, 'variante ' + i, generar[matriz](azar() < 0.4));
      if (caso === null) continue;
      porMatriz[matriz] = (porMatriz[matriz] || 0) + 1;
      verificarLibro8(caso, matriz + ', variante ' + i, fallas);
      HOJAS_DE_ESTILO.forEach(([hoja, clave]) => contarGrupos5(caso.hojas[clave], regionesDe8(caso.diseno[hoja]), cuenta));
    }
  });
  // PI: valores enteros solos o decimales en importancias, duraciones, avances y escala, y objetivos con nombres iguales a etiquetas.
  const importancias = ['1', '2', '3', '4', '5', '2,5', '3.5', 'abc', ''];
  const duraciones = ['5', '10', '30', '12.5', '7.25', 'abc'];
  const avances = ['0', '10', '25.5', '50', '100', 'abc', ''];
  const escalas = [[9, 5, 3], [3, 2, 1], [9, 3, 1], [2.5, 1.5, 0.5], [1, 1, 1], [4, 2, 1]];
  let exportadasPI = 0;
  for (let i = 1; i <= 100; i++) {
    const salida = exportarPI5((pi) => {
      const solos = azar() < 0.4;
      pi.objetivos.forEach((o) => { if (azar() < 0.6) o.importancia = solos ? elegir(['1', '2', '3', '4', '5']) : elegir(importancias); if (azar() < 0.3) o.descripcion = elegir(nombres); });
      pi.iniciativas[0].actividades.forEach((act) => {
        if (azar() < 0.5) act.duracion = solos ? elegir(['5', '10', '30']) : elegir(duraciones);
        act.avances.forEach((av) => { if (azar() < 0.5) av.porcentaje = solos ? elegir(['0', '10', '50', '100']) : elegir(avances); });
      });
      if (azar() < 0.5) { const e = elegir(escalas); pi.escala = { fuerte: e[0], moderada: e[1], debil: e[2] }; }
    });
    if (salida === null) continue;
    exportadasPI++;
    const donde = 'PI, variante ' + i;
    HOJAS_DE_ESTILO.forEach(([hoja, clave]) => {
      const filas = salida.hojas[clave];
      const h = salida.libro.Sheets[hoja];
      const en = donde + ', hoja ' + hoja;
      const regiones = regionesDePI(filas);
      const formateadas = celdasConFormatoEsperadas(filas, regiones);
      contarGrupos5(filas, regiones, cuenta);
      const existentes = celdasExistentes(filas);
      if (Object.keys(h).filter((d) => d[0] !== '!').length !== existentes.length) fallas.push(en + ': debía tener ' + existentes.length + ' celdas y tiene ' + Object.keys(h).filter((d) => d[0] !== '!').length);
      existentes.forEach((c) => {
        const celda = h[c.direccion];
        if (celda === undefined) { fallas.push(en + ', celda ' + c.direccion + ': falta la celda'); return; }
        const tipo = typeof c.valor === 'number' ? 'n' : (typeof c.valor === 'boolean' ? 'b' : 's');
        if (celda.t !== tipo || celda.v !== c.valor) fallas.push(en + ', celda ' + c.direccion + ': se esperaba ' + JSON.stringify(c.valor) + ' (tipo ' + tipo + ') y salió ' + JSON.stringify(celda.v) + ' (tipo ' + celda.t + ')');
        if (celda.t === 's' && celda.v === '' && celda.s !== undefined) fallas.push(en + ', celda ' + c.direccion + ': es una celda de texto vacía con estilo');
        const esperado = formateadas.has(c.direccion) ? '0.00' : undefined;
        if (celda.z !== esperado) fallas.push(en + ', celda ' + c.direccion + ' (valor ' + JSON.stringify(c.valor) + '): se esperaba el formato ' + JSON.stringify(esperado) + ' y salió ' + JSON.stringify(celda.z));
      });
      const titulos = new Set(bloquesDeLasFilas(filas).map((b) => b.filaTitulo));
      const columnas = filas.reduce((m, f) => Math.max(m, f.length), 0);
      const esperados = Array.from({ length: columnas }, (_, c) => {
        let mayor = 0;
        filas.forEach((fila, r) => { if (!titulos.has(r + 1) && !sinNulos(fila[c])) mayor = Math.max(mayor, largoVisible(fila[c], formateadas.has(direccionDe(r + 1, c)))); });
        return Math.min(46, Math.max(10, mayor + 3));
      });
      const anchos = JSON.stringify((h['!cols'] || []).map((k) => k.wch));
      if (anchos !== JSON.stringify(esperados)) fallas.push(en + ', !cols: se esperaba ' + JSON.stringify(esperados) + ' y salió ' + anchos);
    });
  }
  informarLimitado(esperar, fallas);
  const exportadas8 = MATRICES8.reduce((suma, m) => suma + (porMatriz[m] || 0), 0);
  if (process.env.MTX_INFORME) console.log('X.75: ' + exportadas8 + ' libros de las ocho ' + JSON.stringify(porMatriz) + ', ' + exportadasPI + ' de PI, grupos con formato ' + cuenta.conFormato + ', sin formato ' + cuenta.sinFormato + ', enteros con formato ' + cuenta.enterosFormateados);
  esperar(exportadas8 >= 200, 'debían exportarse al menos 200 libros de las ocho y se exportaron ' + exportadas8 + ' (' + JSON.stringify(porMatriz) + ')');
  MATRICES8.forEach((m) => esperar((porMatriz[m] || 0) >= 10, m + ': debían exportarse al menos 10 variantes y se exportaron ' + (porMatriz[m] || 0)));
  esperar(exportadasPI >= 60, 'debían exportarse al menos 60 libros de PI y se exportaron ' + exportadasPI);
  esperar(cuenta.conFormato >= 1 && cuenta.sinFormato >= 1, 'el barrido debía traer grupos con formato y sin formato y trajo ' + cuenta.conFormato + ' y ' + cuenta.sinFormato);
  esperar(cuenta.enterosFormateados >= 1000, 'debían formatearse al menos 1000 celdas enteras y se formatearon ' + cuenta.enterosFormateados);
});

// ---------------------------------------------------------------------------
// Construction II del requisito transversal "formato de las exportaciones a Excel", commit 6: pruebas finales de los casos manuales CP-176 a
// CP-181 (X.76 y X.77, FE.17 de VUP.md). Los valores esperados se transcribieron a mano del texto de esos casos en VUP.md, no de index.html, de la
// instantánea ni de ESTILOS_EXPORTACION. El texto de los casos no nombra algunas celdas: la numeración N.º (1, 2, 3), los encabezados "Dato" y "Valor"
// de la Casa, los nombres "Actividad n: ..." de las hojas de actividades y de avances (salen del renglón 38 de CP-177) y los siete primeros renglones de
// "Seguimiento" (los acumulados salen de CP-167 y CP-170: 20, 20, 50; 30, 75, 100; y de la suma 60 y 130 de las pruebas). Esas celdas se escribieron aquí
// a mano y se dicen en el comentario de cada caso. Lo que depende de la pantalla (avisos que se muestran, la Vista protegida, la apariencia en Excel) no se
// comprueba en memoria: queda para la Transition. El Exportador no recibe la pantalla de origen, así que la parte de CP-176 sobre los tres archivos iguales
// (exportar desde la Casa, el Cronograma y el Seguimiento) no se prueba aquí.
// ---------------------------------------------------------------------------

const LETRAS6 = 'ABCDEFGHIJ';
// Compara una hoja con una tabla escrita a mano: filas[r][c] es el valor esperado (texto o número) o null/undefined si la celda no existe.
function compararHoja6(esperar, hoja, filas, ref, etiqueta) {
  esperar(hoja !== undefined, etiqueta + ': la hoja no existe');
  if (hoja === undefined) return;
  esperar(hoja['!ref'] === ref, etiqueta + ': el rango debía ser ' + ref + ' y es ' + hoja['!ref']);
  const esperadas = {};
  filas.forEach((fila, r) => (fila || []).forEach((valor, c) => {
    if (valor === null || valor === undefined) return;
    esperadas[LETRAS6[c] + (r + 1)] = valor;
  }));
  Object.keys(esperadas).forEach((direccion) => {
    const celda = hoja[direccion];
    if (celda === undefined) { esperar(false, etiqueta + ', celda ' + direccion + ': debía existir con el valor ' + JSON.stringify(esperadas[direccion]) + ' y no existe'); return; }
    const tipo = typeof esperadas[direccion] === 'number' ? 'n' : 's';
    esperar(celda.t === tipo, etiqueta + ', celda ' + direccion + ': debía ser de tipo ' + tipo + ' y es ' + celda.t);
    esperar(celda.v === esperadas[direccion], etiqueta + ', celda ' + direccion + ': debía valer ' + JSON.stringify(esperadas[direccion]) + ' y vale ' + JSON.stringify(celda.v));
  });
  Object.keys(hoja).filter((clave) => clave[0] !== '!').forEach((direccion) => {
    esperar(Object.prototype.hasOwnProperty.call(esperadas, direccion), etiqueta + ', celda ' + direccion + ' (valor ' + JSON.stringify(hoja[direccion].v) + '): no debía existir (el texto del caso la da en blanco o no la nombra)');
    esperar(!(hoja[direccion].t === 's' && hoja[direccion].v === ''), etiqueta + ', celda ' + direccion + ': es un texto en blanco y las celdas sin dato no deben existir');
    esperar(typeof hoja[direccion].z !== 'string' || hoja[direccion].z.indexOf('%') === -1, etiqueta + ', celda ' + direccion + ': lleva el formato de porcentaje "' + hoja[direccion].z + '" y no debía');
  });
}
const PI_C6 = instantaneaExportacion.piD4;

prueba('X.76', 'Los casos CP-176 a CP-179 contra el libro (FE.17): el caso completo de PI sale con el nombre, las dos hojas, los rangos, cada celda que describen CP-177 y CP-178 con su valor y su tipo, sin bloque de errores y con los tipos de CP-179', (esperar) => {
  const E = cargarExportadorPI();
  const r = libroDePI(E, PI_C6());
  // CP-176 (lo que se puede comprobar en memoria): nombre y orden de las hojas.
  esperar(r.nombre === 'Mtx-PI.xlsx', 'CP-176: el nombre del archivo debía ser Mtx-PI.xlsx y es ' + r.nombre);
  esperar(r.nombreEscrito === 'Mtx-PI.xlsx', 'CP-176: el libro debía escribirse con el nombre Mtx-PI.xlsx y se escribió como ' + r.nombreEscrito);
  exactoPI(esperar, r.libro.SheetNames, ['Datos', 'Resultados'], 'CP-176: las hojas debían ser Datos y Resultados, en ese orden');
  // Resumen de partes: el estado completo no trae ninguna parte con error y no está vacío.
  const exportacion = E.evaluarExportacionPI(PI_C6());
  esperar(exportacion.vacio === false && exportacion.partesConErrores.length === 0, 'CP-176: el estado completo no debía estar vacío ni traer partes con errores');
  // CP-177: la hoja Datos, de A1 a J45.
  const T = (...c) => c; // una fila
  const datos = [
    T('Objetivos'),
    T('N.º', 'Objetivo', 'Importancia', 'Definición', 'Medición', 'Responsable(s)'),
    T(1, 'Reducir tiempo de atención', 5),
    T(2, 'Ampliar cobertura', 3, 'Llegar a más clientes\nSin perder calidad', 'Número de sucursales'),
    T(3, 'Mejorar clima laboral', 2),
    [],
    T('Iniciativas'),
    T('N.º', 'Iniciativa', 'Por qué', 'Dónde', 'Cuándo', 'Quién', 'Cómo', 'Costo', 'Inicio del rango', 'Fin del rango'),
    T(1, 'Plan de expansión', null, null, null, null, null, null, '28/12/2026', '10/01/2027'),
    T(2, 'Portal autoservicio', null, null, null, null, null, null, '01/02/2027', '10/02/2027'),
    T(3, 'Capacitación', 'Para elevar el clima laboral', null, null, null, null, 'S/ 12000'),
    [],
    T('Valoraciones'),
    T('Objetivo', 'I1 Plan de expansión', 'I2 Portal autoservicio', 'I3 Capacitación'),
    T('O1 Reducir tiempo de atención', null, 'Fuerte', 'Débil'),
    T('O2 Ampliar cobertura', 'Fuerte', 'Débil'),
    T('O3 Mejorar clima laboral', null, null, 'Fuerte'),
    [],
    T('Escala'),
    T('Nivel', 'Valor'),
    T('Fuerte', 9),
    T('Moderada', 5),
    T('Débil', 3),
    [],
    T('Iniciativa elegida'),
    T('Iniciativa'),
    T('Iniciativa 1: Plan de expansión'),
    [],
    T('Actividades'),
    T('Iniciativa', 'N.º', 'Actividad', 'Responsable', 'Inicio', 'Duración (días)'),
    T(I1, 1, 'Diseño', 'Ana', '28/12/2026', 3),
    T(I1, 2, 'Desarrollo', 'Luis', '31/12/2026', 5),
    T(I1, 3, 'Pruebas', 'Rosa', '08/01/2027', 6),
    T(I2, 1, 'Otra', null, '01/02/2027', 2),
    [],
    T('Avances'),
    T('Iniciativa', 'Actividad', 'N.º', 'Fecha', 'Comentario', '% ejecutado'),
    T(I1, 'Actividad 1: Diseño', 1, '30/12/2026', 'Revisión', 20),
    T(I1, 'Actividad 1: Diseño', 2, '28/12/2026', 'Sin dato'),
    T(I1, 'Actividad 1: Diseño', 3, '29/12/2026', 'Entrega', 30),
    T(I1, 'Actividad 2: Desarrollo', 1, '01/01/2027', 'Primera entrega', 30),
    T(I1, 'Actividad 2: Desarrollo', 2, '02/01/2027', 'Segunda entrega', 45),
    T(I1, 'Actividad 2: Desarrollo', 3, '04/01/2027', 'Cierre', 25),
    T(I1, 'Actividad 3: Pruebas', 1, '09/01/2027', 'Primera', 60),
    T(I1, 'Actividad 3: Pruebas', 2, '12/01/2027', 'Segunda', 70)
  ];
  compararHoja6(esperar, r.libro.Sheets.Datos, datos, 'A1:J45', 'CP-177, hoja Datos');
  // CP-178: la hoja Resultados, de A1 a I47.
  const resultados = [
    T('Casa'),
    T('Dato', 'Valor'),
    T('Estado', 'Completa'),
    T('Total de importancias (E4)', 10),
    T('Suma de los puntajes ponderados (F108)', 11.4),
    [],
    T('Objetivos'),
    T('N.º', 'Objetivo', 'Importancia', 'Peso (%)'),
    T(1, 'Reducir tiempo de atención', 5, 50),
    T(2, 'Ampliar cobertura', 3, 30),
    T(3, 'Mejorar clima laboral', 2, 20),
    [],
    T('Iniciativas'),
    T('N.º', 'Iniciativa', 'Puntaje ponderado (fila 108)', 'Porcentaje (fila 109, %)', 'Valor máximo asignado (fila 110)', 'Suma bruta', 'Posición'),
    T(1, 'Plan de expansión', 2.7, 23.684211, 9, 27, 3),
    T(2, 'Portal autoservicio', 5.4, 47.368421, 9, 54, 1),
    T(3, 'Capacitación', 3.3, 28.947368, 9, 33, 2),
    [],
    T('Orden de prioridad'),
    T('Posición', 'N.º', 'Iniciativa', 'Porcentaje (%)'),
    T(1, 2, 'Portal autoservicio', 47.368421),
    T(2, 3, 'Capacitación', 28.947368),
    T(3, 1, 'Plan de expansión', 23.684211),
    [],
    T('Cronograma por iniciativa'),
    T('Iniciativa', 'Estado del rango', 'Duración (días)', 'Inicio más temprano', 'Fin más tardío'),
    T(I1, 'Válido', 14, '28/12/2026', '13/01/2027'),
    T(I2, 'Válido', 10, '01/02/2027', '02/02/2027'),
    T(I3, 'Sin rango'),
    [],
    T('Cronograma por actividad'),
    T('Iniciativa', 'Actividad', 'Estado', 'Fecha de fin'),
    T(I1, 'Actividad 1: Diseño', 'Completa', '30/12/2026'),
    T(I1, 'Actividad 2: Desarrollo', 'Completa', '04/01/2027'),
    T(I1, 'Actividad 3: Pruebas', 'Completa', '13/01/2027'),
    T(I2, 'Actividad 1: Otra', 'Completa', '02/02/2027'),
    [],
    T('Seguimiento'),
    T('Iniciativa', 'Actividad', 'Estado del seguimiento', 'N.º', 'Fecha', '% ejecutado', '% acumulado', '% restante', 'Avisos'),
    T(I1, 'Actividad 1: Diseño', 'Calculado', 1, '30/12/2026', 20, 20, 80),
    T(I1, 'Actividad 1: Diseño', 'Calculado', 2, '28/12/2026', null, 20, 80),
    T(I1, 'Actividad 1: Diseño', 'Calculado', 3, '29/12/2026', 30, 50, 50),
    T(I1, 'Actividad 2: Desarrollo', 'Calculado', 1, '01/01/2027', 30, 30, 70),
    T(I1, 'Actividad 2: Desarrollo', 'Calculado', 2, '02/01/2027', 45, 75, 25),
    T(I1, 'Actividad 2: Desarrollo', 'Calculado', 3, '04/01/2027', 25, 100, 0),
    T(I1, 'Actividad 3: Pruebas', 'Calculado', 1, '09/01/2027', 60, 60, 40),
    T(I1, 'Actividad 3: Pruebas', 'Calculado', 2, '12/01/2027', 70, 130, -30, 'El acumulado pasa de 100 %.')
  ];
  compararHoja6(esperar, r.libro.Sheets.Resultados, resultados, 'A1:I47', 'CP-178, hoja Resultados');
  // CP-178: no hay un bloque "Errores".
  ['Datos', 'Resultados'].forEach((hoja) => Object.keys(r.libro.Sheets[hoja]).filter((k) => k[0] !== '!').forEach((k) => esperar(r.libro.Sheets[hoja][k].v !== 'Errores', 'CP-178, hoja ' + hoja + ', celda ' + k + ': el caso completo no debía traer un bloque "Errores"')));
  // CP-179: tipos. Importancias C3:C5 (suma 10), fechas como texto dd/mm/aaaa, porcentajes en unidades de porcentaje, estados como texto.
  const D = r.libro.Sheets.Datos, R = r.libro.Sheets.Resultados;
  esperar(['C3', 'C4', 'C5'].every((d) => D[d].t === 'n') && D.C3.v + D.C4.v + D.C5.v === 10, 'CP-179: las importancias C3 a C5 debían ser números que suman 10');
  const fecha = /^\d\d\/\d\d\/\d{4}$/;
  [['Datos', D], ['Resultados', R]].forEach(([nombre, hoja]) => Object.keys(hoja).filter((k) => k[0] !== '!' && typeof hoja[k].v === 'string' && fecha.test(hoja[k].v)).forEach((k) => esperar(hoja[k].t === 's', 'CP-179, hoja ' + nombre + ', celda ' + k + ': la fecha debía ser texto y es de tipo ' + hoja[k].t)));
  esperar(D.I9.t === 's' && D.I9.v === '28/12/2026' && D.J9.t === 's' && D.J9.v === '10/01/2027', 'CP-179: las fechas I9 y J9 debían ser texto dd/mm/aaaa');
  esperar(R.D9.v === 50 && R.D15.v === 23.684211 && R.D16.v === 47.368421 && R.D17.v === 28.947368, 'CP-179: los porcentajes debían estar en unidades de porcentaje (50, 23.684211, 47.368421, 28.947368) y son ' + JSON.stringify([R.D9.v, R.D15.v, R.D16.v, R.D17.v]));
  esperar(R.H47.t === 'n' && R.H47.v === -30 && R.B5.t === 'n' && R.B5.v === 11.4, 'CP-179: H47 debía ser el número -30 y B5 el número 11.4');
  esperar(['B3', 'B27', 'B28', 'C33', 'C40'].every((d) => R[d].t === 's'), 'CP-179: los estados (Completa, Válido, Calculado) debían ser texto');
  const duraciones = ['F31', 'F32', 'F33', 'F34'].every((d) => D[d].t === 'n') && ['C27', 'C28'].every((d) => R[d].t === 'n') && ['G15', 'G16', 'G17'].every((d) => R[d].t === 'n');
  esperar(duraciones, 'CP-179: las duraciones y las posiciones debían ser números');
  // Las celdas sin dato no existen (nunca texto en blanco): lo comprueba compararHoja6 en las dos hojas; aquí un par de ejemplos nombrados por el texto.
  esperar(D.F39 === undefined && D.A15 !== undefined && D.B15 === undefined && R.I40 === undefined, 'CP-178 y CP-179: el % de la fila 39, B15 y los avisos sin texto debían estar ausentes');
});

prueba('X.77', 'Los casos CP-180 y CP-181 contra el libro (FE.17): importancia "abc", rango invertido y Casa incompleta, con el bloque "Errores", el estado de las partes y el texto del aviso', (esperar) => {
  const E = cargarExportadorPI();
  const T = (...c) => c;
  const celdaDe = (hoja, direccion) => hoja[direccion];
  // CP-180, pasos 1 y 2: importancia "abc" en el objetivo 2.
  let pi = PI_C6();
  pi.objetivos[1].importancia = 'abc';
  let r = libroDePI(E, pi);
  let exportacion = E.evaluarExportacionPI(pi);
  exactoPI(esperar, exportacion.partesConErrores, ['casa'], 'CP-180 paso 1: la parte con error debía ser la Casa');
  esperar(E.mensajeExportarConErroresPI(exportacion.partesConErrores) === 'El archivo se exportó, pero hay datos con errores en: Casa. La hoja Resultados muestra el estado de cada parte.', 'CP-180 paso 1: el aviso era otro: ' + E.mensajeExportarConErroresPI(exportacion.partesConErrores));
  const D1 = r.libro.Sheets.Datos, R1 = r.libro.Sheets.Resultados;
  esperar(D1.C4 !== undefined && D1.C4.t === 's' && D1.C4.v === 'abc', 'CP-180 paso 2, hoja Datos, celda C4: debía conservar abc como texto y trae ' + JSON.stringify(D1.C4));
  // La hoja Resultados: la Casa trae solo el estado Inválida, y al final el bloque Errores.
  const filas1 = r.resultados;
  exactoPI(esperar, filas1[0], ['Casa'], 'CP-180 paso 2: la primera fila de Resultados debía ser el título Casa');
  esperar(filas1[2] !== undefined && filas1[2][0] === 'Estado' && filas1[2][1] === 'Inválida', 'CP-180 paso 2: la fila 3 de Resultados debía decir Estado e Inválida y dice ' + JSON.stringify(filas1[2]));
  esperar(filas1[3] !== undefined && filas1[3].length === 0, 'CP-180 paso 2: la Casa debía traer solo el Estado (sin cifras ni tablas) y la fila 4 trae ' + JSON.stringify(filas1[3]));
  ['Total de importancias (E4)', 'Suma de los puntajes ponderados (F108)', 'Objetivos', 'Iniciativas', 'Orden de prioridad'].forEach((texto) => esperar(!filas1.some((f) => f[0] === texto), 'CP-180 paso 2: la Casa inválida no debía traer "' + texto + '"'));
  const ultima1 = filas1.length;
  exactoPI(esperar, [filas1[ultima1 - 3], filas1[ultima1 - 2], filas1[ultima1 - 1]], [['Errores'], ['Parte', 'Iniciativa', 'Error'], ['Casa', null, 'Objetivo 2: la importancia debe ser un número mayor o igual que 0.']], 'CP-180 paso 2: el bloque "Errores" debía cerrar la hoja con sus encabezados y la fila de la Casa (Iniciativa en blanco)');
  esperar(R1['B' + ultima1] === undefined, 'CP-180 paso 2: la celda Iniciativa de la fila de la Casa debía estar ausente, no en blanco');
  esperar(filas1.filter((f) => f[0] === 'Errores').length === 1, 'CP-180 paso 2: debía haber un solo bloque "Errores"');
  // CP-180, pasos 3 y 4: importancia 3 y Fecha Final 20/12/2026.
  pi = PI_C6();
  pi.objetivos[1].importancia = '3';
  pi.iniciativas[0].rango.final = '2026-12-20';
  r = libroDePI(E, pi);
  exportacion = E.evaluarExportacionPI(pi);
  exactoPI(esperar, exportacion.partesConErrores, ['cronograma'], 'CP-180 paso 3: la parte con error debía ser el Cronograma');
  esperar(E.mensajeExportarConErroresPI(exportacion.partesConErrores) === 'El archivo se exportó, pero hay datos con errores en: Cronograma. La hoja Resultados muestra el estado de cada parte.', 'CP-180 paso 3: el aviso era otro: ' + E.mensajeExportarConErroresPI(exportacion.partesConErrores));
  const filas3 = r.resultados;
  const inicio3 = filas3.findIndex((f) => f.length === 1 && f[0] === 'Cronograma por iniciativa');
  esperar(inicio3 >= 0, 'CP-180 paso 4: debía existir el bloque "Cronograma por iniciativa"');
  exactoPI(esperar, filas3[inicio3 + 2], [I1, 'Invertido', null, '28/12/2026', '13/01/2027'], 'CP-180 paso 4: la iniciativa 1 debía tener Estado del rango "Invertido" y la duración en blanco');
  const hoja3 = r.libro.Sheets.Resultados;
  esperar(hoja3['C' + (inicio3 + 3)] === undefined, 'CP-180 paso 4: la celda de la duración de la iniciativa 1 debía estar ausente, no en blanco');
  const ultima3 = filas3.length;
  exactoPI(esperar, [filas3[ultima3 - 3], filas3[ultima3 - 2], filas3[ultima3 - 1]], [['Errores'], ['Parte', 'Iniciativa', 'Error'], ['Cronograma', I1, 'La Fecha Inicial es Mayor que la Fecha Final']], 'CP-180 paso 4: el bloque "Errores" debía traer Cronograma, la iniciativa 1 y el mensaje del caso');
  esperar(filas3[2][0] === 'Estado' && filas3[2][1] === 'Completa', 'CP-180 paso 4: la Casa seguía completa');
  // CP-181: una Casa incompleta, con un solo objetivo "Reducir tiempo de atención" de importancia 5.
  pi = { objetivos: [{ descripcion: 'Reducir tiempo de atención', ficha: { definicion: '', medicion: '', responsables: '' }, importancia: '5' }], iniciativas: [], valoraciones: [], escala: { fuerte: 9, moderada: 5, debil: 3 }, iniciativaElegida: null };
  r = libroDePI(E, pi);
  exportacion = E.evaluarExportacionPI(pi);
  esperar(exportacion.vacio === false && exportacion.partesConErrores.length === 0, 'CP-181: con un objetivo el módulo no está vacío y no debía haber partes con errores (así no sale ningún aviso)');
  const resultados181 = [
    T('Casa'),
    T('Dato', 'Valor'),
    T('Estado', 'Vacía'),
    T('Falta completar', 'Iniciativas')
  ];
  compararHoja6(esperar, r.libro.Sheets.Resultados, resultados181, 'A1:B4', 'CP-181, hoja Resultados');
  const datos181 = [
    T('Objetivos'),
    T('N.º', 'Objetivo', 'Importancia', 'Definición', 'Medición', 'Responsable(s)'),
    T(1, 'Reducir tiempo de atención', 5),
    [],
    T('Escala'),
    T('Nivel', 'Valor'),
    T('Fuerte', 9),
    T('Moderada', 5),
    T('Débil', 3)
  ];
  compararHoja6(esperar, r.libro.Sheets.Datos, datos181, 'A1:F9', 'CP-181, hoja Datos');
  esperar(celdaDe(r.libro.Sheets.Resultados, 'A4') !== undefined, 'CP-181: la fila "Falta completar" debía existir');
});

prueba('X.78', 'Ancho de PI con un entero formateado (FE.16): con importancias de 14 dígitos en razón 5:3:2 y nombres cortos, la columna B de Resultados mide 21 porque el Total de importancias se ve "100000000000000.00", y no 19', (esperar) => {
  // Caso construido (VUP.md, commit 6, tarea 1c): el Total de importancias (entero) comparte grupo con la Suma de los puntajes ponderados (11.4, no entero),
  // así que el total lleva 0.00 y se ve con 18 caracteres. El texto más largo de las demás celdas de la columna B es el encabezado "Estado del rango"
  // (16 caracteres): sin tener en cuenta el formato, el total mediría 15 y la columna 19 (16 más 3); con el formato mide 18 más 3, es decir, 21.
  const E = cargarExportadorPI();
  const pi = instantaneaExportacion.piD4();
  pi.objetivos.forEach((objetivo, i) => { objetivo.descripcion = ['a', 'b', 'c'][i]; });
  pi.iniciativas.forEach((iniciativa, i) => {
    iniciativa.descripcion = ['x', 'y', 'z'][i];
    iniciativa.actividades.forEach((actividad, j) => { actividad.descripcion = ['D', 'E', 'F'][j]; });
  });
  pi.objetivos[0].importancia = '50000000000000';
  pi.objetivos[1].importancia = '30000000000000';
  pi.objetivos[2].importancia = '20000000000000';
  const r = libroDePI(E, pi);
  const hoja = r.libro.Sheets.Resultados;
  esperar(hoja.B3 !== undefined && hoja.B3.v === 'Completa', 'la Casa debía salir Completa');
  esperar(hoja.B4 !== undefined && hoja.B4.t === 'n' && hoja.B4.v === 100000000000000, 'Resultados B4 debía ser el número 100000000000000 y es ' + JSON.stringify(hoja.B4));
  esperar(hoja.B4 !== undefined && hoja.B4.z === '0.00', 'Resultados B4 (entero) debía llevar el formato 0.00 por compartir grupo con B5 y lleva ' + (hoja.B4 && hoja.B4.z));
  esperar(hoja.B5 !== undefined && hoja.B5.v === 11.4 && hoja.B5.z === '0.00', 'Resultados B5 debía valer 11.4 con el formato 0.00');
  const columnas = hoja['!cols'] || [];
  esperar(columnas[1] !== undefined && columnas[1].wch === 21, 'Resultados, columna B: el texto visible de B4 es "100000000000000.00" (18 caracteres), así que debía medir 21 y mide ' + (columnas[1] && columnas[1].wch));
  esperar(!(columnas[1] !== undefined && columnas[1].wch === 19), 'Resultados, columna B: no debía medir 19, que es lo que daría ignorar el formato (15 caracteres del entero y 16 del encabezado "Estado del rango", más 3)');
  // Las columnas que no dependen de un entero formateado quedan como siempre: A mide 41 ("Suma de los puntajes ponderados (F108)", 38 más 3).
  esperar(columnas[0] !== undefined && columnas[0].wch === 41, 'Resultados, columna A: debía medir 41 y mide ' + (columnas[0] && columnas[0].wch));
});

// Construction II, commit 7: la llamada sanearNoFinitos(entrada) de hojasExportacion. X.61 cubre el guardián con filas a mano y los desbordes que caen
// en la salida; ninguna prueba hacía llegar un número no finito a la ENTRADA (hoja Datos). En BCG, participacionRelativa es el único campo numérico
// por el que un texto de 401 dígitos pasa la evaluación (estado ok) y llega al Exportador como Infinity. Los valores esperados se escriben a mano.
// Dos niveles: las filas que devuelve hojasExportacion y el libro que escribe el Exportador por el camino real (con el estado y la evaluación reales).
prueba('X.79', 'Guardián de números no finitos en la entrada (FE.12): un BCG con participacionRelativa de 401 dígitos (estado ok) sale en Datos D2 como el texto "Infinity", sin números no finitos en las filas ni en el libro; 1e308 sigue siendo número; el caso normal sale igual', (esperar) => {
  esperar(errorEntorno3 === null, 'no se pudo cargar el entorno: ' + errorEntorno3);
  if (errorEntorno3 !== null) return;
  const bcg = (participacionA) => ({ tamanoPor: 'ingresos', divisiones: [
    { nombre: 'A', ingresos: '500', utilidades: '100', participacionRelativa: participacionA, crecimiento: '15' },
    { nombre: 'B', ingresos: '300', utilidades: '30', participacionRelativa: '0.40', crecimiento: '12' }
  ] });
  const fallas = [];
  const hay = (condicion, mensaje) => { if (!condicion) fallas.push(mensaje); };
  const noFinitosEn = (filas) => {
    const lista = [];
    filas.forEach((fila, i) => fila.forEach((x, j) => { if (typeof x === 'number' && !Number.isFinite(x)) lista.push('[' + i + '][' + j + '] = ' + String(x)); }));
    return lista;
  };
  const celdaDe = (libro, hoja, direccion) => (libro.Sheets[hoja] === undefined ? undefined : libro.Sheets[hoja][direccion]);
  const filasDe = (participacionA) => {
    const a = entorno3.app;
    a.fijarEstado({ datos: { BCG: bcg(participacionA) } });
    const evaluacion = a.evaluarMatriz('BCG');
    return evaluacion.estado === 'ok' ? { estado: 'ok', hojas: a.hojasExportacion('BCG', evaluacion.datos, evaluacion.resultado) } : { estado: evaluacion.estado, hojas: null };
  };

  // Caso A, el hueco: participacionRelativa de 401 dígitos en la división A.
  const A = exportarMatriz3('BCG', bcg(DIGITOS_401));
  hay(A.estado === 'ok', 'caso A: la evaluación debía dar el estado ok y dio ' + A.estado);
  const filasA = filasDe(DIGITOS_401);
  if (filasA.hojas !== null) {
    hay(noFinitosEn(filasA.hojas.entrada).length === 0, 'caso A, filas de hojasExportacion (entrada): no debía haber números no finitos y hay ' + noFinitosEn(filasA.hojas.entrada).join(', '));
    hay(noFinitosEn(filasA.hojas.salida).length === 0, 'caso A, filas de hojasExportacion (salida): no debía haber números no finitos y hay ' + noFinitosEn(filasA.hojas.salida).join(', '));
    hay(filasA.hojas.entrada[1] !== undefined && filasA.hojas.entrada[1][3] === 'Infinity', 'caso A, filas de hojasExportacion: la fila 1 columna 3 de la entrada (celda D2 de Datos) debía ser el texto "Infinity" y es ' + String(filasA.hojas.entrada[1] && filasA.hojas.entrada[1][3]) + ' (' + typeof (filasA.hojas.entrada[1] && filasA.hojas.entrada[1][3]) + ')');
  } else {
    hay(false, 'caso A: no se pudieron obtener las filas (estado ' + filasA.estado + ')');
  }
  if (A.libro !== null) {
    comprobarTexto3(fallas, 'caso A', A.libro, 'Datos', 'D2', 'Infinity');
    [['A2', 'A'], ['A3', 'B']].forEach(([d, texto]) => comprobarTexto3(fallas, 'caso A', A.libro, 'Datos', d, texto));
    [['B2', 500], ['C2', 100], ['E2', 15], ['B3', 300], ['C3', 30], ['D3', 0.4], ['E3', 12]].forEach(([d, n]) => comprobarNumero3(fallas, 'caso A', A.libro, 'Datos', d, n));
    comprobarTexto3(fallas, 'caso A', A.libro, 'Resultados', 'A2', 'A');
    comprobarTexto3(fallas, 'caso A', A.libro, 'Resultados', 'B2', 'Estrella');
    comprobarTexto3(fallas, 'caso A', A.libro, 'Resultados', 'A3', 'B');
    comprobarTexto3(fallas, 'caso A', A.libro, 'Resultados', 'B3', 'Interrogante');
    comprobarTexto3(fallas, 'caso A', A.libro, 'Resultados', 'A5', 'Total ingresos');
    comprobarNumero3(fallas, 'caso A', A.libro, 'Resultados', 'B5', 800);
    comprobarTexto3(fallas, 'caso A', A.libro, 'Resultados', 'A6', 'Total utilidades');
    comprobarNumero3(fallas, 'caso A', A.libro, 'Resultados', 'B6', 130);
    celdasMalas3(A.libro, 'caso A').forEach((f) => fallas.push(f));
    hay(A.intactos, 'caso A: el Exportador cambió los datos o el resultado');
  }

  // Caso B, control de finitos grandes: 1e308 (309 dígitos) es finito y se queda como número.
  const B = exportarMatriz3('BCG', bcg(DIGITOS_309));
  hay(B.estado === 'ok', 'caso B: la evaluación debía dar el estado ok y dio ' + B.estado + '; si no deja pasar 1e308, usar 1e300');
  if (B.libro !== null) {
    comprobarNumero3(fallas, 'caso B', B.libro, 'Datos', 'D2', 1e308);
    celdasMalas3(B.libro, 'caso B').forEach((f) => fallas.push(f));
    hay(B.intactos, 'caso B: el Exportador cambió los datos o el resultado');
  }

  // Caso C, control normal: 1.80. Su hoja Resultados debe ser idéntica a la del caso A (en los dos la división A supera 1 y se clasifica igual).
  const C = exportarMatriz3('BCG', bcg('1.80'));
  hay(C.estado === 'ok', 'caso C: la evaluación debía dar el estado ok y dio ' + C.estado);
  if (C.libro !== null) {
    comprobarNumero3(fallas, 'caso C', C.libro, 'Datos', 'D2', 1.8);
    celdasMalas3(C.libro, 'caso C').forEach((f) => fallas.push(f));
    hay(C.intactos, 'caso C: el Exportador cambió los datos o el resultado');
  }
  if (A.libro !== null && C.libro !== null) {
    ['Datos', 'Resultados'].forEach((hoja) => {
      const a = A.libro.Sheets[hoja], c = C.libro.Sheets[hoja];
      hay(a['!ref'] === 'A1:' + (hoja === 'Datos' ? 'E3' : 'D6') && c['!ref'] === a['!ref'], hoja + ': el rango debía ser ' + (hoja === 'Datos' ? 'A1:E3' : 'A1:D6') + ' en los casos A y C y es ' + a['!ref'] + ' y ' + c['!ref']);
    });
    const hojaA = A.libro.Sheets.Resultados, hojaC = C.libro.Sheets.Resultados;
    const direcciones = Object.keys(hojaA).concat(Object.keys(hojaC)).filter((d) => d[0] !== '!');
    new Set(direcciones).forEach((d) => {
      const a = hojaA[d], c = hojaC[d];
      if (a === undefined || c === undefined || a.t !== c.t || a.v !== c.v) fallas.push('hoja Resultados, celda ' + d + ': los casos A y C debían ser iguales y son ' + describirCelda3(a) + ' y ' + describirCelda3(c));
    });
  }
  informarLimitado(esperar, fallas);
});

// ---------------------------------------------------------------------------
// Módulo 5, Parte A, Motor de evaluación (Construction II, commit 1 de 13). Los valores esperados se transcriben a mano de las pruebas PA.3 a
// PA.21 de "Elaboration I del Módulo 5, Parte A" de VUP.md; no se derivan de la aplicación. Las cifras sin redondear se comparan con SIN_REDONDEAR
// (el ayudante igual compara números con 0.005 y aquí no sirve). Las pruebas con cifras corren dos veces: con los datos como número y como texto
// (con coma decimal). Solo se prueba lo que es del Motor: los rechazos al escribir, los avisos, las confirmaciones y los textos son de la Vista,
// del Validador y de la Persistencia.
const UMBRALES_PE = { rojo: 2.5, amarillo: 3, verde: 3.5 };
const cvPE = (texto) => (n) => (texto && typeof n === 'number' ? String(n).replace('.', ',') : n);
const copiaPE = (valor) => JSON.parse(JSON.stringify(valor));
const MODOS_PE = [false, true];
const nombreModoPE = (texto) => (texto ? 'texto' : 'número');

// Renglones de criterios o de factores: { id, descripcion, peso, clasificacion }; y de valores: { id, nombre, descripcion, calificacion }.
const filasPE = (pesos, clasificaciones, cv) => pesos.map((peso, k) => ({ id: k + 1, descripcion: 'Renglón ' + (k + 1), peso: cv(peso), clasificacion: cv(clasificaciones[k]) }));
const valoresPE = (calificaciones, cv) => calificaciones.map((c, k) => ({ id: k + 1, nombre: 'V' + (k + 1), descripcion: '', calificacion: cv(c) }));
const votosPE = (participantes, cv) => participantes.map((voto) => voto.map((v) => cv(v)));
const umbralesPE = (cv, rojo, amarillo, verde) => ({ rojo: cv(rojo), amarillo: cv(amarillo), verde: cv(verde) });
const bloquePE = (hoja, filas, extra) => Object.assign(
  hoja === 'valores' ? { lista: filas, votos: [] }
    : (hoja === 'mision' || hoja === 'vision') ? { texto: '', criterios: filas, umbrales: Object.assign({}, UMBRALES_PE), votos: [] }
      : { factores: filas, umbrales: Object.assign({}, UMBRALES_PE), votos: [] },
  extra || {}
);
const datosPE = (cambios) => Object.assign({
  mision: bloquePE('mision', []), vision: bloquePE('vision', []), valores: bloquePE('valores', []), efi: bloquePE('efi', []), efe: bloquePE('efe', [])
}, cambios || {});
const evalPE = (hoja, filas, extra) => MotorCalculo.calcularEvaluacion(hoja, datosPE({ [hoja]: bloquePE(hoja, filas, extra) }));
const campoClasificacionPE = (hoja) => (hoja === 'valores' ? 'calificacion' : 'clasificacion');

// esp: [estado, etiqueta, color, marcador], o null cuando la hoja no tiene semáforo (Valores); el resto de los campos se comprueba solo si está en esp.
const comprobarSemaforoPE = (esperar, s, esp, et) => {
  if (esp === null) { exactoPI(esperar, s, null, et); return; }
  exactoPI(esperar, s && s.estado, esp[0], et + ': estado');
  exactoPI(esperar, s && s.etiqueta, esp[1], et + ': etiqueta');
  exactoPI(esperar, s && s.color, esp[2], et + ': color');
  if (esp[3] === null) exactoPI(esperar, s && s.marcador, null, et + ': marcador');
  else cercaDe(esperar, s && s.marcador, esp[3], 0.000001, et + ': marcador'); // el marcador sale del total redondeado a 6 decimales (punto 33)
};
const comprobarEvalPE = (esperar, r, esp, et) => {
  if ('hoja' in esp) exactoPI(esperar, r.hoja, esp.hoja, et + ': hoja');
  if ('cuenta' in esp) exactoPI(esperar, r.cuenta, esp.cuenta, et + ': cuenta');
  if ('ponderados' in esp) listaCerca(esperar, r.filas.map((f) => f.ponderado), esp.ponderados, SIN_REDONDEAR, et + ': ponderados');
  if ('promedios' in esp) listaCerca(esperar, r.filas.map((f) => f.promedio), esp.promedios, SIN_REDONDEAR, et + ': promedios');
  if ('marcas' in esp) exactoPI(esperar, r.filas.map((f) => f.marca), esp.marcas, et + ': marcas');
  if ('tipos' in esp) exactoPI(esperar, r.filas.map((f) => f.tipo), esp.tipos, et + ': tipos');
  if ('simbolos' in esp) exactoPI(esperar, r.filas.map((f) => f.simbolo), esp.simbolos, et + ': símbolos');
  ['sumaPesos', 'total', 'promedioPonderado'].forEach((campo) => {
    if (!(campo in esp)) return;
    if (esp[campo] === null) exactoPI(esperar, r[campo], null, et + ': ' + campo);
    else cercaDe(esperar, r[campo], esp[campo], SIN_REDONDEAR, et + ': ' + campo);
  });
  if ('semaforo' in esp) comprobarSemaforoPE(esperar, r.semaforo, esp.semaforo, et + ': semáforo');
};
// Aplica "Usar promedios" a unos renglones: devuelve la evaluación antes, lo que devuelve usarPromedios, los renglones nuevos y la evaluación después.
const usarPE = (hoja, filas, extra) => {
  const campo = campoClasificacionPE(hoja);
  const antes = evalPE(hoja, filas, extra);
  const usar = MotorCalculo.usarPromedios(filas.map((f, k) => ({ clasificacion: f[campo], promedio: antes.filas[k].promedio })));
  const nuevas = filas.map((f, k) => Object.assign({}, f, { [campo]: usar.clasificaciones[k] }));
  return { antes, usar, nuevas, despues: evalPE(hoja, nuevas, extra) };
};
const aplicarPesosPE = (filas, pesos) => filas.map((f, k) => Object.assign({}, f, { peso: pesos[k] }));
const SEM_AMARILLO_PE = ['evaluado', 'fortalezasMenores', 'amarillo'];
const SEM_ROJO_MENOR_PE = ['evaluado', 'limitacionesMenores', 'rojo'];
const SEM_SIN_EVALUAR_PE = ['sinEvaluar', null, null, null];

prueba('PA.3', 'Misión y Visión, caso base: ponderados, suma, total, marcas, cuenta, semáforo e independencia entre hojas (Motor)', (esperar) => {
  MODOS_PE.forEach((texto) => {
    const cv = cvPE(texto);
    const base = (hoja) => evalPE(hoja, filasPE([0.4, 0.3, 0.2, 0.1], [4, 3, 2, 1], cv));
    ['mision', 'vision'].forEach((hoja) => {
      const et = hoja + ' ' + nombreModoPE(texto);
      const r = base(hoja);
      comprobarEvalPE(esperar, r, {
        hoja, cuenta: 4, ponderados: [1.6, 0.9, 0.4, 0.1], marcas: ['fortaleza', 'fortaleza', 'limitacion', 'limitacion'], promedios: [null, null, null, null],
        sumaPesos: 1, total: 3, promedioPonderado: 0, semaforo: SEM_AMARILLO_PE.concat([3])
      }, et);
      exactoPI(esperar, Object.keys(r), ['hoja', 'cuenta', 'filas', 'sumaPesos', 'total', 'promedioPonderado', 'semaforo'], et + ': campos del resultado');
      exactoPI(esperar, Object.keys(r.filas[0]), ['ponderado', 'marca', 'promedio'], et + ': campos de una fila');
      exactoPI(esperar, Object.keys(r.semaforo), ['estado', 'etiqueta', 'color', 'marcador'], et + ': campos del semáforo');
    });
    // Independencia: cambiar C1 de Misión a clasificación 2 (total 0.8 + 0.9 + 0.4 + 0.1) no cambia nada en Visión; al restaurar el 4 vuelve todo.
    const visionAntes = JSON.stringify(base('vision'));
    const datosCambio = datosPE({
      mision: bloquePE('mision', filasPE([0.4, 0.3, 0.2, 0.1], [2, 3, 2, 1], cv)),
      vision: bloquePE('vision', filasPE([0.4, 0.3, 0.2, 0.1], [4, 3, 2, 1], cv))
    });
    const m = MotorCalculo.calcularEvaluacion('mision', datosCambio);
    cercaDe(esperar, m.total, 2.2, SIN_REDONDEAR, 'Misión con C1 en 2: total ' + nombreModoPE(texto));
    exactoPI(esperar, JSON.stringify(MotorCalculo.calcularEvaluacion('vision', datosCambio)), visionAntes, 'Visión no cambia al cambiar Misión ' + nombreModoPE(texto));
    // Bordes de la marca: 2.5 y 4 son Fortaleza (rango de 2.5 a 4 inclusive), 2.4999 es Limitación.
    const bordes = evalPE('mision', filasPE([1, 1, 1], [2.5, 4, 2.4999], cv));
    exactoPI(esperar, bordes.filas.map((f) => f.marca), ['fortaleza', 'fortaleza', 'limitacion'], 'marcas en los bordes ' + nombreModoPE(texto));
  });
});

prueba('PA.4', 'Lista de criterios y "Cargar": cifras tras quitar, agregar un renglón vacío y cargar nueve criterios (Motor)', (esperar) => {
  MODOS_PE.forEach((texto) => {
    const cv = cvPE(texto), et = nombreModoPE(texto);
    // Tras "−": quedan C1 a C3 (suma 0.90, total 2.90, semáforo amarillo "con fortalezas menores").
    const tres = filasPE([0.4, 0.3, 0.2], [4, 3, 2], cv);
    comprobarEvalPE(esperar, evalPE('mision', tres), {
      cuenta: 3, sumaPesos: 0.9, total: 2.9, marcas: ['fortaleza', 'fortaleza', 'limitacion'], semaforo: SEM_AMARILLO_PE.concat([2.9])
    }, 'tres criterios ' + et);
    // "+": un renglón vacío al final no cambia ninguna cifra.
    const conVacio = tres.concat([{ id: 4, descripcion: '', peso: '', clasificacion: '' }]);
    comprobarEvalPE(esperar, evalPE('mision', conVacio), {
      cuenta: 4, sumaPesos: 0.9, total: 2.9, ponderados: [1.6, 0.9, 0.4, 0], marcas: ['fortaleza', 'fortaleza', 'limitacion', null], promedios: [null, null, null, null],
      semaforo: SEM_AMARILLO_PE.concat([2.9])
    }, 'con un renglón vacío ' + et);
    // "Cargar Misión": nueve criterios sin peso ni clasificación y sin participantes: suma 0, total 0 y "sin evaluar".
    const nueve = Array.from({ length: 9 }, (_, k) => ({ id: k + 1, descripcion: 'Criterio de ejemplo ' + (k + 1), peso: '', clasificacion: '' }));
    comprobarEvalPE(esperar, evalPE('mision', nueve), {
      cuenta: 9, sumaPesos: 0, total: 0, promedioPonderado: 0, marcas: nueve.map(() => null), semaforo: SEM_SIN_EVALUAR_PE
    }, 'nueve criterios cargados ' + et);
    exactoPI(esperar, evalPE('mision', nueve).semaforo, { estado: 'sinEvaluar', etiqueta: null, color: null, marcador: null }, 'nueve criterios cargados: semáforo ' + et);
    // Al escribir un peso en uno de los criterios cargados se calcula como en cualquier criterio.
    const conPeso = nueve.map((f, k) => (k === 0 ? Object.assign({}, f, { peso: cv(0.5) }) : f));
    const soloPeso = evalPE('mision', conPeso);
    comprobarEvalPE(esperar, soloPeso, { sumaPesos: 0.5, total: 0, semaforo: SEM_SIN_EVALUAR_PE }, 'solo un peso: sigue sin evaluar ' + et);
    const conAmbos = conPeso.map((f, k) => (k === 0 ? Object.assign({}, f, { clasificacion: cv(3) }) : f));
    comprobarEvalPE(esperar, evalPE('mision', conAmbos), { sumaPesos: 0.5, total: 1.5, semaforo: SEM_ROJO_MENOR_PE.concat([1.5]) }, 'peso y clasificación ' + et);
    // Independencia: Visión sigue con su estado aunque Misión se cargue.
    const datos = datosPE({ mision: bloquePE('mision', nueve), vision: bloquePE('vision', tres) });
    comprobarEvalPE(esperar, MotorCalculo.calcularEvaluacion('vision', datos), { cuenta: 3, total: 2.9 }, 'Visión no cambia al cargar Misión ' + et);
  });
});

prueba('PA.5', 'Prorratear: casos A a F, suma 0, peso en blanco, peso con texto y precedencia (Motor)', (esperar) => {
  MODOS_PE.forEach((texto) => {
    const cv = cvPE(texto), et = nombreModoPE(texto);
    // Caso A (en las cuatro hojas con pesos): pesos 2, 3 y 5 y clasificaciones 4, 3 y 2.
    ['mision', 'vision', 'efi', 'efe'].forEach((hoja) => {
      const filas = filasPE([2, 3, 5], [4, 3, 2], cv);
      comprobarEvalPE(esperar, evalPE(hoja, filas), { sumaPesos: 10, total: 27, semaforo: ['evaluado', 'fortalezasMayores', 'azul', 4] }, 'caso A antes, ' + hoja + ' ' + et);
      const p = MotorCalculo.prorratear(filas.map((f) => f.peso));
      exactoPI(esperar, p.estado, 'ok', 'caso A estado ' + hoja + ' ' + et);
      listaCerca(esperar, p.pesos, [0.2, 0.3, 0.5], SIN_REDONDEAR, 'caso A pesos ' + hoja + ' ' + et);
      exactoPI(esperar, p.indice, null, 'caso A índice ' + hoja + ' ' + et);
      const nuevas = aplicarPesosPE(filas, p.pesos);
      comprobarEvalPE(esperar, evalPE(hoja, nuevas), {
        sumaPesos: 1, ponderados: [0.8, 0.9, 1.0], total: 2.7, semaforo: SEM_AMARILLO_PE.concat([2.7])
      }, 'caso A después, ' + hoja + ' ' + et);
      const otra = MotorCalculo.prorratear(nuevas.map((f) => f.peso));
      listaCerca(esperar, otra.pesos, [0.2, 0.3, 0.5], SIN_REDONDEAR, 'caso A, segunda vez ' + hoja + ' ' + et);
    });
    // Caso B (caso límite b): pesos 0.2 y 0.2, clasificaciones 4 y 3.
    const b = filasPE([0.2, 0.2], [4, 3], cv);
    comprobarEvalPE(esperar, evalPE('mision', b), { sumaPesos: 0.4, total: 1.4, semaforo: SEM_ROJO_MENOR_PE.concat([1.4]) }, 'caso B antes ' + et);
    const pb = MotorCalculo.prorratear(b.map((f) => f.peso));
    listaCerca(esperar, pb.pesos, [0.5, 0.5], SIN_REDONDEAR, 'caso B pesos ' + et);
    comprobarEvalPE(esperar, evalPE('mision', aplicarPesosPE(b, pb.pesos)), { sumaPesos: 1, total: 3.5, semaforo: ['evaluado', 'fortalezasMayores', 'verde', 3.5] }, 'caso B después ' + et);
    // Caso C: ningún peso, o pesos 1 y -1 (suma exactamente 0).
    exactoPI(esperar, MotorCalculo.prorratear([]), { estado: 'sumaCero', pesos: null, indice: null }, 'caso C sin pesos ' + et);
    exactoPI(esperar, MotorCalculo.prorratear(['', '', null]), { estado: 'sumaCero', pesos: null, indice: null }, 'caso C pesos vacíos ' + et);
    exactoPI(esperar, MotorCalculo.prorratear([cv(1), cv(-1)]), { estado: 'sumaCero', pesos: null, indice: null }, 'caso C pesos 1 y -1 ' + et);
    // Caso D: pesos 1, vacío y 3: queda 0.25, vacío y 0.75 (el vacío sigue vacío, con el mismo valor que entró).
    const d = MotorCalculo.prorratear([cv(1), '', cv(3)]);
    exactoPI(esperar, d.estado, 'ok', 'caso D estado ' + et);
    cercaDe(esperar, d.pesos[0], 0.25, SIN_REDONDEAR, 'caso D peso 1 ' + et);
    exactoPI(esperar, d.pesos[1], '', 'caso D peso en blanco ' + et);
    cercaDe(esperar, d.pesos[2], 0.75, SIN_REDONDEAR, 'caso D peso 3 ' + et);
    exactoPI(esperar, MotorCalculo.prorratear([cv(1), null, cv(3)]).pesos[1], null, 'caso D el null sigue null ' + et);
    // Caso E: pesos 0.5, "abc" y 0.5: no se ejecuta nada y el renglón 2 (índice 1) no tiene peso numérico.
    exactoPI(esperar, MotorCalculo.prorratear([cv(0.5), 'abc', cv(0.5)]), { estado: 'pesoNoNumerico', pesos: null, indice: 1 }, 'caso E ' + et);
    // El peso con texto tiene precedencia sobre la suma 0 (criterio de esta fase).
    exactoPI(esperar, MotorCalculo.prorratear([cv(1), cv(-1), 'abc']), { estado: 'pesoNoNumerico', pesos: null, indice: 2 }, 'precedencia sobre la suma 0 ' + et);
    exactoPI(esperar, MotorCalculo.prorratear(['abc']), { estado: 'pesoNoNumerico', pesos: null, indice: 0 }, 'un solo peso con texto ' + et);
    exactoPI(esperar, MotorCalculo.prorratear([cv(1), 'x', 'y']).indice, 1, 'el índice es el del primer texto ' + et);
    // Caso F (EFI): pesos 20, 15, 25, 20 y 20 y clasificaciones 4, 3, 2, 1 y 4.
    const f = filasPE([20, 15, 25, 20, 20], [4, 3, 2, 1, 4], cv);
    comprobarEvalPE(esperar, evalPE('efi', f), { sumaPesos: 100, total: 275 }, 'caso F antes ' + et);
    const pf = MotorCalculo.prorratear(f.map((x) => x.peso));
    listaCerca(esperar, pf.pesos, [0.2, 0.15, 0.25, 0.2, 0.2], SIN_REDONDEAR, 'caso F pesos ' + et);
    comprobarEvalPE(esperar, evalPE('efi', aplicarPesosPE(f, pf.pesos)), { total: 2.75, semaforo: SEM_AMARILLO_PE.concat([2.75]) }, 'caso F después ' + et);
    // La suma es exactamente 0 solo si da 0 en doble precisión: 0.1 + 0.2 - 0.3 da 5.55e-17 y se divide tal cual (H11, sin reglas de más).
    exactoPI(esperar, MotorCalculo.prorratear([0.1, 0.2, -0.3]).estado, 'ok', 'suma que no es exactamente 0 ' + et);
    // Si pesos no es un arreglo se trata como vacío.
    exactoPI(esperar, MotorCalculo.prorratear(undefined), { estado: 'sumaCero', pesos: null, indice: null }, 'pesos que no es un arreglo ' + et);
    // Sin redondear (E11): el redondeo es solo de presentación y la Vista guarda los pesos tal cual los devuelve el Motor.
    const tercios = MotorCalculo.prorratear([cv(1), cv(1), cv(1)]);
    exactoPI(esperar, tercios.estado, 'ok', 'pesos 1, 1 y 1 estado ' + et);
    listaCerca(esperar, tercios.pesos, [1/3, 1/3, 1/3], SIN_REDONDEAR, 'pesos 1, 1 y 1 dan un tercio cada uno ' + et);
    cercaDe(esperar, tercios.pesos[0] + tercios.pesos[1] + tercios.pesos[2], 1, SIN_REDONDEAR, 'pesos 1, 1 y 1 suman 1 ' + et);
    const tercioYDos = MotorCalculo.prorratear([cv(1), cv(2)]);
    exactoPI(esperar, tercioYDos.estado, 'ok', 'pesos 1 y 2 estado ' + et);
    listaCerca(esperar, tercioYDos.pesos, [1/3, 2/3], SIN_REDONDEAR, 'pesos 1 y 2 dan un tercio y dos tercios ' + et);
  });
});

prueba('PA.6', 'Totales sin normalizar (casos a a d): peso con texto, pesos que no suman 1, peso negativo y sin descripción (Motor)', (esperar) => {
  MODOS_PE.forEach((texto) => {
    const cv = cvPE(texto), et = nombreModoPE(texto);
    ['mision', 'vision'].forEach((hoja) => {
      // Caso (a): C1 peso 0.5 y clasificación 4; C2 peso 0.5 y sin clasificación; C3 con el peso "abc" y clasificación 3.
      const a = evalPE(hoja, [
        { id: 1, descripcion: 'C1', peso: cv(0.5), clasificacion: cv(4) },
        { id: 2, descripcion: 'C2', peso: cv(0.5), clasificacion: '' },
        { id: 3, descripcion: 'C3', peso: 'abc', clasificacion: cv(3) }
      ]);
      comprobarEvalPE(esperar, a, {
        ponderados: [2, 0, null], sumaPesos: 1, total: 2, marcas: ['fortaleza', null, 'fortaleza'], semaforo: SEM_ROJO_MENOR_PE.concat([2])
      }, 'caso a, ' + hoja + ' ' + et);
      // Caso (b): pesos 0.2 y 0.2, clasificaciones 4 y 3 (los totales no se normalizan).
      comprobarEvalPE(esperar, evalPE(hoja, filasPE([0.2, 0.2], [4, 3], cv)), { sumaPesos: 0.4, total: 1.4, semaforo: SEM_ROJO_MENOR_PE.concat([1.4]) }, 'caso b, ' + hoja + ' ' + et);
      // Caso (c): pesos -0.5 y 1.5, clasificaciones 4 y 4: el peso negativo multiplica.
      comprobarEvalPE(esperar, evalPE(hoja, filasPE([-0.5, 1.5], [4, 4], cv)), {
        ponderados: [-2, 6], sumaPesos: 1, total: 4, semaforo: ['evaluado', 'fortalezasMayores', 'azul', 4]
      }, 'caso c, ' + hoja + ' ' + et);
      // Caso (d): un criterio con peso y clasificación pero sin descripción cuenta como cualquier otro.
      const d = evalPE(hoja, [
        { id: 1, descripcion: '', peso: cv(0.5), clasificacion: cv(4) },
        { id: 2, peso: cv(0.5), clasificacion: cv(2) }
      ]);
      comprobarEvalPE(esperar, d, { ponderados: [2, 1], sumaPesos: 1, total: 3 }, 'caso d, ' + hoja + ' ' + et);
    });
    // Un peso con texto con clasificación vacía también da null (el peso con texto va primero); el peso vacío con clasificación da 0.
    const e = evalPE('mision', [
      { id: 1, descripcion: '', peso: 'abc', clasificacion: '' },
      { id: 2, descripcion: '', peso: '', clasificacion: cv(3) },
      { id: 3, descripcion: '', peso: cv(0.5), clasificacion: 'abc' }
    ]);
    exactoPI(esperar, e.filas.map((f) => f.ponderado), [null, 0, 0], 'precedencia del ponderado ' + et);
    cercaDe(esperar, e.sumaPesos, 0.5, SIN_REDONDEAR, 'solo el peso numérico suma ' + et);
    cercaDe(esperar, e.total, 0, SIN_REDONDEAR, 'total con ponderados null y 0 ' + et);
  });
});

prueba('PA.7', 'Umbrales editables: umbrales propios, valores guardados no válidos, el 0, fuera de orden e independencia entre hojas (Motor)', (esperar) => {
  MODOS_PE.forEach((texto) => {
    const cv = cvPE(texto), et = nombreModoPE(texto);
    ['mision', 'vision', 'efi', 'efe'].forEach((hoja) => {
      const sem = (peso, umbrales) => evalPE(hoja, filasPE([peso], [1], cv), { umbrales }).semaforo;
      const x = hoja + ' ' + et;
      // Un criterio con peso 2.2 y clasificación 1 (total 2.20): con los umbrales por defecto el semáforo es rojo, "limitaciones menores".
      comprobarSemaforoPE(esperar, sem(2.2, umbralesPE(cv, 2.5, 3, 3.5)), SEM_ROJO_MENOR_PE.concat([2.2]), 'por defecto ' + x);
      // Con los umbrales 2, 3 y 4 el mismo total es amarillo y, con total 3.20, verde "fortalezas mayores".
      comprobarSemaforoPE(esperar, sem(2.2, umbralesPE(cv, 2, 3, 4)), SEM_AMARILLO_PE.concat([2.2]), 'umbrales 2, 3 y 4 ' + x);
      comprobarSemaforoPE(esperar, sem(3.2, umbralesPE(cv, 2, 3, 4)), ['evaluado', 'fortalezasMayores', 'verde', 3.2], 'umbrales 2, 3 y 4, total 3.2 ' + x);
      // Fuera de orden (3, 2 y 1) con total 2.5: se aplica la regla tal cual, rojo "limitaciones menores".
      comprobarSemaforoPE(esperar, sem(2.5, umbralesPE(cv, 3, 2, 1)), SEM_ROJO_MENOR_PE.concat([2.5]), 'fuera de orden ' + x);
      // Umbrales guardados no válidos ("-1", "abc" y vacío) se sustituyen cada uno por su valor por defecto (2.5, 3 y 3.5).
      const malos = { rojo: '-1', amarillo: 'abc', verde: '' };
      comprobarSemaforoPE(esperar, sem(2.5, malos), SEM_ROJO_MENOR_PE.concat([2.5]), 'no válidos, total 2.5 ' + x);
      comprobarSemaforoPE(esperar, sem(3, malos), SEM_AMARILLO_PE.concat([3]), 'no válidos, total 3 ' + x);
      comprobarSemaforoPE(esperar, sem(3.5, malos), ['evaluado', 'fortalezasMayores', 'verde', 3.5], 'no válidos, total 3.5 ' + x);
      comprobarSemaforoPE(esperar, sem(3.6, malos), ['evaluado', 'fortalezasMayores', 'azul', 3.6], 'no válidos, total 3.6 ' + x);
      // Cada umbral se valida por separado: solo el no válido se sustituye.
      comprobarSemaforoPE(esperar, sem(3.2, { rojo: 'abc', amarillo: cv(3), verde: cv(4) }), ['evaluado', 'fortalezasMayores', 'verde', 3.2], 'rojo no válido, los otros válidos ' + x);
      comprobarSemaforoPE(esperar, sem(2.2, { rojo: cv(2), amarillo: null, verde: cv(4) }), SEM_AMARILLO_PE.concat([2.2]), 'amarillo vacío se sustituye por 3 ' + x);
      // El 0 es válido: con rojo "0" y total 1 el tramo es "fortalezas menores" y amarillo; si se sustituyera por 2.5 sería rojo.
      comprobarSemaforoPE(esperar, sem(1, { rojo: '0', amarillo: cv(3), verde: cv(3.5) }), ['evaluado', 'fortalezasMenores', 'amarillo', 1], 'umbral "0" válido ' + x);
      comprobarSemaforoPE(esperar, sem(1, { rojo: 0, amarillo: cv(3), verde: cv(3.5) }), ['evaluado', 'fortalezasMenores', 'amarillo', 1], 'umbral 0 válido ' + x);
    });
    // El dato guardado se conserva: ningún cálculo cambia los umbrales no válidos.
    const datos = datosPE({ mision: bloquePE('mision', filasPE([2.5], [1], cv), { umbrales: { rojo: '-1', amarillo: 'abc', verde: '' } }) });
    const antes = JSON.stringify(datos);
    MotorCalculo.calcularEvaluacion('mision', datos);
    exactoPI(esperar, JSON.stringify(datos), antes, 'los umbrales guardados no se tocan ' + et);
    // Independencia: los umbrales de Misión no cambian el resultado de Visión, EFI ni EFE.
    const base = datosPE({ vision: bloquePE('vision', filasPE([0.5, 0.5], [4, 3], cv)), efi: bloquePE('efi', filasPE([1], [3], cv)), efe: bloquePE('efe', filasPE([1], [2], cv)) });
    const otras = (d) => ['vision', 'efi', 'efe'].map((h) => JSON.stringify(MotorCalculo.calcularEvaluacion(h, d)));
    const sinCambio = otras(base);
    const conCambio = Object.assign({}, base, { mision: bloquePE('mision', filasPE([1], [3], cv), { umbrales: umbralesPE(cv, 1, 2, 3) }) });
    exactoPI(esperar, otras(conCambio), sinCambio, 'los umbrales de Misión no cambian las otras hojas ' + et);
  });
  // calcularSemaforo directo: un umbrales null o que no es un objeto equivale a los tres por defecto; "tipo" no altera el resultado.
  const esperado = ['evaluado', 'fortalezasMenores', 'amarillo', 3];
  [null, undefined, 'abc', 7, []].forEach((u) => comprobarSemaforoPE(esperar, MotorCalculo.calcularSemaforo(3, u, 'mision'), esperado, 'umbrales ' + JSON.stringify(u)));
  ['mision', 'vision', 'efi', 'efe', 'otro', undefined].forEach((tipo) => comprobarSemaforoPE(esperar, MotorCalculo.calcularSemaforo(3, UMBRALES_PE, tipo), esperado, 'tipo ' + tipo));
});

prueba('PA.8', 'Semáforo: tabla de bordes y límites, punto flotante (E7), "sin evaluar" y peso 0 (Motor)', (esperar) => {
  // Tabla de la prueba: [total, etiqueta, color, marcador]. En Misión y en EFE la etiqueta es el mismo código; el texto lo pone la Vista.
  const tabla = [
    [1.25, 'limitacionesMayores', 'rojo', 1.25],
    [2.5, 'limitacionesMenores', 'rojo', 2.5],
    [3, 'fortalezasMenores', 'amarillo', 3],
    [3.5, 'fortalezasMayores', 'verde', 3.5],
    [4.2, 'fortalezasMayores', 'azul', 4],
    [0.5, 'limitacionesMayores', 'rojo', 1],
    [8, 'fortalezasMayores', 'azul', 4]
  ];
  MODOS_PE.forEach((texto) => {
    const cv = cvPE(texto), et = nombreModoPE(texto);
    ['mision', 'efe'].forEach((hoja) => {
      tabla.forEach(([total, etiqueta, color, marcador]) => {
        const r = evalPE(hoja, filasPE([total], [1], cv));
        cercaDe(esperar, r.total, total, SIN_REDONDEAR, hoja + ' total ' + total + ' ' + et);
        comprobarSemaforoPE(esperar, r.semaforo, ['evaluado', etiqueta, color, marcador], hoja + ' total ' + total + ' ' + et);
      });
    });
    // Punto flotante: pesos 0.2, 0.4 y 0.4 con clasificaciones 3, 3 y 3 dan 3.0000000000000004 sin redondear: amarillo y no verde.
    const pf = evalPE('mision', filasPE([0.2, 0.4, 0.4], [3, 3, 3], cv));
    comprobarEvalPE(esperar, pf, { total: 3, semaforo: SEM_AMARILLO_PE.concat([3]) }, 'punto flotante ' + et);
    exactoPI(esperar, pf.semaforo.marcador, 3, 'el marcador sale del total ya redondeado ' + et);
    // Segundo dato medido: pesos 0.3, 0.3 y 0.4 con clasificaciones 3, 4 y 1: total 2.50 y rojo, "limitaciones menores".
    comprobarEvalPE(esperar, evalPE('mision', filasPE([0.3, 0.3, 0.4], [3, 4, 1], cv)), { total: 2.5, semaforo: SEM_ROJO_MENOR_PE.concat([2.5]) }, 'segundo dato medido ' + et);
    // Sin evaluar: sin criterios, o con criterios con peso pero sin ninguna clasificación: total 0 y ni etiqueta, ni color, ni marcador.
    const sinEvaluar = { estado: 'sinEvaluar', etiqueta: null, color: null, marcador: null };
    const sinCriterios = evalPE('mision', []);
    comprobarEvalPE(esperar, sinCriterios, { cuenta: 0, total: 0, sumaPesos: 0, promedioPonderado: 0 }, 'sin criterios ' + et);
    exactoPI(esperar, sinCriterios.semaforo, sinEvaluar, 'sin criterios: semáforo ' + et);
    exactoPI(esperar, sinCriterios.filas, [], 'sin criterios: filas ' + et);
    const sinClasificacion = evalPE('mision', filasPE([0.5, 0.5], ['', ''], cv));
    comprobarEvalPE(esperar, sinClasificacion, { total: 0, sumaPesos: 1 }, 'peso sin clasificación ' + et);
    exactoPI(esperar, sinClasificacion.semaforo, sinEvaluar, 'peso sin clasificación: semáforo ' + et);
    // Una clasificación sin peso tampoco hace evaluable la hoja (cuenta para el semáforo solo con peso y clasificación numéricos).
    exactoPI(esperar, evalPE('mision', filasPE([''], [3], cv)).semaforo, sinEvaluar, 'clasificación sin peso ' + et);
    // Peso 0: sí es evaluable, total 0, rojo "limitaciones mayores" y marcador en 1.
    const peso0 = evalPE('mision', filasPE([0], [3], cv));
    comprobarEvalPE(esperar, peso0, { total: 0, semaforo: ['evaluado', 'limitacionesMayores', 'rojo', 1] }, 'peso 0 ' + et);
  });
  // calcularSemaforo con un total que no se puede leer: sin evaluar y las otras tres en null.
  const vacio = { estado: 'sinEvaluar', etiqueta: null, color: null, marcador: null };
  [null, undefined, '', '  ', 'abc', NaN, Infinity, -Infinity].forEach((t) => exactoPI(esperar, MotorCalculo.calcularSemaforo(t, UMBRALES_PE, 'mision'), vacio, 'total ' + String(t)));
  // Un total igual a cada umbral cae en el tramo de abajo; la mitad del umbral rojo también.
  const dir = (t) => MotorCalculo.calcularSemaforo(t, UMBRALES_PE, 'efi');
  exactoPI(esperar, [dir(1.25).etiqueta, dir(1.25001).etiqueta, dir(2.5).color, dir(2.50001).color, dir(3).color, dir(3.00001).color, dir(3.5).color, dir(3.50001).color],
    ['limitacionesMayores', 'limitacionesMenores', 'rojo', 'amarillo', 'amarillo', 'verde', 'verde', 'azul'], 'el total igual a un umbral cae abajo');
  // El total 3.0000000000000004 se lee como 3 y un texto con coma decimal también.
  comprobarSemaforoPE(esperar, dir(3.0000000000000004), SEM_AMARILLO_PE.concat([3]), 'total 3.0000000000000004');
  comprobarSemaforoPE(esperar, dir('3,2'), ['evaluado', 'fortalezasMayores', 'verde', 3.2], 'total "3,2"');
});

prueba('PA.9', 'Valores: símbolos desde la calificación (y no desde el promedio), cuenta, bordes y sin pesos ni semáforo (Motor)', (esperar) => {
  MODOS_PE.forEach((texto) => {
    const cv = cvPE(texto), et = nombreModoPE(texto);
    // V1 con 3, V2 con 5 y V3 con 2: K, JJ y L; el encabezado dice "Valores (3)".
    const r = evalPE('valores', valoresPE([3, 5, 2], cv));
    comprobarEvalPE(esperar, r, { hoja: 'valores', cuenta: 3, simbolos: ['K', 'JJ', 'L'], promedios: [null, null, null], sumaPesos: null, total: null, promedioPonderado: null, semaforo: null }, 'caso base ' + et);
    exactoPI(esperar, Object.keys(r), ['hoja', 'cuenta', 'filas', 'sumaPesos', 'total', 'promedioPonderado', 'semaforo'], 'campos del resultado ' + et);
    exactoPI(esperar, Object.keys(r.filas[0]), ['simbolo', 'promedio'], 'campos de una fila ' + et);
    // Calificaciones enteras 1, 2, 3, 4 y 5: L, L, K, J y JJ.
    exactoPI(esperar, evalPE('valores', valoresPE([1, 2, 3, 4, 5], cv)).filas.map((f) => f.simbolo), ['L', 'L', 'K', 'J', 'JJ'], 'calificaciones enteras ' + et);
    // Bordes: 2.5, 3.5 y 4.5 caen en el tramo de arriba; 2.4999, 3.4999 y 4.4999 en el de abajo.
    exactoPI(esperar, evalPE('valores', valoresPE([2.5, 3.5, 4.5], cv)).filas.map((f) => f.simbolo), ['K', 'J', 'JJ'], 'bordes de arriba ' + et);
    exactoPI(esperar, evalPE('valores', valoresPE([2.4999, 3.4999, 4.4999], cv)).filas.map((f) => f.simbolo), ['L', 'K', 'J'], 'bordes de abajo ' + et);
    // Sin calificación numérica el símbolo es null.
    exactoPI(esperar, evalPE('valores', valoresPE(['', 'abc', null], cv)).filas.map((f) => f.simbolo), [null, null, null], 'sin calificación numérica ' + et);
    // Calificaciones reales por votos: dos participantes votan V1 con 2 y 3, V2 con 3 y 4 y V3 con 4 y 5: promedios 2.50, 3.50 y 4.50.
    const lista = valoresPE([3, 5, 2], cv);
    const extra = { votos: votosPE([[2, 3, 4], [3, 4, 5]], cv) };
    const u = usarPE('valores', lista, extra);
    comprobarEvalPE(esperar, u.antes, { promedios: [2.5, 3.5, 4.5], simbolos: ['K', 'JJ', 'L'] }, 'antes de usar los promedios (la calificación elige el símbolo) ' + et);
    listaCerca(esperar, u.usar.clasificaciones, [2.5, 3.5, 4.5], SIN_REDONDEAR, 'usarPromedios en Valores ' + et);
    comprobarEvalPE(esperar, u.despues, { simbolos: ['K', 'J', 'JJ'] }, 'después de usar los promedios ' + et);
    // Cambiar nombres o descripciones no cambia ningún símbolo (PA.21 b); la lista de valores no necesita pesos.
    const conTextos = lista.map((v) => Object.assign({}, v, { nombre: 'Otro "nombre"', descripcion: 'Línea 1\nLínea 2' }));
    exactoPI(esperar, JSON.stringify(evalPE('valores', conTextos)), JSON.stringify(r), 'nombres y descripciones no cambian el resultado ' + et);
  });
});

prueba('PA.10', 'EFI: caso de referencia, caso límite (d), corte fijo en 2.5 y sin factores (Motor)', (esperar) => {
  MODOS_PE.forEach((texto) => {
    const cv = cvPE(texto), et = nombreModoPE(texto);
    const base = filasPE([0.2, 0.15, 0.25, 0.2, 0.2], [4, 3, 2, 1, 4], cv);
    const r = evalPE('efi', base);
    comprobarEvalPE(esperar, r, {
      hoja: 'efi', cuenta: 5, tipos: ['F', 'F', 'L', 'L', 'F'], ponderados: [0.8, 0.45, 0.5, 0.2, 0.8], sumaPesos: 1, total: 2.75, promedioPonderado: 0,
      semaforo: SEM_AMARILLO_PE.concat([2.75])
    }, 'caso de referencia ' + et);
    exactoPI(esperar, Object.keys(r.filas[0]), ['ponderado', 'tipo', 'promedio'], 'campos de una fila ' + et);
    // Caso límite (d): tres factores; el tercero con peso 0.2, clasificación 2 y dos participantes que votan 2 y 3; los demás sin votos.
    const filas = [
      { id: 1, descripcion: '', peso: cv(0.5), clasificacion: cv(4) },
      { id: 2, descripcion: '', peso: cv(0.5), clasificacion: '' },
      { id: 3, descripcion: '', peso: cv(0.2), clasificacion: cv(2) }
    ];
    const u = usarPE('efi', filas, { votos: votosPE([['', '', 2], ['', '', 3]], cv) });
    comprobarEvalPE(esperar, u.antes, { promedios: [null, null, 2.5], tipos: ['F', null, 'L'] }, 'antes de usar los promedios ' + et);
    exactoPI(esperar, u.usar.clasificaciones.length, 3, 'tres clasificaciones ' + et);
    exactoPI(esperar, u.usar.clasificaciones[0], filas[0].clasificacion, 'la del primero no cambia ' + et);
    exactoPI(esperar, u.usar.clasificaciones[1], '', 'la del segundo sigue vacía (E5) ' + et);
    cercaDe(esperar, u.usar.clasificaciones[2], 2.5, SIN_REDONDEAR, 'la del tercero pasa a 2.5 ' + et);
    comprobarEvalPE(esperar, u.despues, {
      ponderados: [2, 0, 0.5], tipos: ['F', null, 'F'], sumaPesos: 1.2, total: 2.5, promedioPonderado: 0.5, semaforo: SEM_ROJO_MENOR_PE.concat([2.5])
    }, 'después de usar los promedios ' + et);
    // Corte fijo en 2.5: 2.5 es F y 2.4999 es L en EFI, y 2.5 es O y 2.4999 es R en EFE.
    exactoPI(esperar, evalPE('efi', filasPE([1, 1], [2.5, 2.4999], cv)).filas.map((f) => f.tipo), ['F', 'L'], 'corte en EFI ' + et);
    exactoPI(esperar, evalPE('efe', filasPE([1, 1], [2.5, 2.4999], cv)).filas.map((f) => f.tipo), ['O', 'R'], 'corte en EFE ' + et);
    // El corte no depende de los umbrales: con el umbral rojo en 3.2 los tipos no cambian.
    exactoPI(esperar, evalPE('efi', base, { umbrales: umbralesPE(cv, 3.2, 3.5, 4) }).filas.map((f) => f.tipo), ['F', 'F', 'L', 'L', 'F'], 'umbral rojo 3.2 ' + et);
    // Sin factores: total 0 y "sin evaluar".
    const vacio = evalPE('efi', []);
    comprobarEvalPE(esperar, vacio, { cuenta: 0, total: 0, sumaPesos: 0, promedioPonderado: 0, semaforo: SEM_SIN_EVALUAR_PE }, 'sin factores ' + et);
  });
});

prueba('PA.11', 'EFE: caso de referencia e independencia de EFI (Motor)', (esperar) => {
  MODOS_PE.forEach((texto) => {
    const cv = cvPE(texto), et = nombreModoPE(texto);
    const r = evalPE('efe', filasPE([0.5, 0.3, 0.2], [2, 4, 1], cv));
    comprobarEvalPE(esperar, r, {
      hoja: 'efe', cuenta: 3, tipos: ['R', 'O', 'R'], ponderados: [1.0, 1.2, 0.2], sumaPesos: 1, total: 2.4, semaforo: SEM_ROJO_MENOR_PE.concat([2.4])
    }, 'caso de referencia ' + et);
    // EFE no comparte factores, umbrales ni votos con EFI: cambiar cifras, un umbral o votos en una hoja no cambia la otra.
    const efi = (clasificaciones, umbrales, votos) => bloquePE('efi', filasPE([0.2, 0.15, 0.25, 0.2, 0.2], clasificaciones, cv), { umbrales, votos });
    const efe = bloquePE('efe', filasPE([0.5, 0.3, 0.2], [2, 4, 1], cv), { votos: votosPE([[1, 2, 3]], cv) });
    const a = datosPE({ efi: efi([4, 3, 2, 1, 4], umbralesPE(cv, 2.5, 3, 3.5), []), efe });
    const b = datosPE({ efi: efi([1, 1, 1, 1, 1], umbralesPE(cv, 1, 2, 3), votosPE([[4, 4, 4, 4, 4]], cv)), efe });
    exactoPI(esperar, JSON.stringify(MotorCalculo.calcularEvaluacion('efe', a)), JSON.stringify(MotorCalculo.calcularEvaluacion('efe', b)), 'EFE no cambia al cambiar EFI ' + et);
    const c = datosPE({ efi: efi([4, 3, 2, 1, 4], umbralesPE(cv, 2.5, 3, 3.5), []), efe: bloquePE('efe', filasPE([0.5, 0.3, 0.2], [4, 4, 4], cv), { umbrales: umbralesPE(cv, 1, 2, 3) }) });
    exactoPI(esperar, JSON.stringify(MotorCalculo.calcularEvaluacion('efi', a)), JSON.stringify(MotorCalculo.calcularEvaluacion('efi', c)), 'EFI no cambia al cambiar EFE ' + et);
  });
});

prueba('PA.12', 'Lista de factores: cifras tras quitar y agregar un factor, cuentas independientes y votos que no reaparecen (Motor)', (esperar) => {
  MODOS_PE.forEach((texto) => {
    const cv = cvPE(texto), et = nombreModoPE(texto);
    const cinco = filasPE([0.2, 0.15, 0.25, 0.2, 0.2], [4, 3, 2, 1, 4], cv);
    const efe = bloquePE('efe', filasPE([0.5, 0.3, 0.2], [2, 4, 1], cv));
    // Se quita F5: quedan cuatro factores, suma 0.80 y total 1.95 (rojo, "limitaciones menores").
    const cuatro = cinco.slice(0, 4);
    const sinF5 = datosPE({ efi: bloquePE('efi', cuatro), efe });
    comprobarEvalPE(esperar, MotorCalculo.calcularEvaluacion('efi', sinF5), {
      cuenta: 4, ponderados: [0.8, 0.45, 0.5, 0.2], sumaPesos: 0.8, total: 1.95, semaforo: SEM_ROJO_MENOR_PE.concat([1.95])
    }, 'cuatro factores ' + et);
    comprobarEvalPE(esperar, MotorCalculo.calcularEvaluacion('efe', sinF5), { cuenta: 3, total: 2.4 }, 'EFE sigue con sus tres factores ' + et);
    // "+" en EFI: un factor vacío al final, la cuenta pasa a 5 y EFE no cambia.
    const conNuevo = cuatro.concat([{ id: 6, descripcion: '', peso: '', clasificacion: '' }]);
    const datosNuevo = datosPE({ efi: bloquePE('efi', conNuevo), efe });
    comprobarEvalPE(esperar, MotorCalculo.calcularEvaluacion('efi', datosNuevo), { cuenta: 5, sumaPesos: 0.8, total: 1.95, tipos: ['F', 'F', 'L', 'L', null] }, 'cinco factores con uno vacío ' + et);
    exactoPI(esperar, JSON.stringify(MotorCalculo.calcularEvaluacion('efe', datosNuevo)), JSON.stringify(MotorCalculo.calcularEvaluacion('efe', sinF5)), 'EFE no cambia ' + et);
    // Votos: los participantes ya no tienen la posición del factor quitado; el factor nuevo no tiene votos ni promedio.
    const r = evalPE('efi', conNuevo, { votos: votosPE([[4, 3, 2, 1, ''], [3, 3, 1, 1, '']], cv) });
    comprobarEvalPE(esperar, r, { promedios: [3.5, 3, 1.5, 1, null] }, 'el factor nuevo no tiene promedio ' + et);
    // Cuentas independientes: 50 factores en EFI no cambian la cuenta de EFE.
    const cincuenta = Array.from({ length: 50 }, (_, k) => ({ id: k + 1, descripcion: '', peso: '', clasificacion: '' }));
    const grande = datosPE({ efi: bloquePE('efi', cincuenta), efe });
    exactoPI(esperar, [MotorCalculo.calcularEvaluacion('efi', grande).cuenta, MotorCalculo.calcularEvaluacion('efe', grande).cuenta], [50, 3], 'cuentas independientes ' + et);
  });
});

prueba('PA.14', 'Votación en Misión: promedios, promedio ponderado, "Usar promedios" y caso límite (c) (Motor)', (esperar) => {
  MODOS_PE.forEach((texto) => {
    const cv = cvPE(texto), et = nombreModoPE(texto);
    // Tres participantes: C1 (4, 3, 4), C2 (3, 3, 2), C3 (2, 3, 3) y C4 (1, 1, 2); el primer valor es del participante 1.
    const filas = filasPE([0.4, 0.3, 0.2, 0.1], [4, 3, 2, 1], cv);
    const extra = { votos: votosPE([[4, 3, 2, 1], [3, 3, 3, 1], [4, 2, 3, 2]], cv) };
    const u = usarPE('mision', filas, extra);
    // Promedios 3.6667, 2.6667, 2.6667 y 1.3333; promedio ponderado 2.9333; la clasificación y el total (3.00) no cambian solos.
    comprobarEvalPE(esperar, u.antes, { promedios: [11/3, 8/3, 8/3, 4/3], promedioPonderado: 44/15, total: 3, semaforo: SEM_AMARILLO_PE.concat([3]) }, 'antes de usar los promedios ' + et);
    listaCerca(esperar, u.usar.clasificaciones, [11/3, 8/3, 8/3, 4/3], SIN_REDONDEAR, 'clasificaciones tras usar los promedios ' + et);
    // Con las clasificaciones nuevas: total 2.9333, amarillo, Fortaleza en C1, C2 y C3 y Limitación en C4.
    comprobarEvalPE(esperar, u.despues, {
      total: 44/15, promedioPonderado: 44/15, marcas: ['fortaleza', 'fortaleza', 'fortaleza', 'limitacion'], semaforo: SEM_AMARILLO_PE.concat([44/15])
    }, 'después de usar los promedios ' + et);
    // Caso límite (c): pesos 0.6 y 0.4; el criterio 1 con tres participantes con votos 4, vacío y 2; el criterio 2 sin votos.
    const c = filasPE([0.6, 0.4], [3, 2], cv);
    const uc = usarPE('mision', c, { votos: votosPE([[4, ''], ['', ''], [2, '']], cv) });
    comprobarEvalPE(esperar, uc.antes, { promedios: [3, null], promedioPonderado: 1.8 }, 'caso c, promedios ' + et);
    cercaDe(esperar, uc.usar.clasificaciones[0], 3, SIN_REDONDEAR, 'caso c, la clasificación del criterio 1 queda en 3 ' + et);
    exactoPI(esperar, uc.usar.clasificaciones[1], c[1].clasificacion, 'caso c, la del criterio 2 queda como estaba ' + et);
    // Un renglón con el peso vacío o de texto y con promedio aporta 0 al promedio ponderado (criterio de esta fase); solo suman los pesos numéricos.
    const sinPeso = [
      { id: 1, descripcion: '', peso: cv(0.6), clasificacion: cv(3) },
      { id: 2, descripcion: '', peso: '', clasificacion: cv(2) },
      { id: 3, descripcion: '', peso: 'abc', clasificacion: cv(2) }
    ];
    comprobarEvalPE(esperar, evalPE('mision', sinPeso, { votos: votosPE([[4, 4, 4], [2, 4, 4]], cv) }), { promedios: [3, 4, 4], promedioPonderado: 1.8, sumaPesos: 0.6 }, 'promedios en renglones sin peso numérico ' + et);
    // Independencia: los votos de Visión no cambian el resultado de Misión.
    const solo = datosPE({ mision: bloquePE('mision', filas, extra) });
    const conVision = datosPE({ mision: bloquePE('mision', filas, extra), vision: bloquePE('vision', filas, { votos: votosPE([[1, 1, 1, 1]], cv) }) });
    exactoPI(esperar, JSON.stringify(MotorCalculo.calcularEvaluacion('mision', conVision)), JSON.stringify(MotorCalculo.calcularEvaluacion('mision', solo)), 'Misión no cambia con los votos de Visión ' + et);
  });
});

prueba('PA.15', 'Participantes: cifras con dos participantes, un participante nuevo, votos borrados y sin criterios (Motor)', (esperar) => {
  MODOS_PE.forEach((texto) => {
    const cv = cvPE(texto), et = nombreModoPE(texto);
    const filas = filasPE([0.4, 0.3, 0.2, 0.1], [4, 3, 2, 1], cv);
    const P1 = [4, 3, 2, 1], P2 = [3, 3, 3, 1];
    // "Menos": quedan dos participantes; promedios 3.50, 3.00, 2.50 y 1.00 y promedio ponderado 2.90.
    const dos = evalPE('mision', filas, { votos: votosPE([P1, P2], cv) });
    comprobarEvalPE(esperar, dos, { promedios: [3.5, 3, 2.5, 1], promedioPonderado: 2.9 }, 'dos participantes ' + et);
    // "Más": un participante nuevo sin votos (posiciones vacías) no cambia nada; los votos quitados no reaparecen.
    const conNuevo = evalPE('mision', filas, { votos: votosPE([P1, P2, ['', '', '', '']], cv) });
    exactoPI(esperar, JSON.stringify(conNuevo), JSON.stringify(dos), 'participante nuevo sin votos ' + et);
    // "Borrar votos": votos vacíos con los participantes: promedios vacíos, promedio ponderado 0, clasificaciones y total (3.00) sin cambio.
    const borrados = evalPE('mision', filas, { votos: votosPE([['', '', '', ''], ['', '', '', '']], cv) });
    comprobarEvalPE(esperar, borrados, { promedios: [null, null, null, null], promedioPonderado: 0, total: 3, semaforo: SEM_AMARILLO_PE.concat([3]) }, 'votos borrados ' + et);
    // Sin criterios: con participantes guardados o sin ellos, el resultado es el de la lista vacía.
    comprobarEvalPE(esperar, evalPE('mision', [], { votos: [] }), { cuenta: 0, total: 0, promedioPonderado: 0, semaforo: SEM_SIN_EVALUAR_PE }, 'sin criterios ' + et);
    // Quitar el último criterio deja los participantes en 0 y un criterio nuevo no recibe votos.
    comprobarEvalPE(esperar, evalPE('mision', filasPE([1], [3], cv), { votos: [] }), { promedios: [null], promedioPonderado: 0 }, 'criterio nuevo sin votos ' + et);
    // Independencia: los votos de cada hoja son los de esa hoja y no los de otra.
    const d = datosPE({
      mision: bloquePE('mision', filas, { votos: votosPE([P1, P2], cv) }),
      vision: bloquePE('vision', filas, { votos: votosPE([[1, 1, 1, 1]], cv) }),
      efi: bloquePE('efi', filas, { votos: votosPE([[2, 2, 2, 2]], cv) })
    });
    exactoPI(esperar, MotorCalculo.calcularEvaluacion('mision', d).filas.map((f) => f.promedio), [3.5, 3, 2.5, 1], 'Misión usa solo sus votos ' + et);
    exactoPI(esperar, MotorCalculo.calcularEvaluacion('vision', d).filas.map((f) => f.promedio), [1, 1, 1, 1], 'Visión usa solo sus votos ' + et);
    exactoPI(esperar, MotorCalculo.calcularEvaluacion('efi', d).filas.map((f) => f.promedio), [2, 2, 2, 2], 'EFI usa solo sus votos ' + et);
    exactoPI(esperar, MotorCalculo.calcularEvaluacion('efe', d).filas.map((f) => f.promedio), [], 'EFE no tiene filas ' + et);
  });
});

prueba('PA.16', 'Votación en EFI y en Valores: promedios, promedio ponderado 2.525 sin redondear y "Usar promedios" (Motor)', (esperar) => {
  MODOS_PE.forEach((texto) => {
    const cv = cvPE(texto), et = nombreModoPE(texto);
    // EFI de PA.10 con dos participantes: P1 (4, 3, 2, 1, 4) y P2 (3, 3, 1, 1, 4), uno por factor en orden.
    const filas = filasPE([0.2, 0.15, 0.25, 0.2, 0.2], [4, 3, 2, 1, 4], cv);
    const extra = { votos: votosPE([[4, 3, 2, 1, 4], [3, 3, 1, 1, 4]], cv) };
    const u = usarPE('efi', filas, extra);
    comprobarEvalPE(esperar, u.antes, { promedios: [3.5, 3, 1.5, 1, 4], promedioPonderado: 2.525 }, 'EFI antes de usar los promedios ' + et);
    listaCerca(esperar, u.usar.clasificaciones, [3.5, 3, 1.5, 1, 4], SIN_REDONDEAR, 'EFI clasificaciones ' + et);
    comprobarEvalPE(esperar, u.despues, { tipos: ['F', 'F', 'L', 'L', 'F'], total: 2.525, semaforo: SEM_AMARILLO_PE.concat([2.525]) }, 'EFI después de usar los promedios ' + et);
    // EFE: "Usar promedios" funciona igual que en EFI.
    const ue = usarPE('efe', filas, extra);
    comprobarEvalPE(esperar, ue.despues, { tipos: ['O', 'O', 'R', 'R', 'O'], total: 2.525 }, 'EFE después de usar los promedios ' + et);
    // Valores con tres participantes: P1 (4, 1, 3), P2 (4, 2, 4) y P3 (5, 2, 3): promedios 4.3333, 1.6667 y 3.3333 y símbolos J, L y K.
    const v = usarPE('valores', valoresPE([3, 5, 2], cv), { votos: votosPE([[4, 1, 3], [4, 2, 4], [5, 2, 3]], cv) });
    comprobarEvalPE(esperar, v.antes, { promedios: [13/3, 5/3, 10/3], simbolos: ['K', 'JJ', 'L'] }, 'Valores antes ' + et);
    listaCerca(esperar, v.usar.clasificaciones, [13/3, 5/3, 10/3], SIN_REDONDEAR, 'Valores calificaciones ' + et);
    comprobarEvalPE(esperar, v.despues, { simbolos: ['J', 'L', 'K'] }, 'Valores después ' + et);
  });
});

prueba('PA.17', 'Usar promedios, reglas: el renglón sin votos conserva su valor, es idempotente y vale en las cinco hojas (Motor)', (esperar) => {
  MODOS_PE.forEach((texto) => {
    const cv = cvPE(texto), et = nombreModoPE(texto);
    // Tres renglones con clasificaciones 4, 3 y 2, y votos F1 (3, 3), F2 sin votos y F3 (1, 2): promedios 3.00, vacío y 1.50.
    const votos = votosPE([[3, '', 1], [3, '', 2]], cv);
    ['mision', 'vision', 'efi', 'efe', 'valores'].forEach((hoja) => {
      const x = hoja + ' ' + et;
      const filas = hoja === 'valores' ? valoresPE([4, 3, 2], cv) : filasPE([0.5, 0.3, 0.2], [4, 3, 2], cv);
      const u = usarPE(hoja, filas, { votos });
      comprobarEvalPE(esperar, u.antes, { promedios: [3, null, 1.5] }, 'promedios ' + x);
      const campo = campoClasificacionPE(hoja);
      cercaDe(esperar, u.usar.clasificaciones[0], 3, SIN_REDONDEAR, 'primer renglón ' + x);
      exactoPI(esperar, u.usar.clasificaciones[1], filas[1][campo], 'el renglón sin votos no se toca ' + x);
      cercaDe(esperar, u.usar.clasificaciones[2], 1.5, SIN_REDONDEAR, 'tercer renglón ' + x);
      if (hoja === 'efi') comprobarEvalPE(esperar, u.despues, { tipos: ['F', 'F', 'L'] }, 'tipos tras usar los promedios ' + x);
      if (hoja === 'efe') comprobarEvalPE(esperar, u.despues, { tipos: ['O', 'O', 'R'] }, 'tipos tras usar los promedios ' + x);
      if (hoja === 'valores') comprobarEvalPE(esperar, u.despues, { simbolos: ['K', 'K', 'L'] }, 'símbolos tras usar los promedios ' + x);
      // Otra vez: no cambia nada, porque cada promedio es exactamente igual a la clasificación actual.
      const otra = usarPE(hoja, u.nuevas, { votos });
      exactoPI(esperar, JSON.stringify(otra.usar.clasificaciones), JSON.stringify(u.usar.clasificaciones), 'aplicarlo otra vez ' + x);
      exactoPI(esperar, JSON.stringify(otra.despues), JSON.stringify(u.despues), 'resultado tras aplicarlo otra vez ' + x);
    });
    // La forma del resultado, con el ejemplo de la Construction I: aplicarlo sobre su propio resultado devuelve lo mismo.
    const filas = [{ clasificacion: 4, promedio: 3 }, { clasificacion: 3, promedio: null }, { clasificacion: 2, promedio: 1.5 }];
    const primera = MotorCalculo.usarPromedios(filas);
    exactoPI(esperar, primera, { clasificaciones: [3, 3, 1.5] }, 'forma del resultado');
    exactoPI(esperar, MotorCalculo.usarPromedios(primera.clasificaciones.map((c, k) => ({ clasificacion: c, promedio: filas[k].promedio }))), primera, 'idempotencia directa');
    exactoPI(esperar, MotorCalculo.usarPromedios(undefined), { clasificaciones: [] }, 'filas que no es un arreglo');
    exactoPI(esperar, MotorCalculo.usarPromedios([{ clasificacion: 'abc', promedio: null }, { clasificacion: '', promedio: 0 }]).clasificaciones, ['abc', 0], 'el promedio 0 es un promedio');
  });
});

prueba('PA.19', 'Independencia entre hojas: cambiar un renglón, un voto, un participante, un umbral o la lista de una hoja no cambia las otras cuatro (Motor)', (esperar) => {
  const HOJAS = ['mision', 'vision', 'valores', 'efi', 'efe'];
  const lista = (hoja) => (hoja === 'valores' ? 'lista' : (hoja === 'mision' || hoja === 'vision') ? 'criterios' : 'factores');
  MODOS_PE.forEach((texto) => {
    const cv = cvPE(texto), et = nombreModoPE(texto);
    const base = () => datosPE({
      mision: bloquePE('mision', filasPE([0.4, 0.3, 0.2, 0.1], [4, 3, 2, 1], cv), { votos: votosPE([[4, 3, 2, 1], [3, 3, 3, 1]], cv) }),
      vision: bloquePE('vision', filasPE([0.5, 0.5], [4, 3], cv), { votos: votosPE([[2, 4]], cv) }),
      valores: bloquePE('valores', valoresPE([3, 5, 2], cv), { votos: votosPE([[2, 3, 4], [3, 4, 5]], cv) }),
      efi: bloquePE('efi', filasPE([0.2, 0.15, 0.25, 0.2, 0.2], [4, 3, 2, 1, 4], cv), { votos: votosPE([[4, 3, 2, 1, 4], [3, 3, 1, 1, 4]], cv) }),
      efe: bloquePE('efe', filasPE([0.5, 0.3, 0.2], [2, 4, 1], cv), { votos: votosPE([[1, 2, 3]], cv) })
    });
    const todas = (d) => HOJAS.map((h) => JSON.stringify(MotorCalculo.calcularEvaluacion(h, d)));
    const antes = todas(base());
    const campo = (hoja) => campoClasificacionPE(hoja);
    const cambios = {
      'una clasificación o calificación': (d, h) => { d[h][lista(h)][0][campo(h)] = cv(1); },
      'un voto': (d, h) => { d[h].votos[0][0] = cv(2.5); },
      'un participante': (d, h) => { d[h].votos.push(d[h][lista(h)].map(() => cv(1))); },
      'todos los votos': (d, h) => { d[h].votos = []; },
      'un renglón nuevo': (d, h) => { d[h][lista(h)].push(h === 'valores' ? { id: 99, nombre: 'N', descripcion: '', calificacion: cv(4) } : { id: 99, descripcion: '', peso: cv(0.1), clasificacion: cv(4) }); }
    };
    cambios['los umbrales'] = (d, h) => { if (h !== 'valores') d[h].umbrales = umbralesPE(cv, 5, 6, 7); };
    Object.keys(cambios).forEach((nombre) => {
      HOJAS.forEach((hoja, i) => {
        const d = base();
        cambios[nombre](d, hoja);
        const despues = todas(d);
        HOJAS.forEach((otra, j) => {
          if (j !== i) exactoPI(esperar, despues[j], antes[j], 'cambiar ' + nombre + ' de ' + hoja + ' no cambia ' + otra + ' ' + et);
        });
        if (!(nombre === 'los umbrales' && hoja === 'valores')) esperar(despues[i] !== antes[i], 'cambiar ' + nombre + ' de ' + hoja + ' debía cambiar su propio resultado ' + et);
      });
    });
    // El cálculo no modifica el dato guardado.
    const d = base();
    const foto = JSON.stringify(d);
    HOJAS.forEach((h) => MotorCalculo.calcularEvaluacion(h, d));
    exactoPI(esperar, JSON.stringify(d), foto, 'el dato guardado no cambia ' + et);
  });
  // Una hoja que no es una de las cinco lanza un Error (criterio interno, no dato del usuario).
  [undefined, null, '', 'Mision', 'pi', 'otra', 5, ['mision']].forEach((hoja) => {
    let error = null;
    try { MotorCalculo.calcularEvaluacion(hoja, datosPE()); } catch (e) { error = e; }
    esperar(error !== null && error.name === 'Error' && typeof error.message === 'string' && error.message !== '', 'la hoja ' + JSON.stringify(hoja) + ' debía lanzar un Error');
  });
});

prueba('PA.20', 'Datos guardados inválidos: clasificación 7 y 0, voto fuera de rango, voto de texto, umbral "abc" y objetos parciales (Motor)', (esperar) => {
  MODOS_PE.forEach((texto) => {
    const cv = cvPE(texto), et = nombreModoPE(texto);
    // (i) peso 0.5 y clasificación 7: ponderado 3.50, sin marca; el dato se conserva y el resto de la hoja sigue calculando (vi).
    const datos = datosPE({ mision: bloquePE('mision', [
      { id: 1, descripcion: 'a', peso: cv(0.5), clasificacion: cv(7) },
      { id: 2, descripcion: 'b', peso: cv(0.5), clasificacion: cv(0) },
      { id: 3, descripcion: 'c', peso: cv(0.5), clasificacion: cv(4) }
    ]) });
    const foto = JSON.stringify(datos);
    const r = MotorCalculo.calcularEvaluacion('mision', datos);
    // (i) y (ii) clasificación 0: ponderado 0.00 y sin marca; (vi) el tercer criterio sigue calculando.
    comprobarEvalPE(esperar, r, { ponderados: [3.5, 0, 2], marcas: [null, null, 'fortaleza'], sumaPesos: 1.5, total: 5.5, semaforo: ['evaluado', 'fortalezasMayores', 'azul', 4] }, 'clasificaciones 7 y 0 ' + et);
    exactoPI(esperar, JSON.stringify(datos), foto, 'el dato guardado se conserva ' + et);
    // La clasificación 0 cuenta como numérica: un criterio solo con clasificación 0 es evaluable (total 0, rojo, "limitaciones mayores").
    comprobarEvalPE(esperar, evalPE('mision', filasPE([0.5], [0], cv)), { total: 0, semaforo: ['evaluado', 'limitacionesMayores', 'rojo', 1] }, 'clasificación 0 evaluable ' + et);
    // (iii) Un voto 9 cuenta en el promedio; (iv) un voto de texto cuenta como vacío (no como 0).
    const v = evalPE('mision', filasPE([0.5, 0.5], [3, 3], cv), { votos: votosPE([[9, 'abc'], [3, 'abc']], cv) });
    comprobarEvalPE(esperar, v, { promedios: [6, null], promedioPonderado: 3 }, 'voto 9 y voto de texto ' + et);
    comprobarEvalPE(esperar, evalPE('mision', filasPE([1], [3], cv), { votos: [['abc'], ['', null, undefined, true]] }), { promedios: [null] }, 'solo votos de texto ' + et);
    comprobarEvalPE(esperar, evalPE('mision', filasPE([1], [3], cv), { votos: votosPE([['abc'], [3]], cv) }), { promedios: [3] }, 'un voto de texto no cuenta como 0 ' + et);
    // (v) Un umbral guardado "abc" se trata como el valor por defecto que le corresponde, y el dato se conserva.
    [['rojo', 2.5], ['amarillo', 3], ['verde', 3.5]].forEach(([color, valor]) => {
      const umbrales = Object.assign(umbralesPE(cv, 2.5, 3, 3.5), { [color]: 'abc' });
      // Con un total pegado a cada umbral por defecto, el tramo es el del valor por defecto y no el de un valor sin sentido.
      const d = datosPE({ mision: bloquePE('mision', filasPE([valor], [1], cv), { umbrales }) });
      const copia = JSON.stringify(d);
      const sem = MotorCalculo.calcularEvaluacion('mision', d).semaforo;
      const esperado = { rojo: ['limitacionesMenores', 'rojo'], amarillo: ['fortalezasMenores', 'amarillo'], verde: ['fortalezasMayores', 'verde'] }[color];
      comprobarSemaforoPE(esperar, sem, ['evaluado', esperado[0], esperado[1], valor], 'umbral ' + color + ' "abc" ' + et);
      exactoPI(esperar, JSON.stringify(d), copia, 'el umbral guardado se conserva ' + color + ' ' + et);
    });
  });
  // H4: se toleran objetos parciales como vacío (hoja ausente, votos ausentes o con posiciones faltantes, datos que no es un objeto).
  ['mision', 'vision', 'efi', 'efe'].forEach((hoja) => {
    [undefined, null, 'texto', 7, [], {}, { [hoja]: null }, { [hoja]: 'x' }, { [hoja]: {} }].forEach((datos) => {
      const r = MotorCalculo.calcularEvaluacion(hoja, datos);
      comprobarEvalPE(esperar, r, { hoja, cuenta: 0, sumaPesos: 0, total: 0, promedioPonderado: 0, semaforo: SEM_SIN_EVALUAR_PE }, hoja + ' con ' + JSON.stringify(datos));
    });
  });
  [undefined, null, 'texto', {}, { valores: null }, { valores: {} }].forEach((datos) => {
    const r = MotorCalculo.calcularEvaluacion('valores', datos);
    exactoPI(esperar, r, { hoja: 'valores', cuenta: 0, filas: [], sumaPesos: null, total: null, promedioPonderado: null, semaforo: null }, 'valores con ' + JSON.stringify(datos));
  });
  const criterios = filasPE([0.5, 0.25, 0.25], [4, 3, 2], cvPE(false));
  [undefined, null, 'x', 7, {}].forEach((votos) => {
    comprobarEvalPE(esperar, evalPE('mision', criterios, { votos }), { promedios: [null, null, null], promedioPonderado: 0 }, 'votos ' + JSON.stringify(votos));
  });
  comprobarEvalPE(esperar, evalPE('mision', criterios, { votos: [[4], [3, 3], null, 'x', [], [undefined, undefined, 2]] }), { promedios: [3.5, 3, 2] }, 'votos con posiciones faltantes y participantes no válidos');
  comprobarEvalPE(esperar, evalPE('mision', [null, 7, 'x', { peso: 1, clasificacion: 3 }]), { cuenta: 4, ponderados: [0, 0, 0, 3], sumaPesos: 1, total: 3 }, 'renglones que no son objetos');
});

prueba('PA.21', 'Los textos de Misión y Visión y los nombres y descripciones no cambian total, marcas, semáforo ni símbolos (Motor)', (esperar) => {
  MODOS_PE.forEach((texto) => {
    const cv = cvPE(texto), et = nombreModoPE(texto);
    const construir = (textoMision, textoVision, descripcion, nombre) => datosPE({
      mision: bloquePE('mision', filasPE([0.4, 0.3, 0.2, 0.1], [4, 3, 2, 1], cv).map((f) => Object.assign({}, f, { descripcion })), { texto: textoMision }),
      vision: bloquePE('vision', filasPE([0.4, 0.3, 0.2, 0.1], [4, 3, 2, 1], cv).map((f) => Object.assign({}, f, { descripcion })), { texto: textoVision }),
      valores: bloquePE('valores', valoresPE([3, 5, 2], cv).map((v) => Object.assign({}, v, { nombre, descripcion })))
    });
    const todas = (d) => ['mision', 'vision', 'valores'].map((h) => JSON.stringify(MotorCalculo.calcularEvaluacion(h, d)));
    const vacios = todas(construir('', '', '', ''));
    const variantes = [
      construir('Formar profesionales competentes y comprometidos con su entorno.', 'Ser la institución de referencia de la región en 2030.', 'Texto', 'Respeto'),
      construir('Primera línea\nSegunda línea con "comillas" y d\'apóstrofe', 'Primera línea\nSegunda línea con "comillas" y d\'apóstrofe', 'Línea 1\nLínea 2 "comillas"', 'Nombre "con comillas"'),
      construir(undefined, null, undefined, undefined),
      construir('x'.repeat(5000), '   ', '   ', '   ')
    ];
    variantes.forEach((d, k) => exactoPI(esperar, todas(d), vacios, 'variante ' + k + ' de textos ' + et));
    // Las cifras del caso PA.3 siguen siendo las mismas con los textos escritos.
    const r = MotorCalculo.calcularEvaluacion('mision', variantes[0]);
    comprobarEvalPE(esperar, r, { total: 3, marcas: ['fortaleza', 'fortaleza', 'limitacion', 'limitacion'], semaforo: SEM_AMARILLO_PE.concat([3]) }, 'Misión con texto ' + et);
    comprobarEvalPE(esperar, MotorCalculo.calcularEvaluacion('vision', variantes[0]), { total: 3, semaforo: SEM_AMARILLO_PE.concat([3]) }, 'Visión con texto ' + et);
    comprobarEvalPE(esperar, MotorCalculo.calcularEvaluacion('valores', variantes[1]), { simbolos: ['K', 'JJ', 'L'] }, 'Valores con nombres y descripciones ' + et);
  });
});

prueba('X.80', 'Anclas de ladoDelCorte y de umbralPorDefecto', (esperar) => {
  const lado = [[2.5, 'alto'], [2.4999, 'bajo'], [0, 'bajo'], [7, 'alto'], ['2,5', 'alto'], ['2.5', 'alto'], [' 2,5 ', 'alto'], ['2,4999', 'bajo'], [4, 'alto'], [1, 'bajo'],
    [-1, 'bajo'], ['-3,5', 'bajo'], [2.5000001, 'alto'], [1e300, 'alto'], [-1e300, 'bajo'],
    ['', null], ['   ', null], [null, null], [undefined, null], ['abc', null], ['2,5x', null], [NaN, null], [Infinity, null], [-Infinity, null], [true, null], [{}, null], [[], null], [[2.5], null]];
  lado.forEach(([entrada, esperado]) => exactoPI(esperar, ladoDelCorte(entrada), esperado, 'ladoDelCorte(' + (typeof entrada === 'number' ? String(entrada) : JSON.stringify(entrada)) + ')'));
  exactoPI(esperar, [umbralPorDefecto('rojo'), umbralPorDefecto('amarillo'), umbralPorDefecto('verde')], [2.5, 3, 3.5], 'los tres colores');
  ['azul', '', null, undefined, 'Rojo', 'ROJO', ' rojo', 'constructor', 'toString', '__proto__', 7, {}, ['rojo']].forEach((color) => exactoPI(esperar, umbralPorDefecto(color), null, 'umbralPorDefecto(' + JSON.stringify(color) + ')'));
});

prueba('X.81', 'Pureza del Motor de evaluación: con entradas congeladas no lanza, no muta y devuelve lo mismo dos veces', (esperar) => {
  const congelar = (valor) => {
    if (valor !== null && typeof valor === 'object' && !Object.isFrozen(valor)) { Object.freeze(valor); Object.values(valor).forEach(congelar); }
    return valor;
  };
  const cv = cvPE(true);
  const datos = congelar(datosPE({
    mision: bloquePE('mision', filasPE([0.4, 0.3, 0.2, 0.1], [4, 3, 2, 1], cv), { votos: votosPE([[4, 3, 2, 1], [3, 3, 3, 1]], cv), texto: 'Misión' }),
    vision: bloquePE('vision', filasPE([0.5, 0.5], [4, 3], cvPE(false)), { votos: [[2, 4], ['', 'abc']] }),
    valores: bloquePE('valores', valoresPE([3, 5, 2], cvPE(false)), { votos: [[2, 3, 4], [3, 4, 5]] }),
    efi: bloquePE('efi', filasPE([0.2, 0.15, 0.25, 0.2, 0.2], [4, 3, 2, 1, 4], cvPE(false)), { umbrales: { rojo: 'abc', amarillo: -1, verde: '' } }),
    efe: bloquePE('efe', filasPE([0.5, 'abc', 0.2], [2, 4, ''], cvPE(false)))
  }));
  const fotoDatos = JSON.stringify(datos);
  ['mision', 'vision', 'valores', 'efi', 'efe'].forEach((hoja) => {
    const a = MotorCalculo.calcularEvaluacion(hoja, datos), b = MotorCalculo.calcularEvaluacion(hoja, datos);
    exactoPI(esperar, JSON.stringify(a), JSON.stringify(b), 'calcularEvaluacion(' + hoja + ') dos veces');
    esperar(a !== b && a.filas !== b.filas, 'calcularEvaluacion(' + hoja + ') debía devolver objetos nuevos');
    a.filas.push('mutación'); a.cuenta = -1;
    exactoPI(esperar, JSON.stringify(MotorCalculo.calcularEvaluacion(hoja, datos)), JSON.stringify(b), 'calcularEvaluacion(' + hoja + ') tras mutar el resultado');
  });
  exactoPI(esperar, JSON.stringify(datos), fotoDatos, 'los datos de entrada no cambiaron');
  const umbrales = congelar({ rojo: 2, amarillo: 'abc', verde: '' }), fotoUmbrales = JSON.stringify(umbrales);
  const s1 = MotorCalculo.calcularSemaforo(2.2, umbrales, 'mision'), s2 = MotorCalculo.calcularSemaforo(2.2, umbrales, 'mision');
  exactoPI(esperar, JSON.stringify(s1), JSON.stringify(s2), 'calcularSemaforo dos veces');
  exactoPI(esperar, JSON.stringify(umbrales), fotoUmbrales, 'calcularSemaforo no cambia los umbrales');
  const pesos = congelar([2, '', 'abc', 3]), fotoPesos = JSON.stringify(pesos);
  exactoPI(esperar, JSON.stringify(MotorCalculo.prorratear(pesos)), JSON.stringify(MotorCalculo.prorratear(pesos)), 'prorratear dos veces (peso con texto)');
  const buenos = congelar([2, '', 3]);
  const p1 = MotorCalculo.prorratear(buenos), p2 = MotorCalculo.prorratear(buenos);
  exactoPI(esperar, JSON.stringify(p1), JSON.stringify(p2), 'prorratear dos veces (ok)');
  esperar(p1.pesos !== buenos && p1.pesos !== p2.pesos, 'prorratear debía devolver un arreglo nuevo');
  exactoPI(esperar, JSON.stringify(pesos), fotoPesos, 'prorratear no cambia los pesos');
  const filas = congelar([{ clasificacion: 4, promedio: 3 }, { clasificacion: 3, promedio: null }]), fotoFilas = JSON.stringify(filas);
  const u1 = MotorCalculo.usarPromedios(filas), u2 = MotorCalculo.usarPromedios(filas);
  exactoPI(esperar, JSON.stringify(u1), JSON.stringify(u2), 'usarPromedios dos veces');
  esperar(u1.clasificaciones !== u2.clasificaciones, 'usarPromedios debía devolver un arreglo nuevo');
  exactoPI(esperar, JSON.stringify(filas), fotoFilas, 'usarPromedios no cambia las filas');
  exactoPI(esperar, [ladoDelCorte(2.5), ladoDelCorte(2.5), umbralPorDefecto('rojo'), umbralPorDefecto('rojo')], ['alto', 'alto', 2.5, 2.5], 'los ayudantes dos veces');
});

// ---------------------------------------------------------------------------
// Módulo 5, Parte A, Motor de diagnóstico (Construction II, commit 2 de 13): calcularVariables y calcularFLOR. Los valores esperados se
// transcriben a mano de las pruebas PA.10, PA.11, PA.13, PA.23 y PA.24 y del estado base de la Historia 3 de VUP.md; no se derivan de la
// aplicación. Las cuentas y los números de renglón se comparan con igualdad exacta. Las pruebas con cifras corren dos veces: con la
// clasificación como número y como texto con coma decimal (los identificadores son siempre números enteros). El descarte de marcas al quitar un
// elemento (quitarElemento) es del bloque 5: aquí solo se prueba lo que hace el Motor con las marcas que recibe.
const listaVariablesPE = (cuenta, factores) => ({ cuenta, factores });
const resumenPE = (fortalezas, limitaciones, oportunidades, riesgos) => ({ fortalezas, limitaciones, oportunidades, riesgos });
// Columna del FLOR esperada: variables como [numero, id, marcada].
const columnaPE = (cuenta, variables) => ({ cuenta, variables: variables.map(([numero, id, marcada]) => ({ numero, id, marcada })) });
// Estado base de la Historia 3: EFI con los factores de ids 5 a 9 y clasificaciones 4, 3, 2, 1 y 4; EFE con los de ids 10 a 12 y clasificaciones
// 2, 4 y 1; marcas del FLOR de OE1 (id 13), OE2 (14), OE3 (15) y OE4 (16); siguienteId 22.
const estadoFlorPE = (cv) => ({
  efi: bloquePE('efi', [
    { id: 5, descripcion: 'F1', peso: cv(0.2), clasificacion: cv(4) },
    { id: 6, descripcion: 'F2', peso: cv(0.15), clasificacion: cv(3) },
    { id: 7, descripcion: 'F3', peso: cv(0.25), clasificacion: cv(2) },
    { id: 8, descripcion: 'F4', peso: cv(0.2), clasificacion: cv(1) },
    { id: 9, descripcion: 'F5', peso: cv(0.2), clasificacion: cv(4) }
  ]),
  efe: bloquePE('efe', [
    { id: 10, descripcion: 'X1', peso: cv(0.5), clasificacion: cv(2) },
    { id: 11, descripcion: 'X2', peso: cv(0.3), clasificacion: cv(4) },
    { id: 12, descripcion: 'X3', peso: cv(0.2), clasificacion: cv(1) }
  ]),
  flor: { 13: [5, 8, 9, 10, 11], 14: [6, 11], 15: [], 16: [7] },
  siguienteId: 22
});
const florDePE = (estado, objetivo) => MotorCalculo.calcularFLOR(objetivo, estado.efi, estado.efe, estado.flor[objetivo]);
const todosLosIdPE = [5, 6, 7, 8, 9, 10, 11, 12];
const COLUMNAS_OE1_PE = {
  fortalezas: columnaPE(3, [[1, 5, true], [2, 6, false], [5, 9, true]]),
  limitaciones: columnaPE(2, [[3, 7, false], [4, 8, true]]),
  oportunidades: columnaPE(1, [[2, 11, true]]),
  riesgos: columnaPE(2, [[1, 10, true], [3, 12, false]])
};
const VARIABLES_BASE_PE = resumenPE(listaVariablesPE(3, [1, 2, 5]), listaVariablesPE(2, [3, 4]), listaVariablesPE(1, [2]), listaVariablesPE(2, [1, 3]));
const VARIABLES_VACIAS_PE = resumenPE(listaVariablesPE(0, []), listaVariablesPE(0, []), listaVariablesPE(0, []), listaVariablesPE(0, []));

prueba('PA.13', 'Resumen de variables: cuatro listas con corte fijo de 2.5, F3 que cambia de lista, umbral que no influye, F4 en 2.5 y factor sin clasificación (Motor)', (esperar) => {
  MODOS_PE.forEach((texto) => {
    const cv = cvPE(texto), et = nombreModoPE(texto);
    const pesosEfi = [0.2, 0.15, 0.25, 0.2, 0.2];
    const efi = (clasificaciones, extra) => bloquePE('efi', filasPE(pesosEfi, clasificaciones, cv), extra);
    const efe = bloquePE('efe', filasPE([0.5, 0.3, 0.2], [2, 4, 1], cv));
    const resumen = (hojaEfi) => MotorCalculo.calcularVariables(hojaEfi, efe);
    // El EFI de PA.10 y el EFE de PA.11.
    exactoPI(esperar, resumen(efi([4, 3, 2, 1, 4])), VARIABLES_BASE_PE, 'caso de referencia ' + et);
    // F3 pasa de 2 a 3: de limitaciones a fortalezas al instante; después se restaura el 2.
    exactoPI(esperar, resumen(efi([4, 3, 3, 1, 4])),
      resumenPE(listaVariablesPE(4, [1, 2, 3, 5]), listaVariablesPE(1, [4]), listaVariablesPE(1, [2]), listaVariablesPE(2, [1, 3])), 'F3 en 3 ' + et);
    exactoPI(esperar, resumen(efi([4, 3, 2, 1, 4])), VARIABLES_BASE_PE, 'F3 restaurada a 2 ' + et);
    // El corte es 2.5 y no depende de los umbrales: con el umbral rojo del EFI en 3.2 las listas no cambian.
    exactoPI(esperar, resumen(efi([4, 3, 2, 1, 4], { umbrales: umbralesPE(cv, 3.2, 3.5, 4) })), VARIABLES_BASE_PE, 'umbral rojo 3.2 ' + et);
    // Un factor con clasificación exactamente 2.5 va a fortalezas y deja de estar en limitaciones; 2.4999 sigue en limitaciones.
    exactoPI(esperar, resumen(efi([4, 3, 2, 2.5, 4])),
      resumenPE(listaVariablesPE(4, [1, 2, 4, 5]), listaVariablesPE(1, [3]), listaVariablesPE(1, [2]), listaVariablesPE(2, [1, 3])), 'F4 en 2.5 ' + et);
    exactoPI(esperar, resumen(efi([4, 3, 2, 2.4999, 4])), VARIABLES_BASE_PE, 'F4 en 2.4999 ' + et);
    // En el EFE el corte es el mismo: 2.5 es oportunidad y 2.4999 es riesgo.
    exactoPI(esperar, MotorCalculo.calcularVariables(efi([4, 3, 2, 1, 4]), bloquePE('efe', filasPE([0.5, 0.3, 0.2], [2.5, 2.4999, 1], cv))),
      resumenPE(listaVariablesPE(3, [1, 2, 5]), listaVariablesPE(2, [3, 4]), listaVariablesPE(1, [1]), listaVariablesPE(2, [2, 3])), 'corte en el EFE ' + et);
    // Un factor sin clasificación no aparece en ninguna lista, y los demás conservan su número.
    exactoPI(esperar, resumen(efi([4, 3, 2, '', 4])),
      resumenPE(listaVariablesPE(3, [1, 2, 5]), listaVariablesPE(1, [3]), listaVariablesPE(1, [2]), listaVariablesPE(2, [1, 3])), 'F4 sin clasificación ' + et);
    // Un EFI y un EFE vacíos: las cuatro listas en cuenta 0.
    exactoPI(esperar, MotorCalculo.calcularVariables(bloquePE('efi', []), bloquePE('efe', [])), VARIABLES_VACIAS_PE, 'EFI y EFE vacíos ' + et);
    // El EFI solo alimenta fortalezas y limitaciones, y el EFE solo oportunidades y riesgos.
    exactoPI(esperar, MotorCalculo.calcularVariables(efi([4, 3, 2, 1, 4]), bloquePE('efe', [])),
      resumenPE(listaVariablesPE(3, [1, 2, 5]), listaVariablesPE(2, [3, 4]), listaVariablesPE(0, []), listaVariablesPE(0, [])), 'EFE vacío ' + et);
    exactoPI(esperar, MotorCalculo.calcularVariables(bloquePE('efi', []), efe),
      resumenPE(listaVariablesPE(0, []), listaVariablesPE(0, []), listaVariablesPE(1, [2]), listaVariablesPE(2, [1, 3])), 'EFI vacío ' + et);
  });
});

prueba('PA.23', 'Análisis FLOR: cuatro columnas con cuentas, marcas por objetivo, independencia entre objetivos, "Todos" y "Ningunos" y sin variables (Motor)', (esperar) => {
  MODOS_PE.forEach((texto) => {
    const cv = cvPE(texto), et = nombreModoPE(texto);
    const estado = estadoFlorPE(cv);
    // OE1: columnas con 3, 2, 1 y 2 variables; marcadas F1, F4, F5, X1 y X2; cuenta de marcas 5.
    const oe1 = florDePE(estado, 13);
    exactoPI(esperar, oe1, { objetivo: 13, columnas: COLUMNAS_OE1_PE, cuentaMarcas: 5 }, 'OE1 ' + et);
    exactoPI(esperar, Object.keys(oe1), ['objetivo', 'columnas', 'cuentaMarcas'], 'campos del resultado ' + et);
    exactoPI(esperar, Object.keys(oe1.columnas), ['fortalezas', 'limitaciones', 'oportunidades', 'riesgos'], 'columnas ' + et);
    exactoPI(esperar, Object.keys(oe1.columnas.fortalezas.variables[0]), ['numero', 'id', 'marcada'], 'campos de una variable ' + et);
    // Independencia entre objetivos: OE2 tiene marcadas F2 y X2 (cuenta 2) y OE1 sigue en 5.
    const oe2 = florDePE(estado, 14);
    exactoPI(esperar, oe2, {
      objetivo: 14,
      columnas: {
        fortalezas: columnaPE(3, [[1, 5, false], [2, 6, true], [5, 9, false]]),
        limitaciones: columnaPE(2, [[3, 7, false], [4, 8, false]]),
        oportunidades: columnaPE(1, [[2, 11, true]]),
        riesgos: columnaPE(2, [[1, 10, false], [3, 12, false]])
      },
      cuentaMarcas: 2
    }, 'OE2 ' + et);
    exactoPI(esperar, florDePE(estado, 13).cuentaMarcas, 5, 'OE1 sigue en 5 tras calcular OE2 ' + et);
    // Se marca X3 en OE2: OE2 queda en 3 y OE1 sigue en 5.
    estado.flor[14] = [6, 11, 12];
    const oe2Mas = florDePE(estado, 14);
    exactoPI(esperar, oe2Mas.cuentaMarcas, 3, 'OE2 con X3 ' + et);
    exactoPI(esperar, oe2Mas.columnas.riesgos, columnaPE(2, [[1, 10, false], [3, 12, true]]), 'X3 marcada en riesgos ' + et);
    exactoPI(esperar, florDePE(estado, 13), { objetivo: 13, columnas: COLUMNAS_OE1_PE, cuentaMarcas: 5 }, 'OE1 sigue igual ' + et);
    // OE4 tiene marcada F3 (id 7), una limitación.
    exactoPI(esperar, florDePE(estado, 16).cuentaMarcas, 1, 'OE4 ' + et);
    exactoPI(esperar, florDePE(estado, 16).columnas.limitaciones, columnaPE(2, [[3, 7, true], [4, 8, false]]), 'OE4, limitaciones ' + et);
    // OE3 sin marcas: las cuatro columnas con sus cuentas y ninguna marcada.
    const oe3 = florDePE(estado, 15);
    exactoPI(esperar, [oe3.columnas.fortalezas.cuenta, oe3.columnas.limitaciones.cuenta, oe3.columnas.oportunidades.cuenta, oe3.columnas.riesgos.cuenta], [3, 2, 1, 2], 'cuentas de OE3 ' + et);
    exactoPI(esperar, oe3.cuentaMarcas, 0, 'OE3 sin marcas ' + et);
    // "Todos" en OE3 (solo el estado resultante): cruces con los 8 identificadores da 8 marcas y todas las variables marcadas.
    estado.flor[15] = todosLosIdPE.slice();
    const todos = florDePE(estado, 15);
    exactoPI(esperar, todos.cuentaMarcas, 8, 'OE3 con "Todos" ' + et);
    exactoPI(esperar, Object.values(todos.columnas).every((c) => c.variables.every((v) => v.marcada === true)), true, 'todas las variables marcadas ' + et);
    exactoPI(esperar, florDePE(estado, 13), { objetivo: 13, columnas: COLUMNAS_OE1_PE, cuentaMarcas: 5 }, 'OE1 no cambia con "Todos" en OE3 ' + et);
    // "Ningunos" en OE3: cruces vacío da 0.
    estado.flor[15] = [];
    exactoPI(esperar, florDePE(estado, 15).cuentaMarcas, 0, 'OE3 con "Ningunos" ' + et);
    exactoPI(esperar, florDePE(estado, 13).cuentaMarcas, 5, 'OE1 no cambia con "Ningunos" en OE3 ' + et);
    // Sin variables: con el EFI y el EFE vacíos las cuatro columnas quedan en cero y la cuenta de marcas en 0, aunque haya marcas guardadas.
    const vacias = MotorCalculo.calcularFLOR(13, bloquePE('efi', []), bloquePE('efe', []), [5, 8, 9, 10, 11]);
    exactoPI(esperar, vacias, {
      objetivo: 13,
      columnas: { fortalezas: columnaPE(0, []), limitaciones: columnaPE(0, []), oportunidades: columnaPE(0, []), riesgos: columnaPE(0, []) },
      cuentaMarcas: 0
    }, 'EFI y EFE vacíos ' + et);
  });
});

prueba('PA.24', 'El FLOR frente a cambios del EFI y del EFE: variable que cambia de lista, pierde la clasificación, se quita o está en 2.5 (Motor)', (esperar) => {
  MODOS_PE.forEach((texto) => {
    const cv = cvPE(texto), et = nombreModoPE(texto);
    const base = () => estadoFlorPE(cv);
    // Caso 1: la clasificación de F4 pasa de 1 a 3. Fortalezas (4): 1, 2, 4 y 5; limitaciones (1): 3. La marca sobre F4 se ve en fortalezas y OE1 sigue en 5.
    const c1 = base();
    c1.efi.factores[3].clasificacion = cv(3);
    exactoPI(esperar, MotorCalculo.calcularVariables(c1.efi, c1.efe).fortalezas, listaVariablesPE(4, [1, 2, 4, 5]), 'caso 1, fortalezas del resumen ' + et);
    exactoPI(esperar, MotorCalculo.calcularVariables(c1.efi, c1.efe).limitaciones, listaVariablesPE(1, [3]), 'caso 1, limitaciones del resumen ' + et);
    exactoPI(esperar, florDePE(c1, 13), {
      objetivo: 13,
      columnas: {
        fortalezas: columnaPE(4, [[1, 5, true], [2, 6, false], [4, 8, true], [5, 9, true]]),
        limitaciones: columnaPE(1, [[3, 7, false]]),
        oportunidades: COLUMNAS_OE1_PE.oportunidades,
        riesgos: COLUMNAS_OE1_PE.riesgos
      },
      cuentaMarcas: 5
    }, 'caso 1, OE1 ' + et);
    // Caso 2: se borra la clasificación de F5. Fortalezas (2): 1 y 2; F5 no aparece en ninguna columna y OE1 cuenta 4 (la marca de F5 está oculta).
    const c2 = base();
    c2.efi.factores[4].clasificacion = '';
    const oculta = florDePE(c2, 13);
    exactoPI(esperar, oculta.columnas, {
      fortalezas: columnaPE(2, [[1, 5, true], [2, 6, false]]),
      limitaciones: COLUMNAS_OE1_PE.limitaciones,
      oportunidades: COLUMNAS_OE1_PE.oportunidades,
      riesgos: COLUMNAS_OE1_PE.riesgos
    }, 'caso 2, columnas ' + et);
    exactoPI(esperar, oculta.cuentaMarcas, 4, 'caso 2, OE1 en 4 ' + et);
    exactoPI(esperar, JSON.stringify(oculta).includes('"id":9'), false, 'caso 2, F5 no aparece ' + et);
    exactoPI(esperar, c2.flor[13], [5, 8, 9, 10, 11], 'caso 2, la marca de F5 sigue guardada ' + et);
    // Al volver a escribir la clasificación 4, F5 reaparece en fortalezas con su marca y OE1 vuelve a 5.
    c2.efi.factores[4].clasificacion = cv(4);
    exactoPI(esperar, florDePE(c2, 13), { objetivo: 13, columnas: COLUMNAS_OE1_PE, cuentaMarcas: 5 }, 'caso 2, F5 reaparece ' + et);
    // Caso 3: F5 se quita de la hoja y su marca (9) sigue en cruces, donde ya no existe el factor. Fortalezas (2) y OE1 en 4.
    const c3 = base();
    c3.efi.factores.pop();
    const sinF5 = florDePE(c3, 13);
    exactoPI(esperar, sinF5.columnas.fortalezas, columnaPE(2, [[1, 5, true], [2, 6, false]]), 'caso 3, fortalezas ' + et);
    exactoPI(esperar, sinF5.cuentaMarcas, 4, 'caso 3, OE1 en 4 ' + et);
    // Un factor nuevo con id 22 y clasificación 4 aparece sin marca (fortalezas 1, 2 y el nuevo 5) y OE1 sigue en 4.
    c3.efi.factores.push({ id: c3.siguienteId, descripcion: 'F6', peso: '', clasificacion: cv(4) });
    const conNuevo = florDePE(c3, 13);
    exactoPI(esperar, conNuevo.columnas.fortalezas, columnaPE(3, [[1, 5, true], [2, 6, false], [5, 22, false]]), 'caso 3, factor nuevo sin marca ' + et);
    exactoPI(esperar, conNuevo.cuentaMarcas, 4, 'caso 3, OE1 sigue en 4 ' + et);
    exactoPI(esperar, MotorCalculo.calcularVariables(c3.efi, c3.efe).fortalezas, listaVariablesPE(3, [1, 2, 5]), 'caso 3, fortalezas del resumen ' + et);
    // Caso 4: se quita X3. Riesgos (1): X1; OE1 sigue en 5 (X3 no estaba marcada).
    const c4 = base();
    c4.efe.factores.pop();
    const sinX3 = florDePE(c4, 13);
    exactoPI(esperar, sinX3.columnas.riesgos, columnaPE(1, [[1, 10, true]]), 'caso 4, riesgos ' + et);
    exactoPI(esperar, sinX3.cuentaMarcas, 5, 'caso 4, OE1 en 5 ' + et);
    exactoPI(esperar, MotorCalculo.calcularVariables(c4.efi, c4.efe).riesgos, listaVariablesPE(1, [1]), 'caso 4, riesgos del resumen ' + et);
    // Caso 5: F4 en exactamente 2.5 va a fortalezas, y cambiar el umbral rojo del EFI no cambia las columnas.
    const c5 = base();
    c5.efi.factores[3].clasificacion = cv(2.5);
    const en25 = florDePE(c5, 13);
    exactoPI(esperar, en25.columnas.fortalezas, columnaPE(4, [[1, 5, true], [2, 6, false], [4, 8, true], [5, 9, true]]), 'caso 5, F4 en fortalezas ' + et);
    exactoPI(esperar, en25.columnas.limitaciones, columnaPE(1, [[3, 7, false]]), 'caso 5, limitaciones ' + et);
    c5.efi.umbrales = umbralesPE(cv, 3.2, 3.4, 3.8);
    c5.efe.umbrales = umbralesPE(cv, 1, 2, 3);
    exactoPI(esperar, florDePE(c5, 13), en25, 'caso 5, los umbrales no cambian las columnas ' + et);
    // Caso 6: cambiar la descripción de F3 no cambia ninguna marca ni columna.
    const c6 = base();
    c6.efi.factores[2].descripcion = 'Otra descripción';
    exactoPI(esperar, florDePE(c6, 13), { objetivo: 13, columnas: COLUMNAS_OE1_PE, cuentaMarcas: 5 }, 'caso 6 ' + et);
    exactoPI(esperar, c6.flor, { 13: [5, 8, 9, 10, 11], 14: [6, 11], 15: [], 16: [7] }, 'caso 6, las marcas guardadas no cambian ' + et);
    // Una marca que apunta a un elemento que no existe se ignora sin error (PA.35 i): el factor 99 no existe y OE1 sigue en 5.
    const huerfana = MotorCalculo.calcularFLOR(13, base().efi, base().efe, [5, 8, 9, 10, 11, 99]);
    exactoPI(esperar, huerfana, { objetivo: 13, columnas: COLUMNAS_OE1_PE, cuentaMarcas: 5 }, 'marca de un factor que no existe ' + et);
  });
});

prueba('X.82', 'Pureza y objetos parciales de calcularVariables y calcularFLOR: entradas congeladas, hojas sin factores, renglones raros, ids y cruces inválidos', (esperar) => {
  const congelar = (valor) => {
    if (valor !== null && typeof valor === 'object' && !Object.isFrozen(valor)) { Object.freeze(valor); Object.values(valor).forEach(congelar); }
    return valor;
  };
  MODOS_PE.forEach((texto) => {
    const cv = cvPE(texto), et = nombreModoPE(texto);
    // Pureza: con entradas congeladas en profundidad no lanzan, no mutan, devuelven lo mismo dos veces y los resultados son objetos nuevos.
    const estado = estadoFlorPE(cv);
    const efi = congelar(estado.efi), efe = congelar(estado.efe), cruces = congelar([5, 8, 9, 10, 11, 5]);
    const fotoEfi = JSON.stringify(efi), fotoEfe = JSON.stringify(efe), fotoCruces = JSON.stringify(cruces);
    const v1 = MotorCalculo.calcularVariables(efi, efe), v2 = MotorCalculo.calcularVariables(efi, efe);
    exactoPI(esperar, JSON.stringify(v1), JSON.stringify(v2), 'calcularVariables dos veces ' + et);
    exactoPI(esperar, v1, VARIABLES_BASE_PE, 'calcularVariables con entradas congeladas ' + et);
    esperar(v1 !== v2 && v1.fortalezas !== v2.fortalezas && v1.fortalezas.factores !== v2.fortalezas.factores && v1.riesgos.factores !== v2.riesgos.factores,
      'calcularVariables debía devolver objetos y arreglos nuevos ' + et);
    v1.fortalezas.factores.push(99); v1.riesgos.cuenta = -1;
    exactoPI(esperar, MotorCalculo.calcularVariables(efi, efe), VARIABLES_BASE_PE, 'calcularVariables tras mutar el resultado ' + et);
    const f1 = MotorCalculo.calcularFLOR(13, efi, efe, cruces), f2 = MotorCalculo.calcularFLOR(13, efi, efe, cruces);
    exactoPI(esperar, JSON.stringify(f1), JSON.stringify(f2), 'calcularFLOR dos veces ' + et);
    exactoPI(esperar, f1, { objetivo: 13, columnas: COLUMNAS_OE1_PE, cuentaMarcas: 5 }, 'calcularFLOR con entradas congeladas y un id repetido en cruces ' + et);
    esperar(f1 !== f2 && f1.columnas !== f2.columnas && f1.columnas.fortalezas !== f2.columnas.fortalezas && f1.columnas.fortalezas.variables !== f2.columnas.fortalezas.variables
      && f1.columnas.riesgos.variables[0] !== f2.columnas.riesgos.variables[0], 'calcularFLOR debía devolver objetos y arreglos nuevos ' + et);
    f1.columnas.fortalezas.variables.push('mutación'); f1.columnas.riesgos.variables[0].marcada = 'mutación'; f1.cuentaMarcas = -1;
    exactoPI(esperar, MotorCalculo.calcularFLOR(13, efi, efe, cruces), { objetivo: 13, columnas: COLUMNAS_OE1_PE, cuentaMarcas: 5 }, 'calcularFLOR tras mutar el resultado ' + et);
    exactoPI(esperar, [JSON.stringify(efi), JSON.stringify(efe), JSON.stringify(cruces)], [fotoEfi, fotoEfe, fotoCruces], 'las entradas no cambiaron ' + et);
    // Hojas que equivalen a una hoja sin factores: undefined, null, un texto, un número, un arreglo, {} y factores que no es un arreglo.
    const sinFactores = [undefined, null, 'texto', 7, true, [], [{ id: 1, clasificacion: 4 }], {}, { factores: 'x' }, { factores: null }, { factores: 7 }, { factores: { length: 1, 0: { id: 1, clasificacion: 4 } } }, { lista: [] }];
    sinFactores.forEach((hoja, k) => {
      const dato = 'hoja ' + k + ' (' + JSON.stringify(hoja) + ') ' + et;
      exactoPI(esperar, MotorCalculo.calcularVariables(hoja, estado.efe),
        resumenPE(listaVariablesPE(0, []), listaVariablesPE(0, []), listaVariablesPE(1, [2]), listaVariablesPE(2, [1, 3])), 'calcularVariables con ' + dato + ' como EFI');
      exactoPI(esperar, MotorCalculo.calcularVariables(estado.efi, hoja),
        resumenPE(listaVariablesPE(3, [1, 2, 5]), listaVariablesPE(2, [3, 4]), listaVariablesPE(0, []), listaVariablesPE(0, [])), 'calcularVariables con ' + dato + ' como EFE');
      exactoPI(esperar, MotorCalculo.calcularVariables(hoja, hoja), VARIABLES_VACIAS_PE, 'calcularVariables con ' + dato + ' en las dos');
      exactoPI(esperar, MotorCalculo.calcularFLOR(13, hoja, estado.efe, [5, 8, 9, 10, 11]), {
        objetivo: 13,
        columnas: { fortalezas: columnaPE(0, []), limitaciones: columnaPE(0, []), oportunidades: COLUMNAS_OE1_PE.oportunidades, riesgos: COLUMNAS_OE1_PE.riesgos },
        cuentaMarcas: 2
      }, 'calcularFLOR con ' + dato + ' como EFI');
      exactoPI(esperar, MotorCalculo.calcularFLOR(13, estado.efi, hoja, [5, 8, 9, 10, 11]), {
        objetivo: 13,
        columnas: { fortalezas: COLUMNAS_OE1_PE.fortalezas, limitaciones: COLUMNAS_OE1_PE.limitaciones, oportunidades: columnaPE(0, []), riesgos: columnaPE(0, []) },
        cuentaMarcas: 3
      }, 'calcularFLOR con ' + dato + ' como EFE');
    });
    // Renglones que no son objetos (null, texto, número, undefined, arreglo) cuentan en la numeración pero no aparecen.
    exactoPI(esperar, MotorCalculo.calcularVariables({ factores: [null, { id: 7, clasificacion: cv(4) }] }, {}),
      resumenPE(listaVariablesPE(1, [2]), listaVariablesPE(0, []), listaVariablesPE(0, []), listaVariablesPE(0, [])), 'renglón null ' + et);
    exactoPI(esperar, MotorCalculo.calcularFLOR(1, { factores: [null, { id: 7, clasificacion: cv(4) }] }, {}, [7]), {
      objetivo: 1,
      columnas: { fortalezas: columnaPE(1, [[2, 7, true]]), limitaciones: columnaPE(0, []), oportunidades: columnaPE(0, []), riesgos: columnaPE(0, []) },
      cuentaMarcas: 1
    }, 'FLOR con un renglón null ' + et);
    const raros = { factores: [null, 'texto', 5, undefined, [], true, { id: 101, clasificacion: cv(4) }, { id: 102, clasificacion: cv(0) }] };
    exactoPI(esperar, MotorCalculo.calcularVariables(raros, {}), resumenPE(listaVariablesPE(1, [7]), listaVariablesPE(1, [8]), listaVariablesPE(0, []), listaVariablesPE(0, [])), 'renglones que no son objetos ' + et);
    // Clasificaciones que no son numéricas no aparecen pero cuentan en la numeración; las de fuera de 1 a 4 sí aparecen, en el lado que les toca.
    const clasificaciones = { factores: [
      { id: 101, clasificacion: '' }, { id: 102, clasificacion: 'abc' }, { id: 103, clasificacion: NaN }, { id: 104, clasificacion: Infinity }, { id: 105, clasificacion: null },
      { id: 106 }, { id: 107, clasificacion: cv(4) }, { id: 108, clasificacion: cv(0) }, { id: 109, clasificacion: cv(-2) }, { id: 110, clasificacion: cv(7) },
      { id: 111, clasificacion: cv(2.5) }, { id: 112, clasificacion: -Infinity }, { id: 113, clasificacion: '   ' }, { id: 114, clasificacion: cv(1.5) }
    ] };
    exactoPI(esperar, MotorCalculo.calcularVariables(clasificaciones, clasificaciones),
      resumenPE(listaVariablesPE(3, [7, 10, 11]), listaVariablesPE(3, [8, 9, 14]), listaVariablesPE(3, [7, 10, 11]), listaVariablesPE(3, [8, 9, 14])), 'clasificaciones vacías, de texto y fuera de rango ' + et);
    const marcadas = MotorCalculo.calcularFLOR(1, clasificaciones, {}, [101, 102, 103, 104, 105, 107, 108, 112, 114]);
    exactoPI(esperar, marcadas.columnas.fortalezas, columnaPE(3, [[7, 107, true], [10, 110, false], [11, 111, false]]), 'FLOR con clasificaciones raras, fortalezas ' + et);
    exactoPI(esperar, marcadas.columnas.limitaciones, columnaPE(3, [[8, 108, true], [9, 109, false], [14, 114, true]]), 'FLOR con clasificaciones raras, limitaciones ' + et);
    exactoPI(esperar, marcadas.cuentaMarcas, 3, 'las marcas de factores ocultos no cuentan ' + et);
    // Un factor sin id sale con id null y marcada false aunque cruces contenga null o undefined; un id que no es un número nunca está marcado.
    const sinId = MotorCalculo.calcularFLOR(1, { factores: [{ clasificacion: cv(4) }, { id: null, clasificacion: cv(3) }, { id: NaN, clasificacion: cv(3) }, { id: '5', clasificacion: cv(3) }, { id: 5, clasificacion: cv(3) }] }, {}, [null, undefined, NaN, 5]);
    exactoPI(esperar, sinId.columnas.fortalezas.variables.map((v) => [v.numero, v.id === undefined ? 'indefinido' : (typeof v.id === 'number' && Number.isNaN(v.id) ? 'NaN' : v.id), v.marcada]),
      [[1, null, false], [2, null, false], [3, 'NaN', false], [4, '5', false], [5, 5, true]], 'factores sin id o con id que no es un número ' + et);
    exactoPI(esperar, sinId.cuentaMarcas, 1, 'solo el id 5 numérico está marcado ' + et);
    // Un id que es un texto, un booleano o un objeto nunca está marcado, ni siquiera cuando cruces trae el mismo valor (igualdad estricta, sin convertir).
    const unId = { n: 5 };
    const noNumericos = MotorCalculo.calcularFLOR(1, { factores: [{ id: '5', clasificacion: cv(4) }, { id: true, clasificacion: cv(4) }, { id: unId, clasificacion: cv(4) }, { id: [5], clasificacion: cv(4) }] }, {}, ['5', true, unId, [5], 5, 1]);
    exactoPI(esperar, noNumericos.columnas.fortalezas.variables.map((v) => v.marcada), [false, false, false, false], 'ids que no son números ' + et);
    exactoPI(esperar, noNumericos.cuentaMarcas, 0, 'ids que no son números no cuentan ' + et);
    // cruces que no es un arreglo equivale a []; no se modifica nada.
    const sinMarcas = MotorCalculo.calcularFLOR(13, estado.efi, estado.efe, []);
    exactoPI(esperar, sinMarcas.cuentaMarcas, 0, 'cruces vacío ' + et);
    [undefined, null, 'x', '5', 5, true, {}, { 0: 5, length: 1 }].forEach((invalido) => {
      exactoPI(esperar, MotorCalculo.calcularFLOR(13, estado.efi, estado.efe, invalido), sinMarcas, 'cruces ' + JSON.stringify(invalido) + ' equivale a [] ' + et);
    });
    // Los identificadores en texto no marcan, ni un identificador repetido cuenta doble.
    exactoPI(esperar, MotorCalculo.calcularFLOR(13, estado.efi, estado.efe, ['5', '8', '9', '10', '11']).cuentaMarcas, 0, 'cruces con identificadores en texto ' + et);
    exactoPI(esperar, MotorCalculo.calcularFLOR(13, estado.efi, estado.efe, [5, 5, 5, '5', 5]).cuentaMarcas, 1, 'un identificador repetido cuenta una sola vez ' + et);
    exactoPI(esperar, MotorCalculo.calcularFLOR(13, estado.efi, estado.efe, [5, 6, 99, -1, 0, 1e9]).cuentaMarcas, 2, 'marcas de factores que no existen ' + et);
    // Identificadores fuera de orden, repetidos, 0, negativos, fraccionarios y -0: el orden de cada lista es el de la hoja y no el de los id, cada variable decide su marca por separado (los dos factores con el id 30 se marcan y los dos cuentan), la comparación es === (el 0 de cruces marca al -0) y cuentaMarcas cuenta variables marcadas.
    const idsRaros = { factores: [30, 0, -3, 1.5, -0, 30, 8].map((id) => ({ id, clasificacion: cv(4) })) };
    esperar(Object.is(idsRaros.factores[4].id, -0), 'el quinto id de la hoja de prueba debía ser -0 ' + et);
    const rarezas = MotorCalculo.calcularFLOR(1, idsRaros, {}, [0, -3, 1.5, 30]);
    exactoPI(esperar, rarezas.columnas.fortalezas.variables.map((v) => v.numero), [1, 2, 3, 4, 5, 6, 7], 'ids raros, números en el orden de la hoja ' + et);
    exactoPI(esperar, rarezas.columnas.fortalezas.variables.map((v) => v.id), [30, 0, -3, 1.5, 0, 30, 8], 'ids raros, ids devueltos tal cual ' + et);
    exactoPI(esperar, rarezas.columnas.fortalezas.variables.map((v) => v.marcada), [true, true, true, true, true, true, false], 'ids raros, marcadas ' + et);
    exactoPI(esperar, [rarezas.columnas.fortalezas.cuenta, rarezas.cuentaMarcas], [7, 6], 'ids raros, cuenta de la columna y cuentaMarcas por variables marcadas ' + et);
    exactoPI(esperar, MotorCalculo.calcularVariables(idsRaros, {}).fortalezas, listaVariablesPE(7, [1, 2, 3, 4, 5, 6, 7]), 'ids raros, el resumen sigue el orden de la hoja ' + et);
  });
  // Ninguno llama al otro (CD4, CD34) y ninguno depende de this: se sustituyen por espías y se llama a cada original suelto, sin el objeto.
  const originalVariables = MotorCalculo.calcularVariables, originalFLOR = MotorCalculo.calcularFLOR;
  let llamadasVariables = 0, llamadasFLOR = 0;
  try {
    MotorCalculo.calcularVariables = function (...argumentos) { llamadasVariables++; return originalVariables.apply(MotorCalculo, argumentos); };
    MotorCalculo.calcularFLOR = function (...argumentos) { llamadasFLOR++; return originalFLOR.apply(MotorCalculo, argumentos); };
    const base = estadoFlorPE(cvPE(false));
    exactoPI(esperar, originalFLOR(13, base.efi, base.efe, base.flor[13]).cuentaMarcas, 5, 'calcularFLOR llamado suelto');
    exactoPI(esperar, [llamadasVariables, llamadasFLOR], [0, 0], 'calcularFLOR no llama a calcularVariables ni a sí mismo');
    exactoPI(esperar, originalVariables(base.efi, base.efe), VARIABLES_BASE_PE, 'calcularVariables llamado suelto');
    exactoPI(esperar, [llamadasVariables, llamadasFLOR], [0, 0], 'calcularVariables no llama a calcularFLOR ni a sí mismo');
  } finally {
    MotorCalculo.calcularVariables = originalVariables;
    MotorCalculo.calcularFLOR = originalFLOR;
  }
  // El objetivo se devuelve tal como llegó, sin comprobar que exista ni normalizarlo.
  const hojaEfi = estadoFlorPE(cvPE(false)).efi;
  const unObjeto = { x: 1 };
  [undefined, null, 'OE1', 13, '13', 0, -5, NaN, true, [1, 2], unObjeto].forEach((objetivo) => {
    const r = MotorCalculo.calcularFLOR(objetivo, hojaEfi, {}, [5]);
    esperar('objetivo' in r, 'el resultado debía tener el campo objetivo para ' + String(objetivo));
    esperar(r.objetivo === objetivo || (Number.isNaN(objetivo) && Number.isNaN(r.objetivo)), 'el objetivo debía volver tal cual: ' + String(objetivo) + ' y salió ' + String(r.objetivo));
    exactoPI(esperar, r.cuentaMarcas, 1, 'el objetivo ' + String(objetivo) + ' no cambia las marcas');
  });
  esperar(MotorCalculo.calcularFLOR(unObjeto, hojaEfi, {}, []).objetivo === unObjeto, 'un objetivo que es un objeto vuelve como la misma referencia');
});

// ---------------------------------------------------------------------------
// Módulo 5, Parte A, Motor de la Historia 3 (Construction II, commit 3 de 13): calcularValidacion, calcularFinales y calcularEstadoFinal. Los valores
// esperados se transcriben a mano de las pruebas PA.26 a PA.30, PA.32, PA.33 y PA.35 y del estado base de la Historia 3 de VUP.md; no se derivan de
// la aplicación. Las cuentas, los números de fila y los booleanos se comparan con igualdad exacta. Los identificadores son siempre números enteros en
// el estado base, así que estas pruebas no se repiten por modo de texto. Quitar un elemento (PA.31) y recargar (PA.34) son del bloque 5: aquí solo se
// prueba lo que hace el Motor con lo que recibe, y el estado reducido de PA.31 se arma a mano.
// Estado base de la Historia 3, con una copia nueva en cada llamada: objetivos generales 1 a 4, objetivos estratégicos 13 a 16, ADN de misión 17 a 19
// y de visión 20 y 21 con sus respuestas, y los alineamientos con los ADN y con los objetivos generales.
const baseH3PE = () => ({
  generales: [
    { id: 1, texto: 'Crecer en ventas' },
    { id: 2, texto: 'Mejorar la calidad' },
    { id: 3, texto: 'Reducir costos' },
    { id: 4, texto: 'Fortalecer la marca' }
  ],
  objetivos: [
    { id: 13, texto: 'Aumentar la participación de mercado' },
    { id: 14, texto: 'Mejorar la satisfacción de los clientes' },
    { id: 15, texto: 'Optimizar los procesos internos' },
    { id: 16, texto: 'Fortalecer la liquidez de la institución' }
  ],
  adn: {
    mision: [
      { id: 17, texto: 'Formación de calidad', respuesta: 'SÍ' },
      { id: 18, texto: 'Compromiso social', respuesta: 'NO' },
      { id: 19, texto: 'Innovación', respuesta: 'SÍ' }
    ],
    vision: [
      { id: 20, texto: 'Liderazgo regional', respuesta: 'NO' },
      { id: 21, texto: 'Excelencia académica', respuesta: 'SÍ' }
    ]
  },
  alineamientos: { 13: [17, 19, 20], 14: [21], 15: [], 16: [18] },
  alineamientosGenerales: { 13: [1, 2], 14: [2], 16: [], 17: [1], 19: [], 21: [3, 4] }
});
const validacionDePE = (e) => MotorCalculo.calcularValidacion(e.objetivos, e.adn, e.alineamientos);
const finalesDePE = (e) => MotorCalculo.calcularFinales(e.objetivos, e.adn, e.alineamientos, e.generales, e.alineamientosGenerales);
const estadoFinalDePE = (e) => MotorCalculo.calcularEstadoFinal(finalesDePE(e));
// Cambia las cinco respuestas del estado base (AM1, AM2, AM3, AV1, AV2): una sola para todas, o una lista de cinco.
const conRespuestasPE = (e, respuestas) => {
  e.adn.mision.concat(e.adn.vision).forEach((a, k) => { a.respuesta = Array.isArray(respuestas) ? respuestas[k] : respuestas; });
  return e;
};
const conAlineamientosPE = (cambios) => { const e = baseH3PE(); Object.assign(e.alineamientos, cambios); return e; };
const conGeneralesPE = (cambios) => { const e = baseH3PE(); Object.assign(e.alineamientosGenerales, cambios); return e; };
const sinAdnPE = () => ({ mision: [], vision: [] });
const validacionPE = (objetivos, alineados, sinResponder) => ({ renglones: objetivos.map((objetivo, k) => ({ objetivo, alineado: alineados[k] })), sinResponder });
const finalPE = (origen, numero, id, texto, alineado, sinDescripcion) => ({ origen, numero, id, texto, sinDescripcion: sinDescripcion === true, alineado });
const resultadoFinalesPE = (finales, sueltos) => ({ cuenta: finales.length, finales, sueltos });
const rotuloPE = (final) => ({ objetivo: 'OE', adnMision: 'AM', adnVision: 'AV' }[final.origen] + final.numero);
const rotulosPE = (resultado) => resultado.finales.map(rotuloPE);
const estadoPE = (estado, finales, sueltos) => ({ estado, finales, sueltos });
const F_OE1_PE = finalPE('objetivo', 1, 13, 'Aumentar la participación de mercado', true);
const F_OE2_PE = finalPE('objetivo', 2, 14, 'Mejorar la satisfacción de los clientes', true);
const F_OE4_PE = finalPE('objetivo', 4, 16, 'Fortalecer la liquidez de la institución', false);
const F_AM1_PE = finalPE('adnMision', 1, 17, 'Formación de calidad', true);
const F_AM3_PE = finalPE('adnMision', 3, 19, 'Innovación', false);
const F_AV2_PE = finalPE('adnVision', 2, 21, 'Excelencia académica', true);
const FINALES_BASE_PE = resultadoFinalesPE([F_OE1_PE, F_OE2_PE, F_OE4_PE, F_AM1_PE, F_AM3_PE, F_AV2_PE], [3, 5]);
const VALIDACION_BASE_PE = validacionPE([13, 14, 15, 16], [true, true, false, true], 0);
const SIN_OBJETIVOS_PE = resultadoFinalesPE([F_AM1_PE, F_AM3_PE, F_AV2_PE], [2]);
const VALIDACION_NINGUNA_PE = validacionPE([13, 14, 15, 16], [false, false, false, false], 0);
const sueltaPE = (final) => Object.assign({}, final, { alineado: false });
const FINALES_SIN_GENERALES_PE = resultadoFinalesPE([F_OE1_PE, F_OE2_PE, F_OE4_PE, F_AM1_PE, F_AM3_PE, F_AV2_PE].map(sueltaPE), [1, 2, 3, 4, 5, 6]);
const VACIO_PE = resultadoFinalesPE([], []);

prueba('PA.26', 'Validación y alineamiento con los ADN: SÍ o NO de cada objetivo, "Todos" y "Ningunos", independencia, sin ADN y sin objetivos (Motor)', (esperar) => {
  const base = validacionDePE(baseH3PE());
  exactoPI(esperar, base, VALIDACION_BASE_PE, 'estado base: OE1 SÍ, OE2 SÍ, OE3 NO y OE4 SÍ, sin respuestas pendientes');
  exactoPI(esperar, Object.keys(base), ['renglones', 'sinResponder'], 'llaves del resultado, en orden');
  exactoPI(esperar, Object.keys(base.renglones[0]), ['objetivo', 'alineado'], 'campos de cada renglón, en orden');
  exactoPI(esperar, base.renglones.length, 4, 'un renglón por objetivo');
  const alineado = (indice, cambios) => validacionDePE(conAlineamientosPE(cambios)).renglones[indice].alineado;
  // OE1 con AM2 marcado sigue en SÍ; sin ninguna marca queda en NO y con AV2 vuelve a SÍ.
  exactoPI(esperar, alineado(0, { 13: [17, 18, 19, 20] }), true, 'OE1 con AM2 marcado');
  exactoPI(esperar, alineado(0, { 13: [] }), false, 'OE1 sin marcas');
  exactoPI(esperar, alineado(0, { 13: [21] }), true, 'OE1 con solo AV2');
  // "Todos" y "Ningunos" en OE3.
  exactoPI(esperar, alineado(2, { 15: [17, 18, 19, 20, 21] }), true, 'OE3 con "Todos"');
  exactoPI(esperar, alineado(2, { 15: [] }), false, 'OE3 con "Ningunos"');
  // OE4 con AM2 marcado es SÍ y sin marcas es NO.
  exactoPI(esperar, alineado(3, { 16: [18] }), true, 'OE4 con AM2');
  exactoPI(esperar, alineado(3, { 16: [] }), false, 'OE4 sin marcas');
  // Independencia: cambiar las marcas de un objetivo no cambia los renglones de los demás.
  [[0, { 13: [] }], [1, { 14: [] }], [2, { 15: [17, 18, 19, 20, 21] }], [3, { 16: [] }]].forEach(([indice, cambios]) => {
    const r = validacionDePE(conAlineamientosPE(cambios));
    exactoPI(esperar, r.renglones.filter((_, k) => k !== indice), VALIDACION_BASE_PE.renglones.filter((_, k) => k !== indice), 'los demás renglones no cambian al marcar el objetivo ' + (indice + 1));
    esperar(r.renglones[indice].alineado !== VALIDACION_BASE_PE.renglones[indice].alineado, 'el renglón ' + (indice + 1) + ' debía cambiar');
  });
  // La respuesta del ADN no influye en el "¿Alineado?".
  ['SÍ', 'NO', ''].forEach((respuesta) => {
    exactoPI(esperar, validacionDePE(conRespuestasPE(baseH3PE(), respuesta)).renglones, VALIDACION_BASE_PE.renglones, 'las cinco respuestas "' + respuesta + '" no cambian los renglones');
  });
  // Sin ADN los cuatro quedan en NO; sin objetivos no hay renglones.
  const sinAdn = baseH3PE(); sinAdn.adn = sinAdnPE();
  exactoPI(esperar, validacionDePE(sinAdn), validacionPE([13, 14, 15, 16], [false, false, false, false], 0), 'sin ADN');
  const sinObjetivos = baseH3PE(); sinObjetivos.objetivos = [];
  exactoPI(esperar, validacionDePE(sinObjetivos), { renglones: [], sinResponder: 0 }, 'sin objetivos');
});

prueba('PA.27', 'SÍ o NO de cada ADN: cuántos faltan por responder y qué ADN entran a los finales (Motor)', (esperar) => {
  const sinResponder = (e) => validacionDePE(e).sinResponder;
  exactoPI(esperar, sinResponder(conRespuestasPE(baseH3PE(), '')), 5, 'las cinco sin responder');
  exactoPI(esperar, sinResponder(baseH3PE()), 0, 'las cinco respondidas del estado base');
  // Se responden una por una: faltan 5, 4, 3, 2, 1 y 0.
  const e = conRespuestasPE(baseH3PE(), '');
  const faltan = [sinResponder(e)];
  [['mision', 0, 'SÍ'], ['mision', 1, 'NO'], ['mision', 2, 'SÍ'], ['vision', 0, 'NO'], ['vision', 1, 'SÍ']].forEach(([lista, k, respuesta]) => {
    e.adn[lista][k].respuesta = respuesta;
    faltan.push(sinResponder(e));
  });
  exactoPI(esperar, faltan, [5, 4, 3, 2, 1, 0], 'faltan al responder una por una');
  // Poner "" en una sola de las cinco deja 1 pendiente.
  for (let k = 0; k < 5; k++) {
    const respuestas = ['SÍ', 'NO', 'SÍ', 'NO', 'SÍ'];
    respuestas[k] = '';
    exactoPI(esperar, sinResponder(conRespuestasPE(baseH3PE(), respuestas)), 1, 'solo la respuesta ' + (k + 1) + ' sin responder');
  }
  // "TAL VEZ" en AM2 cuenta como sin responder y AM2 no es final.
  const tal = baseH3PE(); tal.adn.mision[1].respuesta = 'TAL VEZ';
  exactoPI(esperar, sinResponder(tal), 1, 'TAL VEZ cuenta como sin responder');
  exactoPI(esperar, rotulosPE(finalesDePE(tal)), ['OE1', 'OE2', 'OE4', 'AM1', 'AM3', 'AV2'], 'AM2 con TAL VEZ no es final');
  // Las cinco en SÍ: 5 ADN finales, 8 en total. Las cinco sin responder: 0 ADN finales y 3 en total.
  const todasSi = finalesDePE(conRespuestasPE(baseH3PE(), 'SÍ'));
  exactoPI(esperar, [todasSi.cuenta, todasSi.finales.filter((f) => f.origen !== 'objetivo').length], [8, 5], 'cinco SÍ');
  exactoPI(esperar, rotulosPE(todasSi), ['OE1', 'OE2', 'OE4', 'AM1', 'AM2', 'AM3', 'AV1', 'AV2'], 'orden con cinco SÍ');
  const ningunaRespondida = finalesDePE(conRespuestasPE(baseH3PE(), ''));
  exactoPI(esperar, [ningunaRespondida.cuenta, ningunaRespondida.finales.filter((f) => f.origen !== 'objetivo').length], [3, 0], 'cinco sin responder');
  exactoPI(esperar, rotulosPE(ningunaRespondida), ['OE1', 'OE2', 'OE4'], 'solo los objetivos alineados con cinco sin responder');
  // Independencia: AM1 de SÍ a NO quita solo AM1 y deja a los demás ADN como estaban.
  const sinAm1 = baseH3PE(); sinAm1.adn.mision[0].respuesta = 'NO';
  const r = finalesDePE(sinAm1);
  exactoPI(esperar, rotulosPE(r), ['OE1', 'OE2', 'OE4', 'AM3', 'AV2'], 'AM1 con NO');
  exactoPI(esperar, r.finales.filter((f) => f.origen !== 'objetivo'), [F_AM3_PE, F_AV2_PE], 'los demás ADN siguen igual');
  exactoPI(esperar, sinResponder(sinAm1), 0, 'responder NO no deja pendientes');
  // Sin ADN.
  const sinAdn = baseH3PE(); sinAdn.adn = sinAdnPE();
  exactoPI(esperar, sinResponder(sinAdn), 0, 'sin ADN no faltan respuestas');
});

prueba('PA.28', 'Objetivos finales: la lista del estado base, las once reglas, el máximo de 70 y el orden (Motor)', (esperar) => {
  const base = baseH3PE();
  const r = finalesDePE(base);
  exactoPI(esperar, r, FINALES_BASE_PE, 'estado base completo');
  exactoPI(esperar, r.cuenta, 6, 'la cuenta es 6');
  exactoPI(esperar, r.finales.map((f) => [f.origen, f.numero, f.texto]), [
    ['objetivo', 1, 'Aumentar la participación de mercado'],
    ['objetivo', 2, 'Mejorar la satisfacción de los clientes'],
    ['objetivo', 4, 'Fortalecer la liquidez de la institución'],
    ['adnMision', 1, 'Formación de calidad'],
    ['adnMision', 3, 'Innovación'],
    ['adnVision', 2, 'Excelencia académica']
  ], 'filas 1 a 6: texto, origen y número');
  // (i) OE3 no aparece. (ii) OE4 aparece con solo AM2 (NO) y AM2 no aparece [VERIFICAR, P22]. (iii) AV1 no aparece.
  const rotulos = rotulosPE(r);
  esperar(rotulos.indexOf('OE3') === -1, 'OE3 no debía aparecer');
  esperar(rotulos.indexOf('OE4') !== -1 && rotulos.indexOf('AM2') === -1, 'OE4 aparece y AM2 no, aunque OE4 solo esté alineado con AM2');
  esperar(rotulos.indexOf('AV1') === -1, 'AV1 no debía aparecer');
  // (iv) OE1 desmarca AM3: AM3 sigue en la lista y OE1 sigue final.
  exactoPI(esperar, rotulosPE(finalesDePE(conAlineamientosPE({ 13: [17, 20] }))), ['OE1', 'OE2', 'OE4', 'AM1', 'AM3', 'AV2'], 'OE1 sin AM3');
  // (v) todas las respuestas sin responder: 3 finales. (vi) todas SÍ: 8 finales con los sueltos del estado base.
  const vacias = finalesDePE(conRespuestasPE(baseH3PE(), ''));
  exactoPI(esperar, [vacias.cuenta, rotulosPE(vacias)], [3, ['OE1', 'OE2', 'OE4']], 'todas sin responder');
  const todasSi = finalesDePE(conRespuestasPE(baseH3PE(), 'SÍ'));
  exactoPI(esperar, [todasSi.cuenta, rotulosPE(todasSi), todasSi.sueltos], [8, ['OE1', 'OE2', 'OE4', 'AM1', 'AM2', 'AM3', 'AV1', 'AV2'], [3, 5, 6, 7]], 'todas SÍ');
  // (vii) sin alineamientos y sin respuestas SÍ: cuenta 0.
  const sinNada = conRespuestasPE(baseH3PE(), 'NO'); sinNada.alineamientos = {};
  exactoPI(esperar, finalesDePE(sinNada), VACIO_PE, 'sin alineamientos y sin SÍ');
  // (viii) OE1 con el texto vacío sigue siendo final, con "sin descripción".
  const sinTexto = baseH3PE(); sinTexto.objetivos[0].texto = '';
  exactoPI(esperar, finalesDePE(sinTexto).finales[0], finalPE('objetivo', 1, 13, '', true, true), 'OE1 con texto vacío');
  // (ix) máximo: 50 objetivos alineados con el ADN 51, 10 ADN de misión (51 a 60) y 10 de visión (61 a 70), todos SÍ.
  const grande = { objetivos: [], alineamientos: {}, adn: { mision: [], vision: [] }, generales: [], alineamientosGenerales: {} };
  for (let k = 1; k <= 50; k++) { grande.objetivos.push({ id: k, texto: 'O' + k }); grande.alineamientos[k] = [51]; }
  for (let k = 1; k <= 10; k++) {
    grande.adn.mision.push({ id: 50 + k, texto: 'M' + k, respuesta: 'SÍ' });
    grande.adn.vision.push({ id: 60 + k, texto: 'V' + k, respuesta: 'SÍ' });
  }
  const g = finalesDePE(grande);
  exactoPI(esperar, g.cuenta, 70, 'máximo: cuenta 70');
  exactoPI(esperar, g.finales.length, 70, 'máximo: 70 filas');
  [[1, 'objetivo', 1], [50, 'objetivo', 50], [51, 'adnMision', 1], [60, 'adnMision', 10], [61, 'adnVision', 1], [70, 'adnVision', 10]].forEach(([fila, origen, numero]) => {
    exactoPI(esperar, [g.finales[fila - 1].origen, g.finales[fila - 1].numero], [origen, numero], 'máximo: fila ' + fila);
  });
  // (x) orden: objetivos, ADN de misión y ADN de visión, cada uno en el orden de su lista [VERIFICAR, P21].
  const orden = g.finales.map((f) => f.origen);
  exactoPI(esperar, orden.indexOf('adnMision') > orden.lastIndexOf('objetivo') && orden.indexOf('adnVision') > orden.lastIndexOf('adnMision'), true, 'orden entre los tres orígenes');
  // (xi) las entradas no cambian.
  const entradas = baseH3PE();
  const foto = JSON.stringify(entradas);
  validacionDePE(entradas); finalesDePE(entradas); estadoFinalDePE(entradas);
  exactoPI(esperar, JSON.stringify(entradas), foto, 'las entradas no cambiaron');
});

prueba('PA.29', 'Alineamiento de los finales con los objetivos generales: SÍ o NO por fila, sueltos, completar, sin generales y sin texto (Motor)', (esperar) => {
  const base = finalesDePE(baseH3PE());
  exactoPI(esperar, base.finales.map((f) => f.alineado), [true, true, false, true, false, true], 'alineado del estado base');
  exactoPI(esperar, base.sueltos, [3, 5], 'sueltos del estado base: el 3 y el 5');
  // Final 1 (OE1): con todos los generales sigue en SÍ; con ninguno queda en NO y los sueltos pasan a 1, 3 y 5.
  const todos = finalesDePE(conGeneralesPE({ 13: [1, 2, 3, 4] }));
  exactoPI(esperar, [todos.finales[0].alineado, todos.sueltos], [true, [3, 5]], 'OE1 con "Todos"');
  const ningunos = finalesDePE(conGeneralesPE({ 13: [] }));
  exactoPI(esperar, [ningunos.finales[0].alineado, ningunos.sueltos], [false, [1, 3, 5]], 'OE1 con "Ningunos"');
  // Final 6 (AV2) tiene G3 y G4: con solo G4 sigue en SÍ y sin ninguno queda en NO.
  const av2Uno = finalesDePE(conGeneralesPE({ 21: [4] }));
  exactoPI(esperar, [av2Uno.finales[5].alineado, av2Uno.sueltos], [true, [3, 5]], 'AV2 con solo G4');
  const av2Ninguno = finalesDePE(conGeneralesPE({ 21: [] }));
  exactoPI(esperar, [av2Ninguno.finales[5].alineado, av2Ninguno.sueltos], [false, [3, 5, 6]], 'AV2 sin marcas');
  // Completar: G3 en el final 3 (OE4) y G4 en el final 5 (AM3).
  const completo = finalesDePE(conGeneralesPE({ 16: [3], 19: [4] }));
  exactoPI(esperar, [completo.finales.map((f) => f.alineado), completo.sueltos], [[true, true, true, true, true, true], []], 'los seis alineados');
  // Sin objetivos generales: los seis en NO.
  const sinGenerales = baseH3PE(); sinGenerales.generales = [];
  exactoPI(esperar, finalesDePE(sinGenerales), FINALES_SIN_GENERALES_PE, 'sin objetivos generales');
  // Un objetivo general sin texto se puede marcar y alinea.
  const sinTexto = baseH3PE(); sinTexto.generales = [{ id: 1, texto: '' }]; sinTexto.alineamientosGenerales = { 13: [1] };
  exactoPI(esperar, finalesDePE(sinTexto).finales[0].alineado, true, 'objetivo general con texto vacío');
  // Independencia: marcar en un final no cambia a los otros.
  [[13, 0], [14, 1], [16, 2], [17, 3], [19, 4], [21, 5]].forEach(([id, indice]) => {
    const r = finalesDePE(conGeneralesPE({ [id]: [1, 2, 3, 4] }));
    exactoPI(esperar, r.finales.filter((_, k) => k !== indice), base.finales.filter((_, k) => k !== indice), 'los demás finales no cambian al marcar el final ' + (indice + 1));
    exactoPI(esperar, r.finales[indice].alineado, true, 'el final ' + (indice + 1) + ' con todos los generales');
  });
});

prueba('PA.30', 'Cambios que se propagan a la lista final: renombrar, respuestas que cambian, un objetivo que pierde su alineamiento y texto vacío (Motor)', (esperar) => {
  // (a) renombrar OE2 cambia solo el texto de la fila 2.
  const a = baseH3PE(); a.objetivos[1].texto = 'Elevar la satisfacción de los clientes';
  const ra = finalesDePE(a);
  exactoPI(esperar, ra.finales[1], finalPE('objetivo', 2, 14, 'Elevar la satisfacción de los clientes', true), '(a) fila 2');
  exactoPI(esperar, ra.finales.filter((_, k) => k !== 1), FINALES_BASE_PE.finales.filter((_, k) => k !== 1), '(a) las demás filas no cambian');
  exactoPI(esperar, [ra.cuenta, ra.sueltos], [6, [3, 5]], '(a) cuenta y sueltos');
  exactoPI(esperar, validacionDePE(a), VALIDACION_BASE_PE, '(a) el renglón de la validación no cambia');
  // (b) renombrar AM1 cambia el texto de la fila 4.
  const b = baseH3PE(); b.adn.mision[0].texto = 'Formación integral';
  const rb = finalesDePE(b);
  exactoPI(esperar, rb.finales[3], finalPE('adnMision', 1, 17, 'Formación integral', true), '(b) fila 4');
  exactoPI(esperar, rb.finales.filter((_, k) => k !== 3), FINALES_BASE_PE.finales.filter((_, k) => k !== 3), '(b) las demás filas no cambian');
  // (c) AV2 de SÍ a NO: 5 finales, OE2 sigue en SÍ en la validación y, al volver a SÍ, AV2 reaparece como la fila 6 con sus marcas.
  const c = baseH3PE(); c.adn.vision[1].respuesta = 'NO';
  const rc = finalesDePE(c);
  exactoPI(esperar, [rc.cuenta, rotulosPE(rc), rc.sueltos], [5, ['OE1', 'OE2', 'OE4', 'AM1', 'AM3'], [3, 5]], '(c) AV2 con NO');
  exactoPI(esperar, validacionDePE(c).renglones[1], { objetivo: 14, alineado: true }, '(c) OE2 sigue en SÍ en la validación');
  c.adn.vision[1].respuesta = 'SÍ';
  const rc2 = finalesDePE(c);
  exactoPI(esperar, rc2, FINALES_BASE_PE, '(c) AV2 vuelve a SÍ y todo queda como el estado base');
  exactoPI(esperar, rc2.finales[5], F_AV2_PE, '(c) AV2 reaparece como la fila 6, alineado con G3 y G4 todavía marcados');
  // (d) OE4 sin su único alineamiento sale de la lista; al volver a marcar AM2 regresa como la fila 3.
  const d = conAlineamientosPE({ 16: [] });
  const rd = finalesDePE(d);
  exactoPI(esperar, validacionDePE(d).renglones[3], { objetivo: 16, alineado: false }, '(d) OE4 pasa a NO');
  exactoPI(esperar, [rd.cuenta, rotulosPE(rd), rd.sueltos], [5, ['OE1', 'OE2', 'AM1', 'AM3', 'AV2'], [4]], '(d) 5 finales y solo AM3 suelto');
  d.alineamientos[16] = [18];
  exactoPI(esperar, finalesDePE(d), FINALES_BASE_PE, '(d) al volver a marcar AM2, OE4 regresa como la fila 3');
  exactoPI(esperar, MotorCalculo.calcularFLOR(16, estadoFlorPE(cvPE(false)).efi, estadoFlorPE(cvPE(false)).efe, [7]).cuentaMarcas, 1, '(d) la marca de F3 en el FLOR de OE4 se conserva');
  // (e) AM3 de SÍ a NO: 5 finales, el único suelto es OE4 y OE1 sigue alineado.
  const e = baseH3PE(); e.adn.mision[2].respuesta = 'NO';
  const re = finalesDePE(e);
  exactoPI(esperar, [re.cuenta, rotulosPE(re), re.sueltos], [5, ['OE1', 'OE2', 'OE4', 'AM1', 'AV2'], [3]], '(e) AM3 con NO');
  exactoPI(esperar, validacionDePE(e).renglones[0], { objetivo: 13, alineado: true }, '(e) OE1 sigue alineado con AM3');
  // (f) todas las respuestas NO: 3 finales y el único suelto es OE4.
  const rf = finalesDePE(conRespuestasPE(baseH3PE(), 'NO'));
  exactoPI(esperar, [rf.cuenta, rotulosPE(rf), rf.sueltos], [3, ['OE1', 'OE2', 'OE4'], [3]], '(f) todas NO');
  // (g) OE1 con el texto vacío sigue siendo final con sinDescripcion.
  const g = baseH3PE(); g.objetivos[0].texto = '';
  const rg = finalesDePE(g);
  exactoPI(esperar, [rg.cuenta, rg.finales[0]], [6, finalPE('objetivo', 1, 13, '', true, true)], '(g) OE1 sin texto sigue siendo final');
});

prueba('PA.32', 'Contrato con la Parte B: los tres datos de cada final, su identificación por origen y número, el estado reducido y los finales que salen y vuelven (Motor)', (esperar) => {
  const r = finalesDePE(baseH3PE());
  // La tabla de PA.32: texto, origen, número del origen y alineado con un objetivo general.
  exactoPI(esperar, r.finales.map((f) => [f.texto, f.origen, f.numero, f.alineado]), [
    ['Aumentar la participación de mercado', 'objetivo', 1, true],
    ['Mejorar la satisfacción de los clientes', 'objetivo', 2, true],
    ['Fortalecer la liquidez de la institución', 'objetivo', 4, false],
    ['Formación de calidad', 'adnMision', 1, true],
    ['Innovación', 'adnMision', 3, false],
    ['Excelencia académica', 'adnVision', 2, true]
  ], 'la tabla de PA.32');
  exactoPI(esperar, Object.keys(r), ['cuenta', 'finales', 'sueltos'], 'llaves del resultado, en orden');
  r.finales.forEach((f, k) => exactoPI(esperar, Object.keys(f), ['origen', 'numero', 'id', 'texto', 'sinDescripcion', 'alineado'], 'campos del final ' + (k + 1) + ', en orden'));
  exactoPI(esperar, r.finales.map((f) => f.id), [13, 14, 16, 17, 19, 21], 'el id de cada final es el de su elemento de origen');
  // El estado reducido que dejaría quitar OE2: sin el 14 en la lista, con sus llaves todavía en los objetos.
  const reducido = baseH3PE(); reducido.objetivos.splice(1, 1);
  const rr = finalesDePE(reducido);
  exactoPI(esperar, rr, resultadoFinalesPE([F_OE1_PE, finalPE('objetivo', 3, 16, 'Fortalecer la liquidez de la institución', false), F_AM1_PE, F_AM3_PE, F_AV2_PE], [2, 4]), 'estado reducido: OE4 pasa a ser el objetivo 3 y la fila 2');
  exactoPI(esperar, validacionDePE(reducido), validacionPE([13, 15, 16], [true, false, true], 0), 'estado reducido: validación');
  exactoPI(esperar, rr.finales[1].id, 16, 'sigue siendo el mismo objetivo (id 16)');
  // Un final que deja de serlo sale de la lista y reaparece si vuelve a serlo.
  const cambia = baseH3PE(); cambia.adn.vision[1].respuesta = 'NO';
  exactoPI(esperar, rotulosPE(finalesDePE(cambia)), ['OE1', 'OE2', 'OE4', 'AM1', 'AM3'], 'AV2 sale de la lista');
  cambia.adn.vision[1].respuesta = 'SÍ';
  exactoPI(esperar, finalesDePE(cambia), FINALES_BASE_PE, 'AV2 reaparece');
  // Sin finales, la lista está vacía.
  const vacio = baseH3PE(); vacio.objetivos = []; vacio.adn = sinAdnPE();
  exactoPI(esperar, finalesDePE(vacio), VACIO_PE, 'sin finales');
});

prueba('PA.33', 'Hoja final: sin finales, con avisos y listo, y los estados que cambian solos (Motor)', (esperar) => {
  // (a) sin objetivos finales.
  const vacio = baseH3PE(); vacio.objetivos = []; vacio.adn = sinAdnPE();
  exactoPI(esperar, estadoFinalDePE(vacio), estadoPE('sinFinales', 0, 0), '(a) cero finales');
  exactoPI(esperar, MotorCalculo.calcularEstadoFinal(finalesDePE(vacio)), { estado: 'sinFinales', finales: 0, sueltos: 0 }, '(a) con los campos en orden');
  // (b) estado base: 6 finales y 2 sueltos.
  const b = estadoFinalDePE(baseH3PE());
  exactoPI(esperar, b, estadoPE('conAvisos', 6, 2), '(b) estado base');
  exactoPI(esperar, Object.keys(b), ['estado', 'finales', 'sueltos'], '(b) campos del resultado, en orden');
  // (c) G3 en el final 3 y G4 en el final 5: listo.
  const c = conGeneralesPE({ 16: [3], 19: [4] });
  exactoPI(esperar, estadoFinalDePE(c), estadoPE('listo', 6, 0), '(c) listo');
  // (d) desde (c), sin G4 en el final 5 pasa a conAvisos con 1 suelto y al volver a marcarlo, a listo.
  c.alineamientosGenerales[19] = [];
  exactoPI(esperar, estadoFinalDePE(c), estadoPE('conAvisos', 6, 1), '(d) con un suelto');
  c.alineamientosGenerales[19] = [4];
  exactoPI(esperar, estadoFinalDePE(c), estadoPE('listo', 6, 0), '(d) vuelve a listo');
  // (e) sin objetivos generales y con finales: conAvisos y todos sueltos.
  const e = baseH3PE(); e.generales = [];
  exactoPI(esperar, estadoFinalDePE(e), estadoPE('conAvisos', 6, 6), '(e) sin objetivos generales');
});

prueba('X.83', 'Pureza, objetos parciales y datos inválidos de calcularValidacion, calcularFinales y calcularEstadoFinal: entradas congeladas, renglones raros, ids, marcas, respuestas y textos', (esperar) => {
  const congelar = (valor) => {
    if (valor !== null && typeof valor === 'object' && !Object.isFrozen(valor)) { Object.freeze(valor); Object.values(valor).forEach(congelar); }
    return valor;
  };
  exactoPI(esperar, [MotorCalculo.calcularValidacion.length, MotorCalculo.calcularFinales.length, MotorCalculo.calcularEstadoFinal.length], [3, 5, 1], 'cantidad de parámetros');
  // Pureza: con entradas congeladas en profundidad no lanzan, no mutan, devuelven lo mismo dos veces y los resultados son objetos nuevos.
  const estado = congelar(baseH3PE());
  const foto = JSON.stringify(estado);
  const v1 = validacionDePE(estado), v2 = validacionDePE(estado);
  exactoPI(esperar, JSON.stringify(v1), JSON.stringify(v2), 'calcularValidacion dos veces');
  exactoPI(esperar, v1, VALIDACION_BASE_PE, 'calcularValidacion con entradas congeladas');
  esperar(v1 !== v2 && v1.renglones !== v2.renglones && v1.renglones[0] !== v2.renglones[0], 'calcularValidacion debía devolver objetos y arreglos nuevos');
  v1.renglones.push('mutación'); v1.renglones[0].alineado = 'mutación'; v1.sinResponder = -1;
  exactoPI(esperar, validacionDePE(estado), VALIDACION_BASE_PE, 'calcularValidacion tras mutar el resultado');
  const f1 = finalesDePE(estado), f2 = finalesDePE(estado);
  exactoPI(esperar, JSON.stringify(f1), JSON.stringify(f2), 'calcularFinales dos veces');
  exactoPI(esperar, f1, FINALES_BASE_PE, 'calcularFinales con entradas congeladas');
  esperar(f1 !== f2 && f1.finales !== f2.finales && f1.finales[0] !== f2.finales[0] && f1.sueltos !== f2.sueltos, 'calcularFinales debía devolver objetos y arreglos nuevos');
  f1.finales.push('mutación'); f1.finales[0].texto = 'mutación'; f1.sueltos.push(99); f1.cuenta = -1;
  exactoPI(esperar, finalesDePE(estado), FINALES_BASE_PE, 'calcularFinales tras mutar el resultado');
  const resultado = congelar(finalesDePE(estado));
  const fotoResultado = JSON.stringify(resultado);
  const s1 = MotorCalculo.calcularEstadoFinal(resultado), s2 = MotorCalculo.calcularEstadoFinal(resultado);
  exactoPI(esperar, s1, estadoPE('conAvisos', 6, 2), 'calcularEstadoFinal con el resultado congelado');
  exactoPI(esperar, JSON.stringify(s1), JSON.stringify(s2), 'calcularEstadoFinal dos veces');
  esperar(s1 !== s2, 'calcularEstadoFinal debía devolver un objeto nuevo');
  s1.estado = 'mutación'; s1.finales = -1;
  exactoPI(esperar, MotorCalculo.calcularEstadoFinal(resultado), estadoPE('conAvisos', 6, 2), 'calcularEstadoFinal tras mutar el resultado');
  exactoPI(esperar, [JSON.stringify(estado), JSON.stringify(resultado)], [foto, fotoResultado], 'las entradas no cambiaron');
  // Los resultados no comparten referencias con la entrada.
  const compartido = baseH3PE();
  const rv = validacionDePE(compartido), rf = finalesDePE(compartido);
  esperar(rv.renglones !== compartido.objetivos && rf.finales !== compartido.objetivos && rf.sueltos !== compartido.alineamientos[13], 'los resultados no comparten arreglos con la entrada');
  esperar(rf.finales.every((f) => compartido.objetivos.indexOf(f) === -1 && compartido.adn.mision.indexOf(f) === -1 && compartido.adn.vision.indexOf(f) === -1), 'los finales no son los elementos de la entrada');

  // Ningún arreglo ni objeto del resultado es uno de la entrada, tampoco cuando las listas están vacías (una lista vacía de la entrada no se devuelve).
  const referenciasDe = (valor, conjunto) => {
    if (valor !== null && typeof valor === 'object' && !conjunto.has(valor)) { conjunto.add(valor); Object.values(valor).forEach((hijo) => referenciasDe(hijo, conjunto)); }
    return conjunto;
  };
  const vacioH3 = baseH3PE(); vacioH3.objetivos = []; vacioH3.adn = sinAdnPE(); vacioH3.alineamientos = {}; vacioH3.generales = []; vacioH3.alineamientosGenerales = {};
  [['base', baseH3PE()], ['vacío', vacioH3], ['raros', { objetivos: [{ id: 13 }], adn: { mision: [{ id: 17, respuesta: 'SÍ' }], vision: [] }, alineamientos: { 13: [17] }, generales: [{ id: 1 }], alineamientosGenerales: { 13: [1], 17: [1] } }]].forEach(([nombre, e]) => {
    const entradas = referenciasDe(e, new Set());
    const salidas = referenciasDe([validacionDePE(e), finalesDePE(e), estadoFinalDePE(e)], new Set());
    exactoPI(esperar, [...salidas].filter((x) => entradas.has(x)).length, 0, 'ninguna referencia compartida con la entrada: ' + nombre);
  });

  // Entradas que equivalen a vacío, una por una y con el resto del estado base.
  const aVacio = (parametro, invalidos, esperadoValidacion, esperadoFinales) => {
    invalidos.forEach((invalido) => {
      const e = baseH3PE(); e[parametro] = invalido;
      const et = parametro + ' = ' + (invalido === undefined ? 'undefined' : JSON.stringify(invalido));
      if (esperadoValidacion !== null) exactoPI(esperar, validacionDePE(e), esperadoValidacion, 'calcularValidacion con ' + et);
      exactoPI(esperar, finalesDePE(e), esperadoFinales, 'calcularFinales con ' + et);
    });
  };
  const comoArreglo = { 0: { id: 13, texto: 'x' }, length: 1 };
  aVacio('objetivos', [undefined, null, 'x', 5, true, {}, comoArreglo], { renglones: [], sinResponder: 0 }, SIN_OBJETIVOS_PE);
  const adnComoArreglo = { 0: { id: 17, texto: 'a', respuesta: 'SÍ' }, length: 1 };
  aVacio('adn', [undefined, null, 'x', 5, true, [], {}, { mision: 'x', vision: null }, { mision: adnComoArreglo, vision: adnComoArreglo }, [{ id: 17, respuesta: 'SÍ' }]], VALIDACION_NINGUNA_PE, VACIO_PE);
  const conLlaves = Object.assign([], { 13: [17, 19, 20] });
  aVacio('alineamientos', [undefined, null, 'x', 5, true, [], [[17]], conLlaves], VALIDACION_NINGUNA_PE, SIN_OBJETIVOS_PE);
  aVacio('generales', [undefined, null, 'x', 5, true, {}, { 0: { id: 1, texto: 'x' }, length: 1 }], null, FINALES_SIN_GENERALES_PE);
  aVacio('alineamientosGenerales', [undefined, null, 'x', 5, true, [], Object.assign([], { 13: [1] })], null, FINALES_SIN_GENERALES_PE);
  // Con solo una de las dos listas de ADN: la que falta equivale a vacía.
  const soloMision = baseH3PE(); soloMision.adn = { mision: soloMision.adn.mision };
  exactoPI(esperar, validacionDePE(soloMision), validacionPE([13, 14, 15, 16], [true, false, false, true], 0), 'adn sin la lista de visión: validación');
  exactoPI(esperar, finalesDePE(soloMision), resultadoFinalesPE([F_OE1_PE, finalPE('objetivo', 4, 16, 'Fortalecer la liquidez de la institución', false), F_AM1_PE, F_AM3_PE], [2, 4]), 'adn sin la lista de visión: finales');
  const soloVision = baseH3PE(); soloVision.adn = { vision: soloVision.adn.vision, mision: null };
  exactoPI(esperar, validacionDePE(soloVision), validacionPE([13, 14, 15, 16], [true, true, false, false], 0), 'adn sin la lista de misión: validación');
  // Un estado con ids de ADN y de generales que no existen: nada de eso rompe.
  const todosInvalidos = MotorCalculo.calcularFinales(undefined, undefined, undefined, undefined, undefined);
  exactoPI(esperar, todosInvalidos, VACIO_PE, 'los cinco parámetros undefined');
  exactoPI(esperar, MotorCalculo.calcularValidacion(undefined, undefined, undefined), { renglones: [], sinResponder: 0 }, 'los tres parámetros undefined');
  exactoPI(esperar, MotorCalculo.calcularValidacion(), { renglones: [], sinResponder: 0 }, 'calcularValidacion sin argumentos');

  // Renglones que no son objetos cuentan en la numeración: equivalen a un renglón {} sin id, sin texto y sin respuesta.
  const noObjetos = [null, 'x', 5, undefined, [], true];
  const raros = noObjetos.concat([{ id: 13 }]);
  const adnUno = { mision: [{ id: 17, respuesta: 'SÍ' }], vision: [] };
  const rv2 = MotorCalculo.calcularValidacion(raros, adnUno, { 13: [17] });
  exactoPI(esperar, rv2.renglones.map((r) => r.objetivo), [null, null, null, null, null, null, 13], 'renglones raros: objetivo');
  exactoPI(esperar, rv2.renglones.map((r) => r.alineado), [false, false, false, false, false, false, true], 'renglones raros: alineado');
  const rf2 = MotorCalculo.calcularFinales(raros, adnUno, { 13: [17] }, [], {});
  exactoPI(esperar, rf2, resultadoFinalesPE([finalPE('objetivo', 7, 13, '', false, true), finalPE('adnMision', 1, 17, '', false, true)], [1, 2]), 'renglones raros: el objetivo es final con numero 7');
  const huecos = [, { id: 13 }];
  exactoPI(esperar, MotorCalculo.calcularValidacion(huecos, adnUno, { 13: [17] }).renglones, [{ objetivo: null, alineado: false }, { objetivo: 13, alineado: true }], 'un hueco de un arreglo disperso cuenta como un renglón {}');
  exactoPI(esperar, MotorCalculo.calcularFinales(huecos, adnUno, { 13: [17] }, [], {}).finales[0].numero, 2, 'un hueco cuenta en la numeración');
  // Huecos de arreglo disperso en las listas del ADN: cuentan como sin responder y conservan la numeración de los finales (CD37). Marcas que apuntan al identificador de otra lista (un ADN, un objetivo o un objetivo general que no son los de esa lista) no alinean ni hacen entrar a nadie: la existencia de un ADN y de un objetivo general se decide solo con su propia lista (CD38, CD39).
  {
    const huecosAdn = { mision: [, { id: 17, respuesta: 'SÍ' }], vision: [, ,] };
    exactoPI(esperar, MotorCalculo.calcularValidacion([], huecosAdn, {}).sinResponder, 3, 'huecos del ADN: cuentan como sin responder');
    const huecosSi = { mision: [, { id: 17, texto: 'A', respuesta: 'SÍ' }], vision: [, { id: 21, texto: 'B', respuesta: 'SÍ' }] };
    exactoPI(esperar, MotorCalculo.calcularFinales([], huecosSi, {}, [], {}), resultadoFinalesPE([finalPE('adnMision', 2, 17, 'A', false), finalPE('adnVision', 2, 21, 'B', false)], [1, 2]), 'huecos del ADN: cada ADN conserva su número en la lista de origen');
    const rotulosBase = ['OE1', 'OE2', 'OE4', 'AM1', 'AM3', 'AV2'];
    const alineadosDe = (estado) => finalesDePE(estado).finales.map((final) => final.alineado);
    exactoPI(esperar, alineadosDe(baseH3PE()), [true, true, false, true, false, true], 'mezcla de listas: alineados del estado base');
    [[17], [14], [17, 14], [21, 16]].forEach((marcas) => {
      const estadoOe1 = conGeneralesPE({ 13: marcas });
      exactoPI(esperar, alineadosDe(estadoOe1), [false, true, false, true, false, true], 'OE1 con marcas generales ' + marcas + ' que no son de objetivos generales: alineado');
      exactoPI(esperar, finalesDePE(estadoOe1).sueltos, [1, 3, 5], 'OE1 con marcas generales ' + marcas + ' que no son de objetivos generales: sueltos');
    });
    [[13], [19], [13, 19]].forEach((marcas) => {
      const estadoAm1 = conGeneralesPE({ 17: marcas });
      exactoPI(esperar, alineadosDe(estadoAm1), [true, true, false, false, false, true], 'AM1 con marcas generales ' + marcas + ' que no son de objetivos generales: alineado');
      exactoPI(esperar, finalesDePE(estadoAm1).sueltos, [3, 4, 5], 'AM1 con marcas generales ' + marcas + ' que no son de objetivos generales: sueltos');
    });
    [[1], [2, 3, 4], [13], [14, 15, 16], [1, 13]].forEach((marcas) => {
      const estadoO15 = conAlineamientosPE({ 15: marcas });
      exactoPI(esperar, rotulosPE(finalesDePE(estadoO15)), rotulosBase, 'objetivo 15 con marcas ' + marcas + ' que no son de ADN: no entra a los finales');
      exactoPI(esperar, validacionDePE(estadoO15).renglones[2].alineado, false, 'objetivo 15 con marcas ' + marcas + ' que no son de ADN: no está alineado');
    });
  }
  // ADN: [null, ADN] deja al ADN como el numero 2 y el renglón null cuenta como sin responder.
  const adnConNulo = { mision: [null, { id: 17, texto: 'A', respuesta: 'SÍ' }], vision: [undefined, 'x', { id: 21, texto: 'B', respuesta: 'NO' }] };
  exactoPI(esperar, MotorCalculo.calcularValidacion([{ id: 13 }], adnConNulo, { 13: [17] }), { renglones: [{ objetivo: 13, alineado: true }], sinResponder: 3 }, 'ADN con renglones que no son objetos: sinResponder');
  exactoPI(esperar, MotorCalculo.calcularFinales([], adnConNulo, {}, [], {}), resultadoFinalesPE([finalPE('adnMision', 2, 17, 'A', false)], [1]), 'ADN con renglones que no son objetos: finales');
  // Los renglones de los objetivos generales que no son objetos no existen como objetivos generales y no estorban a los que sí existen.
  const adnLocal = { mision: [{ id: 17, texto: 'A', respuesta: 'SÍ' }], vision: [] };
  exactoPI(esperar, MotorCalculo.calcularFinales([{ id: 13, texto: 'o' }], adnLocal, { 13: [17] }, [null, 'x', 5, undefined, { id: 1 }], { 13: [null, undefined, 'x', 1], 17: [null, undefined] }).finales.map((f) => f.alineado), [true, false], 'generales que no son objetos');

  // Identificadores inválidos: nunca alinean y se devuelven sin cambio (el id undefined sale como null).
  const marcasPara = (id) => ({ [String(id)]: [17], undefined: [17], null: [17], NaN: [17], true: [17], 13: [17] });
  const adnSi = { mision: [{ id: 17, texto: 'A', respuesta: 'SÍ' }], vision: [] };
  const idsInvalidos = [['13', '13'], [null, null], [NaN, NaN], [true, true], [undefined, null], [[13], [13]], [{ n: 13 }, { n: 13 }]];
  idsInvalidos.forEach(([id, devuelto], k) => {
    const objetivo = id === undefined ? { texto: 'sin id' } : { id, texto: 't' };
    const rv3 = MotorCalculo.calcularValidacion([objetivo], adnSi, marcasPara(id));
    esperar(Object.is(rv3.renglones[0].objetivo, devuelto) || JSON.stringify(rv3.renglones[0].objetivo) === JSON.stringify(devuelto), 'el id inválido ' + k + ' debía volver tal cual: ' + JSON.stringify(rv3.renglones[0].objetivo));
    exactoPI(esperar, rv3.renglones[0].alineado, false, 'el id inválido ' + k + ' no alinea aunque su llave tenga la marca');
    exactoPI(esperar, MotorCalculo.calcularFinales([objetivo], adnSi, marcasPara(id), [], {}).finales.map(rotuloPE), ['AM1'], 'el id inválido ' + k + ' no es final');
  });
  esperar(Number.isNaN(MotorCalculo.calcularValidacion([{ id: NaN }], adnSi, { NaN: [17] }).renglones[0].objetivo), 'un id NaN vuelve como NaN');
  esperar(MotorCalculo.calcularValidacion([{ id: null }], adnSi, {}).renglones[0].objetivo === null, 'un id null vuelve como null');
  esperar(MotorCalculo.calcularValidacion([{ id: '13' }], adnSi, {}).renglones[0].objetivo === '13', 'un id de texto vuelve como texto');
  // Los identificadores infinitos no son números finitos: ni el objetivo, ni el ADN, ni el objetivo general existen o alinean.
  [Infinity, -Infinity].forEach((infinito) => {
    const llave = String(infinito);
    exactoPI(esperar, MotorCalculo.calcularValidacion([{ id: infinito }], adnSi, { [llave]: [17] }).renglones[0].alineado, false, 'un objetivo con id ' + llave + ' no alinea');
    exactoPI(esperar, MotorCalculo.calcularValidacion([{ id: 13 }], { mision: [{ id: infinito, respuesta: 'SÍ' }], vision: [] }, { 13: [infinito] }).renglones[0].alineado, false, 'un ADN con id ' + llave + ' no existe');
    const finalesInf = MotorCalculo.calcularFinales([{ id: 13 }], { mision: [{ id: 17, respuesta: 'SÍ' }], vision: [] }, { 13: [17] }, [{ id: infinito }], { 13: [infinito], 17: [infinito] });
    exactoPI(esperar, finalesInf.finales.map((f) => f.alineado), [false, false], 'un objetivo general con id ' + llave + ' no existe');
  });
  // Marcas en texto no alinean; las repetidas alinean una sola vez; una llave solo heredada no alinea; una llave que no es un arreglo tampoco.
  const unObjetivo = [{ id: 13, texto: 'O' }];
  const alinea = (marcas) => MotorCalculo.calcularValidacion(unObjetivo, adnSi, marcas).renglones[0].alineado;
  exactoPI(esperar, alinea({ 13: ['17'] }), false, 'marca en texto');
  exactoPI(esperar, alinea({ 13: [17, 17, 17] }), true, 'marcas repetidas');
  exactoPI(esperar, MotorCalculo.calcularFinales(unObjetivo, adnSi, { 13: [17, 17, 17] }, [], {}).finales.map(rotuloPE), ['OE1', 'AM1'], 'marcas repetidas: el objetivo entra una sola vez');
  exactoPI(esperar, alinea(Object.create({ 13: [17] })), false, 'llave solo heredada');
  exactoPI(esperar, alinea({ 13: 17 }), false, 'la llave es un número y no un arreglo');
  exactoPI(esperar, alinea({ 13: '17' }), false, 'la llave es un texto y no un arreglo');
  exactoPI(esperar, alinea({ 13: { 0: 17, length: 1 } }), false, 'la llave es un objeto con forma de arreglo');
  exactoPI(esperar, alinea({ hasOwnProperty: 5, 13: [17] }), true, 'una llave llamada hasOwnProperty no estorba');
  exactoPI(esperar, alinea({ 13: [null, undefined, NaN, {}, [17], 17] }), true, 'marcas basura mezcladas con una marca válida');
  exactoPI(esperar, alinea({ 13: [null, undefined, NaN, {}, [17], '17'] }), false, 'solo marcas basura');
  const heredadaGeneral = MotorCalculo.calcularFinales(unObjetivo, adnSi, { 13: [17] }, [{ id: 1, texto: 'g' }], Object.create({ 13: [1], 17: [1] }));
  exactoPI(esperar, heredadaGeneral.finales.map((f) => f.alineado), [false, false], 'llave solo heredada en alineamientosGenerales');
  // ADN con id de texto, NaN o sin id: no existe como ADN para alinear y no recibe marcas.
  const adnRaros = { mision: [{ id: '17', texto: 'A', respuesta: 'SÍ' }, { id: NaN, texto: 'B', respuesta: 'SÍ' }, { texto: 'C', respuesta: 'SÍ' }, { id: null, texto: 'D', respuesta: 'SÍ' }], vision: [] };
  exactoPI(esperar, MotorCalculo.calcularValidacion(unObjetivo, adnRaros, { 13: ['17', 17, NaN, null, undefined] }).renglones[0].alineado, false, 'ADN con ids que no son números finitos no existen');
  const rAdnRaros = MotorCalculo.calcularFinales(unObjetivo, adnRaros, { 13: ['17', 17, NaN, null, undefined] }, [], {});
  exactoPI(esperar, rAdnRaros.finales.map((f) => [f.origen, f.numero, f.id === undefined ? 'indefinido' : (typeof f.id === 'number' && Number.isNaN(f.id) ? 'NaN' : f.id)]),
    [['adnMision', 1, '17'], ['adnMision', 2, 'NaN'], ['adnMision', 3, null], ['adnMision', 4, null]], 'ADN con ids raros: entran por su respuesta y el id sale tal cual (sin id sale null)');
  // Dos ADN con el mismo id no se deduplican: cada uno entra por su respuesta y cada renglón cuenta.
  const adnRepetidos = { mision: [{ id: 17, texto: 'A', respuesta: 'SÍ' }, { id: 17, texto: 'B', respuesta: '' }, { id: 17, texto: 'C', respuesta: 'SÍ' }], vision: [] };
  exactoPI(esperar, MotorCalculo.calcularValidacion(unObjetivo, adnRepetidos, { 13: [17] }), { renglones: [{ objetivo: 13, alineado: true }], sinResponder: 1 }, 'ADN con id repetido: sinResponder cuenta cada uno');
  exactoPI(esperar, MotorCalculo.calcularFinales(unObjetivo, adnRepetidos, { 13: [17] }, [], {}).finales.map((f) => [rotuloPE(f), f.texto]), [['OE1', 'O'], ['AM1', 'A'], ['AM3', 'C']], 'ADN con id repetido: entran los dos con SÍ, por separado');

  // Identificadores raros: fuera de orden, repetidos, 0, negativos, fraccionarios y -0. La lista sigue el orden de la lista y no el de los ids, los ids
  // repetidos no se deduplican, la llave se arma con String(id) (la del -0 es "0") y la comparación es === (el 0 de una marca alinea al ADN de id -0).
  const objetivosRaros = [30, 0, -3, 1.5, -0, 30, 8, 7].map((id, k) => ({ id, texto: ['O30a', 'O0', 'O-3', 'O1.5', 'O-0', 'O30b', 'O8', 'O7'][k] }));
  esperar(Object.is(objetivosRaros[4].id, -0), 'el id del objetivo de la posición 5 debía llegar como -0');
  const rarosEntrada = {
    objetivos: objetivosRaros,
    adn: { mision: [{ id: 40, texto: 'M1', respuesta: 'SÍ' }, { id: -0, texto: 'M0', respuesta: 'NO' }], vision: [] },
    alineamientos: { 30: [40], 0: [40], '-3': [40], 1.5: [40], 8: [41], 7: [0] },
    generales: [{ id: 100, texto: 'G' }],
    alineamientosGenerales: { 30: [100], 0: [100], '-3': [100], 1.5: [100], 7: [100], 40: [999] }
  };
  const vr = validacionDePE(rarosEntrada);
  exactoPI(esperar, vr.renglones.map((r) => r.objetivo), [30, 0, -3, 1.5, 0, 30, 8, 7], 'ids raros: objetivo de cada renglón, en el orden de la lista');
  esperar(Object.is(vr.renglones[4].objetivo, -0), 'ids raros: el -0 vuelve como -0');
  exactoPI(esperar, vr.renglones.map((r) => r.alineado), [true, true, true, true, true, true, false, true], 'ids raros: alineado (el 8 apunta al ADN 41 que no existe y el 7 al ADN de id -0)');
  exactoPI(esperar, vr.sinResponder, 0, 'ids raros: sinResponder');
  const fr = finalesDePE(rarosEntrada);
  exactoPI(esperar, fr.cuenta, 8, 'ids raros: cuenta');
  exactoPI(esperar, fr.finales.map((f) => [f.origen, f.numero]), [['objetivo', 1], ['objetivo', 2], ['objetivo', 3], ['objetivo', 4], ['objetivo', 5], ['objetivo', 6], ['objetivo', 8], ['adnMision', 1]], 'ids raros: origen y numero');
  exactoPI(esperar, fr.finales.map((f) => f.id), [30, 0, -3, 1.5, 0, 30, 7, 40], 'ids raros: id de cada final');
  esperar(Object.is(fr.finales[4].id, -0), 'ids raros: el -0 del final 5 vuelve como -0');
  exactoPI(esperar, fr.finales.map((f) => f.texto), ['O30a', 'O0', 'O-3', 'O1.5', 'O-0', 'O30b', 'O7', 'M1'], 'ids raros: texto de cada final');
  exactoPI(esperar, fr.finales.map((f) => f.alineado), [true, true, true, true, true, true, true, false], 'ids raros: alineado con los objetivos generales');
  exactoPI(esperar, fr.sueltos, [8], 'ids raros: sueltos');
  exactoPI(esperar, MotorCalculo.calcularEstadoFinal(fr), estadoPE('conAvisos', 8, 1), 'ids raros: estado final');
  // Ids raros también en los ADN y en los objetivos generales: negativos, fraccionarios, 0 y -0.
  const raros2 = {
    objetivos: [{ id: 2, texto: 'a' }],
    adn: {
      mision: [{ id: -3, texto: 'm1', respuesta: 'SÍ' }, { id: 1.5, texto: 'm2', respuesta: 'SÍ' }, { id: 0, texto: 'm3', respuesta: 'SÍ' }],
      vision: [{ id: -0, texto: 'v1', respuesta: 'SÍ' }]
    },
    alineamientos: { 2: [-0] },
    generales: [{ id: -3, texto: '' }, { id: 1.5, texto: 'g' }, { id: 0, texto: 'z' }],
    alineamientosGenerales: { 2: [1.5], '-3': [-3], 1.5: [-0], 0: [999] }
  };
  const fr2 = finalesDePE(raros2);
  exactoPI(esperar, fr2.finales.map((f) => [f.origen, f.numero, f.id, f.alineado]), [['objetivo', 1, 2, true], ['adnMision', 1, -3, true], ['adnMision', 2, 1.5, true], ['adnMision', 3, 0, false], ['adnVision', 1, 0, false]], 'ids raros en ADN y generales');
  exactoPI(esperar, [fr2.cuenta, fr2.sueltos], [5, [4, 5]], 'ids raros en ADN y generales: cuenta y sueltos');
  exactoPI(esperar, validacionDePE(raros2).renglones, [{ objetivo: 2, alineado: true }], 'el 0 de una marca alinea al ADN con id 0 y al de id -0');
  exactoPI(esperar, validacionDePE(Object.assign({}, raros2, { alineamientos: { 2: [-3] } })).renglones[0].alineado, true, 'una marca a un ADN con id negativo');
  exactoPI(esperar, validacionDePE(Object.assign({}, raros2, { alineamientos: { 2: [1.5] } })).renglones[0].alineado, true, 'una marca a un ADN con id fraccionario');
  exactoPI(esperar, validacionDePE(Object.assign({}, raros2, { alineamientos: { 2: [2] } })).renglones[0].alineado, false, 'una marca al propio objetivo no alinea');

  // Respuestas: solo "SÍ" y "NO" exactos cuentan como respondidas; solo "SÍ" entra como final.
  const conRespuesta = (respuesta, sinCampo) => ({ mision: [sinCampo ? { id: 17, texto: 'A' } : { id: 17, texto: 'A', respuesta }], vision: [] });
  exactoPI(esperar, MotorCalculo.calcularValidacion([], conRespuesta('SÍ'), {}).sinResponder, 0, 'SÍ está respondida');
  exactoPI(esperar, MotorCalculo.calcularValidacion([], conRespuesta('NO'), {}).sinResponder, 0, 'NO está respondida');
  exactoPI(esperar, MotorCalculo.calcularFinales([], conRespuesta('SÍ'), {}, [], {}).cuenta, 1, 'SÍ entra como final');
  exactoPI(esperar, MotorCalculo.calcularFinales([], conRespuesta('NO'), {}, [], {}).cuenta, 0, 'NO no entra');
  ['sí', 'SI', 'Sí', ' SÍ', 'SÍ ', 'no', 'No', ' NO', 'NO ', 'SÍ', true, false, null, undefined, 1, 0, 'TAL VEZ', '', [], {}, ['SÍ'], NaN].forEach((respuesta) => {
    const et = 'respuesta ' + (typeof respuesta === 'string' ? JSON.stringify(respuesta) : String(respuesta));
    exactoPI(esperar, MotorCalculo.calcularValidacion([], conRespuesta(respuesta), {}).sinResponder, 1, et + ' cuenta como sin responder');
    exactoPI(esperar, MotorCalculo.calcularFinales([], conRespuesta(respuesta), {}, [], {}).cuenta, 0, et + ' no entra como final');
  });
  exactoPI(esperar, MotorCalculo.calcularValidacion([], conRespuesta(undefined, true), {}).sinResponder, 1, 'sin el campo respuesta cuenta como sin responder');
  const respuestaOriginal = { id: 17, texto: 'A', respuesta: 'TAL VEZ' };
  MotorCalculo.calcularValidacion([], { mision: [respuestaOriginal], vision: [] }, {});
  exactoPI(esperar, respuestaOriginal.respuesta, 'TAL VEZ', 'la respuesta inválida se conserva');

  // Textos: se devuelven sin recortar ni cambiar; los que no son texto salen como ""; sinDescripcion sigue a tieneDescripcion.
  [
    ['   ', '   ', true], ['\t\n\r', '\t\n\r', true], ['', '', true], [null, '', true], [5, '', true], [undefined, '', true], [{}, '', true], [['a'], '', true], [true, '', true],
    ['  a  ', '  a  ', false], ['Primera línea\nSegunda línea con "comillas" y d\'apóstrofe', 'Primera línea\nSegunda línea con "comillas" y d\'apóstrofe', false], [' ', ' ', false], ['0', '0', false]
  ].forEach(([entrada, texto, sinDescripcion], k) => {
    const e = {
      objetivos: [{ id: 1, texto: entrada }], alineamientos: { 1: [2] }, generales: [], alineamientosGenerales: {},
      adn: { mision: [{ id: 2, texto: entrada, respuesta: 'SÍ' }], vision: [{ id: 3, texto: entrada, respuesta: 'SÍ' }] }
    };
    exactoPI(esperar, finalesDePE(e).finales.map((f) => [f.texto, f.sinDescripcion]), [[texto, sinDescripcion], [texto, sinDescripcion], [texto, sinDescripcion]], 'texto ' + k + ': ' + JSON.stringify(entrada));
  });
  const sinCampoTexto = MotorCalculo.calcularFinales([{ id: 1 }], { mision: [{ id: 2, respuesta: 'SÍ' }], vision: [] }, { 1: [2] }, [], {});
  exactoPI(esperar, sinCampoTexto.finales.map((f) => [f.texto, f.sinDescripcion]), [['', true], ['', true]], 'sin el campo texto');

  // PA.35 (ii): una marca a un ADN que no existe se ignora; si era la única, el objetivo queda en NO.
  exactoPI(esperar, validacionDePE(conAlineamientosPE({ 13: [7] })).renglones[0].alineado, false, 'PA.35 (ii): marca a un ADN que no existe');
  exactoPI(esperar, validacionDePE(conAlineamientosPE({ 13: [7, 17] })).renglones[0].alineado, true, 'PA.35 (ii): con una marca válida');
  exactoPI(esperar, rotulosPE(finalesDePE(conAlineamientosPE({ 16: [7] }))), ['OE1', 'OE2', 'AM1', 'AM3', 'AV2'], 'PA.35 (ii): OE4 con solo una marca inexistente sale de la lista');
  // (iii): un alineamiento guardado para el objetivo 99 no agrega renglones ni finales.
  const conNoventa = conAlineamientosPE({ 99: [17, 18] });
  exactoPI(esperar, validacionDePE(conNoventa), VALIDACION_BASE_PE, 'PA.35 (iii): sin renglones nuevos');
  exactoPI(esperar, finalesDePE(conNoventa), FINALES_BASE_PE, 'PA.35 (iii): sin finales nuevos');
  // (iv): "TAL VEZ" cuenta como sin responder y se conserva.
  const talVez = baseH3PE(); talVez.adn.vision[0].respuesta = 'TAL VEZ';
  const fotoTalVez = JSON.stringify(talVez);
  exactoPI(esperar, validacionDePE(talVez).sinResponder, 1, 'PA.35 (iv): sin responder');
  exactoPI(esperar, JSON.stringify(talVez), fotoTalVez, 'PA.35 (iv): se conserva');
  // (v): una marca a un objetivo general que no existe se ignora; si era la única, el final queda suelto.
  const noveno = finalesDePE(conGeneralesPE({ 13: [9] }));
  exactoPI(esperar, [noveno.finales[0].alineado, noveno.sueltos], [false, [1, 3, 5]], 'PA.35 (v): marca a un general que no existe');
  const novenoValido = finalesDePE(conGeneralesPE({ 13: [9, 1] }));
  exactoPI(esperar, [novenoValido.finales[0].alineado, novenoValido.sueltos], [true, [3, 5]], 'PA.35 (v): con una marca válida');
  exactoPI(esperar, finalesDePE(conGeneralesPE({ 99: [1] })), FINALES_BASE_PE, 'PA.35 (v): la llave de un origen que no existe no cambia nada');
  // Sin tope: 51 objetivos alineados, 10 ADN de misión y 10 de visión con SÍ dan 71 finales, y 71 sueltos sin alineamientos generales.
  const sinTope = { objetivos: [], alineamientos: {}, adn: { mision: [], vision: [] }, generales: [], alineamientosGenerales: {} };
  for (let k = 1; k <= 51; k++) { sinTope.objetivos.push({ id: k, texto: 'O' + k }); sinTope.alineamientos[k] = [52]; }
  for (let k = 1; k <= 10; k++) {
    sinTope.adn.mision.push({ id: 51 + k, texto: 'M' + k, respuesta: 'SÍ' });
    sinTope.adn.vision.push({ id: 61 + k, texto: 'V' + k, respuesta: 'SÍ' });
  }
  const rt = finalesDePE(sinTope);
  exactoPI(esperar, [rt.cuenta, rt.finales.length, rt.sueltos.length, rt.sueltos[0], rt.sueltos[70]], [71, 71, 71, 1, 71], 'sin tope: 71 finales y 71 sueltos');
  exactoPI(esperar, estadoFinalDePE(sinTope), estadoPE('conAvisos', 71, 71), 'sin tope: estado final');

  // calcularEstadoFinal: lo que no es un objeto o no tiene un arreglo finales equivale a cero finales, y solo se lee el arreglo finales.
  [undefined, null, 'x', 5, true, {}, { finales: 'x' }, { finales: null }, { finales: [] }, { finales: { 0: { alineado: true }, length: 1 } }, [], [{ alineado: true }],
    { cuenta: 99, sueltos: [1, 2, 3], finales: [] }].forEach((entrada, k) => {
    exactoPI(esperar, MotorCalculo.calcularEstadoFinal(entrada), estadoPE('sinFinales', 0, 0), 'estado final de la entrada ' + k);
  });
  exactoPI(esperar, MotorCalculo.calcularEstadoFinal(), estadoPE('sinFinales', 0, 0), 'calcularEstadoFinal sin argumentos');
  exactoPI(esperar, MotorCalculo.calcularEstadoFinal({ finales: [{ alineado: true }] }), estadoPE('listo', 1, 0), 'un final alineado');
  [[{ alineado: false }], [{}], [null], [{ alineado: 'true' }], [{ alineado: 1 }], [undefined], ['x'], [[]], [{ alineado: null }]].forEach((lista, k) => {
    exactoPI(esperar, MotorCalculo.calcularEstadoFinal({ finales: lista }), estadoPE('conAvisos', 1, 1), 'un final que no es exactamente true cuenta como suelto ' + k);
  });
  exactoPI(esperar, MotorCalculo.calcularEstadoFinal({ finales: [{ alineado: true }, { alineado: false }] }), estadoPE('conAvisos', 2, 1), 'un alineado y un suelto');
  exactoPI(esperar, MotorCalculo.calcularEstadoFinal({ cuenta: 0, sueltos: [], finales: [{ alineado: true }] }), estadoPE('listo', 1, 0), 'no lee cuenta ni sueltos');
  exactoPI(esperar, MotorCalculo.calcularEstadoFinal({ cuenta: 5, sueltos: [1, 2, 3, 4, 5], finales: [{ alineado: true }, { alineado: true }] }), estadoPE('listo', 2, 0), 'cuenta y sueltos incoherentes se ignoran');
  exactoPI(esperar, MotorCalculo.calcularEstadoFinal({ finales: [{ alineado: true }, { alineado: true }, { alineado: true }] }), estadoPE('listo', 3, 0), 'tres alineados');
  exactoPI(esperar, MotorCalculo.calcularEstadoFinal({ finales: [{ alineado: false }, { alineado: false }, { alineado: true }] }), estadoPE('conAvisos', 3, 2), 'dos sueltos de tres');

  // Ningún método llama a otro (CD41) y ninguno depende de this: se sustituyen por espías y se llama a cada original suelto, sin el objeto.
  const originales = { v: MotorCalculo.calcularValidacion, f: MotorCalculo.calcularFinales, e: MotorCalculo.calcularEstadoFinal };
  const llamadas = { v: 0, f: 0, e: 0 };
  try {
    MotorCalculo.calcularValidacion = function (...argumentos) { llamadas.v++; return originales.v.apply(MotorCalculo, argumentos); };
    MotorCalculo.calcularFinales = function (...argumentos) { llamadas.f++; return originales.f.apply(MotorCalculo, argumentos); };
    MotorCalculo.calcularEstadoFinal = function (...argumentos) { llamadas.e++; return originales.e.apply(MotorCalculo, argumentos); };
    const b = baseH3PE();
    exactoPI(esperar, originales.v(b.objetivos, b.adn, b.alineamientos), VALIDACION_BASE_PE, 'calcularValidacion llamado suelto');
    exactoPI(esperar, [llamadas.v, llamadas.f, llamadas.e], [0, 0, 0], 'calcularValidacion no llama a ningún método');
    exactoPI(esperar, originales.f(b.objetivos, b.adn, b.alineamientos, b.generales, b.alineamientosGenerales), FINALES_BASE_PE, 'calcularFinales llamado suelto');
    exactoPI(esperar, [llamadas.v, llamadas.f, llamadas.e], [0, 0, 0], 'calcularFinales no llama a ningún método');
    exactoPI(esperar, originales.e(FINALES_BASE_PE), estadoPE('conAvisos', 6, 2), 'calcularEstadoFinal llamado suelto');
    exactoPI(esperar, [llamadas.v, llamadas.f, llamadas.e], [0, 0, 0], 'calcularEstadoFinal no llama a ningún método');
  } finally {
    MotorCalculo.calcularValidacion = originales.v;
    MotorCalculo.calcularFinales = originales.f;
    MotorCalculo.calcularEstadoFinal = originales.e;
  }
});

// Módulo 5, Parte A, Validador (Construction II, commit 4 de 13): el campo "umbral" de validarEntrada y listarAdvertencias. Los valores esperados se
// transcriben a mano de las pruebas PA.2, PA.5 a PA.7, PA.20, PA.22, PA.25, PA.27, PA.28, PA.30 y PA.35 y de las reglas E2, E4, E8, E10, E13, E16 y E19 de
// VUP.md; no se derivan de la aplicación. Cada entrada esperada se escribe codigo:indice:participante:campo, con null donde corresponda, y el nivel es
// "advertencia" salvo en fechaNoExiste y umbralInvalido, que son "error". El orden de la lista es parte de lo que se comprueba.
const NIVELES_ERROR_PE = ['fechaNoExiste', 'umbralInvalido'];
const advPE = (hoja, nivel, codigo, indice, participante, campo) => ({ hoja, nivel, codigo, indice, participante, campo });
const avisosPE = (hoja, datos) => Validador.listarAdvertencias(hoja, datos).advertencias;
const lisPE = (hoja, ...entradas) => entradas.map((entrada) => {
  const [codigo, indice, participante, campo] = entrada.split(':');
  return advPE(hoja, NIVELES_ERROR_PE.includes(codigo) ? 'error' : 'advertencia', codigo,
    indice === 'null' ? null : Number(indice), participante === 'null' ? null : Number(participante), campo === 'null' ? null : campo);
});
const HOJAS_EVAL_PE = ['mision', 'vision', 'efi', 'efe'];
const bloqueEvalPE = (hoja, lista, extra) => {
  const bloque = Object.assign({ texto: '', umbrales: {}, votos: [] }, extra || {});
  bloque[hoja === 'mision' || hoja === 'vision' ? 'criterios' : 'factores'] = lista;
  return { [hoja]: bloque };
};
// Un renglón se escribe [descripción, peso, clasificación].
const bloqueFilasPE = (hoja, filas, extra) => bloqueEvalPE(hoja, filas.map(([descripcion, peso, clasificacion], k) => ({ id: k + 1, descripcion, peso, clasificacion })), extra);
// Un valor se escribe [nombre, descripción, calificación].
const listaValoresPE = (filas, extra) => ({ valores: Object.assign({ lista: filas.map(([nombre, descripcion, calificacion], k) => ({ id: k + 1, nombre, descripcion, calificacion })), votos: [] }, extra || {}) });
const fechaPE = (valor) => ({ identidad: { fechaFundacion: valor } });
const datosTextosPE = (hoja, textos) => ({ [hoja]: textos.map((t, k) => ({ id: k + 1, texto: t })) });
const textosAvisosPE = (hoja, cortas) => lisPE(hoja, ...cortas.map((c) => c + ':null:texto'));
const HOJAS_PE = ['informacion', 'mision', 'vision', 'valores', 'efi', 'efe', 'objetivosEstrategicos', 'adnMision', 'adnVision', 'respuestas', 'finales'];
// Los casos de texto de los objetivos estratégicos (X.89), que X.90 repite en las dos listas de ADN. U+00A0 no es de los cuatro caracteres que se recortan.
const CASOS_TEXTOS_PE = [
  [['Optimizar los procesos internos', '  optimizar los procesos internos '], ['textoRepetido:0', 'textoRepetido:1']],
  [[''], ['sinDescripcion:0']],
  [['A', 'a'], ['textoRepetido:0', 'textoRepetido:1']],
  [['A', 'B'], []],
  [['A', 'a', 'A'], ['textoRepetido:0', 'textoRepetido:1', 'textoRepetido:2']],
  [['A', '', '', 'a'], ['textoRepetido:0', 'sinDescripcion:1', 'sinDescripcion:2', 'textoRepetido:3']],
  [['', ''], ['sinDescripcion:0', 'sinDescripcion:1']],
  [['   ', '\t'], ['sinDescripcion:0', 'sinDescripcion:1']],
  [['Á', 'á'], ['textoRepetido:0', 'textoRepetido:1']],
  [['a', 'á'], []],
  [['A B', 'A  B'], []],
  [['A ', 'A'], []],
  [[' ', ' '], ['textoRepetido:0', 'textoRepetido:1']],
  [['I', 'i'], ['textoRepetido:0', 'textoRepetido:1']],
  [['x\n', ' X'], ['textoRepetido:0', 'textoRepetido:1']],
  [['A\r', 'a'], ['textoRepetido:0', 'textoRepetido:1']],
  [['\tA', 'a'], ['textoRepetido:0', 'textoRepetido:1']],
  [[null, 5, undefined, {}, ['a']], ['sinDescripcion:0', 'sinDescripcion:1', 'sinDescripcion:2', 'sinDescripcion:3', 'sinDescripcion:4']]
];

prueba('X.84', 'Validador, campo umbral de validarEntrada: números mayores o iguales que 0, el 0, rechazos, contexto ignorado y campo desconocido (PA.7)', (esperar) => {
  const ACEPTADO = { valido: true, mensaje: null };
  const RECHAZO = { valido: false, mensaje: 'El umbral debe ser un número mayor o igual que 0.' };
  const aceptan = ['0', '2', 0, 2, 2.5, '2.5', '2,5', ' 3 ', '0.0', '+1', '-0', 1000000000];
  const rechazan = ['-1', -1, -0.001, '-0.5', 'abc', '', '   ', null, undefined, NaN, Infinity, -Infinity, 'Infinity', '1e3', true, [], {}, [2], '2 3', '1,2,3', '1.2.3'];
  const contextos = [null, undefined, {}, { nivel: 'fuerte' }];
  aceptan.forEach((valor) => contextos.forEach((contexto, c) => {
    exactoPI(esperar, Validador.validarEntrada('umbral', valor, contexto), ACEPTADO, 'se acepta ' + String(valor) + ' con el contexto ' + c);
  }));
  rechazan.forEach((valor) => contextos.forEach((contexto, c) => {
    exactoPI(esperar, Validador.validarEntrada('umbral', valor, contexto), RECHAZO, 'se rechaza ' + String(valor) + ' con el contexto ' + c);
  }));
  exactoPI(esperar, Validador.validarEntrada('umbral', '0', null).valido, true, 'el 0 vale (PA.7)');
  exactoPI(esperar, Validador.validarEntrada('umbral', '-1', null).valido, false, '"-1" se rechaza (PA.7)');
  exactoPI(esperar, Validador.validarEntrada('umbral', 'abc', null).valido, false, '"abc" se rechaza (PA.7)');
  ['umbrales', 'Umbral', ''].forEach((campo) => {
    exactoPI(esperar, Validador.validarEntrada(campo, '2', null), { valido: false, mensaje: 'Campo desconocido: ' + campo + '.' }, 'campo desconocido ' + JSON.stringify(campo));
  });
  exactoPI(esperar, Validador.validarEntrada.length, 3, 'validarEntrada sigue con tres parámetros');
  // Concordancia con listarAdvertencias: un umbral guardado avisa exactamente cuando no se podría escribir.
  aceptan.concat(rechazan).filter((valor) => valor !== undefined).forEach((valor) => {
    const avisos = avisosPE('mision', { mision: { criterios: [], umbrales: { rojo: valor } } });
    const invalido = avisos.some((aviso) => aviso.codigo === 'umbralInvalido');
    exactoPI(esperar, invalido, !Validador.validarEntrada('umbral', valor, null).valido, 'concordancia con listarAdvertencias para ' + String(valor));
  });
});

prueba('X.85', 'Validador, fecha de fundación de Información General: fechas que no existen, bisiestas, vacías y sin Date (PA.2)', (esperar) => {
  const avisan = ['1998-02-30', '2023-02-29', '2100-02-29', '1900-02-29', '2024-04-31', '2024-13-01', '2024-00-10', '2024-01-00', '2024-01-32', '1998-3-15',
    '15/03/1998', '1998/03/15', '1998-03-15 ', ' 1998-03-15', '98-03-15', '19980315', 19980315, true, 'abc', '2024-02-30', '2023-06-31', '2023-09-31',
    '2023-11-31', '1998-02-3O'];
  const noAvisan = ['1998-03-15', '2024-02-29', '2000-02-29', '1996-02-29', '2023-02-28', '2024-12-31', '1970-01-01', '9999-12-31', '1998-01-31', '2023-04-30',
    '2023-06-30', '2023-09-30', '2023-11-30', '2024-03-31', '1600-02-29', '', '   ', '\t', null, undefined];
  const revisar = (V, etiqueta) => {
    const lista = (datos) => V.listarAdvertencias('informacion', datos).advertencias;
    avisan.forEach((valor) => exactoPI(esperar, lista(fechaPE(valor)), [advPE('informacion', 'error', 'fechaNoExiste', null, null, 'fechaFundacion')], etiqueta + ': avisa ' + JSON.stringify(valor)));
    noAvisan.forEach((valor) => exactoPI(esperar, lista(fechaPE(valor)), [], etiqueta + ': no avisa ' + JSON.stringify(valor)));
    [undefined, null, {}, { identidad: null }, { identidad: 5 }].forEach((datos, k) => exactoPI(esperar, lista(datos), [], etiqueta + ': datos parciales ' + k));
  };
  revisar(Validador, 'con la aplicación');
  // Sin reloj: en esta copia cualquier uso de Date (incluido Date.UTC) lanza una excepción y la prueba falla.
  const sinReloj = cargarApp({ Date: function () { throw new Error('Date no permitido en el Validador'); } });
  revisar(sinReloj.Validador, 'sin Date');
  const otrosProblemas = { identidad: { fechaFundacion: '1998-02-30' }, mision: { criterios: [{ id: 1, descripcion: '' }], umbrales: { rojo: 'abc' } }, objetivosEstrategicos: [{ id: 1, texto: '' }], adnMision: [{ id: 2, texto: '', respuesta: 'x' }] };
  exactoPI(esperar, avisosPE('informacion', otrosProblemas), [advPE('informacion', 'error', 'fechaNoExiste', null, null, 'fechaFundacion')], 'solo el aviso de la fecha aunque haya otros problemas');
  HOJAS_PE.filter((hoja) => hoja !== 'informacion').forEach((hoja) => {
    exactoPI(esperar, avisosPE(hoja, fechaPE('1998-02-30')), [], 'la fecha no avisa en la hoja ' + hoja);
  });
});

prueba('X.86', 'Validador, pesos, suma de pesos y descripción en Misión, Visión, EFI y EFE (PA.5 y PA.6)', (esperar) => {
  const SUMA = 'sumaPesosDistintaDe1:null:null:peso';
  const casos = [
    [[['C1', 2, 4], ['C2', 3, 3], ['C3', 5, 2]], [SUMA]],
    [[['C1', 0.2, 4], ['C2', 0.3, 3], ['C3', 0.5, 2]], []],
    [[['C1', 0.2, 4], ['C2', 0.2, 3]], [SUMA]],
    [[['C1', 0.5, 4], ['C2', 0.5, 3]], []],
    [[['C1', '', 4], ['C2', '', 3]], []],
    [[['C1', 1, 4], ['C2', -1, 3]], ['pesoNegativo:1:null:peso', SUMA]],
    [[['C1', 1, 4], ['C2', '', 3], ['C3', 3, 3]], [SUMA]],
    [[['C1', 0.5, 4], ['C2', 'abc', 3], ['C3', 0.5, 3]], ['pesoNoNumerico:1:null:peso']],
    [[['F1', 20, 4], ['F2', 15, 3], ['F3', 25, 2], ['F4', 20, 1], ['F5', 20, 4]], [SUMA]],
    [[['F1', 0.2, 4], ['F2', 0.15, 3], ['F3', 0.25, 2], ['F4', 0.2, 1], ['F5', 0.2, 4]], []],
    [[['C1', 0.5, 4], ['C2', 0.5, ''], ['C3', 'abc', 3]], ['pesoNoNumerico:2:null:peso']],
    [[['C1', -0.5, 4], ['C2', 1.5, 4]], ['pesoNegativo:0:null:peso']],
    [[['C1', 0.5, 4], ['', 0.5, 3]], ['sinDescripcion:1:null:descripcion']],
    [[['   ', 0.5, 4], ['\t\n', 0.5, 4]], ['sinDescripcion:0:null:descripcion', 'sinDescripcion:1:null:descripcion']],
    [[['a', '0,5', 4], ['b', ' 0.5 ', 4], ['c', null, 4], ['d', undefined, 4], ['e', -0, 4], ['f', '-0', 4], ['g', 0, 4]], []],
    [[['a', Infinity, 4], ['b', NaN, 4], ['c', true, 4], ['d', '1e-1', 4], ['e', '-1', 4], ['f', [], 4], ['g', {}, 4]],
      ['pesoNoNumerico:0:null:peso', 'pesoNoNumerico:1:null:peso', 'pesoNoNumerico:2:null:peso', 'pesoNoNumerico:3:null:peso', 'pesoNegativo:4:null:peso',
        'pesoNoNumerico:5:null:peso', 'pesoNoNumerico:6:null:peso', SUMA]],
    [[['a', 0.5, 3], ['b', 0.498, 3]], [SUMA]],
    [[['a', 0.5, 3], ['b', 0.4996, 3]], []],
    [[['a', 0.3333, 3], ['b', 0.3333, 3], ['c', 0.3334, 3]], []],
    [[], []],
    [[['C1', '   ', 4], ['C2', '\t', 3]], []],
    [[['C1', 0.5, 4], ['C2', '  ', 3]], [SUMA]],
    [[['C1', '', 4]], []],
    [[['C1', 0.5, 4]], [SUMA]]
  ];
  HOJAS_EVAL_PE.forEach((hoja) => {
    casos.forEach(([filas, esperados], k) => {
      exactoPI(esperar, avisosPE(hoja, bloqueFilasPE(hoja, filas)), lisPE(hoja, ...esperados), hoja + ', caso ' + k);
    });
    // Renglones que no son objetos equivalen a {}: cada uno avisa sinDescripcion y no hay pesos.
    exactoPI(esperar, avisosPE(hoja, bloqueEvalPE(hoja, [null, 5, 'x', [], undefined])),
      lisPE(hoja, 'sinDescripcion:0:null:descripcion', 'sinDescripcion:1:null:descripcion', 'sinDescripcion:2:null:descripcion', 'sinDescripcion:3:null:descripcion', 'sinDescripcion:4:null:descripcion'),
      hoja + ', renglones que no son objetos');
    // La descripción de un criterio o factor es la suya: el nombre no la sustituye, y lo que no es un texto no cuenta como descripción.
    exactoPI(esperar, avisosPE(hoja, bloqueEvalPE(hoja, [{ id: 1, nombre: 'Solo nombre', descripcion: '', peso: 1, clasificacion: 3 }])), lisPE(hoja, 'sinDescripcion:0:null:descripcion'), hoja + ', el nombre no sustituye a la descripción');
    exactoPI(esperar, avisosPE(hoja, bloqueEvalPE(hoja, [5, true, null, {}, ['a']].map((d) => ({ descripcion: d })))), lisPE(hoja, 'sinDescripcion:0:null:descripcion', 'sinDescripcion:1:null:descripcion', 'sinDescripcion:2:null:descripcion', 'sinDescripcion:3:null:descripcion', 'sinDescripcion:4:null:descripcion'), hoja + ', descripciones que no son texto');
    // Un arreglo disperso se recorre por posición: los huecos son renglones vacíos.
    const disperso = new Array(3);
    disperso[1] = { descripcion: 'x' };
    exactoPI(esperar, avisosPE(hoja, bloqueEvalPE(hoja, disperso)), lisPE(hoja, 'sinDescripcion:0:null:descripcion', 'sinDescripcion:2:null:descripcion'), hoja + ', arreglo disperso');
  });
  // Los avisos de una hoja no aparecen en otra: Misión con avisos y las otras tres vacías.
  const soloMision = bloqueFilasPE('mision', [['', 'abc', 7], ['C2', 2, 3]]);
  exactoPI(esperar, avisosPE('mision', soloMision).length > 0, true, 'Misión tiene avisos');
  ['vision', 'efi', 'efe'].forEach((hoja) => exactoPI(esperar, avisosPE(hoja, soloMision), [], 'la hoja ' + hoja + ' no hereda los avisos de Misión'));
});

prueba('X.87', 'Validador, clasificación, calificación y votos fuera de rango en las cinco hojas (PA.20 i a iv)', (esperar) => {
  const CLASIFICACION = 'clasificacionInvalida:0:null:clasificacion';
  const noAvisanC = ['', '   ', null, undefined, 1, 2.5, 4, '3,5', 3.67, 1.0, '1', ' 4 ', '4'];
  const avisanC = [7, 0, 5, 4.0001, 0.999, -1, NaN, Infinity, 'abc', '7', 'x', true, [], {}];
  HOJAS_EVAL_PE.forEach((hoja) => {
    noAvisanC.forEach((c) => exactoPI(esperar, avisosPE(hoja, bloqueFilasPE(hoja, [['C', 1, c]])), [], hoja + ': la clasificación ' + String(c) + ' no avisa'));
    avisanC.forEach((c) => exactoPI(esperar, avisosPE(hoja, bloqueFilasPE(hoja, [['C', 1, c]])), lisPE(hoja, CLASIFICACION), hoja + ': la clasificación ' + String(c) + ' avisa'));
    exactoPI(esperar, avisosPE(hoja, bloqueFilasPE(hoja, [['C', 0.5, 7]])), lisPE(hoja, CLASIFICACION, 'sumaPesosDistintaDe1:null:null:peso'), hoja + ': PA.20 (i), clasificación 7');
    exactoPI(esperar, avisosPE(hoja, bloqueFilasPE(hoja, [['C', 0.5, 0]])), lisPE(hoja, CLASIFICACION, 'sumaPesosDistintaDe1:null:null:peso'), hoja + ': PA.20 (ii), clasificación 0');
  });
  // Valores: calificación de 1 a 5.
  const calificaciones = [5, 4.5, 1, 3, 5.5, 0, 6, 'x', 0.99, '', null, 'abc', '5', '6'];
  exactoPI(esperar, avisosPE('valores', listaValoresPE(calificaciones.map((c, k) => ['V' + k, '', c]))),
    lisPE('valores', 'clasificacionInvalida:4:null:calificacion', 'clasificacionInvalida:5:null:calificacion', 'clasificacionInvalida:6:null:calificacion',
      'clasificacionInvalida:7:null:calificacion', 'clasificacionInvalida:8:null:calificacion', 'clasificacionInvalida:11:null:calificacion', 'clasificacionInvalida:13:null:calificacion'),
    'calificaciones de Valores');
  // Votos, con un criterio ['C', 1, 3] y un participante con el voto v en la posición 0.
  const VOTO = 'votoFueraDeRango:0:0:voto';
  const noAvisanV = [1, 4, 2.5, 3.67, '3,5', '', null, undefined, 'abc', NaN, Infinity, true, '   '];
  const avisanV = [0, 5, 0.5, 4.0001, -1, '9', '5', 0.999];
  HOJAS_EVAL_PE.forEach((hoja) => {
    noAvisanV.forEach((v) => exactoPI(esperar, avisosPE(hoja, bloqueFilasPE(hoja, [['C', 1, 3]], { votos: [[v]] })), [], hoja + ': el voto ' + String(v) + ' no avisa'));
    avisanV.forEach((v) => exactoPI(esperar, avisosPE(hoja, bloqueFilasPE(hoja, [['C', 1, 3]], { votos: [[v]] })), lisPE(hoja, VOTO), hoja + ': el voto ' + String(v) + ' avisa'));
  });
  [[5, []], [6, [VOTO]], [0, [VOTO]]].forEach(([v, esperados]) => {
    exactoPI(esperar, avisosPE('valores', listaValoresPE([['V', '', 3]], { votos: [[v]] })), lisPE('valores', ...esperados), 'Valores: el voto ' + v + ' (rango de 1 a 5)');
  });
  const dos = [['C1', 0.5, 3], ['C2', 0.5, 3]];
  exactoPI(esperar, avisosPE('mision', bloqueFilasPE('mision', dos, { votos: [[4, 3], [9, 2]] })), lisPE('mision', 'votoFueraDeRango:0:1:voto'), 'PA.20 (iii): el 9 del segundo participante');
  exactoPI(esperar, avisosPE('mision', bloqueFilasPE('mision', dos, { votos: [[9, 9], [9, 9]] })),
    lisPE('mision', 'votoFueraDeRango:0:0:voto', 'votoFueraDeRango:0:1:voto', 'votoFueraDeRango:1:0:voto', 'votoFueraDeRango:1:1:voto'), 'primero por renglón y dentro de cada renglón por participante');
  const votosRaros = [[undefined, 9], 'x', [0, 5, 9]];
  delete votosRaros[0][0];
  exactoPI(esperar, avisosPE('mision', bloqueFilasPE('mision', dos, { votos: votosRaros })),
    lisPE('mision', 'votoFueraDeRango:0:2:voto', 'votoFueraDeRango:1:0:voto', 'votoFueraDeRango:1:2:voto'), 'huecos, participantes que no son arreglos y votos de más');
  exactoPI(esperar, avisosPE('mision', bloqueFilasPE('mision', [['C', 1, 3]], { votos: [[3, 9]] })), [], 'un voto en una posición sin renglón no avisa');
  const conHueco = new Array(2);
  conHueco[1] = [9];
  exactoPI(esperar, avisosPE('mision', bloqueFilasPE('mision', [['C', 1, 3]], { votos: conHueco })), lisPE('mision', 'votoFueraDeRango:0:1:voto'), 'un hueco en la lista de participantes cuenta como un participante sin votos');
  exactoPI(esperar, avisosPE('efi', bloqueFilasPE('efi', [['f', 1, 4]], { votos: [[4], [5], [0], [3.5]] })), lisPE('efi', 'votoFueraDeRango:0:1:voto', 'votoFueraDeRango:0:2:voto'), 'EFI con cuatro participantes');
  exactoPI(esperar, avisosPE('mision', bloqueFilasPE('mision', [['C', 1, 3]], { votos: [['abc']] })), [], 'PA.20 (iv): un voto de texto no avisa');
  // Orden completo de las entradas de una hoja (CD46).
  exactoPI(esperar, avisosPE('mision', bloqueFilasPE('mision', [['', 'abc', 7], ['ok', 0.5, 3]], { votos: [[9, 3]], umbrales: { rojo: 3, amarillo: 2, verde: 1 } })),
    lisPE('mision', 'sinDescripcion:0:null:descripcion', 'pesoNoNumerico:0:null:peso', 'clasificacionInvalida:0:null:clasificacion', 'votoFueraDeRango:0:0:voto',
      'sumaPesosDistintaDe1:null:null:peso', 'umbralesFueraDeOrden:null:null:null'), 'orden completo de Misión');
  exactoPI(esperar, avisosPE('valores', listaValoresPE([['Respeto', '', 3], ['', '', 6], ['', 'x', 'abc'], ['  ', '\t', 0]], { votos: [[5, 6, 7, 1], [0, 5, 'a', '']], umbrales: { rojo: 'abc' } })),
    lisPE('valores', 'votoFueraDeRango:0:1:voto', 'sinDescripcion:1:null:descripcion', 'clasificacionInvalida:1:null:calificacion', 'votoFueraDeRango:1:0:voto',
      'clasificacionInvalida:2:null:calificacion', 'votoFueraDeRango:2:0:voto', 'sinDescripcion:3:null:descripcion', 'clasificacionInvalida:3:null:calificacion'), 'orden completo de Valores');
});

prueba('X.88', 'Validador, umbrales inválidos y fuera de orden (PA.7 y PA.20 v)', (esperar) => {
  const FUERA = 'umbralesFueraDeOrden:null:null:null';
  const casos = [
    [{ rojo: 3, amarillo: 2, verde: 1 }, [FUERA]],
    [{ rojo: 2, amarillo: 3, verde: 4 }, []],
    [{ rojo: 2.5, amarillo: 3, verde: 3.5 }, []],
    [{ rojo: 0, amarillo: 0, verde: 0 }, []],
    [{ rojo: 3, amarillo: 3, verde: 3 }, []],
    [{ rojo: 2, amarillo: 1.9, verde: 5 }, [FUERA]],
    [{ rojo: 1, amarillo: 5, verde: 4 }, [FUERA]],
    [{ rojo: 'abc', amarillo: 3, verde: 3.5 }, ['umbralInvalido:null:null:rojo']],
    [{ rojo: 'abc', amarillo: 2, verde: 3.5 }, ['umbralInvalido:null:null:rojo', FUERA]],
    [{ rojo: 2.5, amarillo: 'x', verde: 'y' }, ['umbralInvalido:null:null:amarillo', 'umbralInvalido:null:null:verde']],
    [{ rojo: null }, ['umbralInvalido:null:null:rojo']],
    [{ rojo: '' }, ['umbralInvalido:null:null:rojo']],
    [{ rojo: -1, amarillo: -2, verde: -3 }, ['umbralInvalido:null:null:rojo', 'umbralInvalido:null:null:amarillo', 'umbralInvalido:null:null:verde']],
    [{ rojo: Infinity }, ['umbralInvalido:null:null:rojo']],
    [{ rojo: NaN }, ['umbralInvalido:null:null:rojo']],
    [{ rojo: true }, ['umbralInvalido:null:null:rojo']],
    [{ rojo: '2,5' }, []],
    [{ rojo: 5 }, [FUERA]],
    [{ amarillo: 2 }, [FUERA]],
    [{ verde: 3 }, []],
    [{ verde: 2.9 }, [FUERA]],
    [{ rojo: -1, amarillo: 1, verde: 2 }, ['umbralInvalido:null:null:rojo', FUERA]],
    [{ amarillo: 2.8 }, []],
    [{ amarillo: 3.2 }, []],
    [{ amarillo: 3.6 }, [FUERA]],
    [{ amarillo: 2.4 }, [FUERA]],
    [{ rojo: 'abc', amarillo: 2.8 }, ['umbralInvalido:null:null:rojo']],
    [{ verde: 'abc', amarillo: 3.2 }, ['umbralInvalido:null:null:verde']],
    [{ rojo: undefined }, []],
    [{}, []]
  ];
  HOJAS_EVAL_PE.forEach((hoja) => {
    casos.forEach(([umbrales, esperados], k) => {
      exactoPI(esperar, avisosPE(hoja, bloqueFilasPE(hoja, [], { umbrales })), lisPE(hoja, ...esperados), hoja + ', caso de umbrales ' + k);
    });
    [null, [], 5].forEach((umbrales, k) => exactoPI(esperar, avisosPE(hoja, bloqueFilasPE(hoja, [], { umbrales })), [], hoja + ', umbrales que no son un objeto ' + k));
    const sinClave = bloqueEvalPE(hoja, []);
    delete sinClave[hoja].umbrales;
    exactoPI(esperar, avisosPE(hoja, sinClave), [], hoja + ', sin la clave umbrales');
    exactoPI(esperar, avisosPE(hoja, {}), [], hoja + ', datos vacíos');
    // Con dos criterios cuya suma es 0.4, los avisos de la suma van antes que los de los umbrales.
    const dosCriterios = [['a', 0.2, 4], ['b', 0.2, 3]];
    exactoPI(esperar, avisosPE(hoja, bloqueFilasPE(hoja, dosCriterios, { umbrales: { rojo: 3, amarillo: 2, verde: 1 } })), lisPE(hoja, 'sumaPesosDistintaDe1:null:null:peso', FUERA), hoja + ', suma y umbrales fuera de orden');
    exactoPI(esperar, avisosPE(hoja, bloqueFilasPE(hoja, dosCriterios, { umbrales: { rojo: 'abc', amarillo: 3, verde: 3.5 } })), lisPE(hoja, 'sumaPesosDistintaDe1:null:null:peso', 'umbralInvalido:null:null:rojo'), hoja + ', suma y umbral inválido');
  });
  // Valores no lleva umbrales ni suma: cualquier umbral guardado se ignora.
  exactoPI(esperar, avisosPE('valores', listaValoresPE([], { umbrales: { rojo: 'abc', amarillo: 1, verde: 0 } })), [], 'Valores ignora los umbrales');
  exactoPI(esperar, avisosPE('valores', listaValoresPE([['V', 'd', 3]], { umbrales: { rojo: 3, amarillo: 2, verde: 1 } })), [], 'Valores ignora los umbrales fuera de orden');
  const valoresConPeso = { valores: { lista: [{ id: 1, nombre: 'V', descripcion: 'd', calificacion: 3, peso: 'abc' }, { id: 2, nombre: 'W', descripcion: 'd', calificacion: 3, peso: -1 }, { id: 3, nombre: 'X', descripcion: 'd', calificacion: 3, peso: 5 }], votos: [] } };
  exactoPI(esperar, avisosPE('valores', valoresConPeso), [], 'Valores ignora los pesos y la suma');
  exactoPI(esperar, avisosPE('valores', { valores: { lista: [{ id: 1, nombre: 5, descripcion: null, calificacion: 3 }, { id: 2, nombre: true, descripcion: {}, calificacion: 3 }] } }), lisPE('valores', 'sinDescripcion:0:null:descripcion', 'sinDescripcion:1:null:descripcion'), 'Valores: un nombre y una descripción que no son texto no cuentan');
  // Niveles.
  exactoPI(esperar, avisosPE('mision', bloqueFilasPE('mision', [], { umbrales: { rojo: 'abc', amarillo: 2 } })).map((a) => [a.codigo, a.nivel]), [['umbralInvalido', 'error'], ['umbralesFueraDeOrden', 'advertencia']], 'niveles de los avisos de umbrales');
  // Independencia: los umbrales inválidos de Misión no producen avisos en las otras hojas.
  const soloMision = bloqueFilasPE('mision', [], { umbrales: { rojo: 'abc', amarillo: 1, verde: 0 } });
  ['vision', 'efi', 'efe'].forEach((hoja) => exactoPI(esperar, avisosPE(hoja, soloMision), [], 'la hoja ' + hoja + ' no hereda los umbrales de Misión'));
});

prueba('X.89', 'Validador, objetivos estratégicos sin descripción o repetidos (PA.22)', (esperar) => {
  CASOS_TEXTOS_PE.forEach(([textos, cortas], k) => {
    exactoPI(esperar, avisosPE('objetivosEstrategicos', datosTextosPE('objetivosEstrategicos', textos)), textosAvisosPE('objetivosEstrategicos', cortas), 'objetivos, caso ' + k + ': ' + JSON.stringify(textos));
  });
  exactoPI(esperar, avisosPE('objetivosEstrategicos', { objetivosEstrategicos: [null, 'x', 5, 'a', { texto: 'A' }, { texto: 'a' }] }),
    textosAvisosPE('objetivosEstrategicos', ['sinDescripcion:0', 'sinDescripcion:1', 'sinDescripcion:2', 'sinDescripcion:3', 'textoRepetido:4', 'textoRepetido:5']), 'renglones que no son objetos');
  exactoPI(esperar, avisosPE('objetivosEstrategicos', { objetivosEstrategicos: new Array(3) }),
    textosAvisosPE('objetivosEstrategicos', ['sinDescripcion:0', 'sinDescripcion:1', 'sinDescripcion:2']), 'arreglo disperso');
  // Los textos de las otras listas no se mezclan con los objetivos.
  exactoPI(esperar, avisosPE('objetivosEstrategicos', { objetivosEstrategicos: [{ texto: 'A' }], adnMision: [{ texto: 'a' }], adnVision: [{ texto: '' }] }), [], 'las listas de ADN no cuentan');
});

prueba('X.90', 'Validador, ADN de misión y de visión sin texto o repetidos (PA.25)', (esperar) => {
  const par = { adnMision: [{ id: 1, texto: 'A' }, { id: 2, texto: ' a' }, { id: 3, texto: '' }], adnVision: [{ id: 4, texto: 'A' }] };
  exactoPI(esperar, avisosPE('adnMision', par), textosAvisosPE('adnMision', ['textoRepetido:0', 'textoRepetido:1', 'sinDescripcion:2']), 'ADN de misión con repetidos y vacío');
  exactoPI(esperar, avisosPE('adnVision', par), [], 'un solo ADN de visión no se compara con los de misión');
  const otro = { adnMision: [{ texto: 'M' }], adnVision: [{ texto: 'B' }, { texto: 'b' }, { texto: 'C' }] };
  exactoPI(esperar, avisosPE('adnMision', otro), [], 'ADN de misión sin avisos');
  exactoPI(esperar, avisosPE('adnVision', otro), textosAvisosPE('adnVision', ['textoRepetido:0', 'textoRepetido:1']), 'ADN de visión con repetidos');
  const mismos = { adnMision: [{ texto: 'A' }, { texto: 'B' }], adnVision: [{ texto: 'A' }, { texto: 'B' }] };
  exactoPI(esperar, [avisosPE('adnMision', mismos), avisosPE('adnVision', mismos)], [[], []], 'la misma lista en las dos: independientes');
  const invalida = { adnMision: [{ texto: 't', respuesta: 'TAL VEZ' }], adnVision: [{ texto: 't', respuesta: 'TAL VEZ' }] };
  exactoPI(esperar, [avisosPE('adnMision', invalida), avisosPE('adnVision', invalida)], [[], []], 'una respuesta inválida no avisa en las hojas de texto');
  // Los casos de texto de los objetivos dan lo mismo en las dos listas de ADN, con el nombre de la hoja en las entradas.
  ['adnMision', 'adnVision'].forEach((hoja) => {
    CASOS_TEXTOS_PE.forEach(([textos, cortas], k) => {
      exactoPI(esperar, avisosPE(hoja, datosTextosPE(hoja, textos)), textosAvisosPE(hoja, cortas), hoja + ', caso de texto ' + k + ': ' + JSON.stringify(textos));
    });
  });
});

prueba('X.91', 'Validador, respuestas de ADN que no son SÍ ni NO (PA.27 y PA.35 iv)', (esperar) => {
  const adn = (respuestas) => respuestas.map((respuesta, k) => ({ id: k + 1, texto: 't', respuesta }));
  const respuestas = (mision, vision) => avisosPE('respuestas', { adnMision: adn(mision), adnVision: adn(vision) });
  exactoPI(esperar, respuestas(['SÍ', 'NO', 'SÍ'], ['NO', 'SÍ']), [], 'respuestas válidas');
  exactoPI(esperar, respuestas(['', '', ''], ['', '']), [], 'PA.27: sin responder no avisa');
  exactoPI(esperar, respuestas([], []), [], 'sin ADN');
  exactoPI(esperar, respuestas(['x', 'SÍ', 'y'], ['z']), lisPE('respuestas', 'respuestaInvalida:0:null:adnMision', 'respuestaInvalida:2:null:adnMision', 'respuestaInvalida:0:null:adnVision'), 'primero misión y luego visión');
  exactoPI(esperar, respuestas(['SÍ', 'NO', 'TAL VEZ'], ['NO', 'SÍ']), lisPE('respuestas', 'respuestaInvalida:2:null:adnMision'), 'PA.35 (iv): TAL VEZ');
  ['TAL VEZ', 'sí', 'SI', 'Sí', ' SÍ', 'SÍ ', 'no', 'NO ', true, null, 0, 1, 'SÍ', [], {}].forEach((r) => {
    exactoPI(esperar, respuestas([r], []), lisPE('respuestas', 'respuestaInvalida:0:null:adnMision'), 'en misión avisa ' + JSON.stringify(r));
    exactoPI(esperar, respuestas([], [r]), lisPE('respuestas', 'respuestaInvalida:0:null:adnVision'), 'en visión avisa ' + JSON.stringify(r));
  });
  // Una respuesta de solo espacios en blanco no es "" y no se recorta (CD50): avisa. El tercer valor es U+00A0, escrito con su escape.
  ['   ', '\t', '\u00a0'].forEach((r) => {
    exactoPI(esperar, respuestas([r], []), lisPE('respuestas', 'respuestaInvalida:0:null:adnMision'), 'en misión avisa ' + JSON.stringify(r));
    exactoPI(esperar, respuestas([], [r]), lisPE('respuestas', 'respuestaInvalida:0:null:adnVision'), 'en visión avisa ' + JSON.stringify(r));
  });
  exactoPI(esperar, avisosPE('respuestas', { adnMision: [{ id: 1, texto: 't' }, null, 5], adnVision: [] }),
    lisPE('respuestas', 'respuestaInvalida:0:null:adnMision', 'respuestaInvalida:1:null:adnMision', 'respuestaInvalida:2:null:adnMision'), 'sin la clave respuesta y renglones que no son objetos');
  exactoPI(esperar, avisosPE('respuestas', { adnMision: new Array(2), adnVision: [] }), lisPE('respuestas', 'respuestaInvalida:0:null:adnMision', 'respuestaInvalida:1:null:adnMision'), 'arreglo disperso');
  exactoPI(esperar, avisosPE('respuestas', { adnMision: [{ id: 1, texto: '', respuesta: 'SÍ' }], adnVision: [{ id: 2, texto: '', respuesta: 'NO' }] }), [], 'esta hoja no lleva avisos de texto');
  // La respuesta inválida se conserva.
  const original = { adnMision: [{ id: 1, texto: 't', respuesta: 'TAL VEZ' }], adnVision: [] };
  const foto = JSON.stringify(original);
  avisosPE('respuestas', original);
  exactoPI(esperar, JSON.stringify(original), foto, 'la respuesta inválida se conserva');
  exactoPI(esperar, avisosPE('respuestas', original).map((a) => a.nivel), ['advertencia'], 'el nivel es advertencia');
});

prueba('X.92', 'Validador, objetivos finales sin descripción, con su coincidencia con calcularFinales (PA.28 viii y PA.30 g)', (esperar) => {
  const desdeBase = (e) => ({ objetivosEstrategicos: e.objetivos, adnMision: e.adn.mision, adnVision: e.adn.vision, alineamientos: e.alineamientos });
  const conBase = (cambio) => { const p = desdeBase(baseH3PE()); cambio(p); return p; };
  const todas = (p, respuesta) => { p.adnMision.forEach((a) => { a.respuesta = respuesta; }); p.adnVision.forEach((a) => { a.respuesta = respuesta; }); };
  const SIN = (k) => 'sinDescripcion:' + k + ':null:texto';
  const adnNo = [{ id: 17, texto: 'x', respuesta: 'NO' }];
  const casos = [
    ['estado base', conBase(() => {}), []],
    ['OE1 vacío', conBase((p) => { p.objetivosEstrategicos[0].texto = ''; }), [SIN(0)]],
    ['OE2 vacío', conBase((p) => { p.objetivosEstrategicos[1].texto = ''; }), [SIN(1)]],
    ['OE3 vacío (no es final)', conBase((p) => { p.objetivosEstrategicos[2].texto = ''; }), []],
    ['OE4 vacío', conBase((p) => { p.objetivosEstrategicos[3].texto = ''; }), [SIN(2)]],
    ['AM1 vacío', conBase((p) => { p.adnMision[0].texto = ''; }), [SIN(3)]],
    ['AM2 vacío (tiene NO)', conBase((p) => { p.adnMision[1].texto = ''; }), []],
    ['AM3 vacío', conBase((p) => { p.adnMision[2].texto = ''; }), [SIN(4)]],
    ['AV1 vacío (tiene NO)', conBase((p) => { p.adnVision[0].texto = ''; }), []],
    ['AV2 vacío', conBase((p) => { p.adnVision[1].texto = ''; }), [SIN(5)]],
    ['OE1 con espacios', conBase((p) => { p.objetivosEstrategicos[0].texto = '   '; }), [SIN(0)]],
    ['AM3 y AV2 vacíos', conBase((p) => { p.adnMision[2].texto = ''; p.adnVision[1].texto = '  \n'; }), [SIN(4), SIN(5)]],
    ['cinco SÍ y AM2 vacío', conBase((p) => { todas(p, 'SÍ'); p.adnMision[1].texto = ''; }), [SIN(4)]],
    ['cinco SÍ y AV1 vacío', conBase((p) => { todas(p, 'SÍ'); p.adnVision[0].texto = ''; }), [SIN(6)]],
    ['cinco sin responder y OE4 vacío', conBase((p) => { todas(p, ''); p.objetivosEstrategicos[3].texto = ''; }), [SIN(2)]],
    ['OE3 alineado con AM2 y OE3 y OE4 vacíos', conBase((p) => { p.alineamientos[15] = [18]; p.objetivosEstrategicos[2].texto = ''; p.objetivosEstrategicos[3].texto = ''; }), [SIN(2), SIN(3)]],
    ['textos que no son texto', conBase((p) => { p.objetivosEstrategicos[0].texto = null; p.objetivosEstrategicos[1].texto = 5; p.adnMision[0].texto = undefined; }), [SIN(0), SIN(1), SIN(3)]],
    ['W1: id de texto', { objetivosEstrategicos: [{ id: '13', texto: '' }], adnMision: [{ id: 17, texto: 'x', respuesta: 'NO' }], adnVision: [], alineamientos: { 13: [17] } }, []],
    ['W2: id repetido', { objetivosEstrategicos: [{ id: 13, texto: '' }, { id: 13, texto: 'x' }], adnMision: [{ id: 17, texto: 'x', respuesta: 'NO' }], adnVision: [], alineamientos: { 13: [17] } }, [SIN(0)]],
    ['W3: ADN sin id', { objetivosEstrategicos: [], adnMision: [{ texto: '', respuesta: 'SÍ' }], adnVision: [], alineamientos: {} }, [SIN(0)]],
    ['W4: marcas que no son un arreglo', { objetivosEstrategicos: [{ id: 13, texto: '' }], adnMision: adnNo, adnVision: [], alineamientos: { 13: 'x' } }, []],
    ['W5: ids 0 y -0', { objetivosEstrategicos: [{ id: 0, texto: '' }, { id: -0, texto: '' }], adnMision: [{ id: 5, texto: 'x', respuesta: '' }], adnVision: [], alineamientos: { 0: [5] } }, [SIN(0), SIN(1)]],
    ['W6: marcas a un ADN que no existe o de texto', { objetivosEstrategicos: [{ id: 13, texto: '' }], adnMision: adnNo, adnVision: [], alineamientos: { 13: [99, '17'] } }, []],
    ['W8: alineamientos que es un arreglo con propiedades de identificador', { objetivosEstrategicos: [{ id: 13, texto: '' }], adnMision: adnNo, adnVision: [], alineamientos: Object.assign([], { 13: [17] }) }, []],
    ['W9: objetivo sin id', { objetivosEstrategicos: [{ texto: '' }], adnMision: adnNo, adnVision: [], alineamientos: { 13: [17] } }, []],
    ['W7: llave heredada', { objetivosEstrategicos: [{ id: 13, texto: '' }], adnMision: adnNo, adnVision: [], alineamientos: Object.create({ 13: [17] }) }, []]
  ];
  const indicesDelMotor = (p) => MotorCalculo.calcularFinales(p.objetivosEstrategicos, { mision: p.adnMision, vision: p.adnVision }, p.alineamientos, [], {}).finales
    .map((f, k) => (f.sinDescripcion ? k : null)).filter((k) => k !== null);
  casos.forEach(([nombre, parteA, esperados]) => {
    exactoPI(esperar, avisosPE('finales', parteA), lisPE('finales', ...esperados), 'finales, ' + nombre);
    exactoPI(esperar, avisosPE('finales', parteA).map((a) => a.indice), indicesDelMotor(parteA), 'finales coincide con calcularFinales, ' + nombre);
  });
  // Una respuesta que no es exactamente SÍ no vuelve final al ADN, aunque se parezca (E18).
  ['sí', 'SÍ ', ' SÍ', 'SI', 'Sí', 'SI\u0301', true, null, undefined, 1, 'TAL VEZ', []].forEach((respuesta, k) => {
    const parteA = { objetivosEstrategicos: [], adnMision: [{ id: 1, texto: '', respuesta }], adnVision: [{ id: 2, texto: '', respuesta }], alineamientos: {} };
    exactoPI(esperar, avisosPE('finales', parteA), [], 'una respuesta inexacta no vuelve final al ADN ' + k);
    exactoPI(esperar, indicesDelMotor(parteA), [], 'el Motor coincide con la respuesta inexacta ' + k);
  });
  // Alineamientos ausentes o que no son un objeto: nadie está alineado y los ADN con NO no entran.
  [undefined, null, 5, 'x', [], true].forEach((alineamientos, k) => {
    const parteA = { objetivosEstrategicos: [{ id: 13, texto: '' }], adnMision: adnNo, adnVision: [], alineamientos };
    exactoPI(esperar, avisosPE('finales', parteA), [], 'alineamientos que no son un objeto ' + k);
    exactoPI(esperar, indicesDelMotor(parteA), [], 'el Motor coincide con alineamientos que no son un objeto ' + k);
  });
  exactoPI(esperar, avisosPE('finales', { objetivosEstrategicos: [{ id: 13, texto: '' }], adnMision: adnNo }), [], 'sin la clave alineamientos ni adnVision');
});

prueba('X.93', 'Validador, pureza, objetos parciales, hojas desconocidas, forma de las entradas y ninguna llamada a otros métodos', (esperar) => {
  const congelar = (valor) => {
    if (valor !== null && typeof valor === 'object' && !Object.isFrozen(valor)) { Object.freeze(valor); Object.values(valor).forEach(congelar); }
    return valor;
  };
  const objetosDe = (valor, conjunto) => {
    if (valor !== null && typeof valor === 'object' && !conjunto.has(valor)) { conjunto.add(valor); Object.values(valor).forEach((hijo) => objetosDe(hijo, conjunto)); }
    return conjunto;
  };
  const crear = () => ({
    identidad: { fechaFundacion: '1998-02-30' },
    mision: { texto: '', criterios: [{ id: 1, descripcion: '', peso: 'abc', clasificacion: 7 }, { id: 2, descripcion: 'ok', peso: -1, clasificacion: 3 }], umbrales: { rojo: 3, amarillo: 2, verde: 'x' }, votos: [[9, 3], [0]] },
    vision: { texto: '', criterios: [{ id: 1, descripcion: '', peso: 0.2, clasificacion: 'abc' }], umbrales: { rojo: -1 }, votos: [[7]] },
    valores: { lista: [{ id: 1, nombre: '', descripcion: '', calificacion: 6 }], votos: [[7]] },
    efi: { texto: '', factores: [{ id: 1, descripcion: '', peso: 2, clasificacion: 9 }], umbrales: {}, votos: [[0]] },
    efe: { texto: '', factores: [{ id: 1, descripcion: 'f', peso: 'x', clasificacion: 0 }], umbrales: { amarillo: 1 }, votos: [[5]] },
    objetivosEstrategicos: [{ id: 13, texto: 'A' }, { id: 14, texto: 'a' }, { id: 15, texto: '' }],
    adnMision: [{ id: 17, texto: '', respuesta: 'TAL VEZ' }, { id: 18, texto: 'B', respuesta: 'SÍ' }],
    adnVision: [{ id: 20, texto: 'C', respuesta: 'SÍ' }, { id: 21, texto: 'c', respuesta: 'NO' }],
    alineamientos: { 13: [17], 14: [18], 15: [17] }
  });
  const estado = congelar(crear());
  const foto = JSON.stringify(estado);
  // (a) Firmas.
  exactoPI(esperar, [Validador.listarAdvertencias.length, Validador.validarEntrada.length], [2, 3], 'cantidad de parámetros');
  exactoPI(esperar, Object.keys(Validador), ['validar', 'validarPesos', 'validarRango', 'validarCamposVacios', 'validarEntrada', 'listarAdvertencias'], 'los métodos del Validador');
  // (b) Pureza: con el estado congelado en profundidad ninguna de las once llamadas lanza ni cambia nada, y cada llamada devuelve objetos nuevos.
  const delEstado = objetosDe(estado, new Set());
  HOJAS_PE.forEach((hoja) => {
    let primera = null, segunda = null, error = null;
    try { primera = Validador.listarAdvertencias(hoja, estado); segunda = Validador.listarAdvertencias(hoja, estado); } catch (e) { error = e; }
    exactoPI(esperar, error === null, true, hoja + ': no lanza con el estado congelado');
    if (error !== null) return;
    exactoPI(esperar, primera.advertencias.length > 0, true, hoja + ': el estado de la prueba produce al menos un aviso');
    exactoPI(esperar, JSON.stringify(primera), JSON.stringify(segunda), hoja + ': dos llamadas dan lo mismo');
    exactoPI(esperar, [primera !== segunda, primera.advertencias !== segunda.advertencias], [true, true], hoja + ': objetos distintos en cada llamada');
    primera.advertencias.forEach((aviso, k) => {
      exactoPI(esperar, [aviso !== segunda.advertencias[k], delEstado.has(aviso)], [true, false], hoja + ': la entrada ' + k + ' es nueva y no es parte del estado');
    });
    // (c) Forma de las entradas.
    primera.advertencias.forEach((aviso, k) => {
      exactoPI(esperar, Object.keys(aviso), ['hoja', 'nivel', 'codigo', 'indice', 'participante', 'campo'], hoja + ': claves de la entrada ' + k);
      exactoPI(esperar, aviso.hoja, hoja, hoja + ': hoja de la entrada ' + k);
      exactoPI(esperar, aviso.nivel, NIVELES_ERROR_PE.includes(aviso.codigo) ? 'error' : 'advertencia', hoja + ': nivel de la entrada ' + k);
    });
  });
  exactoPI(esperar, JSON.stringify(estado), foto, 'el estado no cambió');
  exactoPI(esperar, [Object.isFrozen(estado), Object.isFrozen(estado.mision.criterios[0])], [true, true], 'el estado sigue congelado');
  // (d) Objetos parciales.
  const VACIO = JSON.stringify({ advertencias: [] });
  [undefined, null, 5, 'x', [], true, {}].forEach((datos, k) => HOJAS_PE.forEach((hoja) => {
    const resultado = Validador.listarAdvertencias(hoja, datos);
    exactoPI(esperar, [JSON.stringify(resultado), Array.isArray(resultado.advertencias)], [VACIO, true], hoja + ': datos ' + k + ' equivalen a vacío');
  }));
  // datos es parteA y no el estado completo: una clave PE con otra parteA dentro no se lee.
  HOJAS_PE.forEach((hoja) => exactoPI(esperar, avisosPE(hoja, { PE: { parteA: crear() } }), [], hoja + ': datos con la forma del estado completo no se lee'));
  ['mision', 'vision', 'valores', 'efi', 'efe', 'identidad', 'objetivosEstrategicos', 'adnMision', 'adnVision', 'alineamientos'].forEach((clave) => {
    [null, 5, 'x', [], true].forEach((valor, k) => HOJAS_PE.forEach((hoja) => {
      exactoPI(esperar, avisosPE(hoja, { [clave]: valor }), [], hoja + ': ' + clave + ' con un valor sin forma ' + k);
    }));
  });
  [null, 5, 'x', {}, { length: 1, 0: [9] }].forEach((votos, k) => HOJAS_EVAL_PE.forEach((hoja) => {
    exactoPI(esperar, avisosPE(hoja, bloqueFilasPE(hoja, [['C', 1, 3]], { votos })), [], hoja + ': votos que no son un arreglo ' + k);
  }));
  [null, 5, 'x', {}, undefined].forEach((participante, k) => HOJAS_EVAL_PE.forEach((hoja) => {
    exactoPI(esperar, avisosPE(hoja, bloqueFilasPE(hoja, [['C', 1, 3]], { votos: [participante, participante] })), [], hoja + ': participantes que no son un arreglo ' + k);
  }));
  // (e) Hojas desconocidas: lanzan un Error (se comprueba el nombre, porque el código corre en otro contexto de vm).
  ['PE', '', 'Mision', 'mision ', 'objetivos', null, undefined, 5, {}, [], true, 'constructor', '__proto__', 'toString', 'hasOwnProperty', 'valueOf', ['mision']].forEach((hoja) => {
    let error = null;
    try { Validador.listarAdvertencias(hoja, estado); } catch (e) { error = e; }
    exactoPI(esperar, error !== null && error.name === 'Error' && typeof error.message === 'string' && error.message.length > 0, true, 'la hoja ' + String(hoja) + ' lanza un Error con mensaje');
  });
  HOJAS_PE.forEach((hoja) => {
    let error = null;
    try { Validador.listarAdvertencias(hoja, undefined); } catch (e) { error = e; }
    exactoPI(esperar, error, null, hoja + ': no lanza con datos undefined');
  });
  // (f) Sin this y sin llamadas a otros métodos.
  const suelto = Validador.listarAdvertencias;
  HOJAS_PE.forEach((hoja) => exactoPI(esperar, JSON.stringify(suelto(hoja, estado)), JSON.stringify(Validador.listarAdvertencias(hoja, estado)), hoja + ': llamada suelta'));
  const llamadas = {};
  const originales = [];
  [Validador, MotorCalculo].forEach((objeto, o) => Object.keys(objeto).forEach((nombre) => {
    if (typeof objeto[nombre] !== 'function' || (o === 0 && nombre === 'listarAdvertencias')) return;
    const clave = (o === 0 ? 'Validador.' : 'MotorCalculo.') + nombre;
    originales.push([objeto, nombre, objeto[nombre]]);
    llamadas[clave] = 0;
    objeto[nombre] = function (...argumentos) { llamadas[clave]++; return originales.find((x) => x[0] === objeto && x[1] === nombre)[2].apply(objeto, argumentos); };
  }));
  try {
    HOJAS_PE.forEach((hoja) => Validador.listarAdvertencias(hoja, estado));
    exactoPI(esperar, Object.keys(llamadas).length > 10, true, 'se espiaron los métodos de los dos componentes');
    exactoPI(esperar, Object.keys(llamadas).filter((clave) => llamadas[clave] !== 0), [], 'ninguna de las once hojas llama a otro método');
  } finally {
    originales.forEach(([objeto, nombre, original]) => { objeto[nombre] = original; });
  }
  exactoPI(esperar, Object.keys(Validador), ['validar', 'validarPesos', 'validarRango', 'validarCamposVacios', 'validarEntrada', 'listarAdvertencias'], 'los métodos del Validador tras restaurar');
  // (g) Escaneo del código nuevo de index.html (sin comentarios): sin Date, sin toLocale*, sin this, sin recorridos que salten huecos o cambien listas, sin otros componentes.
  const inicioNuevo = html.indexOf('// PE: las once hojas con advertencias de listarAdvertencias');
  const finNuevo = html.indexOf('    const Validador = {');
  const inicioMetodo = html.indexOf('      listarAdvertencias(hoja, datos) {');
  const finMetodo = html.indexOf('        return { advertencias };', inicioMetodo);
  exactoPI(esperar, [inicioNuevo > 0, finNuevo > inicioNuevo, inicioMetodo > finNuevo, finMetodo > inicioMetodo], [true, true, true, true], 'se encontró el código nuevo');
  const sinComentarios = (texto) => texto.split('\n').filter((linea) => !/^\s*\/\//.test(linea)).join('\n');
  const codigoNuevo = sinComentarios(html.slice(inicioNuevo, finNuevo)) + '\n' + sinComentarios(html.slice(inicioMetodo, finMetodo));
  ['toLocale', 'Date', 'forEach', '.map(', '.filter(', '.some(', '.every(', '.sort(', '.reverse(', '.splice(', 'this', 'Math.random', 'localStorage', 'document', 'Validador.', 'MotorCalculo', 'Persistencia', 'Vista'].forEach((prohibido) => {
    exactoPI(esperar, codigoNuevo.includes(prohibido), false, 'el código nuevo no usa ' + prohibido);
  });
  exactoPI(esperar, html.slice(inicioMetodo, finMetodo).includes('Object.prototype.hasOwnProperty.call(HOJAS_ADVERTENCIAS_PE, hoja)'), true, 'la hoja se despacha con hasOwnProperty');
});

// ---------------------------------------------------------------------------
// Módulo 5, Parte A, quinto bloque: el Estado (pruebas X.94 a X.103). Cargador propio: cargarApp no cambia.
// ---------------------------------------------------------------------------
function cargarAppPE(contextoExtra) {
  const contexto = vm.createContext(Object.assign({ console }, contextoExtra || {}));
  return vm.runInContext(
    scriptPorId('app') + '\n;({ Validador, MotorCalculo, Persistencia, Vista, estadoVacio, esEstadoValido, peVacio, peValido, quitarElemento, mostrarMatriz, actualizarMatriz, evaluarMatriz, MATRICES, fijarEstado: (nuevo) => { estado = nuevo; } });',
    contexto
  );
}
// Almacén simulado de localStorage, como el de X.11.
function crearAlmacenPE() {
  const datos = {};
  return {
    datos,
    getItem: (clave) => (Object.prototype.hasOwnProperty.call(datos, clave) ? datos[clave] : null),
    setItem: (clave, valor) => { datos[clave] = String(valor); },
    removeItem: (clave) => { delete datos[clave]; }
  };
}
const crudoDePE = (texto) => {
  const almacen = crearAlmacenPE();
  almacen.setItem('mtx.estado', texto);
  return cargarAppPE({ localStorage: almacen }).Persistencia.cargar();
};
const cargarDePE = (estadoObj) => crudoDePE(JSON.stringify(estadoObj));
const congelarPE = (valor) => {
  if (valor !== null && typeof valor === 'object' && !Object.isFrozen(valor)) { Object.freeze(valor); Object.values(valor).forEach(congelarPE); }
  return valor;
};
const appPE = cargarAppPE();

// La Parte A limpia de CD55, escrita a mano (una copia nueva en cada llamada).
const parteAVaciaLiteralPE = () => ({
  siguienteId: 1,
  etapaActiva: 1,
  objetivosGenerales: [],
  identidad: {
    institucion: '', siglas: '', fechaFundacion: '', cargo1: '', cargo2: '', cargo3: '', direccion: '', telefono: '', web: '', email: '', lema: '',
    etiquetas: { institucion: '', cargo1: '', cargo2: '', cargo3: '' }
  },
  mision: { texto: '', criterios: [], umbrales: { rojo: 2.5, amarillo: 3, verde: 3.5 }, votos: [] },
  vision: { texto: '', criterios: [], umbrales: { rojo: 2.5, amarillo: 3, verde: 3.5 }, votos: [] },
  valores: { lista: [], votos: [] },
  efi: { factores: [], umbrales: { rojo: 2.5, amarillo: 3, verde: 3.5 }, votos: [] },
  efe: { factores: [], umbrales: { rojo: 2.5, amarillo: 3, verde: 3.5 }, votos: [] },
  objetivosEstrategicos: [],
  flor: {},
  adnMision: [],
  adnVision: [],
  alineamientos: {},
  alineamientosGenerales: {}
});

// La Parte A rica: el estado base de la Historia 3 más las hojas de PA.14, PA.9 y PA.10 (identificadores 1 a 30, siguienteId 31).
const parteARicaPE = () => {
  const base = baseH3PE();
  return {
    siguienteId: 31,
    etapaActiva: 11,
    objetivosGenerales: base.generales,
    identidad: {
      institucion: 'Universidad Demo', siglas: 'UD', fechaFundacion: '1998-03-15', cargo1: 'Rector', cargo2: 'Decano', cargo3: 'Director',
      direccion: 'Av. Ejemplo 123', telefono: '555 0100', web: 'www.ejemplo.edu', email: 'info@ejemplo.edu', lema: 'Saber "y"\nservir',
      etiquetas: { institucion: 'Casa de estudios', cargo1: 'Autoridad uno', cargo2: 'Autoridad dos', cargo3: 'Autoridad tres' }
    },
    mision: {
      texto: 'Formar líderes\ncon "integridad"',
      criterios: [
        { id: 22, descripcion: 'C1', peso: 0.4, clasificacion: 4 },
        { id: 23, descripcion: 'C2', peso: 0.3, clasificacion: 3 },
        { id: 24, descripcion: 'C3', peso: 0.2, clasificacion: 2 },
        { id: 25, descripcion: 'C4', peso: 0.1, clasificacion: 1 }
      ],
      umbrales: { rojo: 2, amarillo: 3, verde: 4 },
      votos: [[4, 3, 2, 1], [3, 3, 3, 1], [4, 2, 3, 2]]
    },
    vision: {
      texto: 'Ser referente regional',
      criterios: [
        { id: 26, descripcion: 'V1', peso: 0.5, clasificacion: 3 },
        { id: 27, descripcion: 'V2', peso: 0.5, clasificacion: '2,5' }
      ],
      umbrales: { rojo: 2.5, amarillo: 3, verde: 3.5 },
      votos: [[4, 3], [3, 2]]
    },
    valores: {
      lista: [
        { id: 28, nombre: 'Respeto', descripcion: '', calificacion: 3 },
        { id: 29, nombre: 'Innovación', descripcion: '', calificacion: 5 },
        { id: 30, nombre: 'Honestidad', descripcion: '', calificacion: 2 }
      ],
      votos: [[2, 3, 4], [3, 4, 5]]
    },
    efi: {
      factores: [
        { id: 5, descripcion: 'Personal capacitado', peso: 0.2, clasificacion: 4 },
        { id: 6, descripcion: 'Marca reconocida', peso: 0.15, clasificacion: 3 },
        { id: 7, descripcion: 'Procesos lentos', peso: 0.25, clasificacion: 2 },
        { id: 8, descripcion: 'Poca liquidez', peso: 0.2, clasificacion: 1 },
        { id: 9, descripcion: 'Buena ubicación', peso: 0.2, clasificacion: 4 }
      ],
      umbrales: { rojo: 2.5, amarillo: 3, verde: 3.5 },
      votos: [[4, 3, 2, 1, 4], [3, 3, 1, 1, 4]]
    },
    efe: {
      factores: [
        { id: 10, descripcion: 'Competencia agresiva', peso: 0.5, clasificacion: 2 },
        { id: 11, descripcion: 'Demanda creciente', peso: 0.3, clasificacion: 4 },
        { id: 12, descripcion: 'Regulación nueva', peso: 0.2, clasificacion: 1 }
      ],
      umbrales: { rojo: 2.5, amarillo: 3, verde: 3.5 },
      votos: [[2, 4, 1]]
    },
    objetivosEstrategicos: base.objetivos,
    flor: { '13': [5, 8, 9, 10, 11], '14': [6, 11], '15': [], '16': [7] },
    adnMision: base.adn.mision,
    adnVision: base.adn.vision,
    alineamientos: { '13': [17, 19, 20], '14': [21], '15': [], '16': [18] },
    alineamientosGenerales: { '13': [1, 2], '14': [2], '16': [], '17': [1], '19': [], '21': [3, 4] }
  };
};
const estadoRicoPE = () => {
  const e = appPE.estadoVacio();
  e.datos.PE.parteA = parteARicaPE();
  e.matrizActiva = 'PE';
  return e;
};
const comoEntradaH3PE = (parteA) => ({
  generales: parteA.objetivosGenerales,
  objetivos: parteA.objetivosEstrategicos,
  adn: { mision: parteA.adnMision, vision: parteA.adnVision },
  alineamientos: parteA.alineamientos,
  alineamientosGenerales: parteA.alineamientosGenerales
});
// El estado guardado, cargado de vuelta con una instancia nueva de la aplicación.
const viajePE = (estadoObj) => {
  const almacen = crearAlmacenPE();
  const aplicacion = cargarAppPE({ localStorage: almacen });
  const guardado = aplicacion.Persistencia.guardar(estadoObj);
  return { guardado, cargado: cargarAppPE({ localStorage: almacen }).Persistencia.cargar() };
};

prueba('X.94', 'Estado, peVacio y estadoVacio: la Parte A limpia, objetos nuevos en cada llamada y PE como undécima matriz (PA.18, estado limpio)', (esperar) => {
  const { peVacio, estadoVacio, esEstadoValido, peValido, MATRICES } = appPE;
  // (a) La forma exacta de CD55, con el orden de las claves.
  exactoPI(esperar, peVacio(), { parteA: parteAVaciaLiteralPE() }, '(a) peVacio()');
  exactoPI(esperar, Object.keys(peVacio()), ['parteA'], '(a) peVacio solo trae parteA');
  exactoPI(esperar, Object.keys(peVacio().parteA), Object.keys(parteAVaciaLiteralPE()), '(a) el orden de las claves de la Parte A');
  // (b) Independencia: cada llamada da objetos nuevos y no congelados.
  const a = peVacio();
  const b = peVacio();
  exactoPI(esperar, [a !== b, a.parteA !== b.parteA], [true, true], '(b) objetos distintos');
  Object.keys(a.parteA).forEach((clave) => {
    const valor = a.parteA[clave];
    if (valor !== null && typeof valor === 'object') esperar(valor !== b.parteA[clave], '(b) ' + clave + ' se comparte entre llamadas');
  });
  const hojasConUmbrales = ['mision', 'vision', 'efi', 'efe'];
  hojasConUmbrales.forEach((hoja, k) => {
    esperar(a.parteA[hoja].umbrales !== b.parteA[hoja].umbrales, '(b) los umbrales de ' + hoja + ' se comparten entre llamadas');
    esperar(a.parteA[hoja] !== b.parteA[hoja], '(b) ' + hoja + ' se comparte entre llamadas');
    hojasConUmbrales.slice(k + 1).forEach((otra) => esperar(a.parteA[hoja].umbrales !== a.parteA[otra].umbrales, '(b) ' + hoja + ' y ' + otra + ' comparten umbrales'));
  });
  esperar(a.parteA.identidad !== b.parteA.identidad && a.parteA.identidad.etiquetas !== b.parteA.identidad.etiquetas, '(b) la identidad se comparte');
  a.parteA.mision.criterios.push({ id: 1 });
  a.parteA.efi.umbrales.rojo = 9;
  a.parteA.identidad.etiquetas.cargo1 = 'x';
  a.parteA.flor[1] = [2];
  exactoPI(esperar, peVacio(), { parteA: parteAVaciaLiteralPE() }, '(b) una peVacio nueva tras mutar otra');
  exactoPI(esperar, b, { parteA: parteAVaciaLiteralPE() }, '(b) la peVacio anterior tras mutar otra');
  const c = peVacio();
  exactoPI(esperar, [Object.isFrozen(c), Object.isFrozen(c.parteA), Object.isFrozen(c.parteA.mision.umbrales), Object.isFrozen(c.parteA.efi.umbrales)], [false, false, false, false], '(b) no congelados');
  // (c) estadoVacio gana PE como última clave de datos.
  exactoPI(esperar, Object.keys(estadoVacio().datos), ['BCG', 'EFI', 'EFE', 'MPC', 'PEYEA', 'MIE', 'GE', 'AE', 'RADAR', 'PI', 'PE'], '(c) claves de datos');
  exactoPI(esperar, estadoVacio().datos.PE, peVacio(), '(c) datos.PE');
  exactoPI(esperar, estadoVacio().datos.PI, piVacio(), '(c) datos.PI');
  exactoPI(esperar, [estadoVacio().version, estadoVacio().matrizActiva], [1, 'BCG'], '(c) versión y matriz activa');
  esperar(estadoVacio().datos.PE !== estadoVacio().datos.PE, '(c) cada estadoVacio da su propio datos.PE');
  // (d) MATRICES y esEstadoValido.
  exactoPI(esperar, MATRICES, ['BCG', 'EFI', 'EFE', 'MPC', 'PEYEA', 'MIE', 'GE', 'AE', 'RADAR', 'PI', 'PE'], '(d) MATRICES');
  const conMatriz = (m) => { const e = estadoVacio(); e.matrizActiva = m; return esEstadoValido(e); };
  exactoPI(esperar, [conMatriz('PE'), conMatriz('pe'), conMatriz('XX'), conMatriz(''), conMatriz(undefined)], [true, false, false, false, false], '(d) matrizActiva');
  // (e) La Parte A limpia es válida.
  exactoPI(esperar, peValido(peVacio().parteA), true, '(e) peValido(peVacio().parteA)');
  // (f) Persistencia.cargar con el almacén vacío y tras guardar el estado limpio.
  exactoPI(esperar, cargarAppPE({ localStorage: crearAlmacenPE() }).Persistencia.cargar(), estadoVacio(), '(f) almacén vacío');
  const viaje = viajePE(estadoVacio());
  exactoPI(esperar, [viaje.guardado, viaje.cargado], [true, estadoVacio()], '(f) guardar y cargar el estado limpio');
});

prueba('X.95', 'peValido: acepta la forma, rechaza la forma dañada y nunca revisa rangos (PA.20 y PA.35 pasan)', (esperar) => {
  const { peValido } = appPE;
  const caso = (mutar) => { const p = parteARicaPE(); mutar(p); return p; };
  const aceptan = [];
  const rechazan = [];
  const acepta = (nombre, mutar) => aceptan.push([nombre, caso(mutar)]);
  const rechaza = (nombre, mutar) => rechazan.push([nombre, caso(mutar)]);
  // Las nueve listas, con sus campos de texto, sus campos de valor y su hoja de votos.
  const LISTAS = [
    ['objetivosGenerales', (p) => p.objetivosGenerales, ['texto'], [], null],
    ['mision.criterios', (p) => p.mision.criterios, ['descripcion'], ['peso', 'clasificacion'], (p) => p.mision],
    ['vision.criterios', (p) => p.vision.criterios, ['descripcion'], ['peso', 'clasificacion'], (p) => p.vision],
    ['valores.lista', (p) => p.valores.lista, ['nombre', 'descripcion'], ['calificacion'], (p) => p.valores],
    ['efi.factores', (p) => p.efi.factores, ['descripcion'], ['peso', 'clasificacion'], (p) => p.efi],
    ['efe.factores', (p) => p.efe.factores, ['descripcion'], ['peso', 'clasificacion'], (p) => p.efe],
    ['objetivosEstrategicos', (p) => p.objetivosEstrategicos, ['texto'], [], null],
    ['adnMision', (p) => p.adnMision, ['texto', 'respuesta'], [], null],
    ['adnVision', (p) => p.adnVision, ['texto', 'respuesta'], [], null]
  ];
  const HOJAS = [['mision', 'criterios'], ['vision', 'criterios'], ['valores', 'lista'], ['efi', 'factores'], ['efe', 'factores']];
  const CAMPOS_VALOR = [['mision', 'criterios', ['peso', 'clasificacion']], ['vision', 'criterios', ['peso', 'clasificacion']], ['valores', 'lista', ['calificacion']],
    ['efi', 'factores', ['peso', 'clasificacion']], ['efe', 'factores', ['peso', 'clasificacion']]];
  const IDENTIDAD = ['institucion', 'siglas', 'fechaFundacion', 'cargo1', 'cargo2', 'cargo3', 'direccion', 'telefono', 'web', 'email', 'lema'];
  const ETIQUETAS = ['institucion', 'cargo1', 'cargo2', 'cargo3'];
  const TABLAS = ['flor', 'alineamientos', 'alineamientosGenerales'];
  const UMBRALES = ['mision', 'vision', 'efi', 'efe'];
  // --- Aceptan ---
  acepta('la rica tal cual', () => {});
  aceptan.push(['peVacio().parteA', appPE.peVacio().parteA]);
  acepta('sin la clave etapaActiva', (p) => { delete p.etapaActiva; });
  [99, 'x', null, 2.5, 0, -1].forEach((v) => acepta('etapaActiva ' + JSON.stringify(v), (p) => { p.etapaActiva = v; }));
  acepta('clave extra en la raíz', (p) => { p.extra = 1; });
  LISTAS.forEach(([nombre, lista]) => acepta('clave extra en un elemento de ' + nombre, (p) => { lista(p)[0].extra = { a: 1 }; }));
  acepta('clave extra en identidad', (p) => { p.identidad.extra = 1; });
  acepta('clave extra en las etiquetas', (p) => { p.identidad.etiquetas.extra = 1; });
  acepta('clave extra en mision', (p) => { p.mision.extra = 1; });
  acepta('clave extra en valores', (p) => { p.valores.extra = 1; });
  UMBRALES.forEach((h) => acepta('clave extra en los umbrales de ' + h, (p) => { p[h].umbrales.extra = 1; }));
  [0, -5, 2.5, 1e15].forEach((v) => acepta('siguienteId ' + v, (p) => { p.siguienteId = v; }));
  acepta('ids repetidos entre dos elementos', (p) => { p.efi.factores[1].id = p.efi.factores[0].id; p.objetivosEstrategicos[2].id = p.objetivosGenerales[0].id; });
  [0, -1, 2.5].forEach((v) => acepta('id ' + v + ' en un elemento de cada lista', (p) => { LISTAS.forEach(([n, lista]) => { lista(p)[0].id = v; }); }));
  [7, 0, -1, 'abc', '', null, '3,5'].forEach((v) => {
    acepta('clasificacion ' + JSON.stringify(v) + ' en un criterio', (p) => { p.mision.criterios[0].clasificacion = v; });
    acepta('clasificacion ' + JSON.stringify(v) + ' en un factor', (p) => { p.efi.factores[0].clasificacion = v; });
  });
  ['abc', null, '', -1, 5].forEach((v) => acepta('peso ' + JSON.stringify(v), (p) => { p.mision.criterios[0].peso = v; p.efe.factores[0].peso = v; }));
  [9, 0, 'abc', null].forEach((v) => acepta('calificacion ' + JSON.stringify(v), (p) => { p.valores.lista[0].calificacion = v; }));
  [9, 0, 'abc', '', null].forEach((v) => acepta('voto ' + JSON.stringify(v), (p) => { p.mision.votos[0][0] = v; p.vision.votos[0][0] = v; p.valores.votos[0][0] = v; p.efi.votos[0][0] = v; p.efe.votos[0][0] = v; }));
  UMBRALES.forEach((h) => ['rojo', 'amarillo', 'verde'].forEach((c) => ['abc', null, '', -1].forEach((v) => {
    acepta('umbral ' + h + '.' + c + ' = ' + JSON.stringify(v), (p) => { p[h].umbrales[c] = v; });
  })));
  acepta('fechaFundacion 30/02/1998', (p) => { p.identidad.fechaFundacion = '30/02/1998'; });
  ['TAL VEZ', '', 'sí', ' SÍ'].forEach((v) => acepta('respuesta ' + JSON.stringify(v), (p) => { p.adnMision[0].respuesta = v; p.adnVision[1].respuesta = v; }));
  acepta('marcas con llave 99 y valor 999', (p) => { p.flor['99'] = [999]; p.alineamientos['99'] = [999]; p.alineamientosGenerales['99'] = [999]; });
  acepta('marcas con llave abc', (p) => { p.flor.abc = [1]; p.alineamientos.abc = [1]; p.alineamientosGenerales.abc = [1]; });
  acepta('marcas con llave 0 y valor -1', (p) => { p.flor['0'] = [-1]; p.alineamientos['0'] = [-1]; p.alineamientosGenerales['0'] = [-1]; });
  acepta('marcas con llave vacía y valor 2.5', (p) => { p.flor[''] = [2.5]; p.alineamientos[''] = [2.5]; p.alineamientosGenerales[''] = [2.5]; });
  acepta('marcas con valores repetidos', (p) => { p.flor['13'] = [5, 5]; p.alineamientos['13'] = [17, 17]; p.alineamientosGenerales['13'] = [1, 1]; });
  acepta('marcas con listas vacías', (p) => { TABLAS.forEach((t) => { Object.keys(p[t]).forEach((k) => { p[t][k] = []; }); }); });
  acepta('las tres tablas de marcas vacías', (p) => { p.flor = {}; p.alineamientos = {}; p.alineamientosGenerales = {}; });
  LISTAS.forEach(([nombre, lista, textos]) => textos.forEach((t) => acepta('texto vacío en ' + nombre + '.' + t, (p) => { lista(p)[0][t] = ''; })));
  acepta('textos vacíos en mision, vision, identidad y etiquetas', (p) => {
    p.mision.texto = ''; p.vision.texto = '';
    IDENTIDAD.forEach((c) => { p.identidad[c] = ''; });
    ETIQUETAS.forEach((c) => { p.identidad.etiquetas[c] = ''; });
  });
  HOJAS.forEach(([hoja, lista]) => {
    acepta('lista vacía con votos [] en ' + hoja, (p) => { p[hoja][lista] = []; p[hoja].votos = []; });
    acepta('lista vacía con votos [[],[]] en ' + hoja, (p) => { p[hoja][lista] = []; p[hoja].votos = [[], []]; });
    acepta('lista de un renglón con un participante [3] y otro [""] en ' + hoja, (p) => { p[hoja][lista] = [p[hoja][lista][0]]; p[hoja].votos = [[3], ['']]; });
  });
  // --- Rechazan ---
  [undefined, null, 5, 'x', [], true].forEach((v) => rechazan.push(['entrada ' + (Array.isArray(v) ? '[]' : String(v)), v]));
  const OBJETOS = ['identidad', 'mision', 'vision', 'valores', 'efi', 'efe', 'flor', 'alineamientos', 'alineamientosGenerales'];
  const ARREGLOS = ['objetivosGenerales', 'objetivosEstrategicos', 'adnMision', 'adnVision'];
  OBJETOS.concat(ARREGLOS).forEach((clave) => {
    rechaza(clave + ' ausente', (p) => { delete p[clave]; });
    [null, 5, 'x'].forEach((v) => rechaza(clave + ' = ' + JSON.stringify(v), (p) => { p[clave] = v; }));
    rechaza(clave + ' del tipo contrario', (p) => { p[clave] = OBJETOS.includes(clave) ? [] : {}; });
  });
  rechaza('siguienteId ausente', (p) => { delete p.siguienteId; });
  ['5', null, true, [], 'x', {}].forEach((v) => rechaza('siguienteId ' + JSON.stringify(v), (p) => { p.siguienteId = v; }));
  const SUBS = [
    ['mision.criterios', (p, v) => { p.mision.criterios = v; }, 'arr'], ['mision.umbrales', (p, v) => { p.mision.umbrales = v; }, 'obj'],
    ['mision.votos', (p, v) => { p.mision.votos = v; }, 'arr'], ['mision.texto', (p, v) => { p.mision.texto = v; }, 'txt'],
    ['vision.criterios', (p, v) => { p.vision.criterios = v; }, 'arr'], ['vision.umbrales', (p, v) => { p.vision.umbrales = v; }, 'obj'],
    ['vision.votos', (p, v) => { p.vision.votos = v; }, 'arr'], ['vision.texto', (p, v) => { p.vision.texto = v; }, 'txt'],
    ['valores.lista', (p, v) => { p.valores.lista = v; }, 'arr'], ['valores.votos', (p, v) => { p.valores.votos = v; }, 'arr'],
    ['efi.factores', (p, v) => { p.efi.factores = v; }, 'arr'], ['efi.umbrales', (p, v) => { p.efi.umbrales = v; }, 'obj'], ['efi.votos', (p, v) => { p.efi.votos = v; }, 'arr'],
    ['efe.factores', (p, v) => { p.efe.factores = v; }, 'arr'], ['efe.umbrales', (p, v) => { p.efe.umbrales = v; }, 'obj'], ['efe.votos', (p, v) => { p.efe.votos = v; }, 'arr']
  ];
  SUBS.forEach(([nombre, poner, tipo]) => {
    rechaza(nombre + ' ausente', (p) => { poner(p, undefined); });
    [null, 5, 'x'].forEach((v) => { if (!(tipo === 'txt' && v === 'x')) rechaza(nombre + ' = ' + JSON.stringify(v), (p) => { poner(p, v); }); });
    rechaza(nombre + ' del tipo contrario', (p) => { poner(p, tipo === 'arr' ? {} : []); });
  });
  LISTAS.forEach(([nombre, lista]) => {
    [null, 5, 'x', []].forEach((v) => rechaza('elemento de ' + nombre + ' = ' + JSON.stringify(v), (p) => { lista(p)[0] = v; }));
    rechaza('elemento de ' + nombre + ' es un hueco', (p) => { delete lista(p)[0]; });
    rechaza('elemento de ' + nombre + ' es un arreglo con las propiedades de un elemento', (p) => { const a = []; const e = lista(p)[0]; Object.keys(e).forEach((k) => { a[k] = e[k]; }); lista(p)[0] = a; });
    rechaza('elemento de ' + nombre + ' sin id', (p) => { delete lista(p)[0].id; });
    ['5', null, true].forEach((v) => rechaza('elemento de ' + nombre + ' con id ' + JSON.stringify(v), (p) => { lista(p)[0].id = v; }));
  });
  LISTAS.forEach(([nombre, lista, textos, valores]) => {
    textos.forEach((t) => {
      rechaza(nombre + '.' + t + ' borrado', (p) => { delete lista(p)[0][t]; });
      [5, null, true, [], {}].forEach((v) => rechaza(nombre + '.' + t + ' = ' + JSON.stringify(v), (p) => { lista(p)[0][t] = v; }));
    });
    valores.forEach((c) => {
      rechaza(nombre + '.' + c + ' borrado', (p) => { delete lista(p)[0][c]; });
      [true, [], {}].forEach((v) => rechaza(nombre + '.' + c + ' = ' + JSON.stringify(v), (p) => { lista(p)[0][c] = v; }));
    });
  });
  rechaza('identidad es un arreglo con las propiedades de la identidad', (p) => { const a = []; const i = p.identidad; Object.keys(i).forEach((k) => { a[k] = i[k]; }); p.identidad = a; });
  [['mision.texto', (p, v) => { p.mision.texto = v; }], ['vision.texto', (p, v) => { p.vision.texto = v; }]].forEach(([nombre, poner]) => {
    [5, null, true, [], {}].forEach((v) => rechaza(nombre + ' = ' + JSON.stringify(v), (p) => { poner(p, v); }));
  });
  UMBRALES.forEach((h) => ['rojo', 'amarillo', 'verde'].forEach((c) => {
    rechaza('umbral ' + h + '.' + c + ' borrado', (p) => { delete p[h].umbrales[c]; });
    [true, [], {}].forEach((v) => rechaza('umbral ' + h + '.' + c + ' = ' + JSON.stringify(v), (p) => { p[h].umbrales[c] = v; }));
  }));
  HOJAS.forEach(([hoja]) => {
    [null, 5, 'x', {}].forEach((v) => rechaza('participante ' + JSON.stringify(v) + ' en ' + hoja, (p) => { p[hoja].votos[0] = v; }));
    rechaza('participante con un voto de más en ' + hoja, (p) => { p[hoja].votos[0].push(1); });
    rechaza('participante con un voto de menos en ' + hoja, (p) => { p[hoja].votos[0].pop(); });
    rechaza('participante vacío en ' + hoja, (p) => { p[hoja].votos[0] = []; });
    [true, [], {}].forEach((v) => rechaza('voto ' + JSON.stringify(v) + ' en ' + hoja, (p) => { p[hoja].votos[0][0] = v; }));
    rechaza('voto que es un hueco en ' + hoja, (p) => { delete p[hoja].votos[0][1]; });
    rechaza('participante que es un hueco en ' + hoja, (p) => { delete p[hoja].votos[0]; });
  });
  [['mision', 'criterios'], ['vision', 'criterios'], ['efi', 'factores'], ['efe', 'factores']].forEach(([hoja, lista]) => {
    rechaza('lista de dos renglones con votos [[1]] en ' + hoja, (p) => { p[hoja][lista] = p[hoja][lista].slice(0, 2); p[hoja].votos = [[1]]; });
  });
  rechaza('lista de dos renglones con votos [[1]] en valores', (p) => { p.valores.lista = p.valores.lista.slice(0, 2); p.valores.votos = [[1]]; });
  TABLAS.forEach((t) => {
    [null, [], 'x'].forEach((v) => rechaza('tabla ' + t + ' = ' + JSON.stringify(v), (p) => { p[t] = v; }));
    ['x', 5, null, {}].forEach((v) => rechaza('valor ' + JSON.stringify(v) + ' en ' + t, (p) => { p[t]['13'] = v; }));
    ['17', null, true, [], {}].forEach((v) => rechaza('elemento ' + JSON.stringify(v) + ' en ' + t, (p) => { p[t]['13'] = [1, v]; }));
    rechaza('elemento que es un hueco en ' + t, (p) => { const l = [1, 2]; delete l[0]; p[t]['13'] = l; });
  });
  IDENTIDAD.forEach((c) => {
    rechaza('identidad.' + c + ' ausente', (p) => { delete p.identidad[c]; });
    [5, null].forEach((v) => rechaza('identidad.' + c + ' = ' + JSON.stringify(v), (p) => { p.identidad[c] = v; }));
  });
  rechaza('etiquetas ausente', (p) => { delete p.identidad.etiquetas; });
  rechaza('etiquetas null', (p) => { p.identidad.etiquetas = null; });
  ETIQUETAS.forEach((c) => {
    rechaza('etiquetas.' + c + ' ausente', (p) => { delete p.identidad.etiquetas[c]; });
    rechaza('etiquetas.' + c + ' = 5', (p) => { p.identidad.etiquetas[c] = 5; });
  });
  exactoPI(esperar, [aceptan.length >= 25, rechazan.length >= 150], [true, true], 'cantidad de casos (' + aceptan.length + ' que aceptan y ' + rechazan.length + ' que rechazan)');
  aceptan.forEach(([nombre, valor]) => exactoPI(esperar, peValido(valor), true, 'acepta: ' + nombre));
  rechazan.forEach(([nombre, valor]) => {
    let resultado;
    try { resultado = peValido(valor); } catch (error) { resultado = 'lanzó ' + error.message; }
    exactoPI(esperar, resultado, false, 'rechaza: ' + nombre);
  });
  // Pureza: con la rica congelada en profundidad no lanza y el JSON no cambia.
  const rica = congelarPE(parteARicaPE());
  const foto = JSON.stringify(rica);
  let resultado;
  try { resultado = peValido(rica); } catch (error) { resultado = 'lanzó ' + error.message; }
  exactoPI(esperar, [resultado, JSON.stringify(rica)], [true, foto], 'peValido no modifica su entrada');
  // La forma dañada no cambia nada tampoco.
  const danada = congelarPE(caso((p) => { p.mision.votos[0].push(1); }));
  const fotoDanada = JSON.stringify(danada);
  exactoPI(esperar, [peValido(danada), JSON.stringify(danada)], [false, fotoDanada], 'peValido no modifica una entrada dañada');
});

prueba('X.96', 'Persistencia.cargar con PE: sin datos.PE, forma dañada que conserva parteB y los otros módulos, etapaActiva y siguienteId (PA.18, CD57 a CD59)', (esperar) => {
  const base = () => {
    const e = appPE.estadoVacio();
    e.matrizActiva = 'PEYEA';
    e.datos.PEYEA.FF[0].valor = '4';
    e.datos.PI.escala = { fuerte: 8, moderada: 4, debil: 2 };
    return e;
  };
  const comun = (cargado, nombre) => {
    exactoPI(esperar, [cargado.matrizActiva, cargado.datos.PEYEA.FF[0].valor], ['PEYEA', '4'], nombre + ': matrizActiva y los otros módulos');
    exactoPI(esperar, cargado.datos.PI, Object.assign(piVacio(), { escala: { fuerte: 8, moderada: 4, debil: 2 } }), nombre + ': datos.PI');
  };
  const conPE = (pe) => { const e = base(); if (pe === undefined) delete e.datos.PE; else e.datos.PE = pe; return e; };
  // (1) Sin datos.PE (un estado guardado antes de PE).
  const sin = cargarDePE(conPE(undefined));
  exactoPI(esperar, sin.datos.PE, appPE.peVacio(), '(1) sin datos.PE');
  comun(sin, '(1)');
  // (2) datos.PE que no es un objeto.
  [null, 5, 'x', [], true].forEach((v) => {
    const c = cargarDePE(conPE(v));
    exactoPI(esperar, c.datos.PE, appPE.peVacio(), '(2) datos.PE = ' + JSON.stringify(v));
    comun(c, '(2) datos.PE = ' + JSON.stringify(v));
  });
  // (3) parteA dañada: se reemplaza sola, parteB y las demás claves se conservan.
  const danos = [
    ['null', () => null], ['{}', () => ({})], ['[]', () => []], ['"x"', () => 'x'],
    ['la rica con un peso true', () => { const p = parteARicaPE(); p.mision.criterios[0].peso = true; return p; }],
    ['la rica con un participante de EFI de largo 4', () => { const p = parteARicaPE(); p.efi.votos[0] = [4, 3, 2, 1]; return p; }],
    ['la rica sin flor', () => { const p = parteARicaPE(); delete p.flor; return p; }],
    ['la rica con siguienteId "5"', () => { const p = parteARicaPE(); p.siguienteId = '5'; return p; }]
  ];
  danos.forEach(([nombre, fabrica]) => {
    const c = cargarDePE(conPE({ parteA: fabrica(), parteB: { nota: 'b' }, otra: 7 }));
    exactoPI(esperar, c.datos.PE.parteA, parteAVaciaLiteralPE(), '(3) ' + nombre + ': parteA limpia');
    exactoPI(esperar, [c.datos.PE.parteB, c.datos.PE.otra], [{ nota: 'b' }, 7], '(3) ' + nombre + ': parteB y otra se conservan');
    comun(c, '(3) ' + nombre);
  });
  // (4) datos.PE sin parteA.
  const sinParteA = cargarDePE(conPE({ parteB: { nota: 'b' } }));
  exactoPI(esperar, [sinParteA.datos.PE.parteA, sinParteA.datos.PE.parteB], [parteAVaciaLiteralPE(), { nota: 'b' }], '(4) sin parteA');
  comun(sinParteA, '(4)');
  // (5) Una parteA válida con parteB se carga idéntica.
  const guardadoRico = conPE({ parteA: parteARicaPE(), parteB: { nota: 'b' } });
  const cargadoRico = cargarDePE(guardadoRico);
  exactoPI(esperar, cargadoRico, guardadoRico, '(5) la carga es idéntica a lo guardado');
  comun(cargadoRico, '(5)');
  // (6) matrizActiva "PE" es válida; "pe" descarta el estado entero.
  const activaPE = base();
  activaPE.matrizActiva = 'PE';
  exactoPI(esperar, cargarDePE(activaPE).matrizActiva, 'PE', '(6) matrizActiva PE');
  const activaMin = base();
  activaMin.matrizActiva = 'pe';
  exactoPI(esperar, cargarDePE(activaMin), appPE.estadoVacio(), '(6) matrizActiva "pe": el estado entero es el limpio');
  // (7) etapaActiva.
  const conEtapa = (valor, borrar) => { const p = parteARicaPE(); if (borrar) delete p.etapaActiva; else p.etapaActiva = valor; return p; };
  const sinEtapa = (p) => { const c = copiaPE(p); delete c.etapaActiva; return c; };
  [[1, 1], [2, 2], [5, 5], [11, 11], [0, 1], [12, 1], [-1, 1], [2.5, 1], ['3', 1], [null, 1], [true, 1], [1000000000, 1]].forEach(([guardada, esperada]) => {
    const c = cargarDePE(conPE({ parteA: conEtapa(guardada) }));
    exactoPI(esperar, c.datos.PE.parteA.etapaActiva, esperada, '(7) etapaActiva ' + JSON.stringify(guardada));
    exactoPI(esperar, sinEtapa(c.datos.PE.parteA), sinEtapa(parteARicaPE()), '(7) etapaActiva ' + JSON.stringify(guardada) + ': lo demás igual');
    comun(c, '(7) etapaActiva ' + JSON.stringify(guardada));
  });
  const sinClave = cargarDePE(conPE({ parteA: conEtapa(undefined, true) }));
  exactoPI(esperar, [Object.prototype.hasOwnProperty.call(sinClave.datos.PE.parteA, 'etapaActiva'), sinClave.datos.PE.parteA.etapaActiva], [true, 1], '(7) etapaActiva ausente se crea con 1');
  exactoPI(esperar, sinEtapa(sinClave.datos.PE.parteA), sinEtapa(parteARicaPE()), '(7) etapaActiva ausente: lo demás igual');
  // (8) siguienteId.
  const verSiguiente = (parteA, esperado, nombre) => {
    const c = cargarDePE(conPE({ parteA }));
    const igualAntes = copiaPE(parteA);
    igualAntes.siguienteId = esperado;
    exactoPI(esperar, c.datos.PE.parteA.siguienteId, esperado, '(8) ' + nombre + ': siguienteId');
    exactoPI(esperar, c.datos.PE.parteA, igualAntes, '(8) ' + nombre + ': nada se descarta');
  };
  const rica = (valor) => { const p = parteARicaPE(); p.siguienteId = valor; return p; };
  const vacia = (valor) => { const p = parteAVaciaLiteralPE(); p.siguienteId = valor; return p; };
  [[31, 31], [40, 40], [30, 31], [5, 31], [0, 31], [-3, 31], [31.5, 31], [2.5, 31], [1000000000000000, 1000000000000000]].forEach(([g, e]) => verSiguiente(rica(g), e, 'rica con ' + g));
  [[1, 1], [7, 7], [0, 1], [-1, 1], [0.5, 1]].forEach(([g, e]) => verSiguiente(vacia(g), e, 'vacía con ' + g));
  // Solo cuentan los identificadores de las listas (un elemento por caso).
  const conElemento = (lista, elemento) => {
    const p = vacia(1);
    if (lista === 'objetivosGenerales') p.objetivosGenerales = [elemento];
    else if (lista === 'objetivosEstrategicos') p.objetivosEstrategicos = [elemento];
    else if (lista === 'adnMision') p.adnMision = [elemento];
    else if (lista === 'adnVision') p.adnVision = [elemento];
    else if (lista === 'mision.criterios') p.mision.criterios = [elemento];
    else if (lista === 'vision.criterios') p.vision.criterios = [elemento];
    else if (lista === 'efi.factores') p.efi.factores = [elemento];
    else if (lista === 'efe.factores') p.efe.factores = [elemento];
    else p.valores.lista = [elemento];
    return p;
  };
  const texto12 = { id: 12, texto: '' };
  const adn12 = { id: 12, texto: '', respuesta: '' };
  const renglon21 = { id: 21, descripcion: '', peso: '', clasificacion: '' };
  [['objetivosGenerales', texto12, 13], ['objetivosEstrategicos', texto12, 13], ['adnMision', adn12, 13], ['adnVision', adn12, 13],
    ['mision.criterios', renglon21, 22], ['vision.criterios', renglon21, 22], ['efi.factores', renglon21, 22], ['efe.factores', renglon21, 22],
    ['valores.lista', { id: 31, nombre: '', descripcion: '', calificacion: '' }, 32]].forEach(([lista, elemento, esperado]) => {
    verSiguiente(conElemento(lista, copiaPE(elemento)), esperado, 'un elemento en ' + lista);
  });
  // Las marcas cuentan (punto 37).
  const conMarcas = (tabla, marcas) => { const p = vacia(1); p[tabla] = marcas; return p; };
  verSiguiente(conMarcas('flor', { '40': [] }), 41, 'llave 40 de flor');
  verSiguiente(conMarcas('alineamientos', { '50': [] }), 51, 'llave 50 de alineamientos');
  verSiguiente(conMarcas('alineamientosGenerales', { '60': [] }), 61, 'llave 60 de alineamientosGenerales');
  verSiguiente(conMarcas('flor', { '9': [70] }), 71, 'valor 70 en flor');
  verSiguiente(conMarcas('alineamientos', { '3': [80] }), 81, 'valor 80 en alineamientos');
  verSiguiente(conMarcas('alineamientosGenerales', { '3': [90] }), 91, 'valor 90 en alineamientosGenerales');
  const mezcla = vacia(1);
  mezcla.objetivosGenerales = [{ id: 100, texto: '' }];
  mezcla.flor = { '200': [] };
  mezcla.alineamientosGenerales = { '5': [150] };
  verSiguiente(mezcla, 201, 'mezcla de lista y marcas');
  const conLlaveYMarcas = rica(31);
  conLlaveYMarcas.flor['40'] = [];
  conLlaveYMarcas.alineamientos['3'] = [41];
  verSiguiente(conLlaveYMarcas, 42, 'la rica con la llave 40 y el valor 41');
  // No cuentan: llaves que no son enteros positivos canónicos, valores que no son enteros seguros con sucesor seguro.
  ['07', '1.5', 'abc', '-4', '1e3', '', '0', '00', ' 5', '5 '].forEach((llave) => {
    ['flor', 'alineamientos', 'alineamientosGenerales'].forEach((tabla) => verSiguiente(conMarcas(tabla, { [llave]: [] }), 1, 'la llave ' + JSON.stringify(llave) + ' en ' + tabla + ' no cuenta'));
  });
  ['flor', 'alineamientos', 'alineamientosGenerales'].forEach((tabla) => {
    verSiguiente(conMarcas(tabla, { abc: [0, -5, 2.5, 9007199254740991] }), 1, 'los valores 0, -5, 2.5 y 9007199254740991 en ' + tabla + ' no cuentan');
    verSiguiente(conMarcas(tabla, { abc: [9007199254740990] }), 9007199254740991, 'el valor 9007199254740990 en ' + tabla + ' sí cuenta');
  });
  const idEnorme = vacia(1);
  idEnorme.objetivosGenerales = [{ id: 9007199254740991, texto: '' }];
  verSiguiente(idEnorme, 1, 'un id 9007199254740991 no cuenta');
  const idEntero = vacia(1);
  idEntero.objetivosGenerales = [{ id: 0, texto: '' }, { id: -4, texto: '' }, { id: 2.5, texto: '' }];
  verSiguiente(idEntero, 1, 'los ids 0, -4 y 2.5 no cuentan');
  // (9) Idempotencia: cargar un estado ya cargado y guardado otra vez da el mismo JSON.
  [guardadoRico, conPE({ parteA: rica(5) }), conPE({ parteA: conEtapa(99) }), conPE({ parteA: conMarcas('flor', { '40': [] }) })].forEach((e, k) => {
    const una = cargarDePE(e);
    const dos = cargarDePE(una);
    exactoPI(esperar, JSON.stringify(dos), JSON.stringify(una), '(9) idempotencia ' + k);
  });
});

prueba('X.97', 'Persistencia de PE: la Parte A rica sobrevive a guardar y cargar, con textos, decimales y marcas ocultas (PA.18 y PA.34)', (esperar) => {
  const { MotorCalculo: motor } = appPE;
  const viajar = (parteA) => {
    const e = appPE.estadoVacio();
    e.matrizActiva = 'PE';
    e.datos.PE.parteA = parteA;
    const v = viajePE(e);
    esperar(v.guardado === true, 'guardar devuelve true');
    return v.cargado.datos.PE.parteA;
  };
  // (1) La rica sobrevive entera.
  const guardado = estadoRicoPE();
  const viaje = viajePE(guardado);
  exactoPI(esperar, viaje.guardado, true, '(1) guardar devuelve true');
  exactoPI(esperar, viaje.cargado, guardado, '(1) el estado cargado es igual al guardado');
  const rica = viaje.cargado.datos.PE.parteA;
  exactoPI(esperar, [rica.mision.texto.includes('\n'), rica.mision.texto.includes('"'), rica.identidad.lema.includes('\n'), rica.identidad.lema.includes('"')], [true, true, true, true], '(1) saltos de línea y comillas');
  exactoPI(esperar, [rica.identidad.fechaFundacion, typeof rica.identidad.fechaFundacion], ['1998-03-15', 'string'], '(1) fechaFundacion es texto');
  exactoPI(esperar, rica.mision.umbrales, { rojo: 2, amarillo: 3, verde: 4 }, '(1) umbrales de mision');
  exactoPI(esperar, [rica.identidad.etiquetas.institucion, rica.identidad.etiquetas.cargo1, rica.identidad.etiquetas.cargo2, rica.identidad.etiquetas.cargo3],
    ['Casa de estudios', 'Autoridad uno', 'Autoridad dos', 'Autoridad tres'], '(1) las cuatro etiquetas');
  exactoPI(esperar, [rica.vision.criterios[1].clasificacion, rica.etapaActiva], ['2,5', 11], '(1) la clasificación con coma sigue siendo texto y etapaActiva sigue en 11');
  // (2) Usar promedios: los decimales sin redondear sobreviven.
  const promedios = parteARicaPE();
  const reales = [11/3, 8/3, 8/3, 4/3];
  promedios.mision.criterios.forEach((c, k) => { c.clasificacion = reales[k]; });
  const cargadaPromedios = viajar(promedios);
  reales.forEach((valor, k) => esperar(cargadaPromedios.mision.criterios[k].clasificacion === valor, '(2) la clasificación ' + (k + 1) + ' no es exactamente ' + valor));
  cercaDe(esperar, motor.calcularEvaluacion('mision', cargadaPromedios).total, 2.9333, 0.00005, '(2) el total ponderado sigue en 8.8/3');
  // (3) Con la rica cargada, el Motor da lo de siempre.
  exactoPI(esperar, validacionDePE(comoEntradaH3PE(rica)), VALIDACION_BASE_PE, '(3) validación base');
  const finalesRica = finalesDePE(comoEntradaH3PE(rica));
  exactoPI(esperar, finalesRica, FINALES_BASE_PE, '(3) finales base');
  exactoPI(esperar, finalesRica.finales.map((f) => f.alineado), [true, true, false, true, false, true], '(3) ¿ALINEADO? SÍ, SÍ, NO, SÍ, NO y SÍ (PA.34)');
  exactoPI(esperar, [13, 14, 15, 16].map((id) => motor.calcularFLOR(id, rica.efi, rica.efe, rica.flor[String(id)]).cuentaMarcas), [5, 2, 0, 1], '(3) cuentas de marcas del FLOR');
  // (4) Marcas ocultas de PA.24 caso 2: un factor sin clasificación numérica conserva su marca guardada.
  const oculta = parteARicaPE();
  oculta.efi.factores[4].clasificacion = '';
  const cargadaOculta = viajar(oculta);
  exactoPI(esperar, cargadaOculta.flor['13'], [5, 8, 9, 10, 11], '(4) flor["13"] sigue igual');
  exactoPI(esperar, motor.calcularFLOR(13, cargadaOculta.efi, cargadaOculta.efe, cargadaOculta.flor['13']).cuentaMarcas, 4, '(4) cuentaMarcas de OE1 con la marca oculta');
  const variables = motor.calcularVariables(cargadaOculta.efi, cargadaOculta.efe);
  exactoPI(esperar, variables.fortalezas, { cuenta: 2, factores: [1, 2] }, '(4) fortalezas con el factor 5 sin clasificación');
  const visible = copiaPE(cargadaOculta);
  visible.efi.factores[4].clasificacion = 4;
  const cargadaVisible = viajar(visible);
  exactoPI(esperar, motor.calcularFLOR(13, cargadaVisible.efi, cargadaVisible.efe, cargadaVisible.flor['13']).cuentaMarcas, 5, '(4) la marca vuelve a contar con la clasificación 4');
  // (5) Marcas ocultas de PA.30 (c): un ADN con otra respuesta conserva sus alineamientos con los objetivos generales.
  const respuestaNo = parteARicaPE();
  respuestaNo.adnVision[1].respuesta = 'NO';
  const cargadaNo = viajar(respuestaNo);
  exactoPI(esperar, cargadaNo.alineamientosGenerales['21'], [3, 4], '(5) alineamientosGenerales["21"] sigue igual');
  exactoPI(esperar, finalesDePE(comoEntradaH3PE(cargadaNo)), resultadoFinalesPE([F_OE1_PE, F_OE2_PE, F_OE4_PE, F_AM1_PE, F_AM3_PE], [3, 5]), '(5) los finales sin AV2');
  const respuestaSi = copiaPE(cargadaNo);
  respuestaSi.adnVision[1].respuesta = 'SÍ';
  exactoPI(esperar, finalesDePE(comoEntradaH3PE(viajar(respuestaSi))), FINALES_BASE_PE, '(5) con la respuesta de nuevo en SÍ vuelve a ser la base');
  // (6) Marcas ocultas de PA.30 (d): un objetivo desalineado conserva sus marcas del FLOR.
  const desalineado = parteARicaPE();
  desalineado.alineamientos['16'] = [];
  const cargadoDesalineado = viajar(desalineado);
  exactoPI(esperar, cargadoDesalineado.flor['16'], [7], '(6) flor["16"] sigue igual');
  exactoPI(esperar, finalesDePE(comoEntradaH3PE(cargadoDesalineado)), resultadoFinalesPE([F_OE1_PE, F_OE2_PE, F_AM1_PE, F_AM3_PE, F_AV2_PE], [4]), '(6) los finales sin OE4');
  const realineado = copiaPE(cargadoDesalineado);
  realineado.alineamientos['16'] = [18];
  exactoPI(esperar, finalesDePE(comoEntradaH3PE(viajar(realineado))), FINALES_BASE_PE, '(6) con alineamientos["16"] = [18] vuelve a ser la base');
  // (7) Las otras hojas de evaluación cargan idénticas.
  ['valores', 'efi', 'efe', 'vision'].forEach((hoja) => exactoPI(esperar, rica[hoja], parteARicaPE()[hoja], '(7) la hoja ' + hoja));
});

prueba('X.98', 'Datos guardados inválidos de PA.20 y de PA.35: se conservan al cargar y el resto de la hoja sigue calculando', (esperar) => {
  const { MotorCalculo: motor, peValido } = appPE;
  const cargarCaso = (cambiar, siguienteId) => {
    const parteA = parteARicaPE();
    if (siguienteId !== undefined) parteA.siguienteId = siguienteId;
    cambiar(parteA);
    const e = appPE.estadoVacio();
    e.matrizActiva = 'PE';
    e.datos.PE.parteA = parteA;
    const cargado = cargarDePE(e).datos.PE.parteA;
    exactoPI(esperar, peValido(cargado), true, 'la parteA cargada es válida');
    exactoPI(esperar, cargado, parteA, 'la parteA cargada es igual a la guardada');
    return cargado;
  };
  const criterio = (peso, clasificacion) => [{ id: 22, descripcion: 'C', peso, clasificacion }];
  const conMision = (criterios, votos, umbrales) => (p) => {
    p.mision.criterios = criterios;
    p.mision.votos = votos || [];
    if (umbrales) p.mision.umbrales = umbrales;
  };
  const casosPA20 = [];
  const SUMA = ['clasificacionInvalida:0:null:clasificacion', 'sumaPesosDistintaDe1:null:null:peso'];
  // (i) y (ii)
  casosPA20.push(['(i) clasificación 7', conMision(criterio(0.5, 7)), (c) => {
    const f = motor.calcularEvaluacion('mision', c);
    exactoPI(esperar, [f.filas[0].ponderado, f.filas[0].marca, f.total], [3.5, null, 3.5], 'PA.20 (i): ponderado, marca y total');
    exactoPI(esperar, avisosPE('mision', c), lisPE('mision', ...SUMA), 'PA.20 (i): avisos');
  }]);
  casosPA20.push(['(ii) clasificación 0', conMision(criterio(0.5, 0)), (c) => {
    const f = motor.calcularEvaluacion('mision', c);
    exactoPI(esperar, [f.filas[0].ponderado, f.filas[0].marca], [0, null], 'PA.20 (ii): ponderado y marca');
    exactoPI(esperar, avisosPE('mision', c), lisPE('mision', ...SUMA), 'PA.20 (ii): avisos');
  }]);
  casosPA20.push(['(iii) voto 9', conMision(criterio(1, 3), [[9]]), (c) => {
    exactoPI(esperar, motor.calcularEvaluacion('mision', c).filas[0].promedio, 9, 'PA.20 (iii): promedio');
    exactoPI(esperar, avisosPE('mision', c), lisPE('mision', 'votoFueraDeRango:0:0:voto'), 'PA.20 (iii): avisos');
  }]);
  casosPA20.push(['(iv) voto de texto', conMision(criterio(1, 3), [['abc']]), (c) => {
    exactoPI(esperar, motor.calcularEvaluacion('mision', c).filas[0].promedio, null, 'PA.20 (iv): promedio');
    exactoPI(esperar, avisosPE('mision', c), [], 'PA.20 (iv): sin avisos');
  }]);
  [['rojo', criterio(1, 2.4), { rojo: 'abc', amarillo: 3, verde: 3.5 }, 'rojo', 'limitacionesMenores', 2.4],
    ['amarillo', criterio(1, 2.8), { rojo: 2.5, amarillo: 'abc', verde: 3.5 }, 'amarillo', 'fortalezasMenores', 2.8],
    ['verde', criterio(1, 3.4), { rojo: 2.5, amarillo: 3, verde: 'abc' }, 'verde', 'fortalezasMayores', 3.4]].forEach(([campo, criterios, umbrales, color, etiqueta, marcador]) => {
    casosPA20.push(['(v) umbral ' + campo + ' inválido', conMision(criterios, [], umbrales), (c) => {
      exactoPI(esperar, motor.calcularEvaluacion('mision', c).semaforo, { estado: 'evaluado', etiqueta, color, marcador }, 'PA.20 (v): semáforo con ' + campo + ' inválido');
      exactoPI(esperar, avisosPE('mision', c), [advPE('mision', 'error', 'umbralInvalido', null, null, campo)], 'PA.20 (v): el único aviso');
    }]);
  });
  casosPA20.forEach(([nombre, cambiar, comprobar]) => {
    const cargado = cargarCaso(cambiar);
    comprobar(cargado);
    // (vi) El resto de la hoja sigue calculando.
    cercaDe(esperar, motor.calcularEvaluacion('efi', cargado).total, 2.75, DOS_DECIMALES, 'PA.20 ' + nombre + ': total de EFI');
    exactoPI(esperar, motor.calcularEvaluacion('valores', cargado).filas.map((f) => f.simbolo), ['K', 'JJ', 'L'], 'PA.20 ' + nombre + ': símbolos de Valores');
  });
  // PA.35, sobre la rica con siguienteId 100.
  const contar = (c) => [13, 14, 15, 16].map((id) => motor.calcularFLOR(id, c.efi, c.efe, c.flor[String(id)]).cuentaMarcas);
  const c1 = cargarCaso((p) => { p.flor['13'] = [5, 8, 9, 10, 11, 99]; }, 100);
  exactoPI(esperar, contar(c1), [5, 2, 0, 1], 'PA.35 (i): una marca a un factor que no existe no cuenta');
  const c2 = cargarCaso((p) => { p.alineamientos['14'] = [99]; }, 100);
  exactoPI(esperar, validacionDePE(comoEntradaH3PE(c2)), validacionPE([13, 14, 15, 16], [true, false, false, true], 0), 'PA.35 (ii): validación');
  exactoPI(esperar, finalesDePE(comoEntradaH3PE(c2)), resultadoFinalesPE([F_OE1_PE, F_OE4_PE, F_AM1_PE, F_AM3_PE, F_AV2_PE], [2, 4]), 'PA.35 (ii): finales');
  const c3 = cargarCaso((p) => { p.alineamientos['98'] = [17]; }, 100);
  exactoPI(esperar, [validacionDePE(comoEntradaH3PE(c3)), finalesDePE(comoEntradaH3PE(c3))], [VALIDACION_BASE_PE, FINALES_BASE_PE], 'PA.35 (iii): un alineamiento a un objetivo que no existe');
  const c4 = cargarCaso((p) => { p.adnMision[1].respuesta = 'TAL VEZ'; }, 100);
  exactoPI(esperar, validacionDePE(comoEntradaH3PE(c4)), validacionPE([13, 14, 15, 16], [true, true, false, true], 1), 'PA.35 (iv): validación');
  exactoPI(esperar, finalesDePE(comoEntradaH3PE(c4)), FINALES_BASE_PE, 'PA.35 (iv): finales');
  exactoPI(esperar, avisosPE('respuestas', c4), [advPE('respuestas', 'advertencia', 'respuestaInvalida', 1, null, 'adnMision')], 'PA.35 (iv): avisos de la hoja respuestas');
  const c5 = cargarCaso((p) => { p.alineamientosGenerales['13'] = [97]; }, 100);
  exactoPI(esperar, validacionDePE(comoEntradaH3PE(c5)), VALIDACION_BASE_PE, 'PA.35 (v): validación');
  exactoPI(esperar, finalesDePE(comoEntradaH3PE(c5)),
    resultadoFinalesPE([finalPE('objetivo', 1, 13, 'Aumentar la participación de mercado', false), F_OE2_PE, F_OE4_PE, F_AM1_PE, F_AM3_PE, F_AV2_PE], [1, 3, 5]), 'PA.35 (v): finales');
});

// Ayudantes de X.99 a X.102.
const quitarPE = (tipo, indice, estadoObj) => appPE.quitarElemento(estadoObj === undefined ? estadoRicoPE() : estadoObj, tipo, indice);
// La Parte A sin las claves que se nombran (para comparar "todo lo demás" con la rica).
const sinClavesPE = (parteA, claves) => { const c = copiaPE(parteA); claves.forEach((clave) => { delete c[clave]; }); return c; };
const losDemasPE = (esperar, resultado, cambian, nombre) => {
  exactoPI(esperar, sinClavesPE(resultado.datos.PE.parteA, cambian), sinClavesPE(parteARicaPE(), cambian), nombre + ': todo lo demás de la Parte A igual a la rica');
  exactoPI(esperar, [resultado.matrizActiva, resultado.version, resultado.datos.PE.parteA.siguienteId, resultado.datos.PE.parteA.etapaActiva], ['PE', 1, 31, 11], nombre + ': matrizActiva, versión, siguienteId y etapaActiva');
};

prueba('X.99', 'quitarElemento, PA.31 (a) y (b): quitar un objetivo estratégico y un ADN de misión descarta sus marcas y nada más', (esperar) => {
  const motor = appPE.MotorCalculo;
  // (a) Quitar OE2 (índice 1, id 14).
  const a = quitarPE('objetivoEstrategico', 1);
  const pa = a.datos.PE.parteA;
  exactoPI(esperar, pa.objetivosEstrategicos, [{ id: 13, texto: 'Aumentar la participación de mercado' }, { id: 15, texto: 'Optimizar los procesos internos' }, { id: 16, texto: 'Fortalecer la liquidez de la institución' }], '(a) objetivosEstrategicos');
  exactoPI(esperar, pa.flor, { '13': [5, 8, 9, 10, 11], '15': [], '16': [7] }, '(a) flor');
  exactoPI(esperar, pa.alineamientos, { '13': [17, 19, 20], '15': [], '16': [18] }, '(a) alineamientos');
  exactoPI(esperar, pa.alineamientosGenerales, { '13': [1, 2], '16': [], '17': [1], '19': [], '21': [3, 4] }, '(a) alineamientosGenerales');
  losDemasPE(esperar, a, ['objetivosEstrategicos', 'flor', 'alineamientos', 'alineamientosGenerales'], '(a)');
  exactoPI(esperar, validacionDePE(comoEntradaH3PE(pa)), validacionPE([13, 15, 16], [true, false, true], 0), '(a) validación');
  exactoPI(esperar, finalesDePE(comoEntradaH3PE(pa)),
    resultadoFinalesPE([finalPE('objetivo', 1, 13, 'Aumentar la participación de mercado', true), finalPE('objetivo', 3, 16, 'Fortalecer la liquidez de la institución', false), F_AM1_PE, F_AM3_PE, F_AV2_PE], [2, 4]), '(a) finales');
  exactoPI(esperar, [13, 15, 16].map((id) => motor.calcularFLOR(id, pa.efi, pa.efe, pa.flor[String(id)]).cuentaMarcas), [5, 0, 1], '(a) cuentas de marcas del FLOR');
  ['flor', 'alineamientos', 'alineamientosGenerales'].forEach((tabla) => {
    exactoPI(esperar, [Object.prototype.hasOwnProperty.call(pa[tabla], '31'), Object.prototype.hasOwnProperty.call(pa[tabla], '14')], [false, false], '(a) ' + tabla + ' no tiene la llave 31 ni la 14');
  });
  // (b) Quitar AM2 (índice 1, id 18).
  const b = quitarPE('adnMision', 1);
  const pb = b.datos.PE.parteA;
  exactoPI(esperar, pb.adnMision, [{ id: 17, texto: 'Formación de calidad', respuesta: 'SÍ' }, { id: 19, texto: 'Innovación', respuesta: 'SÍ' }], '(b) adnMision con sus respuestas');
  exactoPI(esperar, pb.alineamientos, { '13': [17, 19, 20], '14': [21], '15': [], '16': [] }, '(b) alineamientos');
  exactoPI(esperar, [pb.flor, pb.alineamientosGenerales], [parteARicaPE().flor, parteARicaPE().alineamientosGenerales], '(b) flor y alineamientosGenerales sin cambio');
  losDemasPE(esperar, b, ['adnMision', 'alineamientos'], '(b)');
  exactoPI(esperar, validacionDePE(comoEntradaH3PE(pb)), validacionPE([13, 14, 15, 16], [true, true, false, false], 0), '(b) validación');
  exactoPI(esperar, finalesDePE(comoEntradaH3PE(pb)),
    resultadoFinalesPE([F_OE1_PE, F_OE2_PE, F_AM1_PE, finalPE('adnMision', 2, 19, 'Innovación', false), F_AV2_PE], [4]), '(b) finales');
  exactoPI(esperar, [pb.adnMision[0].respuesta, pb.adnMision[1].respuesta], ['SÍ', 'SÍ'], '(b) las respuestas siguen con su ADN');
});

prueba('X.100', 'quitarElemento, PA.31 (c), (d) y (e) con PA.24 casos 3 y 4: objetivo general, ADN de visión, factores del EFI y del EFE', (esperar) => {
  const motor = appPE.MotorCalculo;
  // (c) Quitar G2 (índice 1, id 2).
  const c = quitarPE('objetivoGeneral', 1);
  const pc = c.datos.PE.parteA;
  exactoPI(esperar, pc.objetivosGenerales, [{ id: 1, texto: 'Crecer en ventas' }, { id: 3, texto: 'Reducir costos' }, { id: 4, texto: 'Fortalecer la marca' }], '(c) objetivosGenerales');
  exactoPI(esperar, pc.alineamientosGenerales, { '13': [1], '14': [], '16': [], '17': [1], '19': [], '21': [3, 4] }, '(c) alineamientosGenerales');
  losDemasPE(esperar, c, ['objetivosGenerales', 'alineamientosGenerales'], '(c)');
  exactoPI(esperar, validacionDePE(comoEntradaH3PE(pc)), VALIDACION_BASE_PE, '(c) validación');
  exactoPI(esperar, finalesDePE(comoEntradaH3PE(pc)),
    resultadoFinalesPE([F_OE1_PE, finalPE('objetivo', 2, 14, 'Mejorar la satisfacción de los clientes', false), F_OE4_PE, F_AM1_PE, F_AM3_PE, F_AV2_PE], [2, 3, 5]), '(c) finales');
  // (d) Quitar AV2 (índice 1, id 21).
  const d = quitarPE('adnVision', 1);
  const pd = d.datos.PE.parteA;
  exactoPI(esperar, pd.adnVision, [{ id: 20, texto: 'Liderazgo regional', respuesta: 'NO' }], '(d) adnVision');
  exactoPI(esperar, pd.alineamientos, { '13': [17, 19, 20], '14': [], '15': [], '16': [18] }, '(d) alineamientos');
  exactoPI(esperar, pd.alineamientosGenerales, { '13': [1, 2], '14': [2], '16': [], '17': [1], '19': [] }, '(d) alineamientosGenerales sin la llave 21');
  losDemasPE(esperar, d, ['adnVision', 'alineamientos', 'alineamientosGenerales'], '(d)');
  exactoPI(esperar, validacionDePE(comoEntradaH3PE(pd)), validacionPE([13, 14, 15, 16], [true, false, false, true], 0), '(d) validación');
  exactoPI(esperar, finalesDePE(comoEntradaH3PE(pd)), resultadoFinalesPE([F_OE1_PE, F_OE4_PE, F_AM1_PE, F_AM3_PE], [2, 4]), '(d) finales');
  // (e) Quitar F5 del EFI (índice 4, id 9): PA.24 caso 3.
  const e = quitarPE('factorEFI', 4);
  const pe = e.datos.PE.parteA;
  exactoPI(esperar, pe.efi.factores.map((f) => f.id), [5, 6, 7, 8], '(e) ids de efi.factores');
  exactoPI(esperar, pe.efi.votos, [[4, 3, 2, 1], [3, 3, 1, 1]], '(e) efi.votos');
  exactoPI(esperar, pe.flor, { '13': [5, 8, 10, 11], '14': [6, 11], '15': [], '16': [7] }, '(e) flor');
  losDemasPE(esperar, e, ['efi', 'flor'], '(e)');
  exactoPI(esperar, motor.calcularFLOR(13, pe.efi, pe.efe, pe.flor['13']).cuentaMarcas, 4, '(e) cuentaMarcas de OE1');
  const variables = motor.calcularVariables(pe.efi, pe.efe);
  exactoPI(esperar, [variables.fortalezas, variables.limitaciones], [{ cuenta: 2, factores: [1, 2] }, { cuenta: 2, factores: [3, 4] }], '(e) fortalezas y limitaciones');
  const agregado = copiaPE(pe);
  agregado.efi.factores.push({ id: 31, descripcion: 'Nuevo', peso: '', clasificacion: 4 });
  exactoPI(esperar, motor.calcularVariables(agregado.efi, agregado.efe).fortalezas, { cuenta: 3, factores: [1, 2, 5] }, '(e) fortalezas con un factor agregado');
  const flor13 = motor.calcularFLOR(13, agregado.efi, agregado.efe, agregado.flor['13']);
  exactoPI(esperar, [flor13.cuentaMarcas, flor13.columnas.fortalezas.variables[2].marcada], [4, false], '(e) el factor agregado no hereda la marca');
  // (e) Quitar X3 del EFE (índice 2, id 12): PA.24 caso 4.
  const x = quitarPE('factorEFE', 2);
  const px = x.datos.PE.parteA;
  exactoPI(esperar, px.efe.factores.map((f) => f.id), [10, 11], '(e) ids de efe.factores');
  exactoPI(esperar, px.efe.votos, [[2, 4]], '(e) efe.votos');
  exactoPI(esperar, px.flor, parteARicaPE().flor, '(e) flor sin cambio');
  losDemasPE(esperar, x, ['efe'], '(e) EFE');
  const variablesX = motor.calcularVariables(px.efi, px.efe);
  exactoPI(esperar, [variablesX.riesgos, variablesX.oportunidades], [{ cuenta: 1, factores: [1] }, { cuenta: 1, factores: [2] }], '(e) riesgos y oportunidades');
  exactoPI(esperar, motor.calcularFLOR(13, px.efi, px.efe, px.flor['13']).cuentaMarcas, 5, '(e) cuentaMarcas de OE1 con el EFE reducido');
});

prueba('X.101', 'quitarElemento, PA.36, PA.37 y PA.38: los votos siguen por posición, la lista vacía deja votos vacíos y las marcas siguen a su factor', (esperar) => {
  const motor = appPE.MotorCalculo;
  const rica = parteARicaPE();
  // PA.36: quitar C2 de la Misión.
  const m = quitarPE('criterioMision', 1);
  const pm = m.datos.PE.parteA;
  exactoPI(esperar, pm.mision.criterios.map((c) => [c.id, c.descripcion, c.peso, c.clasificacion]), [[22, 'C1', 0.4, 4], [24, 'C3', 0.2, 2], [25, 'C4', 0.1, 1]], 'PA.36: criterios');
  exactoPI(esperar, pm.mision.votos, [[4, 2, 1], [3, 3, 1], [4, 3, 2]], 'PA.36: votos');
  losDemasPE(esperar, m, ['mision'], 'PA.36');
  const ev = motor.calcularEvaluacion('mision', pm);
  exactoPI(esperar, [ev.cuenta, ev.filas.map((f) => f.marca), ev.filas.length], [3, ['fortaleza', 'limitacion', 'limitacion'], 3], 'PA.36: cuenta y marcas');
  listaCerca(esperar, ev.filas.map((f) => f.ponderado), [1.6, 0.4, 0.1], DOS_DECIMALES, 'PA.36: ponderados');
  cercaDe(esperar, ev.sumaPesos, 0.7, DOS_DECIMALES, 'PA.36: suma de pesos');
  cercaDe(esperar, ev.total, 2.1, DOS_DECIMALES, 'PA.36: total');
  listaCerca(esperar, ev.filas.map((f) => f.promedio), [3.6667, 2.6667, 1.3333], 0.00005, 'PA.36: promedios');
  cercaDe(esperar, ev.promedioPonderado, 2.1333, 0.00005, 'PA.36: promedio ponderado');
  // El semáforo de PA.36 (rojo, limitaciones menores, 2.1) es el de los umbrales por defecto 2.5, 3 y 3.5. La rica trae los umbrales 2, 3 y 4 de PA.14,
  // con los que 2.1 queda sobre el rojo (2): fortalezas menores, amarillo.
  const porDefecto = copiaPE(pm);
  porDefecto.mision.umbrales = { rojo: 2.5, amarillo: 3, verde: 3.5 };
  const sPorDefecto = motor.calcularEvaluacion('mision', porDefecto).semaforo;
  exactoPI(esperar, [sPorDefecto.estado, sPorDefecto.etiqueta, sPorDefecto.color], ['evaluado', 'limitacionesMenores', 'rojo'], 'PA.36: semáforo con los umbrales por defecto');
  cercaDe(esperar, sPorDefecto.marcador, 2.1, 0.000001, 'PA.36: marcador con los umbrales por defecto');
  const sGuardados = ev.semaforo;
  exactoPI(esperar, [sGuardados.estado, sGuardados.etiqueta, sGuardados.color], ['evaluado', 'fortalezasMenores', 'amarillo'], 'PA.36: semáforo con los umbrales guardados 2, 3 y 4');
  cercaDe(esperar, sGuardados.marcador, 2.1, 0.000001, 'PA.36: marcador con los umbrales guardados');
  exactoPI(esperar, [pm.mision.votos.length, pm.siguienteId], [3, 31], 'PA.36: siguen tres participantes y siguienteId sigue en 31');
  // Independencia entre Misión y Visión.
  const v = quitarPE('criterioVision', 0);
  exactoPI(esperar, [v.datos.PE.parteA.vision.criterios.map((c) => c.id), v.datos.PE.parteA.vision.votos], [[27], [[3], [2]]], 'PA.36: quitar el primer criterio de Visión');
  exactoPI(esperar, v.datos.PE.parteA.mision, rica.mision, 'PA.36: Misión no cambia al quitar en Visión');
  losDemasPE(esperar, v, ['vision'], 'PA.36 Visión');
  exactoPI(esperar, m.datos.PE.parteA.vision, rica.vision, 'PA.36: Visión no cambia al quitar en Misión');
  // Caso límite: un solo renglón y tres participantes en cada una de las cinco hojas.
  const unSolo = (hoja, lista, renglon, tipo) => {
    const e = estadoRicoPE();
    e.datos.PE.parteA[hoja][lista] = [renglon];
    e.datos.PE.parteA[hoja].votos = [[3], [2], [4]];
    const r = quitarPE(tipo, 0, e);
    const p = r.datos.PE.parteA;
    exactoPI(esperar, [p[hoja][lista], p[hoja].votos], [[], []], 'caso límite ' + tipo + ': la lista y los votos quedan vacíos');
    return p;
  };
  unSolo('mision', 'criterios', { id: 22, descripcion: 'C1', peso: 1, clasificacion: 3 }, 'criterioMision');
  unSolo('vision', 'criterios', { id: 26, descripcion: 'V1', peso: 1, clasificacion: 3 }, 'criterioVision');
  unSolo('valores', 'lista', { id: 28, nombre: 'Respeto', descripcion: '', calificacion: 3 }, 'valor');
  exactoPI(esperar, unSolo('efi', 'factores', { id: 5, descripcion: 'F1', peso: 1, clasificacion: 4 }, 'factorEFI').flor, { '13': [8, 9, 10, 11], '14': [6, 11], '15': [], '16': [7] }, 'caso límite factorEFI: el id se quita de flor y las llaves se conservan');
  exactoPI(esperar, unSolo('efe', 'factores', { id: 10, descripcion: 'X1', peso: 1, clasificacion: 2 }, 'factorEFE').flor, { '13': [5, 8, 9, 11], '14': [6, 11], '15': [], '16': [7] }, 'caso límite factorEFE: el id se quita de flor y las llaves se conservan');
  exactoPI(esperar, unSolo('mision', 'criterios', { id: 22, descripcion: 'C1', peso: 1, clasificacion: 3 }, 'criterioMision').flor, rica.flor, 'caso límite criterioMision: flor sin cambio');
  // PA.37: quitar V2 de Valores.
  const val = quitarPE('valor', 1);
  const pv = val.datos.PE.parteA;
  exactoPI(esperar, pv.valores.lista.map((x) => [x.id, x.nombre, x.calificacion]), [[28, 'Respeto', 3], [30, 'Honestidad', 2]], 'PA.37: valores');
  exactoPI(esperar, pv.valores.votos, [[2, 4], [3, 5]], 'PA.37: votos');
  losDemasPE(esperar, val, ['valores'], 'PA.37');
  const evv = motor.calcularEvaluacion('valores', pv);
  exactoPI(esperar, [evv.cuenta, evv.filas.map((f) => f.simbolo), evv.filas.map((f) => f.promedio)], [2, ['K', 'L'], [2.5, 4.5]], 'PA.37: cuenta, símbolos y promedios');
  const usados = motor.usarPromedios(evv.filas.map((f, k) => ({ clasificacion: pv.valores.lista[k].calificacion, promedio: f.promedio }))).clasificaciones;
  exactoPI(esperar, usados, [2.5, 4.5], 'PA.37: las calificaciones con los promedios');
  const conPromedios = copiaPE(pv);
  usados.forEach((c, k) => { conPromedios.valores.lista[k].calificacion = c; });
  exactoPI(esperar, motor.calcularEvaluacion('valores', conPromedios).filas.map((f) => f.simbolo), ['K', 'JJ'], 'PA.37: los símbolos con los promedios');
  // PA.38: quitar F3 del EFI.
  const fac = quitarPE('factorEFI', 2);
  const pf = fac.datos.PE.parteA;
  exactoPI(esperar, pf.efi.factores.map((f) => [f.id, f.descripcion, f.peso, f.clasificacion]),
    [[5, 'Personal capacitado', 0.2, 4], [6, 'Marca reconocida', 0.15, 3], [8, 'Poca liquidez', 0.2, 1], [9, 'Buena ubicación', 0.2, 4]], 'PA.38: factores');
  exactoPI(esperar, pf.efi.votos, [[4, 3, 1, 4], [3, 3, 1, 4]], 'PA.38: votos');
  exactoPI(esperar, pf.flor, { '13': [5, 8, 9, 10, 11], '14': [6, 11], '15': [], '16': [] }, 'PA.38: flor');
  losDemasPE(esperar, fac, ['efi', 'flor'], 'PA.38');
  const efi = motor.calcularEvaluacion('efi', pf);
  exactoPI(esperar, [efi.cuenta, efi.filas.map((f) => f.tipo)], [4, ['F', 'F', 'L', 'F']], 'PA.38: cuenta y tipos');
  listaCerca(esperar, efi.filas.map((f) => f.ponderado), [0.8, 0.45, 0.2, 0.8], DOS_DECIMALES, 'PA.38: ponderados');
  cercaDe(esperar, efi.sumaPesos, 0.75, DOS_DECIMALES, 'PA.38: suma de pesos');
  cercaDe(esperar, efi.total, 2.25, DOS_DECIMALES, 'PA.38: total');
  listaCerca(esperar, efi.filas.map((f) => f.promedio), [3.5, 3, 1, 4], 0.00005, 'PA.38: promedios');
  cercaDe(esperar, efi.promedioPonderado, 2.15, 0.00005, 'PA.38: promedio ponderado');
  exactoPI(esperar, [efi.semaforo.estado, efi.semaforo.etiqueta, efi.semaforo.color], ['evaluado', 'limitacionesMenores', 'rojo'], 'PA.38: semáforo');
  cercaDe(esperar, efi.semaforo.marcador, 2.25, 0.000001, 'PA.38: marcador');
  const vars = motor.calcularVariables(pf.efi, pf.efe);
  exactoPI(esperar, vars, {
    fortalezas: { cuenta: 3, factores: [1, 2, 4] }, limitaciones: { cuenta: 1, factores: [3] },
    oportunidades: { cuenta: 1, factores: [2] }, riesgos: { cuenta: 2, factores: [1, 3] }
  }, 'PA.38: resumen de variables');
  exactoPI(esperar, [13, 14, 15, 16].map((id) => motor.calcularFLOR(id, pf.efi, pf.efe, pf.flor[String(id)]).cuentaMarcas), [5, 2, 0, 0], 'PA.38: cuentas de marcas del FLOR');
  exactoPI(esperar, [pf.siguienteId, Object.keys(pf.flor).some((k) => pf.flor[k].includes(31))], [31, false], 'PA.38: siguienteId sigue en 31 y ninguna lista de flor tiene el 31');
});

prueba('X.102', 'quitarElemento, pureza y bordes: entrada congelada, objetos nuevos, tipo desconocido, índice y estado inválidos, independencia entre hojas, cada tipo y contraste con una referencia independiente', (esperar) => {
  const TIPOS = ['criterioMision', 'criterioVision', 'valor', 'factorEFI', 'factorEFE', 'objetivoGeneral', 'objetivoEstrategico', 'adnMision', 'adnVision'];
  const LISTA = {
    criterioMision: (p) => p.mision.criterios, criterioVision: (p) => p.vision.criterios, valor: (p) => p.valores.lista, factorEFI: (p) => p.efi.factores,
    factorEFE: (p) => p.efe.factores, objetivoGeneral: (p) => p.objetivosGenerales, objetivoEstrategico: (p) => p.objetivosEstrategicos,
    adnMision: (p) => p.adnMision, adnVision: (p) => p.adnVision
  };
  const CAMBIAN = {
    criterioMision: ['mision'], criterioVision: ['vision'], valor: ['valores'], factorEFI: ['efi', 'flor'], factorEFE: ['efe', 'flor'],
    objetivoGeneral: ['objetivosGenerales', 'alineamientosGenerales'], objetivoEstrategico: ['objetivosEstrategicos', 'flor', 'alineamientos', 'alineamientosGenerales'],
    adnMision: ['adnMision', 'alineamientos', 'alineamientosGenerales'], adnVision: ['adnVision', 'alineamientos', 'alineamientosGenerales']
  };
  const quitar = appPE.quitarElemento;
  const indicesDe = (n) => Array.from(new Set([0, Math.floor((n - 1)/2), n - 1]));
  // (a) Pureza con la entrada congelada en profundidad.
  const rico = congelarPE(estadoRicoPE());
  const foto = JSON.stringify(rico);
  TIPOS.forEach((tipo) => {
    const lista = LISTA[tipo](rico.datos.PE.parteA);
    indicesDe(lista.length).forEach((indice) => {
      const nombre = tipo + ' ' + indice;
      let r;
      let r2;
      try { r = quitar(rico, tipo, indice); r2 = quitar(rico, tipo, indice); } catch (error) { esperar(false, '(a) ' + nombre + ' lanzó ' + error.message); return; }
      exactoPI(esperar, [JSON.stringify(rico) === foto, Object.isFrozen(rico), Object.isFrozen(rico.datos.PE.parteA)], [true, true, true], '(a) ' + nombre + ': la entrada no cambia');
      exactoPI(esperar, [r !== rico, r.datos !== rico.datos, r.datos.PE !== rico.datos.PE, r.datos.PE.parteA !== rico.datos.PE.parteA], [true, true, true, true], '(a) ' + nombre + ': objetos nuevos en la raíz, datos, PE y parteA');
      exactoPI(esperar, [JSON.stringify(r) === JSON.stringify(r2), r !== r2, r.datos.PE.parteA !== r2.datos.PE.parteA], [true, true, true], '(a) ' + nombre + ': dos llamadas, mismo JSON y objetos distintos');
      exactoPI(esperar, [r.datos.BCG === rico.datos.BCG, r.datos.PI === rico.datos.PI, r.datos.PEYEA === rico.datos.PEYEA], [true, true, true], '(a) ' + nombre + ': los otros módulos se comparten');
      const antes = rico.datos.PE.parteA;
      const despues = r.datos.PE.parteA;
      Object.keys(antes).forEach((clave) => {
        const compartido = antes[clave] === despues[clave] || antes[clave] === null || typeof antes[clave] !== 'object';
        if (CAMBIAN[tipo].includes(clave)) esperar(antes[clave] !== despues[clave], '(a) ' + nombre + ': ' + clave + ' debía ser un objeto nuevo');
        else esperar(compartido, '(a) ' + nombre + ': ' + clave + ' debía compartirse por referencia');
      });
      const elemento = LISTA[tipo](antes)[indice === 0 ? 1 : 0];
      if (elemento !== undefined) esperar(LISTA[tipo](despues).includes(elemento), '(a) ' + nombre + ': los elementos que quedan se comparten');
    });
  });
  // (b) No lee la variable global estado.
  const otro = appPE.estadoVacio();
  otro.matrizActiva = 'MPC';
  const fotoOtro = JSON.stringify(otro);
  const sinGlobal = quitar(estadoRicoPE(), 'factorEFI', 2);
  appPE.fijarEstado(otro);
  const conGlobal = quitar(estadoRicoPE(), 'factorEFI', 2);
  exactoPI(esperar, [JSON.stringify(conGlobal), JSON.stringify(otro)], [JSON.stringify(sinGlobal), fotoOtro], '(b) el resultado no depende de la variable global y ésta no cambia');
  // (c) Tipo desconocido.
  const desconocidos = ['', 'criterio', 'Valor', 'factorefi', 'constructor', '__proto__', 'toString', 'hasOwnProperty', 'valueOf', null, undefined, 5, {}, [], true, ['valor'], { toString() { return 'valor'; } }];
  desconocidos.forEach((tipo) => [estadoRicoPE(), undefined].forEach((estadoObj, k) => {
    let error = null;
    try { quitar(estadoObj, tipo, 0); } catch (e) { error = e; }
    exactoPI(esperar, [error !== null && error.name, error !== null && typeof error.message === 'string' && error.message.length > 0], ['Error', true], '(c) tipo ' + JSON.stringify(tipo) + ' con ' + (k === 0 ? 'un estado válido' : 'undefined') + ' lanza un Error con mensaje');
  }));
  TIPOS.forEach((tipo) => [estadoRicoPE(), undefined, null, 5, {}].forEach((estadoObj) => [0, 1, -1, 99, 'x'].forEach((indice) => {
    let lanzo = false;
    try { quitar(estadoObj, tipo, indice); } catch (e) { lanzo = true; }
    exactoPI(esperar, lanzo, false, '(c) el tipo válido ' + tipo + ' no lanza');
  })));
  // (d) Índice inválido.
  TIPOS.forEach((tipo) => {
    const estadoObj = estadoRicoPE();
    const fotoEstado = JSON.stringify(estadoObj);
    const largo = LISTA[tipo](estadoObj.datos.PE.parteA).length;
    [-1, 1.5, NaN, Infinity, -Infinity, '1', 'a', null, undefined, true, {}, [], 9999, largo].forEach((indice) => {
      const r = quitar(estadoObj, tipo, indice);
      exactoPI(esperar, [r === estadoObj, JSON.stringify(estadoObj) === fotoEstado], [true, true], '(d) ' + tipo + ' con el índice ' + (typeof indice === 'object' ? JSON.stringify(indice) : String(indice)) + ' devuelve el mismo estado');
    });
  });
  // (e) Estado inválido.
  const pesoTrue = estadoRicoPE();
  pesoTrue.datos.PE.parteA.mision.criterios[0].peso = true;
  [undefined, null, 5, 'x', [], true, {}, { datos: null }, { datos: {} }, { datos: { PE: null } }, { datos: { PE: {} } }, { datos: { PE: { parteA: {} } } }, pesoTrue,
    Object.assign([], estadoRicoPE()), { datos: { PE: Object.assign([], { parteA: parteARicaPE() }) } }].forEach((valor, k) => {
    let r;
    let lanzo = false;
    try { r = quitar(valor, 'criterioMision', 0); } catch (e) { lanzo = true; }
    exactoPI(esperar, [lanzo, r === valor], [false, true], '(e) estado inválido ' + k + ' devuelve el mismo valor');
  });
  // (f) Cada tipo con un estado armado a mano: tres elementos (ids 41, 42 y 43), votos de dos participantes y marcas.
  const sin = (lista, id) => lista.filter((x) => x !== id);
  const armar = (tipo, n) => {
    const p = parteAVaciaLiteralPE();
    const ids = [41, 42, 43].slice(0, n);
    const renglon = (id) => ({ id, descripcion: 'd' + id, peso: 0.1, clasificacion: 3 });
    const votos = n === 3 ? [[1, 2, 3], [4, 5, 6]] : [[1, 2], [3, 4]];
    if (tipo === 'criterioMision') { p.mision.criterios = ids.map(renglon); p.mision.votos = votos; }
    if (tipo === 'criterioVision') { p.vision.criterios = ids.map(renglon); p.vision.votos = votos; }
    if (tipo === 'valor') { p.valores.lista = ids.map((id) => ({ id, nombre: 'n' + id, descripcion: '', calificacion: 3 })); p.valores.votos = votos; }
    if (tipo === 'factorEFI') { p.efi.factores = ids.map(renglon); p.efi.votos = votos; p.flor = { '1': ids.concat([7]), '2': [], '3': [42] }; }
    if (tipo === 'factorEFE') { p.efe.factores = ids.map(renglon); p.efe.votos = votos; p.flor = { '1': ids.concat([7]), '2': [], '3': [42] }; }
    if (tipo === 'objetivoGeneral') { p.objetivosGenerales = ids.map((id) => ({ id, texto: 't' + id })); p.alineamientosGenerales = { '7': ids.concat([9]), '8': [42], '9': [], '42': ids.concat([7]) }; }
    if (tipo === 'objetivoEstrategico') {
      p.objetivosEstrategicos = ids.map((id) => ({ id, texto: 't' + id }));
      p.flor = { '41': [1], '42': [2], '43': [3], '9': [4] };
      p.alineamientos = { '41': [5], '42': [6], '43': [7], '9': [8] };
      p.alineamientosGenerales = { '41': [1], '42': [2], '43': [3], '9': [42] };
    }
    if (tipo === 'adnMision' || tipo === 'adnVision') {
      p[tipo] = ids.map((id) => ({ id, texto: 't' + id, respuesta: 'SÍ' }));
      p.alineamientos = { '1': ids.concat([7]), '2': [42], '3': [] };
      p.alineamientosGenerales = { '41': [1], '42': [2], '43': [3], '9': [42] };
    }
    const e = appPE.estadoVacio();
    e.datos.PE.parteA = p;
    return e;
  };
  TIPOS.forEach((tipo) => {
    [3, 2].forEach((n) => {
      const ids = [41, 42, 43].slice(0, n);
      for (let indice = 0; indice < n; indice++) {
        const id = ids[indice];
        const entrada = armar(tipo, n);
        const esperado = armar(tipo, n);
        const pe = esperado.datos.PE.parteA;
        const quedan = sin(ids, id);
        const votosSin = (votos) => (quedan.length === 0 ? [] : votos.map((v) => v.filter((x, i) => i !== indice)));
        if (tipo === 'criterioMision') { pe.mision.criterios = pe.mision.criterios.filter((c) => c.id !== id); pe.mision.votos = votosSin(pe.mision.votos); }
        if (tipo === 'criterioVision') { pe.vision.criterios = pe.vision.criterios.filter((c) => c.id !== id); pe.vision.votos = votosSin(pe.vision.votos); }
        if (tipo === 'valor') { pe.valores.lista = pe.valores.lista.filter((c) => c.id !== id); pe.valores.votos = votosSin(pe.valores.votos); }
        if (tipo === 'factorEFI') { pe.efi.factores = pe.efi.factores.filter((c) => c.id !== id); pe.efi.votos = votosSin(pe.efi.votos); pe.flor = { '1': sin(pe.flor['1'], id), '2': [], '3': sin(pe.flor['3'], id) }; }
        if (tipo === 'factorEFE') { pe.efe.factores = pe.efe.factores.filter((c) => c.id !== id); pe.efe.votos = votosSin(pe.efe.votos); pe.flor = { '1': sin(pe.flor['1'], id), '2': [], '3': sin(pe.flor['3'], id) }; }
        if (tipo === 'objetivoGeneral') { pe.objetivosGenerales = pe.objetivosGenerales.filter((c) => c.id !== id); pe.alineamientosGenerales = { '7': sin(pe.alineamientosGenerales['7'], id), '8': sin(pe.alineamientosGenerales['8'], id), '9': [], '42': sin(pe.alineamientosGenerales['42'], id) }; }
        if (tipo === 'objetivoEstrategico') {
          pe.objetivosEstrategicos = pe.objetivosEstrategicos.filter((c) => c.id !== id);
          [pe.flor, pe.alineamientos, pe.alineamientosGenerales].forEach((tabla) => { delete tabla[String(id)]; });
        }
        if (tipo === 'adnMision' || tipo === 'adnVision') {
          pe[tipo] = pe[tipo].filter((c) => c.id !== id);
          pe.alineamientos = { '1': sin(pe.alineamientos['1'], id), '2': sin(pe.alineamientos['2'], id), '3': [] };
          delete pe.alineamientosGenerales[String(id)];
        }
        const resultado = quitar(entrada, tipo, indice);
        exactoPI(esperar, resultado, esperado, '(f) ' + tipo + ' con ' + n + ' elementos, índice ' + indice);
        exactoPI(esperar, LISTA[tipo](resultado.datos.PE.parteA).map((x) => x.id), quedan, '(f) ' + tipo + ' ' + n + ' elementos, índice ' + indice + ': los ids que quedan en su orden');
        const hoja = { criterioMision: 'mision', criterioVision: 'vision', valor: 'valores', factorEFI: 'efi', factorEFE: 'efe' }[tipo];
        if (hoja !== undefined) {
          const votos = resultado.datos.PE.parteA[hoja].votos;
          exactoPI(esperar, votos.length === 0 ? [0] : votos.map((v) => v.length), quedan.length === 0 ? [0] : [quedan.length, quedan.length], '(f) ' + tipo + ' ' + n + ' elementos, índice ' + indice + ': el largo de los votos');
        }
      }
    });
  });
  // (f2) Una llave "__proto__" propia (la crea JSON.parse) se conserva como una llave más, con sus marcas.
  [['factorEFI', 'flor'], ['adnMision', 'alineamientos'], ['objetivoGeneral', 'alineamientosGenerales']].forEach(([tipo, tabla]) => {
    const entrada = armar(tipo, 3);
    entrada.datos.PE.parteA[tabla] = JSON.parse('{"__proto__":[41,42,43,7],"5":[42]}');
    const salida = quitar(entrada, tipo, 1).datos.PE.parteA[tabla];
    exactoPI(esperar, [Object.keys(salida), Object.prototype.hasOwnProperty.call(salida, '__proto__'), JSON.stringify(salida)],
      [['5', '__proto__'], true, '{"5":[],"__proto__":[41,43,7]}'], '(f2) ' + tipo + ': la llave "__proto__" propia de ' + tabla + ' se conserva sin su id');
  });
  const conProto = armar('objetivoEstrategico', 3);
  conProto.datos.PE.parteA.flor = JSON.parse('{"__proto__":[1],"42":[2]}');
  const sinLlave = quitar(conProto, 'objetivoEstrategico', 1).datos.PE.parteA.flor;
  exactoPI(esperar, [Object.keys(sinLlave), JSON.stringify(sinLlave)], [['__proto__'], '{"__proto__":[1]}'],
    '(f2) objetivoEstrategico: la llave "__proto__" propia de flor se conserva al quitar otra llave');
  // (g) Independencia: quitar en una hoja no cambia las otras cuatro hojas de evaluación, y flor solo cambia con los factores y los objetivos estratégicos.
  const HOJAS = { criterioMision: 'mision', criterioVision: 'vision', valor: 'valores', factorEFI: 'efi', factorEFE: 'efe' };
  const ricaPlana = parteARicaPE();
  Object.keys(HOJAS).forEach((tipo) => {
    const r = quitarPE(tipo, 0).datos.PE.parteA;
    Object.keys(HOJAS).forEach((otro) => {
      if (otro !== tipo) exactoPI(esperar, r[HOJAS[otro]], ricaPlana[HOJAS[otro]], '(g) ' + tipo + ' no cambia la hoja ' + HOJAS[otro]);
    });
  });
  TIPOS.forEach((tipo) => {
    const r = quitarPE(tipo, 0).datos.PE.parteA;
    if (!['factorEFI', 'factorEFE', 'objetivoEstrategico'].includes(tipo)) exactoPI(esperar, r.flor, ricaPlana.flor, '(g) ' + tipo + ' no cambia flor');
  });
  // (h) Referencia independiente, escrita desde H5 y no desde index.html, con un generador de semilla fija.
  const referencia = (estadoObj, tipo, indice) => {
    const tabla = {
      criterioMision: ['mision', 'criterios'], criterioVision: ['vision', 'criterios'], valor: ['valores', 'lista'], factorEFI: ['efi', 'factores'], factorEFE: ['efe', 'factores'],
      objetivoGeneral: [null, 'objetivosGenerales'], objetivoEstrategico: [null, 'objetivosEstrategicos'], adnMision: [null, 'adnMision'], adnVision: [null, 'adnVision']
    };
    if (typeof tipo !== 'string' || !Object.prototype.hasOwnProperty.call(tabla, tipo)) throw new Error('tipo desconocido');
    const [hoja, nombre] = tabla[tipo];
    const parteA = estadoObj.datos.PE.parteA;
    const largo = (hoja === null ? parteA[nombre] : parteA[hoja][nombre]).length;
    if (!Number.isInteger(indice) || indice < 0 || indice >= largo) return estadoObj;
    const copia = JSON.parse(JSON.stringify(estadoObj));
    const pa = copia.datos.PE.parteA;
    const contenedor = hoja === null ? pa : pa[hoja];
    const id = contenedor[nombre][indice].id;
    contenedor[nombre].splice(indice, 1);
    if (hoja !== null) {
      contenedor.votos = contenedor[nombre].length === 0 ? [] : contenedor.votos.map((participante) => participante.filter((x, i) => i !== indice));
    }
    const quitarId = (t) => { Object.keys(t).forEach((k) => { t[k] = t[k].filter((x) => x !== id); }); };
    if (tipo === 'factorEFI' || tipo === 'factorEFE') quitarId(pa.flor);
    if (tipo === 'objetivoEstrategico') { delete pa.flor[String(id)]; delete pa.alineamientos[String(id)]; delete pa.alineamientosGenerales[String(id)]; }
    if (tipo === 'adnMision' || tipo === 'adnVision') { quitarId(pa.alineamientos); delete pa.alineamientosGenerales[String(id)]; }
    if (tipo === 'objetivoGeneral') quitarId(pa.alineamientosGenerales);
    return copia;
  };
  const mulberry32 = (semilla) => () => {
    semilla = (semilla + 0x6D2B79F5) | 0;
    let t = Math.imul(semilla ^ (semilla >>> 15), 1 | semilla);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0)/4294967296;
  };
  const azar = mulberry32(20260915);
  const entero = (a, b) => a + Math.floor(azar() * (b - a + 1));
  const elige = (arreglo) => arreglo[entero(0, arreglo.length - 1)];
  const generar = () => {
    let proximo = 1;
    const todos = [];
    const lista = (campos) => {
      const n = entero(0, 6);
      const l = [];
      for (let i = 0; i < n; i++) {
        proximo += entero(0, 3);
        const id = l.length > 0 && azar() < 0.07 ? l[entero(0, l.length - 1)].id : proximo++;
        todos.push(id);
        const e = { id };
        campos.forEach((c) => { e[c] = c === 'texto' || c === 'descripcion' || c === 'nombre' || c === 'respuesta' ? 'x' + id : elige([1, 2, 3, 4, '', null, 'abc']); });
        l.push(e);
      }
      return l;
    };
    const votos = (n) => { const v = []; const p = entero(0, 4); for (let i = 0; i < p; i++) { const part = []; for (let j = 0; j < n; j++) part.push(elige([1, 2, 3, 4, '', null])); v.push(part); } return v; };
    const parteA = parteAVaciaLiteralPE();
    parteA.siguienteId = 500;
    parteA.objetivosGenerales = lista(['texto']);
    parteA.mision.criterios = lista(['descripcion', 'peso', 'clasificacion']); parteA.mision.votos = votos(parteA.mision.criterios.length);
    parteA.vision.criterios = lista(['descripcion', 'peso', 'clasificacion']); parteA.vision.votos = votos(parteA.vision.criterios.length);
    parteA.valores.lista = lista(['nombre', 'descripcion', 'calificacion']); parteA.valores.votos = votos(parteA.valores.lista.length);
    parteA.efi.factores = lista(['descripcion', 'peso', 'clasificacion']); parteA.efi.votos = votos(parteA.efi.factores.length);
    parteA.efe.factores = lista(['descripcion', 'peso', 'clasificacion']); parteA.efe.votos = votos(parteA.efe.factores.length);
    parteA.objetivosEstrategicos = lista(['texto']);
    parteA.adnMision = lista(['texto', 'respuesta']);
    parteA.adnVision = lista(['texto', 'respuesta']);
    const idAzar = () => (todos.length > 0 && azar() < 0.8 ? elige(todos) : entero(1, 700));
    const marcas = (llaves) => {
      const t = {};
      llaves.forEach((k) => { if (azar() < 0.8) { const m = []; for (let i = entero(0, 5); i > 0; i--) m.push(idAzar()); t[String(k)] = m; } });
      for (let i = entero(0, 2); i > 0; i--) t[String(entero(1, 700))] = azar() < 0.5 ? [] : [idAzar()];
      return t;
    };
    const objetivos = parteA.objetivosEstrategicos.map((o) => o.id);
    parteA.flor = marcas(objetivos);
    parteA.alineamientos = marcas(objetivos);
    parteA.alineamientosGenerales = marcas(objetivos.concat(parteA.adnMision.map((a) => a.id), parteA.adnVision.map((a) => a.id)));
    const e = appPE.estadoVacio();
    e.datos.PE = { parteA, parteB: { nota: 'b' } };
    e.matrizActiva = 'PE';
    return e;
  };
  const dano = (e) => {
    const c = copiaPE(e);
    const pa = c.datos.PE.parteA;
    const cual = entero(0, 5);
    if (cual === 0) delete pa.flor;
    else if (cual === 1) pa.alineamientos.x = 'texto';
    else if (cual === 2) pa.mision.votos.push([1, 2, 3, 4, 5, 6, 7]);
    else if (cual === 3) pa.siguienteId = 'x';
    else if (cual === 4) pa.objetivosGenerales.push(null);
    else delete pa.identidad;
    return c;
  };
  const CANTIDAD = 3000;
  let distintos = 0;
  let sinCambio = 0;
  const cuentaPorTipo = {};
  for (let k = 0; k < CANTIDAD; k++) {
    const estadoObj = generar();
    const tipo = TIPOS[k % TIPOS.length];
    cuentaPorTipo[tipo] = (cuentaPorTipo[tipo] || 0) + 1;
    const largo = LISTA[tipo](estadoObj.datos.PE.parteA).length;
    const indice = azar() < 0.8 ? entero(0, Math.max(largo - 1, 0)) : elige([-1, largo, largo + 3, 1.5, '0', null]);
    const antes = JSON.stringify(estadoObj);
    const objeto = azar() < 0.1 ? dano(estadoObj) : estadoObj;
    const antesObjeto = JSON.stringify(objeto);
    const real = quitar(objeto, tipo, indice);
    if (objeto !== estadoObj) {
      if (real !== objeto) distintos++;
    } else {
      const esperadoRef = referencia(estadoObj, tipo, indice);
      if (JSON.stringify(real) !== JSON.stringify(esperadoRef)) distintos++;
      if (esperadoRef === estadoObj && real !== estadoObj) distintos++;
    }
    if (JSON.stringify(objeto) !== antesObjeto || JSON.stringify(estadoObj) !== antes) sinCambio++;
  }
  exactoPI(esperar, [distintos, sinCambio], [0, 0], '(h) ' + CANTIDAD + ' estados al azar: diferencias con la referencia y entradas modificadas');
  exactoPI(esperar, TIPOS.every((tipo) => cuentaPorTipo[tipo] >= 300), true, '(h) al menos 300 casos por tipo');
  // (i) Escaneo del código nuevo de quitarElemento y sus ayudantes (sin las líneas de comentario).
  const inicio = html.indexOf('    // PE: quitarElemento (Construction II, quinto bloque');
  const fin = html.indexOf('    // La Vista es el único orquestador');
  exactoPI(esperar, [inicio > 0, fin > inicio], [true, true], '(i) se encontraron los marcadores');
  const codigo = html.slice(inicio, fin).split('\n').filter((linea) => !/^\s*\/\//.test(linea)).join('\n');
  ['document', 'localStorage', 'Persistencia', 'MotorCalculo', 'Validador', 'Vista', 'Math.random', 'Date', 'this', '.sort(', '.reverse(', '.splice(', 'toLocale'].forEach((prohibido) => {
    exactoPI(esperar, codigo.includes(prohibido), false, '(i) el código nuevo no usa ' + prohibido);
  });
  exactoPI(esperar, codigo.includes('Object.prototype.hasOwnProperty.call(TIPOS_QUITAR_PE, tipo)'), true, '(i) la tabla de tipos se despacha con hasOwnProperty');
});

prueba('X.103', 'La puerta mínima de PE: botón, sección, evaluación con evaluarPE y botón de exportar deshabilitado', (esperar) => {
  // (a) La evaluación de PE: desde el bloque 6 la hace evaluarPE (en el bloque 5 era provisional).
  const aplicacion = cargarAppPE();
  aplicacion.fijarEstado(aplicacion.Persistencia.cargar());
  exactoPI(esperar, ((e) => [e.estado, e.errores, Object.keys(e.resultado)])(aplicacion.evaluarMatriz('PE')), ['ok', [], ['etapas', 'advertencias', 'hojas', 'variables', 'flor', 'validacion', 'finales', 'estadoFinal']], '(a) evaluarMatriz("PE") con el estado limpio: ok, sin errores y con las ocho claves de evaluarPE');
  aplicacion.fijarEstado(estadoRicoPE());
  exactoPI(esperar, ((e) => [e.estado, e.errores, Object.keys(e.resultado)])(aplicacion.evaluarMatriz('PE')), ['ok', [], ['etapas', 'advertencias', 'hojas', 'variables', 'flor', 'validacion', 'finales', 'estadoFinal']], '(a) evaluarMatriz("PE") con la Parte A rica: ok, sin errores y con las ocho claves de evaluarPE');
  // (b) Anclas del código, cada una una sola vez.
  const cuenta = (texto) => html.split(texto).length - 1;
  [
    "'PI', 'PE'];",
    '\n          PE: peVacio()\n',
    "      if (matriz === 'PE') return { estado: 'ok', errores: [], resultado: evaluarPE(estado) };",
    "matriz === 'GE' || matriz === 'PE';",
    'data-matriz="PE" title="Plan Estratégico (PE-BSC)">PE</button>',
    '<section id="matriz-pe" class="matriz" data-matriz="PE" hidden>'
  ].forEach((ancla) => exactoPI(esperar, cuenta(ancla), 1, '(b) aparece una vez: ' + JSON.stringify(ancla)));
  const botones = html.slice(html.indexOf('<nav id="navegacion">'), html.indexOf('</nav>'));
  esperar(botones.indexOf('data-matriz="PI"') >= 0 && botones.indexOf('data-matriz="PI"') < botones.indexOf('data-matriz="PE"'), '(b) el botón de PE va dentro de la navegación y después del de PI');
  const seccion = '<section id="matriz-pe" class="matriz" data-matriz="PE" hidden>\n      <h2>PE</h2>\n      <div class="formulario"></div>\n      <div class="errores"></div>\n      <div class="resultados"></div>\n      <div class="grafico"></div>\n    </section>\n  </main>';
  exactoPI(esperar, cuenta(seccion), 1, '(b) la sección de PE, con sus cuatro contenedores en orden, justo antes de </main>');
  esperar(html.indexOf('id="matriz-pi"') < html.indexOf('id="matriz-pe"'), '(b) la sección de PE va después de la de PI');
  const trozo = html.slice(html.indexOf('<section id="matriz-pe"'), html.indexOf('</main>'));
  exactoPI(esperar, trozo.includes('<p'), false, '(b) la sección de PE no lleva párrafo de aviso');
  esperar(html.indexOf("if (matriz === 'PI') return evaluarPI(estado).casa;") < html.indexOf("if (matriz === 'PE') return { estado: 'ok', errores: [], resultado: evaluarPE(estado) };"), '(b) la línea de PE va después de la de PI');
  // (c) Humo con un documento simulado.
  const nodos = {};
  const nodoPermisivo = () => {
    const hijos = {};
    const nodo = {
      hidden: false, disabled: false, textContent: '', className: '', dataset: {}, atributos: {},
      querySelector: (selector) => hijos[selector] || (hijos[selector] = nodoPermisivo()),
      querySelectorAll: () => [],
      replaceChildren() {}, append() {}, appendChild() {}, setAttribute(clave, valor) { nodo.atributos[clave] = String(valor); }, removeAttribute() {}, addEventListener() {},
      focus() {}, closest: () => null
    };
    return nodo;
  };
  const documento = {
    getElementById: (id) => nodos[id] || (nodos[id] = nodoPermisivo()),
    querySelectorAll: () => [],
    addEventListener() {},
    createElement: () => nodoPermisivo(),
    createElementNS: () => nodoPermisivo(),
    createTextNode: () => nodoPermisivo(),
    querySelector: () => nodoPermisivo()
  };
  const almacen = crearAlmacenPE();
  const guardado = estadoRicoPE();
  almacen.setItem('mtx.estado', JSON.stringify(guardado));
  let arranque = null;
  let simulada = null;
  try { simulada = cargarAppPE({ document: documento, localStorage: almacen }); } catch (error) { arranque = error; }
  exactoPI(esperar, arranque === null ? null : arranque.message, null, '(c) arrancar no falla con un estado guardado con matrizActiva PE');
  if (simulada !== null) {
    let error = null;
    try { simulada.mostrarMatriz('PE'); simulada.actualizarMatriz('PE'); } catch (e) { error = e; }
    exactoPI(esperar, error === null ? null : error.message, null, '(c) mostrarMatriz y actualizarMatriz con PE no lanzan');
    exactoPI(esperar, nodos['btn-exportar'].disabled, true, '(c) el botón de exportar queda deshabilitado en PE');
    simulada.mostrarMatriz('BCG');
    exactoPI(esperar, nodos['btn-exportar'].disabled, false, '(c) mostrarMatriz("BCG") lo habilita');
    exactoPI(esperar, [nodos['matriz-pe'].hidden, nodos['matriz-bcg'].hidden], [true, false], '(c) la sección de PE se oculta al pasar a BCG');
    simulada.mostrarMatriz('PE');
    exactoPI(esperar, [nodos['matriz-pe'].hidden, nodos['matriz-bcg'].hidden], [false, true], '(c) la sección de PE se muestra en PE');
  }
});

// ---------------------------------------------------------------------------
// Módulo 5, Parte A, sexto bloque: el recorrido, el estado de las etapas y evaluarPE (pruebas X.104 a X.113). Cargador propio: cargarApp y cargarAppPE no cambian.
// ---------------------------------------------------------------------------
function cargarAppEtapasPE(contextoExtra) {
  const contexto = vm.createContext(Object.assign({ console }, contextoExtra || {}));
  const interfaz = vm.runInContext(
    scriptPorId('app') + '\n;({ Validador, MotorCalculo, Persistencia, Vista, estadoVacio, esEstadoValido, peVacio, peValido, quitarElemento, evaluarMatriz, actualizarMatriz, mostrarMatriz, MATRICES, ETAPAS_PE, HOJAS_AVISOS_PE, GRUPOS_PE, ESTADOS_ETAPA_PE, TEXTO_ETAPA_SIN_PANTALLA_PE, estadoEtapasPE, evaluarPE, etapaActivaPE, elegirEtapaPE, modeloRecorridoPE, recorridoPE, sincronizarRecorridoPE, formularioPE, fijarEstado: (nuevo) => { estado = nuevo; }, leerEstado: () => estado });',
    contexto
  );
  // El contexto de vm viaja con la interfaz: una prueba le asigna document después de cargar, y así arrancar no corre.
  return Object.assign({ contexto }, interfaz);
}
const app6 = cargarAppEtapasPE();

const LETRA_ESTADO_PE = { vacia: 'V', conDatos: 'D', conAvisos: 'W' };
const ESTADO_LETRA_PE = { V: 'vacia', D: 'conDatos', W: 'conAvisos' };
const letrasPE = (etapas) => etapas.map((etapa) => LETRA_ESTADO_PE[etapa.estado]).join('');
const SIGLAS_PE = ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'A7', 'A8', 'A9', 'A10', 'A11'];
const NOMBRES_ETAPAS_PE = ['Objetivos Generales', 'Información General', 'Misión', 'Visión', 'Valores', 'EFI', 'EFE', 'Objetivos Estratégicos', 'ADN de Misión y Visión', 'Validación y Alineamiento', 'Objetivos Finales'];
const etapasDeLetrasPE = (letras) => SIGLAS_PE.map((sigla, k) => ({ numero: k + 1, sigla, nombre: NOMBRES_ETAPAS_PE[k], estado: ESTADO_LETRA_PE[letras[k]] }));
const HOJAS_ONCE_PE = ['informacion', 'mision', 'vision', 'valores', 'efi', 'efe', 'objetivosEstrategicos', 'adnMision', 'adnVision', 'respuestas', 'finales'];
const sinAvisosPE = () => { const a = {}; HOJAS_ONCE_PE.forEach((hoja) => { a[hoja] = []; }); return a; };
const avisoPE = (hoja) => [{ hoja, nivel: 'advertencia', codigo: 'sinDescripcion', indice: 0, participante: null, campo: 'descripcion' }];
const conAvisosPE = (...hojas) => { const a = sinAvisosPE(); hojas.forEach((hoja) => { a[hoja] = avisoPE(hoja); }); return a; };
const FINAL_PE = {
  sinFinales: { estado: 'sinFinales', finales: 0, sueltos: 0 },
  listo: { estado: 'listo', finales: 2, sueltos: 0 },
  conAvisos: { estado: 'conAvisos', finales: 2, sueltos: 1 }
};
const modificarPE = (mutar) => { const copia = app6.peVacio().parteA; mutar(copia); return copia; };
const conParteAPE = (parteA) => { const e = app6.estadoVacio(); e.datos.PE.parteA = parteA; e.matrizActiva = 'PE'; return e; };

// DOM simulado para X.111 y X.112: guarda los atributos, entiende los selectores ".clase" y "[atributo]" y recorre el subárbol en el orden del documento.
function nodoDOMPE(etiqueta) {
  const nodo = {
    etiqueta, atributos: {}, hijos: [], className: '', textContent: '', hidden: false, disabled: false,
    setAttribute(clave, valor) { nodo.atributos[clave] = String(valor); },
    getAttribute(clave) { return Object.prototype.hasOwnProperty.call(nodo.atributos, clave) ? nodo.atributos[clave] : null; },
    append(...nodos) { nodo.hijos.push(...nodos); },
    replaceChildren(...nodos) { nodo.hijos = nodos; },
    querySelectorAll(selector) {
      const coincide = (candidato) => {
        if (selector.startsWith('.')) return candidato.className.split(' ').includes(selector.slice(1));
        if (selector.startsWith('[') && selector.endsWith(']')) return Object.prototype.hasOwnProperty.call(candidato.atributos, selector.slice(1, -1));
        return false;
      };
      const encontrados = [];
      const recorrer = (padre) => {
        padre.hijos.forEach((hijo) => {
          if (hijo === null || typeof hijo !== 'object') return;
          if (coincide(hijo)) encontrados.push(hijo);
          recorrer(hijo);
        });
      };
      recorrer(nodo);
      return encontrados;
    },
    querySelector(selector) { const lista = nodo.querySelectorAll(selector); return lista.length > 0 ? lista[0] : null; },
    get dataset() {
      const d = {};
      Object.keys(nodo.atributos).forEach((clave) => {
        if (clave.startsWith('data-')) d[clave.slice(5).replace(/-([a-z])/g, (m, c) => c.toUpperCase())] = nodo.atributos[clave];
      });
      return d;
    }
  };
  return nodo;
}
function documentoDOMPE() {
  const porId = {};
  return {
    createElement: nodoDOMPE,
    createElementNS: (espacio, etiqueta) => nodoDOMPE(etiqueta),
    createTextNode: (texto) => ({ etiqueta: '#texto', atributos: {}, hijos: [], className: '', textContent: String(texto) }),
    querySelector: () => null,
    querySelectorAll: () => [],
    addEventListener() {},
    getElementById(id) {
      if (!Object.prototype.hasOwnProperty.call(porId, id)) {
        const nodo = nodoDOMPE('div');
        if (id.startsWith('matriz-')) {
          nodo.hidden = true;
          nodo.setAttribute('data-matriz', id.slice(7).toUpperCase());
          ['formulario', 'errores', 'resultados', 'grafico'].forEach((clase) => { const hijo = nodoDOMPE('div'); hijo.className = clase; nodo.append(hijo); });
        }
        porId[id] = nodo;
      }
      return porId[id];
    }
  };
}
const arbolPE = (nodo) => ({ etiqueta: nodo.etiqueta, atributos: nodo.atributos, className: nodo.className, textContent: nodo.textContent, hijos: nodo.hijos.map(arbolPE) });
const aplanarPE = (nodo) => [nodo].concat(...nodo.hijos.map(aplanarPE));
const mulberry32PE = (semilla) => () => {
  semilla |= 0; semilla = (semilla + 0x6D2B79F5) | 0;
  let t = Math.imul(semilla ^ (semilla >>> 15), 1 | semilla);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0)/4294967296;
};

// Las once letras de cada caso se escriben a mano: V vacía, D con datos, W con avisos.
const TODO_V_PE = 'VVVVVVVVVVV';

prueba('X.104', 'Constantes del recorrido de PE: once etapas, cuatro grupos y tres estados (CD8 y CD69)', (esperar) => {
  // (a) Las once etapas, con su JSON escrito a mano, y todo congelado.
  const ETAPAS_JSON = '[{"numero":1,"sigla":"A1","nombre":"Objetivos Generales","grupo":"Identidad","hojas":[]},{"numero":2,"sigla":"A2","nombre":"Información General","grupo":"Identidad","hojas":["informacion"]},{"numero":3,"sigla":"A3","nombre":"Misión","grupo":"Misión, Visión y Valores","hojas":["mision"]},{"numero":4,"sigla":"A4","nombre":"Visión","grupo":"Misión, Visión y Valores","hojas":["vision"]},{"numero":5,"sigla":"A5","nombre":"Valores","grupo":"Misión, Visión y Valores","hojas":["valores"]},{"numero":6,"sigla":"A6","nombre":"EFI","grupo":"Diagnóstico","hojas":["efi"]},{"numero":7,"sigla":"A7","nombre":"EFE","grupo":"Diagnóstico","hojas":["efe"]},{"numero":8,"sigla":"A8","nombre":"Objetivos Estratégicos","grupo":"Objetivos","hojas":["objetivosEstrategicos"]},{"numero":9,"sigla":"A9","nombre":"ADN de Misión y Visión","grupo":"Objetivos","hojas":["adnMision","adnVision"]},{"numero":10,"sigla":"A10","nombre":"Validación y Alineamiento","grupo":"Objetivos","hojas":["respuestas"]},{"numero":11,"sigla":"A11","nombre":"Objetivos Finales","grupo":"Objetivos","hojas":[]}]';
  exactoPI(esperar, JSON.stringify(app6.ETAPAS_PE), ETAPAS_JSON, '(a) JSON de ETAPAS_PE');
  exactoPI(esperar, Object.isFrozen(app6.ETAPAS_PE), true, '(a) el arreglo de etapas está congelado');
  exactoPI(esperar, app6.ETAPAS_PE.map((etapa) => Object.isFrozen(etapa)), [true, true, true, true, true, true, true, true, true, true, true], '(a) cada una de las once etapas está congelada');
  exactoPI(esperar, app6.ETAPAS_PE.map((etapa) => Object.isFrozen(etapa.hojas)), [true, true, true, true, true, true, true, true, true, true, true], '(a) cada arreglo hojas está congelado');
  // (b) Los grupos.
  exactoPI(esperar, JSON.stringify(app6.GRUPOS_PE), '["Identidad","Misión, Visión y Valores","Diagnóstico","Objetivos"]', '(b) JSON de GRUPOS_PE');
  exactoPI(esperar, Object.isFrozen(app6.GRUPOS_PE), true, '(b) GRUPOS_PE está congelado');
  exactoPI(esperar, app6.ETAPAS_PE.map((etapa) => etapa.grupo), ['Identidad', 'Identidad', 'Misión, Visión y Valores', 'Misión, Visión y Valores', 'Misión, Visión y Valores', 'Diagnóstico', 'Diagnóstico', 'Objetivos', 'Objetivos', 'Objetivos', 'Objetivos'], '(b) el grupo de cada etapa de A1 a A11');
  const enOrden = [];
  app6.ETAPAS_PE.forEach((etapa) => { if (!enOrden.includes(etapa.grupo)) enOrden.push(etapa.grupo); });
  exactoPI(esperar, enOrden, ['Identidad', 'Misión, Visión y Valores', 'Diagnóstico', 'Objetivos'], '(b) los grupos de las once entradas, sin repetir, son los cuatro de GRUPOS_PE y en su orden');
  // (c) Los estados.
  exactoPI(esperar, JSON.stringify(app6.ESTADOS_ETAPA_PE), '{"vacia":"Vacía","conDatos":"Con datos","conAvisos":"Con avisos"}', '(c) JSON de ESTADOS_ETAPA_PE');
  exactoPI(esperar, Object.isFrozen(app6.ESTADOS_ETAPA_PE), true, '(c) ESTADOS_ETAPA_PE está congelado');
  exactoPI(esperar, Object.keys(app6.ESTADOS_ETAPA_PE), ['vacia', 'conDatos', 'conAvisos'], '(c) las claves, en ese orden');
  // (d) El texto de las etapas sin pantalla.
  exactoPI(esperar, app6.TEXTO_ETAPA_SIN_PANTALLA_PE, 'Esta etapa todavía no tiene pantalla en esta versión.', '(d) TEXTO_ETAPA_SIN_PANTALLA_PE');
  // (e) Las hojas de las once etapas.
  exactoPI(esperar, [app6.HOJAS_AVISOS_PE, Object.isFrozen(app6.HOJAS_AVISOS_PE)], [['informacion', 'mision', 'vision', 'valores', 'efi', 'efe', 'objetivosEstrategicos', 'adnMision', 'adnVision', 'respuestas', 'finales'], true], '(e) HOJAS_AVISOS_PE: las once hojas de listarAdvertencias, en su orden y congelado');
  const hojasConcatenadas = [].concat(...app6.ETAPAS_PE.map((etapa) => etapa.hojas));
  exactoPI(esperar, hojasConcatenadas, ['informacion', 'mision', 'vision', 'valores', 'efi', 'efe', 'objetivosEstrategicos', 'adnMision', 'adnVision', 'respuestas'], '(e) las hojas de las once etapas, concatenadas en orden');
  exactoPI(esperar, hojasConcatenadas.concat(['finales']), Object.keys(app6.evaluarPE(app6.estadoVacio()).advertencias), '(e) esas diez más "finales" son las claves de advertencias de evaluarPE');
});

// Casos de X.105: [nombre, modificación de la limpia, hojas con aviso sintético, estadoFinal, cadena esperada].
const casosEtapasPE = [];
const casoPE = (nombre, mod, avisos, estadoFinal, esperado) => casosEtapasPE.push([nombre, mod, avisos, estadoFinal, esperado]);
const renglonPE = (extra) => Object.assign({ id: 1, descripcion: '', peso: '', clasificacion: '' }, extra);
const renglonValorPE = (extra) => Object.assign({ id: 1, nombre: '', descripcion: '', calificacion: '' }, extra);
const todasLasHojasPE = HOJAS_ONCE_PE.slice();
// A1.
casoPE('A1: un objetivo con texto', (pa) => { pa.objetivosGenerales = [{ id: 1, texto: 'Crecer' }]; }, null, 'sinFinales', 'DVVVVVVVVVV');
casoPE('A1: un objetivo con texto vacío', (pa) => { pa.objetivosGenerales = [{ id: 1, texto: '' }]; }, null, 'sinFinales', 'VVVVVVVVVVV');
casoPE('A1: solo espacios, tabulación, salto de línea y retorno', (pa) => { pa.objetivosGenerales = [{ id: 1, texto: '  \t\n\r ' }]; }, null, 'sinFinales', 'VVVVVVVVVVV');
casoPE('A1: texto con espacios alrededor', (pa) => { pa.objetivosGenerales = [{ id: 1, texto: ' x ' }]; }, null, 'sinFinales', 'DVVVVVVVVVV');
casoPE('A1: el segundo objetivo tiene texto', (pa) => { pa.objetivosGenerales = [{ id: 1, texto: '' }, { id: 2, texto: 'G' }]; }, null, 'sinFinales', 'DVVVVVVVVVV');
casoPE('A1: un texto de tabulación vertical y salto de página cuenta como escrito (tieneDescripcion)', (pa) => { pa.objetivosGenerales = [{ id: 1, texto: '\v\f' }]; }, null, 'sinFinales', 'DVVVVVVVVVV');
casoPE('A1: ignora los avisos de las once hojas', (pa) => { pa.objetivosGenerales = [{ id: 1, texto: 'G' }]; }, todasLasHojasPE, 'sinFinales', 'DWWWWWWWWWV');
// A2: cada campo de identidad, una vez.
[['institucion'], ['siglas'], ['fechaFundacion'], ['cargo1'], ['cargo2'], ['cargo3'], ['direccion'], ['telefono'], ['web'], ['email'], ['lema']].forEach(([campo]) => {
  casoPE('A2: solo ' + campo + ' con texto', (pa) => { pa.identidad[campo] = 'x'; }, null, 'sinFinales', 'VDVVVVVVVVV');
});
casoPE('A2: solo las cuatro etiquetas con texto', (pa) => { pa.identidad.etiquetas = { institucion: 'a', cargo1: 'b', cargo2: 'c', cargo3: 'd' }; }, null, 'sinFinales', 'VVVVVVVVVVV');
casoPE('A2: institucion de espacios', (pa) => { pa.identidad.institucion = '   '; }, null, 'sinFinales', 'VVVVVVVVVVV');
casoPE('A2: aviso sintético sin datos', null, ['informacion'], 'sinFinales', 'VWVVVVVVVVV');
casoPE('A2: aviso sintético con siglas', (pa) => { pa.identidad.siglas = 'UD'; }, ['informacion'], 'sinFinales', 'VWVVVVVVVVV');
// A3 y A4: la misma tabla para Misión y para Visión.
[['mision', 'VVDVVVVVVVV', 'VVWVVVVVVVV'], ['vision', 'VVVDVVVVVVV', 'VVVWVVVVVVV']].forEach(([hoja, conDatos, conAvisos]) => {
  const con = (nombre, mod, esperado) => casoPE('A3 y A4, ' + hoja + ': ' + nombre, mod, null, 'sinFinales', esperado);
  const V = TODO_V_PE;
  con('texto "M"', (pa) => { pa[hoja].texto = 'M'; }, conDatos);
  con('texto de espacios', (pa) => { pa[hoja].texto = '  '; }, V);
  con('texto de tabulación vertical y salto de página', (pa) => { pa[hoja].texto = '\v\f'; }, conDatos);
  con('descripción de tabulación vertical', (pa) => { pa[hoja].criterios = [renglonPE({ descripcion: '\v' })]; }, conDatos);
  con('peso de solo salto de página', (pa) => { pa[hoja].criterios = [renglonPE({ peso: '\f' })]; }, V);
  con('votos [["\\f"]]', (pa) => { pa[hoja].criterios = [renglonPE()]; pa[hoja].votos = [['\f']]; }, V);
  con('un criterio con descripción y votos vacíos', (pa) => { pa[hoja].criterios = [renglonPE({ descripcion: 'c' })]; pa[hoja].votos = []; }, conDatos);
  con('un renglón vacío', (pa) => { pa[hoja].criterios = [renglonPE()]; }, V);
  con('peso 0', (pa) => { pa[hoja].criterios = [renglonPE({ peso: 0 })]; }, conDatos);
  con('peso "0"', (pa) => { pa[hoja].criterios = [renglonPE({ peso: '0' })]; }, conDatos);
  con('peso "abc"', (pa) => { pa[hoja].criterios = [renglonPE({ peso: 'abc' })]; }, conDatos);
  con('peso de espacios', (pa) => { pa[hoja].criterios = [renglonPE({ peso: '  ' })]; }, V);
  con('peso null', (pa) => { pa[hoja].criterios = [renglonPE({ peso: null })]; }, V);
  con('clasificación 0', (pa) => { pa[hoja].criterios = [renglonPE({ clasificacion: 0 })]; }, conDatos);
  con('clasificación 7', (pa) => { pa[hoja].criterios = [renglonPE({ clasificacion: 7 })]; }, conDatos);
  con('clasificación "3,5"', (pa) => { pa[hoja].criterios = [renglonPE({ clasificacion: '3,5' })]; }, conDatos);
  con('clasificación null', (pa) => { pa[hoja].criterios = [renglonPE({ clasificacion: null })]; }, V);
  con('votos [[3]]', (pa) => { pa[hoja].criterios = [renglonPE()]; pa[hoja].votos = [[3]]; }, conDatos);
  con('votos [[0]]', (pa) => { pa[hoja].criterios = [renglonPE()]; pa[hoja].votos = [[0]]; }, conDatos);
  con('votos [["abc"]]', (pa) => { pa[hoja].criterios = [renglonPE()]; pa[hoja].votos = [['abc']]; }, conDatos);
  con('votos [[null]]', (pa) => { pa[hoja].criterios = [renglonPE()]; pa[hoja].votos = [[null]]; }, V);
  con('votos [[""]]', (pa) => { pa[hoja].criterios = [renglonPE()]; pa[hoja].votos = [['']]; }, V);
  con('votos [[" "]]', (pa) => { pa[hoja].criterios = [renglonPE()]; pa[hoja].votos = [[' ']]; }, V);
  con('votos [[null],[2]]', (pa) => { pa[hoja].criterios = [renglonPE()]; pa[hoja].votos = [[null], [2]]; }, conDatos);
  con('solo los umbrales cambiados', (pa) => { pa[hoja].umbrales = { rojo: 9, amarillo: 8, verde: 7 }; }, V);
  casoPE('A3 y A4, ' + hoja + ': aviso sintético de la hoja sin datos', null, [hoja], 'sinFinales', conAvisos);
  casoPE('A3 y A4, ' + hoja + ': aviso sintético de la hoja con texto "T"', (pa) => { pa[hoja].texto = 'T'; }, [hoja], 'sinFinales', conAvisos);
});
// A5.
casoPE('A5: nombre "N"', (pa) => { pa.valores.lista = [renglonValorPE({ nombre: 'N' })]; }, null, 'sinFinales', 'VVVVDVVVVVV');
casoPE('A5: descripcion "d"', (pa) => { pa.valores.lista = [renglonValorPE({ descripcion: 'd' })]; }, null, 'sinFinales', 'VVVVDVVVVVV');
casoPE('A5: nombre de tabulación vertical', (pa) => { pa.valores.lista = [renglonValorPE({ nombre: '\v' })]; }, null, 'sinFinales', 'VVVVDVVVVVV');
casoPE('A5: descripción de tabulación vertical', (pa) => { pa.valores.lista = [renglonValorPE({ descripcion: '\v' })]; }, null, 'sinFinales', 'VVVVDVVVVVV');
casoPE('A5: nombre de espacios', (pa) => { pa.valores.lista = [renglonValorPE({ nombre: '  ' })]; }, null, 'sinFinales', 'VVVVVVVVVVV');
casoPE('A5: calificación 0', (pa) => { pa.valores.lista = [renglonValorPE({ calificacion: 0 })]; }, null, 'sinFinales', 'VVVVDVVVVVV');
casoPE('A5: calificación 9', (pa) => { pa.valores.lista = [renglonValorPE({ calificacion: 9 })]; }, null, 'sinFinales', 'VVVVDVVVVVV');
casoPE('A5: calificación vacía', (pa) => { pa.valores.lista = [renglonValorPE({ calificacion: '' })]; }, null, 'sinFinales', 'VVVVVVVVVVV');
casoPE('A5: calificación null', (pa) => { pa.valores.lista = [renglonValorPE({ calificacion: null })]; }, null, 'sinFinales', 'VVVVVVVVVVV');
casoPE('A5: votos [[2]]', (pa) => { pa.valores.lista = [renglonValorPE()]; pa.valores.votos = [[2]]; }, null, 'sinFinales', 'VVVVDVVVVVV');
casoPE('A5: votos [[null]]', (pa) => { pa.valores.lista = [renglonValorPE()]; pa.valores.votos = [[null]]; }, null, 'sinFinales', 'VVVVVVVVVVV');
casoPE('A5: aviso sintético de valores', null, ['valores'], 'sinFinales', 'VVVVWVVVVVV');
// A6 y A7: la misma tabla para EFI y para EFE.
[['efi', 'VVVVVDVVVVV', 'VVVVVWVVVVV'], ['efe', 'VVVVVVDVVVV', 'VVVVVVWVVVV']].forEach(([hoja, conDatos, conAvisos]) => {
  const con = (nombre, mod, esperado) => casoPE('A6 y A7, ' + hoja + ': ' + nombre, mod, null, 'sinFinales', esperado);
  con('descripción "F"', (pa) => { pa[hoja].factores = [renglonPE({ descripcion: 'F' })]; }, conDatos);
  con('descripción de tabulación vertical', (pa) => { pa[hoja].factores = [renglonPE({ descripcion: '\v' })]; }, conDatos);
  con('clasificación de solo salto de página', (pa) => { pa[hoja].factores = [renglonPE({ clasificacion: '\f' })]; }, TODO_V_PE);
  con('un texto de la hoja no cuenta: A6 y A7 solo leen sus factores y sus votos', (pa) => { pa[hoja].texto = 'x'; }, TODO_V_PE);
  con('peso 0', (pa) => { pa[hoja].factores = [renglonPE({ peso: 0 })]; }, conDatos);
  con('clasificación 3', (pa) => { pa[hoja].factores = [renglonPE({ clasificacion: 3 })]; }, conDatos);
  con('un renglón vacío', (pa) => { pa[hoja].factores = [renglonPE()]; }, TODO_V_PE);
  con('votos [[1]]', (pa) => { pa[hoja].factores = [renglonPE()]; pa[hoja].votos = [[1]]; }, conDatos);
  con('votos [[""]]', (pa) => { pa[hoja].factores = [renglonPE()]; pa[hoja].votos = [['']]; }, TODO_V_PE);
  con('solo los umbrales cambiados', (pa) => { pa[hoja].umbrales = { rojo: 1, amarillo: 2, verde: 3 }; }, TODO_V_PE);
  casoPE('A6 y A7, ' + hoja + ': aviso sintético de la hoja', null, [hoja], 'sinFinales', conAvisos);
});
// A8.
casoPE('A8: un objetivo con texto', (pa) => { pa.objetivosEstrategicos = [{ id: 1, texto: 'O' }]; }, null, 'sinFinales', 'VVVVVVVDVVV');
casoPE('A8: un objetivo con texto vacío', (pa) => { pa.objetivosEstrategicos = [{ id: 1, texto: '' }]; }, null, 'sinFinales', 'VVVVVVVVVVV');
casoPE('A8: flor con una marca huérfana', (pa) => { pa.flor = { 13: [5] }; }, null, 'sinFinales', 'VVVVVVVDVVV');
casoPE('A8: flor con una lista vacía', (pa) => { pa.flor = { 13: [] }; }, null, 'sinFinales', 'VVVVVVVVVVV');
casoPE('A8: flor vacía', (pa) => { pa.flor = {}; }, null, 'sinFinales', 'VVVVVVVVVVV');
casoPE('A8: flor con una lista vacía y otra con marca', (pa) => { pa.flor = { 13: [], 14: [2] }; }, null, 'sinFinales', 'VVVVVVVDVVV');
casoPE('A8: flor con llave __proto__ propia y una marca', (pa) => { pa.flor = JSON.parse('{"__proto__":[1]}'); }, null, 'sinFinales', 'VVVVVVVDVVV');
casoPE('A8: flor con llave __proto__ propia y lista vacía', (pa) => { pa.flor = JSON.parse('{"__proto__":[]}'); }, null, 'sinFinales', 'VVVVVVVVVVV');
casoPE('A8: un objetivo con texto de tabulación vertical', (pa) => { pa.objetivosEstrategicos = [{ id: 1, texto: '\v' }]; }, null, 'sinFinales', 'VVVVVVVDVVV');
casoPE('A8: una flor con llaves solo heredadas no cuenta', (pa) => { pa.flor = Object.create({ 13: [5] }); }, null, 'sinFinales', 'VVVVVVVVVVV');
casoPE('A8: aviso sintético de objetivosEstrategicos', null, ['objetivosEstrategicos'], 'sinFinales', 'VVVVVVVWVVV');
casoPE('A8: el aviso de adnMision solo afecta a A9', null, ['adnMision'], 'sinFinales', 'VVVVVVVVWVV');
// A9.
casoPE('A9: adnMision con texto', (pa) => { pa.adnMision = [{ id: 1, texto: 'A', respuesta: '' }]; }, null, 'sinFinales', 'VVVVVVVVDVV');
casoPE('A9: adnVision con texto', (pa) => { pa.adnVision = [{ id: 1, texto: 'B', respuesta: '' }]; }, null, 'sinFinales', 'VVVVVVVVDVV');
casoPE('A9: ADN sin texto', (pa) => { pa.adnMision = [{ id: 1, texto: '', respuesta: '' }]; pa.adnVision = [{ id: 2, texto: ' ', respuesta: '' }]; }, null, 'sinFinales', 'VVVVVVVVVVV');
casoPE('A9: adnVision con texto de tabulación vertical', (pa) => { pa.adnVision = [{ id: 1, texto: '\v', respuesta: '' }]; }, null, 'sinFinales', 'VVVVVVVVDVV');
casoPE('A9: aviso sintético de adnMision', null, ['adnMision'], 'sinFinales', 'VVVVVVVVWVV');
casoPE('A9: aviso sintético de adnVision', null, ['adnVision'], 'sinFinales', 'VVVVVVVVWVV');
casoPE('A9: la respuesta SÍ no cuenta en A9 y cuenta en A10', (pa) => { pa.adnMision = [{ id: 1, texto: '', respuesta: 'SÍ' }]; }, null, 'sinFinales', 'VVVVVVVVVDV');
// A10.
casoPE('A10: alineamientos con una marca', (pa) => { pa.alineamientos = { 13: [17] }; }, null, 'sinFinales', 'VVVVVVVVVDV');
casoPE('A10: alineamientos con lista vacía', (pa) => { pa.alineamientos = { 13: [] }; }, null, 'sinFinales', 'VVVVVVVVVVV');
casoPE('A10: una lista vacía y otra con marca', (pa) => { pa.alineamientos = { 13: [], 14: [21] }; }, null, 'sinFinales', 'VVVVVVVVVDV');
casoPE('A10: unos alineamientos con llaves solo heredadas no cuentan', (pa) => { pa.alineamientos = Object.create({ 13: [17] }); }, null, 'sinFinales', 'VVVVVVVVVVV');
casoPE('A10: siguienteId, etapaActiva, umbrales, etiquetas y alineamientosGenerales no cuentan en ninguna etapa', (pa) => {
  pa.siguienteId = 50; pa.etapaActiva = 9;
  ['mision', 'vision', 'efi', 'efe'].forEach((hoja) => { pa[hoja].umbrales = { rojo: 1, amarillo: 2, verde: 3 }; });
  pa.identidad.etiquetas = { institucion: 'a', cargo1: 'b', cargo2: 'c', cargo3: 'd' };
  pa.alineamientosGenerales = { 13: [1], 14: [2] };
}, null, 'sinFinales', 'VVVVVVVVVVV');
casoPE('A10: alineamientosGenerales no cuenta', (pa) => { pa.alineamientosGenerales = { 13: [1] }; }, null, 'sinFinales', 'VVVVVVVVVVV');
casoPE('A10: respuesta SÍ en adnVision', (pa) => { pa.adnVision = [{ id: 1, texto: '', respuesta: 'SÍ' }]; }, null, 'sinFinales', 'VVVVVVVVVDV');
casoPE('A10: respuesta NO en adnMision', (pa) => { pa.adnMision = [{ id: 1, texto: '', respuesta: 'NO' }]; }, null, 'sinFinales', 'VVVVVVVVVDV');
['', 'sí', ' SÍ', 'TAL VEZ', 'si'].forEach((respuesta) => {
  casoPE('A10: la respuesta ' + JSON.stringify(respuesta) + ' no cuenta', (pa) => { pa.adnMision = [{ id: 1, texto: '', respuesta }]; }, null, 'sinFinales', 'VVVVVVVVVVV');
});
casoPE('A10: aviso sintético de respuestas', null, ['respuestas'], 'sinFinales', 'VVVVVVVVVWV');
// A11.
casoPE('A11: sinFinales', null, null, 'sinFinales', 'VVVVVVVVVVV');
casoPE('A11: listo', null, null, 'listo', 'VVVVVVVVVVD');
casoPE('A11: conAvisos', null, null, 'conAvisos', 'VVVVVVVVVVW');
casoPE('A11: listo con aviso sintético de finales', null, ['finales'], 'listo', 'VVVVVVVVVVD');
casoPE('A11: sinFinales con aviso sintético de finales', null, ['finales'], 'sinFinales', 'VVVVVVVVVVV');
casoPE('A11: estado desconocido', null, null, { estado: 'otro' }, 'VVVVVVVVVVV');
casoPE('A11: la rica con sinFinales', (pa) => { Object.assign(pa, parteARicaPE()); }, null, 'sinFinales', 'DDDDDDDDDDV');
casoPE('A11: la rica con listo', (pa) => { Object.assign(pa, parteARicaPE()); }, null, 'listo', 'DDDDDDDDDDD');
casoPE('A11: la rica con conAvisos', (pa) => { Object.assign(pa, parteARicaPE()); }, null, 'conAvisos', 'DDDDDDDDDDW');

prueba('X.105', 'estadoEtapasPE: las reglas de CD8 etapa por etapa, con avisos sintéticos y el estado final (CD68)', (esperar) => {
  exactoPI(esperar, casosEtapasPE.every((caso) => /^[VDW]{11}$/.test(caso[4])), true, 'cada cadena esperada tiene once letras');
  exactoPI(esperar, casosEtapasPE.length >= 130, true, 'la tabla tiene al menos 130 casos');
  casosEtapasPE.forEach(([nombre, mod, avisos, estadoFinalClave, esperado]) => {
    const parteA = modificarPE(mod || (() => {}));
    const advertencias = avisos === null ? sinAvisosPE() : conAvisosPE(...avisos);
    const estadoFinal = typeof estadoFinalClave === 'string' ? FINAL_PE[estadoFinalClave] : estadoFinalClave;
    const antes = JSON.stringify([parteA, advertencias, estadoFinal]);
    const resultado = app6.estadoEtapasPE(parteA, advertencias, estadoFinal);
    exactoPI(esperar, letrasPE(resultado), esperado, nombre);
    exactoPI(esperar, JSON.stringify([parteA, advertencias, estadoFinal]), antes, nombre + ': las entradas no cambian');
    exactoPI(esperar, [Array.isArray(resultado), resultado.length, resultado.map((etapa) => Object.keys(etapa).join())], [true, 11, SIGLAS_PE.map(() => 'numero,sigla,nombre,estado')], nombre + ': un arreglo de once objetos con las cuatro claves en orden');
    esperar(app6.estadoEtapasPE(parteA, advertencias, estadoFinal) !== resultado, nombre + ': un arreglo nuevo en cada llamada');
    exactoPI(esperar, resultado.map((etapa) => [etapa.numero, etapa.sigla, etapa.nombre]), SIGLAS_PE.map((sigla, k) => [k + 1, sigla, NOMBRES_ETAPAS_PE[k]]), nombre + ': numero, sigla y nombre de cada etapa');
  });
  // Tolerancia: nunca lanza y el resultado es el de las entradas vacías.
  const tolera = (nombre, ...argumentos) => {
    let resultado = null;
    let error = null;
    try { resultado = app6.estadoEtapasPE(...argumentos); } catch (e) { error = e; }
    exactoPI(esperar, error === null ? null : error.message, null, nombre + ': no lanza');
    return resultado === null ? null : letrasPE(resultado);
  };
  exactoPI(esperar, tolera('tres undefined', undefined, undefined, undefined), TODO_V_PE, 'tres undefined');
  exactoPI(esperar, tolera('(null, 5, "x")', null, 5, 'x'), TODO_V_PE, '(null, 5, "x")');
  exactoPI(esperar, tolera('(5, [], [])', 5, [], []), TODO_V_PE, '(5, [], [])');
  exactoPI(esperar, tolera('([], "x", 5)', [], 'x', 5), TODO_V_PE, '([], "x", 5)');
  exactoPI(esperar, tolera('sin argumentos'), TODO_V_PE, 'sin argumentos');
  exactoPI(esperar, tolera('la rica con advertencias {} y estadoFinal null', parteARicaPE(), {}, null), 'DDDDDDDDDDV', 'la rica con advertencias vacías y estadoFinal null');
  exactoPI(esperar, tolera('advertencias que no son arreglos', parteARicaPE(), { mision: 'x', vision: 5, efi: {} }, null), 'DDDDDDDDDDV', 'los valores que no son arreglos no cuentan como avisos');
  exactoPI(esperar, tolera('advertencias heredadas por prototipo', parteARicaPE(), Object.create({ mision: [1] }), null), 'DDDDDDDDDDV', 'solo cuentan las propiedades propias');
  exactoPI(esperar, tolera('un aviso de nivel error cuenta', parteARicaPE(), { mision: [{ nivel: 'error' }], efe: [5] }, null), 'DDWDDDWDDDV', 'un aviso de cualquier nivel o forma cuenta');
  const congelada = congelarPE(parteARicaPE());
  const advCongeladas = congelarPE(conAvisosPE('mision'));
  exactoPI(esperar, tolera('entradas congeladas', congelada, advCongeladas, congelarPE({ estado: 'listo' })), 'DDWDDDDDDDD', 'con las entradas congeladas en profundidad no lanza');
});

// La referencia independiente de X.109 y las tres pruebas siguientes comparten estas funciones, escritas desde CD66 a CD75 y no desde index.html.
const HOJAS_ETAPAS_REF_PE = [[], ['informacion'], ['mision'], ['vision'], ['valores'], ['efi'], ['efe'], ['objetivosEstrategicos'], ['adnMision', 'adnVision'], ['respuestas'], []];
const hopPE = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const esObjPE = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const objPE = (v) => (esObjPE(v) ? v : {});
const lstPE = (v) => (Array.isArray(v) ? v : []);
const textoEscritoPE = (t) => typeof t === 'string' && /[^ \t\n\r]/.test(t);
const campoEscritoPE = (v) => !(v === null || v === undefined || (typeof v === 'string' && v.trim() === ''));
const votosEscritosPE = (votos) => lstPE(votos).some((participante) => lstPE(participante).some(campoEscritoPE));
const marcaGuardadaPE = (tabla) => { const t = objPE(tabla); return Object.keys(t).some((k) => Array.isArray(t[k]) && t[k].length > 0); };
const algunPE = (lista, criterio) => { const l = lstPE(lista); for (let i = 0; i < l.length; i++) { if (criterio(objPE(l[i]))) return true; } return false; };
function tieneDatosReferenciaPE(n, pa) {
  switch (n) {
    case 1: return algunPE(pa.objetivosGenerales, (o) => textoEscritoPE(o.texto));
    case 2: { const id = objPE(pa.identidad); return ['institucion', 'siglas', 'fechaFundacion', 'cargo1', 'cargo2', 'cargo3', 'direccion', 'telefono', 'web', 'email', 'lema'].some((c) => textoEscritoPE(id[c])); }
    case 3: case 4: { const h = objPE(pa[n === 3 ? 'mision' : 'vision']); return textoEscritoPE(h.texto) || algunPE(h.criterios, (c) => textoEscritoPE(c.descripcion) || campoEscritoPE(c.peso) || campoEscritoPE(c.clasificacion)) || votosEscritosPE(h.votos); }
    case 5: { const h = objPE(pa.valores); return algunPE(h.lista, (v) => textoEscritoPE(v.nombre) || textoEscritoPE(v.descripcion) || campoEscritoPE(v.calificacion)) || votosEscritosPE(h.votos); }
    case 6: case 7: { const h = objPE(pa[n === 6 ? 'efi' : 'efe']); return algunPE(h.factores, (f) => textoEscritoPE(f.descripcion) || campoEscritoPE(f.peso) || campoEscritoPE(f.clasificacion)) || votosEscritosPE(h.votos); }
    case 8: return algunPE(pa.objetivosEstrategicos, (o) => textoEscritoPE(o.texto)) || marcaGuardadaPE(pa.flor);
    case 9: return algunPE(pa.adnMision, (a) => textoEscritoPE(a.texto)) || algunPE(pa.adnVision, (a) => textoEscritoPE(a.texto));
    case 10: return marcaGuardadaPE(pa.alineamientos) || algunPE(pa.adnMision, (a) => a.respuesta === 'SÍ' || a.respuesta === 'NO') || algunPE(pa.adnVision, (a) => a.respuesta === 'SÍ' || a.respuesta === 'NO');
  }
  return false;
}
function estadoEtapasReferenciaPE(parteA, advertencias, estadoFinal) {
  const pa = objPE(parteA);
  const adv = objPE(advertencias);
  const veredicto = objPE(estadoFinal).estado;
  return SIGLAS_PE.map((sigla, k) => {
    let estado;
    if (k === 10) estado = veredicto === 'conAvisos' ? 'conAvisos' : (veredicto === 'listo' ? 'conDatos' : 'vacia');
    else if (HOJAS_ETAPAS_REF_PE[k].some((h) => hopPE(adv, h) && Array.isArray(adv[h]) && adv[h].length > 0)) estado = 'conAvisos';
    else estado = tieneDatosReferenciaPE(k + 1, pa) ? 'conDatos' : 'vacia';
    return { numero: k + 1, sigla, nombre: NOMBRES_ETAPAS_PE[k], estado };
  });
}
function evaluarReferenciaPE(estado) {
  const pa = objPE(objPE(objPE(objPE(estado).datos).PE).parteA);
  const advertencias = {};
  HOJAS_ONCE_PE.forEach((h) => { advertencias[h] = app6.Validador.listarAdvertencias(h, pa).advertencias; });
  const hojas = {};
  ['mision', 'vision', 'valores', 'efi', 'efe'].forEach((h) => { hojas[h] = app6.MotorCalculo.calcularEvaluacion(h, pa); });
  const variables = app6.MotorCalculo.calcularVariables(pa.efi, pa.efe);
  const flor = [];
  const objetivos = lstPE(pa.objetivosEstrategicos);
  const tablaFlor = objPE(pa.flor);
  for (let i = 0; i < objetivos.length; i++) {
    const id0 = objPE(objetivos[i]).id;
    const id = id0 === undefined ? null : id0;
    const cruces = (typeof id === 'number' && Number.isFinite(id) && hopPE(tablaFlor, String(id)) && Array.isArray(tablaFlor[String(id)])) ? tablaFlor[String(id)] : [];
    flor.push(app6.MotorCalculo.calcularFLOR(id, pa.efi, pa.efe, cruces));
  }
  const adn = { mision: pa.adnMision, vision: pa.adnVision };
  const validacion = app6.MotorCalculo.calcularValidacion(pa.objetivosEstrategicos, adn, pa.alineamientos);
  const finales = app6.MotorCalculo.calcularFinales(pa.objetivosEstrategicos, adn, pa.alineamientos, pa.objetivosGenerales, pa.alineamientosGenerales);
  const estadoFinal = app6.MotorCalculo.calcularEstadoFinal(finales);
  return { etapas: estadoEtapasReferenciaPE(pa, advertencias, estadoFinal), advertencias, hojas, variables, flor, validacion, finales, estadoFinal };
}

prueba('X.106', 'evaluarPE con la Parte A limpia: el resultado completo y sin avisos (CD67)', (esperar) => {
  const LITERAL = '{"etapas":[{"numero":1,"sigla":"A1","nombre":"Objetivos Generales","estado":"vacia"},{"numero":2,"sigla":"A2","nombre":"Información General","estado":"vacia"},{"numero":3,"sigla":"A3","nombre":"Misión","estado":"vacia"},{"numero":4,"sigla":"A4","nombre":"Visión","estado":"vacia"},{"numero":5,"sigla":"A5","nombre":"Valores","estado":"vacia"},{"numero":6,"sigla":"A6","nombre":"EFI","estado":"vacia"},{"numero":7,"sigla":"A7","nombre":"EFE","estado":"vacia"},{"numero":8,"sigla":"A8","nombre":"Objetivos Estratégicos","estado":"vacia"},{"numero":9,"sigla":"A9","nombre":"ADN de Misión y Visión","estado":"vacia"},{"numero":10,"sigla":"A10","nombre":"Validación y Alineamiento","estado":"vacia"},{"numero":11,"sigla":"A11","nombre":"Objetivos Finales","estado":"vacia"}],"advertencias":{"informacion":[],"mision":[],"vision":[],"valores":[],"efi":[],"efe":[],"objetivosEstrategicos":[],"adnMision":[],"adnVision":[],"respuestas":[],"finales":[]},"hojas":{"mision":{"hoja":"mision","cuenta":0,"filas":[],"sumaPesos":0,"total":0,"promedioPonderado":0,"semaforo":{"estado":"sinEvaluar","etiqueta":null,"color":null,"marcador":null}},"vision":{"hoja":"vision","cuenta":0,"filas":[],"sumaPesos":0,"total":0,"promedioPonderado":0,"semaforo":{"estado":"sinEvaluar","etiqueta":null,"color":null,"marcador":null}},"valores":{"hoja":"valores","cuenta":0,"filas":[],"sumaPesos":null,"total":null,"promedioPonderado":null,"semaforo":null},"efi":{"hoja":"efi","cuenta":0,"filas":[],"sumaPesos":0,"total":0,"promedioPonderado":0,"semaforo":{"estado":"sinEvaluar","etiqueta":null,"color":null,"marcador":null}},"efe":{"hoja":"efe","cuenta":0,"filas":[],"sumaPesos":0,"total":0,"promedioPonderado":0,"semaforo":{"estado":"sinEvaluar","etiqueta":null,"color":null,"marcador":null}}},"variables":{"fortalezas":{"cuenta":0,"factores":[]},"limitaciones":{"cuenta":0,"factores":[]},"oportunidades":{"cuenta":0,"factores":[]},"riesgos":{"cuenta":0,"factores":[]}},"flor":[],"validacion":{"renglones":[],"sinResponder":0},"finales":{"cuenta":0,"finales":[],"sueltos":[]},"estadoFinal":{"estado":"sinFinales","finales":0,"sueltos":0}}';
  const resultado = app6.evaluarPE(app6.estadoVacio());
  exactoPI(esperar, JSON.stringify(resultado), LITERAL, 'el resultado completo con la Parte A limpia');
  exactoPI(esperar, Object.keys(resultado), ['etapas', 'advertencias', 'hojas', 'variables', 'flor', 'validacion', 'finales', 'estadoFinal'], 'las ocho claves, en orden');
  exactoPI(esperar, letrasPE(resultado.etapas), TODO_V_PE, 'las once etapas están vacías');
  exactoPI(esperar, HOJAS_ONCE_PE.map((hoja) => resultado.advertencias[hoja].length), [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], 'las once listas de advertencias están vacías');
  exactoPI(esperar, resultado.flor, [], 'flor es un arreglo vacío');
});

// Compara una estructura con su esperado: las claves y su orden exactos, los textos exactos y los números con la tolerancia que corresponde a la clave
// (0.00005 en los promedios de cuatro decimales y SIN_REDONDEAR en los ponderados, sumas, totales y marcadores).
function cercaProfundoPE(esperar, real, esperado, detalle, clave) {
  if (typeof esperado === 'number') {
    cercaDe(esperar, real, esperado, clave === 'promedio' || clave === 'promedioPonderado' ? 0.00005 : SIN_REDONDEAR, detalle);
  } else if (Array.isArray(esperado)) {
    exactoPI(esperar, Array.isArray(real) ? real.length : null, esperado.length, detalle + ' (cantidad)');
    esperado.forEach((e, k) => cercaProfundoPE(esperar, Array.isArray(real) ? real[k] : undefined, e, detalle + ' [' + k + ']', clave));
  } else if (esperado !== null && typeof esperado === 'object') {
    exactoPI(esperar, real !== null && typeof real === 'object' ? Object.keys(real) : null, Object.keys(esperado), detalle + ' (claves)');
    Object.keys(esperado).forEach((k) => cercaProfundoPE(esperar, real !== null && typeof real === 'object' ? real[k] : undefined, esperado[k], detalle + '.' + k, k));
  } else {
    exactoPI(esperar, real, esperado, detalle);
  }
}
const SEMAFORO_AMARILLO_PE = (etiqueta, marcador) => ({ estado: 'evaluado', etiqueta, color: 'amarillo', marcador });

prueba('X.107', 'evaluarPE con la Parte A rica y con avisos reales del Validador (CD67 y CD68)', (esperar) => {
  const resultado = app6.evaluarPE(conParteAPE(parteARicaPE()));
  // (a) Las etapas y las advertencias.
  exactoPI(esperar, letrasPE(resultado.etapas), 'DDDDDDDDDDW', '(a) las etapas: A1 a A10 con datos y A11 con avisos');
  exactoPI(esperar, resultado.etapas, etapasDeLetrasPE('DDDDDDDDDDW'), '(a) los once objetos de etapa');
  exactoPI(esperar, Object.keys(resultado.advertencias), HOJAS_ONCE_PE, '(a) las once claves de advertencias, en orden');
  exactoPI(esperar, HOJAS_ONCE_PE.map((hoja) => resultado.advertencias[hoja]), HOJAS_ONCE_PE.map(() => []), '(a) las once listas de advertencias están vacías');
  // (b) Las cinco hojas de evaluación.
  exactoPI(esperar, Object.keys(resultado.hojas), ['mision', 'vision', 'valores', 'efi', 'efe'], '(b) las cinco claves de hojas, en orden');
  cercaProfundoPE(esperar, resultado.hojas.mision, {
    hoja: 'mision', cuenta: 4,
    filas: [{ ponderado: 1.6, marca: 'fortaleza', promedio: 3.6667 }, { ponderado: 0.9, marca: 'fortaleza', promedio: 2.6667 }, { ponderado: 0.4, marca: 'limitacion', promedio: 2.6667 }, { ponderado: 0.1, marca: 'limitacion', promedio: 1.3333 }],
    sumaPesos: 1, total: 3, promedioPonderado: 2.9333, semaforo: SEMAFORO_AMARILLO_PE('fortalezasMenores', 3)
  }, '(b) mision');
  cercaProfundoPE(esperar, resultado.hojas.vision, {
    hoja: 'vision', cuenta: 2,
    filas: [{ ponderado: 1.5, marca: 'fortaleza', promedio: 3.5 }, { ponderado: 1.25, marca: 'fortaleza', promedio: 2.5 }],
    sumaPesos: 1, total: 2.75, promedioPonderado: 3, semaforo: SEMAFORO_AMARILLO_PE('fortalezasMenores', 2.75)
  }, '(b) vision');
  cercaProfundoPE(esperar, resultado.hojas.valores, {
    hoja: 'valores', cuenta: 3,
    filas: [{ simbolo: 'K', promedio: 2.5 }, { simbolo: 'JJ', promedio: 3.5 }, { simbolo: 'L', promedio: 4.5 }],
    sumaPesos: null, total: null, promedioPonderado: null, semaforo: null
  }, '(b) valores');
  cercaProfundoPE(esperar, resultado.hojas.efi, {
    hoja: 'efi', cuenta: 5,
    filas: [{ ponderado: 0.8, tipo: 'F', promedio: 3.5 }, { ponderado: 0.45, tipo: 'F', promedio: 3 }, { ponderado: 0.5, tipo: 'L', promedio: 1.5 }, { ponderado: 0.2, tipo: 'L', promedio: 1 }, { ponderado: 0.8, tipo: 'F', promedio: 4 }],
    sumaPesos: 1, total: 2.75, promedioPonderado: 2.525, semaforo: SEMAFORO_AMARILLO_PE('fortalezasMenores', 2.75)
  }, '(b) efi');
  cercaProfundoPE(esperar, resultado.hojas.efe, {
    hoja: 'efe', cuenta: 3,
    filas: [{ ponderado: 1, tipo: 'R', promedio: 2 }, { ponderado: 1.2, tipo: 'O', promedio: 4 }, { ponderado: 0.2, tipo: 'R', promedio: 1 }],
    sumaPesos: 1, total: 2.4, promedioPonderado: 2.4, semaforo: { estado: 'evaluado', etiqueta: 'limitacionesMenores', color: 'rojo', marcador: 2.4 }
  }, '(b) efe');
  // (c) a (g): lo demás, por JSON exacto.
  exactoPI(esperar, JSON.stringify(resultado.variables), '{"fortalezas":{"cuenta":3,"factores":[1,2,5]},"limitaciones":{"cuenta":2,"factores":[3,4]},"oportunidades":{"cuenta":1,"factores":[2]},"riesgos":{"cuenta":2,"factores":[1,3]}}', '(c) variables');
  const FLOR_JSON = '[{"objetivo":13,"columnas":{"fortalezas":{"cuenta":3,"variables":[{"numero":1,"id":5,"marcada":true},{"numero":2,"id":6,"marcada":false},{"numero":5,"id":9,"marcada":true}]},"limitaciones":{"cuenta":2,"variables":[{"numero":3,"id":7,"marcada":false},{"numero":4,"id":8,"marcada":true}]},"oportunidades":{"cuenta":1,"variables":[{"numero":2,"id":11,"marcada":true}]},"riesgos":{"cuenta":2,"variables":[{"numero":1,"id":10,"marcada":true},{"numero":3,"id":12,"marcada":false}]}},"cuentaMarcas":5},{"objetivo":14,"columnas":{"fortalezas":{"cuenta":3,"variables":[{"numero":1,"id":5,"marcada":false},{"numero":2,"id":6,"marcada":true},{"numero":5,"id":9,"marcada":false}]},"limitaciones":{"cuenta":2,"variables":[{"numero":3,"id":7,"marcada":false},{"numero":4,"id":8,"marcada":false}]},"oportunidades":{"cuenta":1,"variables":[{"numero":2,"id":11,"marcada":true}]},"riesgos":{"cuenta":2,"variables":[{"numero":1,"id":10,"marcada":false},{"numero":3,"id":12,"marcada":false}]}},"cuentaMarcas":2},{"objetivo":15,"columnas":{"fortalezas":{"cuenta":3,"variables":[{"numero":1,"id":5,"marcada":false},{"numero":2,"id":6,"marcada":false},{"numero":5,"id":9,"marcada":false}]},"limitaciones":{"cuenta":2,"variables":[{"numero":3,"id":7,"marcada":false},{"numero":4,"id":8,"marcada":false}]},"oportunidades":{"cuenta":1,"variables":[{"numero":2,"id":11,"marcada":false}]},"riesgos":{"cuenta":2,"variables":[{"numero":1,"id":10,"marcada":false},{"numero":3,"id":12,"marcada":false}]}},"cuentaMarcas":0},{"objetivo":16,"columnas":{"fortalezas":{"cuenta":3,"variables":[{"numero":1,"id":5,"marcada":false},{"numero":2,"id":6,"marcada":false},{"numero":5,"id":9,"marcada":false}]},"limitaciones":{"cuenta":2,"variables":[{"numero":3,"id":7,"marcada":true},{"numero":4,"id":8,"marcada":false}]},"oportunidades":{"cuenta":1,"variables":[{"numero":2,"id":11,"marcada":false}]},"riesgos":{"cuenta":2,"variables":[{"numero":1,"id":10,"marcada":false},{"numero":3,"id":12,"marcada":false}]}},"cuentaMarcas":1}]';
  exactoPI(esperar, JSON.stringify(resultado.flor), FLOR_JSON, '(d) flor, un elemento por objetivo');
  exactoPI(esperar, JSON.stringify(resultado.validacion), '{"renglones":[{"objetivo":13,"alineado":true},{"objetivo":14,"alineado":true},{"objetivo":15,"alineado":false},{"objetivo":16,"alineado":true}],"sinResponder":0}', '(e) validacion');
  exactoPI(esperar, resultado.validacion, VALIDACION_BASE_PE, '(e) validacion coincide con VALIDACION_BASE_PE');
  exactoPI(esperar, JSON.stringify(resultado.finales), '{"cuenta":6,"finales":[{"origen":"objetivo","numero":1,"id":13,"texto":"Aumentar la participación de mercado","sinDescripcion":false,"alineado":true},{"origen":"objetivo","numero":2,"id":14,"texto":"Mejorar la satisfacción de los clientes","sinDescripcion":false,"alineado":true},{"origen":"objetivo","numero":4,"id":16,"texto":"Fortalecer la liquidez de la institución","sinDescripcion":false,"alineado":false},{"origen":"adnMision","numero":1,"id":17,"texto":"Formación de calidad","sinDescripcion":false,"alineado":true},{"origen":"adnMision","numero":3,"id":19,"texto":"Innovación","sinDescripcion":false,"alineado":false},{"origen":"adnVision","numero":2,"id":21,"texto":"Excelencia académica","sinDescripcion":false,"alineado":true}],"sueltos":[3,5]}', '(f) finales');
  exactoPI(esperar, resultado.finales, FINALES_BASE_PE, '(f) finales coincide con FINALES_BASE_PE');
  exactoPI(esperar, JSON.stringify(resultado.estadoFinal), '{"estado":"conAvisos","finales":6,"sueltos":2}', '(g) estadoFinal');
  // (h) Casos integrados, con avisos reales del Validador.
  const integrado = (mod) => { const pa = parteARicaPE(); mod(pa); return app6.evaluarPE(conParteAPE(pa)); };
  const limpia = (mod) => { const pa = app6.peVacio().parteA; mod(pa); return app6.evaluarPE(conParteAPE(pa)); };
  const avisoReal = (hoja, nivel, codigo, indice, campo) => ({ hoja, nivel, codigo, indice, participante: null, campo });
  const soloAvisosDe = (r, hojas) => HOJAS_ONCE_PE.every((hoja) => (hojas.includes(hoja) ? true : r.advertencias[hoja].length === 0));
  let r = integrado((pa) => { pa.identidad.fechaFundacion = '1998-02-30'; });
  exactoPI(esperar, letrasPE(r.etapas), 'DWDDDDDDDDW', '(h) 1: fechaFundacion inexistente');
  exactoPI(esperar, r.advertencias.informacion, [avisoReal('informacion', 'error', 'fechaNoExiste', null, 'fechaFundacion')], '(h) 1: el aviso de la hoja informacion');
  exactoPI(esperar, soloAvisosDe(r, ['informacion']), true, '(h) 1: las demás hojas, sin avisos');
  r = integrado((pa) => { pa.adnMision[1].respuesta = 'TAL VEZ'; });
  exactoPI(esperar, letrasPE(r.etapas), 'DDDDDDDDDWW', '(h) 2: respuesta TAL VEZ');
  exactoPI(esperar, r.advertencias.respuestas, [avisoReal('respuestas', 'advertencia', 'respuestaInvalida', 1, 'adnMision')], '(h) 2: el aviso de la hoja respuestas');
  exactoPI(esperar, r.estadoFinal, { estado: 'conAvisos', finales: 6, sueltos: 2 }, '(h) 2: estadoFinal');
  exactoPI(esperar, soloAvisosDe(r, ['respuestas']), true, '(h) 2: las demás hojas, sin avisos');
  r = integrado((pa) => { pa.efe.factores[0].peso = 0.1; });
  exactoPI(esperar, letrasPE(r.etapas), 'DDDDDDWDDDW', '(h) 3: peso del EFE distinto');
  exactoPI(esperar, r.advertencias.efe, [avisoReal('efe', 'advertencia', 'sumaPesosDistintaDe1', null, 'peso')], '(h) 3: el aviso de la hoja efe');
  exactoPI(esperar, soloAvisosDe(r, ['efe']), true, '(h) 3: las demás hojas, sin avisos');
  r = integrado((pa) => { pa.objetivosEstrategicos[1].texto = ''; });
  exactoPI(esperar, letrasPE(r.etapas), 'DDDDDDDWDDW', '(h) 4: un objetivo sin texto');
  exactoPI(esperar, r.advertencias.objetivosEstrategicos, [avisoReal('objetivosEstrategicos', 'advertencia', 'sinDescripcion', 1, 'texto')], '(h) 4: el aviso de objetivosEstrategicos');
  exactoPI(esperar, r.advertencias.finales, [avisoReal('finales', 'advertencia', 'sinDescripcion', 1, 'texto')], '(h) 4: el aviso de finales (A11 sigue con avisos por el estado final)');
  r = integrado((pa) => { pa.objetivosEstrategicos[1].texto = pa.objetivosEstrategicos[0].texto; });
  exactoPI(esperar, letrasPE(r.etapas), 'DDDDDDDWDDW', '(h) 5: texto repetido');
  exactoPI(esperar, r.advertencias.objetivosEstrategicos, [avisoReal('objetivosEstrategicos', 'advertencia', 'textoRepetido', 0, 'texto'), avisoReal('objetivosEstrategicos', 'advertencia', 'textoRepetido', 1, 'texto')], '(h) 5: dos avisos textoRepetido, de los índices 0 y 1');
  r = integrado((pa) => { pa.alineamientosGenerales = { 13: [1, 2], 14: [2], 16: [1], 17: [1], 19: [1], 21: [3, 4] }; });
  exactoPI(esperar, letrasPE(r.etapas), 'DDDDDDDDDDD', '(h) 6: todos los finales alineados con los generales');
  exactoPI(esperar, r.estadoFinal, { estado: 'listo', finales: 6, sueltos: 0 }, '(h) 6: estadoFinal listo');
  r = integrado((pa) => { pa.alineamientos = {}; });
  exactoPI(esperar, letrasPE(r.etapas), 'DDDDDDDDDDW', '(h) 7: alineamientos vacíos, A10 sigue con datos por las respuestas');
  exactoPI(esperar, r.estadoFinal, { estado: 'conAvisos', finales: 3, sueltos: 1 }, '(h) 7: estadoFinal');
  r = limpia(() => {});
  exactoPI(esperar, letrasPE(r.etapas), TODO_V_PE, '(h) 8: la limpia sin cambios');
  r = limpia((pa) => { pa.objetivosGenerales = [{ id: 1, texto: '' }]; });
  exactoPI(esperar, [letrasPE(r.etapas), soloAvisosDe(r, [])], [TODO_V_PE, true], '(h) 9: un objetivo general vacío no avisa (A1 nunca tiene avisos)');
  [['mision', (pa) => { pa.mision.criterios = [renglonPE()]; }, 'VVWVVVVVVVV'],
    ['vision', (pa) => { pa.vision.criterios = [renglonPE()]; }, 'VVVWVVVVVVV'],
    ['efi', (pa) => { pa.efi.factores = [renglonPE()]; }, 'VVVVVWVVVVV'],
    ['efe', (pa) => { pa.efe.factores = [renglonPE()]; }, 'VVVVVVWVVVV']].forEach(([hoja, mod, letras]) => {
    r = limpia(mod);
    exactoPI(esperar, letrasPE(r.etapas), letras, '(h) 9: renglón vacío en ' + hoja);
    exactoPI(esperar, r.advertencias[hoja], [avisoReal(hoja, 'advertencia', 'sinDescripcion', 0, 'descripcion')], '(h) 9: el único aviso de ' + hoja);
    exactoPI(esperar, soloAvisosDe(r, [hoja]), true, '(h) 9: las demás hojas de ' + hoja + ', sin avisos');
  });
  r = limpia((pa) => { pa.valores.lista = [renglonValorPE()]; });
  exactoPI(esperar, letrasPE(r.etapas), 'VVVVWVVVVVV', '(h) 9: renglón vacío en valores');
  exactoPI(esperar, [r.advertencias.valores.length, r.advertencias.valores[0].hoja, r.advertencias.valores[0].codigo], [1, 'valores', 'sinDescripcion'], '(h) 9: el único aviso de valores');
  r = limpia((pa) => { pa.objetivosEstrategicos = [{ id: 1, texto: '' }]; });
  exactoPI(esperar, letrasPE(r.etapas), 'VVVVVVVWVVV', '(h) 9: objetivo estratégico vacío');
  exactoPI(esperar, r.advertencias.objetivosEstrategicos, [avisoReal('objetivosEstrategicos', 'advertencia', 'sinDescripcion', 0, 'texto')], '(h) 9: el aviso de objetivosEstrategicos');
  ['adnMision', 'adnVision'].forEach((hoja) => {
    r = limpia((pa) => { pa[hoja] = [{ id: 1, texto: '', respuesta: '' }]; });
    exactoPI(esperar, letrasPE(r.etapas), 'VVVVVVVVWVV', '(h) 9: ADN vacío en ' + hoja);
    exactoPI(esperar, [r.advertencias[hoja].length, r.advertencias[hoja][0].hoja, r.advertencias[hoja][0].codigo], [1, hoja, 'sinDescripcion'], '(h) 9: el aviso de ' + hoja);
  });
});

prueba('X.108', 'evaluarPE: pureza, tolerancia a estados dañados y no lectura de la variable global (CD67)', (esperar) => {
  const claves = ['etapas', 'advertencias', 'hojas', 'variables', 'flor', 'validacion', 'finales', 'estadoFinal'];
  // (a) Entrada congelada: no lanza, no cambia, y cada llamada da objetos nuevos.
  const rico = congelarPE(conParteAPE(parteARicaPE()));
  const antes = JSON.stringify(rico);
  let error = null;
  let r1 = null;
  try { r1 = app6.evaluarPE(rico); } catch (e) { error = e; }
  exactoPI(esperar, error === null ? null : error.message, null, '(a) con el estado congelado en profundidad no lanza');
  exactoPI(esperar, [JSON.stringify(rico) === antes, Object.isFrozen(rico), Object.isFrozen(rico.datos.PE.parteA)], [true, true, true], '(a) el estado recibido no cambia y sigue congelado');
  const r2 = app6.evaluarPE(rico);
  exactoPI(esperar, JSON.stringify(r1), JSON.stringify(r2), '(a) dos llamadas seguidas dan el mismo JSON');
  esperar(r1 !== r2 && r1.etapas !== r2.etapas && r1.advertencias !== r2.advertencias && r1.hojas !== r2.hojas && r1.flor !== r2.flor, '(a) el resultado, etapas, advertencias, hojas y flor son objetos distintos en cada llamada');
  esperar(r1.etapas.every((etapa, k) => etapa !== r2.etapas[k]), '(a) cada elemento de etapas es un objeto distinto en cada llamada');
  // (b) No lee la variable global estado.
  const esperado = JSON.stringify(app6.evaluarPE(conParteAPE(parteARicaPE())));
  const otro = app6.estadoVacio();
  otro.matrizActiva = 'MPC';
  app6.fijarEstado(otro);
  const globalAntes = JSON.stringify(app6.leerEstado());
  exactoPI(esperar, JSON.stringify(app6.evaluarPE(conParteAPE(parteARicaPE()))), esperado, '(b) con otro estado global, el resultado es el mismo');
  exactoPI(esperar, JSON.stringify(app6.leerEstado()), globalAntes, '(b) el estado global no cambia');
  app6.fijarEstado(null);
  const sinGlobal = JSON.stringify(app6.evaluarPE(undefined));
  app6.fijarEstado(conParteAPE(parteARicaPE()));
  exactoPI(esperar, JSON.stringify(app6.evaluarPE(undefined)), sinGlobal, '(b) con undefined no lee el estado global, aunque tenga una Parte A rica');
  app6.fijarEstado(null);
  // (c) Estados dañados: ninguno lanza y todos devuelven el objeto completo.
  const completo = (nombre, estado) => {
    let resultado = null;
    let falla = null;
    try { resultado = app6.evaluarPE(estado); } catch (e) { falla = e; }
    exactoPI(esperar, falla === null ? null : falla.message, null, nombre + ': no lanza');
    if (resultado !== null) exactoPI(esperar, [Object.keys(resultado), resultado.etapas.length, Object.keys(resultado.advertencias)], [claves, 11, HOJAS_ONCE_PE], nombre + ': las ocho claves, once etapas y once hojas de advertencias');
    return resultado;
  };
  [undefined, null, 0, 'x', [], {}, { datos: null }, { datos: [] }, { datos: { PE: null } }, { datos: { PE: { parteA: null } } }, { datos: { PE: { parteA: [] } } }, { datos: { PE: { parteA: 'x' } } }].forEach((estado) => {
    const r = completo('estado dañado ' + JSON.stringify(estado), estado);
    if (r !== null) exactoPI(esperar, [letrasPE(r.etapas), r.flor], [TODO_V_PE, []], 'estado dañado ' + JSON.stringify(estado) + ': once etapas vacías y flor vacía');
  });
  let r = completo('Parte A con todo de otro tipo', { datos: { PE: { parteA: { flor: null, mision: null, efi: 5, efe: [], objetivosEstrategicos: 'x', adnMision: {}, adnVision: null, alineamientos: [], objetivosGenerales: {}, identidad: 5, valores: [] } } } });
  if (r !== null) exactoPI(esperar, letrasPE(r.etapas), TODO_V_PE, 'Parte A con todo de otro tipo: todo vacío');
  r = completo('objetivos de todo tipo', { datos: { PE: { parteA: { objetivosEstrategicos: [null, 5, 'x', { id: 'a' }, { id: NaN }, { id: Infinity }, { id: 1, texto: 'a' }], flor: { 1: 'x', NaN: [1] } } } } });
  if (r !== null) {
    exactoPI(esperar, letrasPE(r.etapas), 'VVVVVVVWVVV', 'objetivos de todo tipo: A8 con avisos');
    exactoPI(esperar, [r.flor.length, JSON.stringify(r.flor.map((f) => f.objetivo)), r.flor.map((f) => f.cuentaMarcas)], [7, '[null,null,null,"a",null,null,1]', [0, 0, 0, 0, 0, 0, 0]], 'objetivos de todo tipo: siete elementos de flor, sin marcas');
  }
  // Los cruces del FLOR solo cuentan con un id que es un número finito, una llave propia del id en texto y una lista.
  const idFactor = parteARicaPE().efi.factores[0].id;
  const conFlorPE = (objetivos, flor) => { const e = conParteAPE(parteARicaPE()); e.datos.PE.parteA.objetivosEstrategicos = objetivos; e.datos.PE.parteA.flor = flor; return e; };
  r = completo('cruces: el control, con un id finito y una llave propia', conFlorPE([{ id: 5, texto: 'a' }], { 5: [idFactor] }));
  if (r !== null) exactoPI(esperar, r.flor.map((f) => f.cuentaMarcas), [1], 'cruces: el control cuenta una marca');
  r = completo('cruces: ids NaN e Infinity con llaves "NaN" e "Infinity"', conFlorPE([{ id: NaN, texto: 'a' }, { id: Infinity, texto: 'b' }], { NaN: [idFactor], Infinity: [idFactor] }));
  if (r !== null) exactoPI(esperar, r.flor.map((f) => f.cuentaMarcas), [0, 0], 'cruces: un id que no es finito no recibe cruces');
  r = completo('cruces: llave solo heredada', conFlorPE([{ id: 5, texto: 'a' }], Object.create({ 5: [idFactor] })));
  if (r !== null) exactoPI(esperar, r.flor.map((f) => f.cuentaMarcas), [0], 'cruces: una llave heredada no cuenta');
  const dispersa = [{ id: 1, texto: 'a' }];
  dispersa[2] = { id: 3, texto: 'c' };
  r = completo('lista de objetivos con un hueco', { datos: { PE: { parteA: { objetivosEstrategicos: dispersa } } } });
  if (r !== null) exactoPI(esperar, [r.flor.length, r.flor.map((f) => f.objetivo)], [3, [1, null, 3]], 'lista de objetivos con un hueco: un elemento por posición, y el hueco es un objetivo sin id (null)');
  r = completo('objetivos de todo tipo (identificadores exactos)', { datos: { PE: { parteA: { objetivosEstrategicos: [null, 5, 'x', { id: 'a' }, { id: NaN }, { id: Infinity }, { id: 1, texto: 'a' }] } } } });
  if (r !== null) exactoPI(esperar, r.flor.map((f, k) => Object.is(f.objetivo, [null, null, null, 'a', NaN, Infinity, 1][k])), [true, true, true, true, true, true, true], 'objetivos de todo tipo: el id ausente es null y los demás se pasan tal cual');
  r = completo('flor con llave __proto__ propia', JSON.parse('{"datos":{"PE":{"parteA":{"flor":{"__proto__":[1]}}}}}'));
  if (r !== null) exactoPI(esperar, letrasPE(r.etapas), 'VVVVVVVDVVV', 'flor con llave __proto__ propia: A8 con datos');
  const mala = conParteAPE(parteARicaPE());
  mala.datos.PE.parteA.mision.criterios[0].peso = true;
  esperar(app6.peValido(mala.datos.PE.parteA) === false, 'la Parte A con un peso true no es válida para peValido');
  completo('la rica con un peso true', mala);
  const sinBCG = conParteAPE(parteARicaPE());
  sinBCG.datos.BCG = null;
  exactoPI(esperar, JSON.stringify(app6.evaluarPE(sinBCG)), esperado, 'con datos.BCG en null el resultado es el mismo (no depende de los otros módulos)');
});

// Generador con semilla fija de Partes A válidas y dañadas, para X.109.
function generadorPE(semilla) {
  const r = mulberry32PE(semilla);
  const pick = (a) => a[Math.floor(r()*a.length)];
  const int = (n) => Math.floor(r()*n);
  const TEXTOS = ['', ' ', 'x', ' y ', 'Texto', '\t', '\n', ' \t\n\r ', 'a\tb', 'Línea\nsegunda', '', ''];
  const CAMPOS = [null, '', ' ', 0, '0', 0.25, 'abc', '0,5', 1, -1, 7, 2.5, 4, 3, '3', '', null];
  const RESP = ['SÍ', 'NO', '', 'sí', ' SÍ', 'TAL VEZ', 'si', '', ''];
  const setLlave = (t, k, v) => Object.defineProperty(t, k, { value: v, enumerable: true, writable: true, configurable: true });
  function parteAValida() {
    let sig = 1;
    const ids = [];
    const nuevoId = () => { const id = sig; sig += 1 + int(3); return id; };
    const lista = (campos, valores) => {
      const l = [];
      const n = r() < 0.3 ? 0 : int(6);
      for (let i = 0; i < n; i++) {
        const e = { id: nuevoId() };
        campos.forEach((c) => { e[c] = c === 'respuesta' ? pick(RESP) : pick(TEXTOS); });
        valores.forEach((c) => { e[c] = pick(CAMPOS); });
        l.push(e); ids.push(e.id);
      }
      return l;
    };
    const votos = (n) => { const v = []; const p = int(4); for (let i = 0; i < p; i++) { const fila = []; for (let j = 0; j < n; j++) fila.push(pick(CAMPOS)); v.push(fila); } return v; };
    const umbrales = () => ({ rojo: pick(CAMPOS), amarillo: pick(CAMPOS), verde: pick(CAMPOS) });
    const hojaConCriterios = (lista0) => ({ criterios: lista0, umbrales: umbrales(), votos: votos(lista0.length) });
    const mc = lista(['descripcion'], ['peso', 'clasificacion']);
    const mision = Object.assign({ texto: pick(TEXTOS) }, hojaConCriterios(mc));
    const vc = lista(['descripcion'], ['peso', 'clasificacion']);
    const vision = Object.assign({ texto: pick(TEXTOS) }, hojaConCriterios(vc));
    const vl = lista(['nombre', 'descripcion'], ['calificacion']);
    const fi = lista(['descripcion'], ['peso', 'clasificacion']);
    const fe = lista(['descripcion'], ['peso', 'clasificacion']);
    const objetivosGenerales = lista(['texto'], []);
    const objetivosEstrategicos = lista(['texto'], []);
    const adnMision = lista(['texto', 'respuesta'], []);
    const adnVision = lista(['texto', 'respuesta'], []);
    const tabla = () => {
      const t = {};
      const n = int(5);
      for (let i = 0; i < n; i++) {
        const llave = r() < 0.15 ? '__proto__' : String(r() < 0.6 && ids.length ? pick(ids) : int(60));
        const l = [];
        const cantidad = int(4);
        for (let j = 0; j < cantidad; j++) l.push(r() < 0.7 && ids.length ? pick(ids) : int(60));
        setLlave(t, llave, l);
      }
      return t;
    };
    const identidad = { etiquetas: { institucion: pick(TEXTOS), cargo1: pick(TEXTOS), cargo2: pick(TEXTOS), cargo3: pick(TEXTOS) } };
    ['institucion', 'siglas', 'fechaFundacion', 'cargo1', 'cargo2', 'cargo3', 'direccion', 'telefono', 'web', 'email', 'lema'].forEach((c) => { identidad[c] = r() < 0.6 ? '' : pick(TEXTOS); });
    const parteA = {
      siguienteId: sig + int(3), etapaActiva: r() < 0.15 ? pick([0, 12, 2.5, '3', null]) : 1 + int(11), objetivosGenerales, identidad, mision, vision,
      valores: { lista: vl, votos: votos(vl.length) }, efi: { factores: fi, umbrales: umbrales(), votos: votos(fi.length) }, efe: { factores: fe, umbrales: umbrales(), votos: votos(fe.length) },
      objetivosEstrategicos, flor: tabla(), adnMision, adnVision, alineamientos: tabla(), alineamientosGenerales: tabla()
    };
    if (r() < 0.05) delete parteA.etapaActiva;
    return parteA;
  }
  const RUTAS = [['mision'], ['vision'], ['valores'], ['efi'], ['efe'], ['mision', 'texto'], ['mision', 'criterios'], ['mision', 'criterios', '0'], ['mision', 'criterios', '0', 'peso'], ['mision', 'votos'], ['mision', 'votos', '0'], ['mision', 'umbrales'],
    ['vision', 'criterios'], ['vision', 'votos'], ['valores', 'lista'], ['valores', 'lista', '0'], ['valores', 'votos'], ['efi', 'factores'], ['efi', 'factores', '0'], ['efi', 'votos'], ['efe', 'factores'], ['efe', 'votos'],
    ['objetivosGenerales'], ['objetivosGenerales', '0'], ['objetivosEstrategicos'], ['objetivosEstrategicos', '0'], ['objetivosEstrategicos', '1', 'id'], ['adnMision'], ['adnMision', '0'], ['adnMision', '0', 'respuesta'], ['adnVision'],
    ['flor'], ['alineamientos'], ['alineamientosGenerales'], ['identidad'], ['identidad', 'siglas'], ['siguienteId']];
  function destino(raiz, ruta) {
    let o = raiz;
    for (let i = 0; i < ruta.length - 1; i++) { if (o === null || typeof o !== 'object') return null; o = o[ruta[i]]; }
    return o !== null && typeof o === 'object' ? { padre: o, clave: ruta[ruta.length - 1] } : null;
  }
  function danar(parteA) {
    const p = JSON.parse(JSON.stringify(parteA));
    const veces = 1 + int(3);
    for (let d = 0; d < veces; d++) {
      const familia = int(4);
      if (familia === 0) { const t = destino(p, pick(RUTAS)); if (t) t.padre[t.clave] = pick([null, 5, 'x', [], {}, true, NaN, [null], { id: 'a' }]); }
      else if (familia === 1) { const t = destino(p, pick(RUTAS)); if (t) delete t.padre[t.clave]; }
      else if (familia === 2) {
        const hoja = pick(['mision', 'vision', 'valores', 'efi', 'efe']);
        if (esObjPE(p[hoja]) && Array.isArray(p[hoja].votos)) { const fila = []; const largo = pick([0, 1, 7]); for (let i = 0; i < largo; i++) fila.push(pick(CAMPOS)); p[hoja].votos.push(fila); }
      } else {
        const tabla = pick(['flor', 'alineamientos', 'alineamientosGenerales']);
        if (esObjPE(p[tabla])) setLlave(p[tabla], pick(['13', '1', '__proto__', 'x']), pick(['a', 5, { 0: 1 }, [1, 'z'], null, [null], ['3']]));
      }
    }
    return p;
  }
  const FINALES = [FINAL_PE.sinFinales, FINAL_PE.listo, FINAL_PE.conAvisos, { estado: 'otro' }, undefined, null, {}, 5, 'x', []];
  function advertenciasAlAzar() {
    const a = {};
    HOJAS_ONCE_PE.forEach((h) => {
      const q = r();
      if (q < 0.1) return;
      if (q < 0.2) { a[h] = pick(['x', 5, {}, null, true, { length: 3 }]); return; }
      const n = r() < 0.6 ? 0 : 1 + int(3);
      const l = [];
      for (let i = 0; i < n; i++) l.push(pick([{ hoja: h, nivel: 'advertencia' }, { nivel: 'error' }, 5, null, 'x', {}]));
      a[h] = l;
    });
    return r() < 0.05 ? Object.create(a) : a;
  }
  return { r, pick, int, parteAValida, danar, FINALES, advertenciasAlAzar };
}
const envolverPE = (parteA) => ({ version: 1, matrizActiva: 'PE', datos: { PE: { parteA }, PI: { x: 1 } } });

prueba('X.109', 'estadoEtapasPE y evaluarPE: contraste con una referencia independiente y escaneo del código (CD67 y CD68)', (esperar) => {
  const g = generadorPE(20261014);
  // (a) estadoEtapasPE contra su referencia: 4000 combinaciones.
  let diferencias = 0;
  let modificadas = 0;
  const cuentaLetras = { V: 0, D: 0, W: 0 };
  for (let i = 0; i < 4000; i++) {
    let parteA = g.r() < 0.1 ? g.pick([undefined, null, 5, 'x', [], {}]) : g.parteAValida();
    if (g.r() < 0.15 && parteA !== null && typeof parteA === 'object') parteA = g.danar(parteA);
    const advertencias = g.r() < 0.1 ? g.pick([undefined, null, 5, 'x', []]) : g.advertenciasAlAzar();
    const estadoFinal = g.pick(g.FINALES);
    const antes = JSON.stringify([parteA, advertencias, estadoFinal]);
    const real = app6.estadoEtapasPE(parteA, advertencias, estadoFinal);
    if (JSON.stringify(real) !== JSON.stringify(estadoEtapasReferenciaPE(parteA, advertencias, estadoFinal))) diferencias++;
    if (JSON.stringify([parteA, advertencias, estadoFinal]) !== antes) modificadas++;
    letrasPE(real).split('').forEach((letra) => { cuentaLetras[letra]++; });
  }
  exactoPI(esperar, [diferencias, modificadas], [0, 0], '(a) 4000 combinaciones de estadoEtapasPE: diferencias con la referencia y entradas modificadas');
  exactoPI(esperar, [cuentaLetras.V > 4000, cuentaLetras.D > 4000, cuentaLetras.W > 4000], [true, true, true], '(a) el generador produce los tres estados en cantidad');
  // (a) evaluarPE contra su referencia: 4000 estados válidos y 1500 dañados.
  let difValidos = 0;
  let difDanados = 0;
  let cambiados = 0;
  let validosReales = 0;
  for (let i = 0; i < 5500; i++) {
    const danado = i >= 4000;
    const estado = danado ? (g.r() < 0.1 ? g.pick([undefined, null, 5, 'x', [], {}, { datos: null }, { datos: { PE: null } }, { datos: { PE: { parteA: 'x' } } }]) : envolverPE(g.danar(g.parteAValida()))) : envolverPE(g.parteAValida());
    const antes = JSON.stringify(estado);
    const real = app6.evaluarPE(estado);
    const igual = JSON.stringify(real) === JSON.stringify(evaluarReferenciaPE(estado));
    if (!igual) { if (danado) difDanados++; else difValidos++; }
    if (JSON.stringify(estado) !== antes) cambiados++;
    if (!danado && app6.peValido(estado.datos.PE.parteA)) validosReales++;
  }
  exactoPI(esperar, [difValidos, difDanados, cambiados], [0, 0, 0], '(a) 4000 estados válidos y 1500 dañados: diferencias con la referencia y estados modificados');
  exactoPI(esperar, validosReales, 4000, '(a) los 4000 estados válidos lo son de verdad para peValido');
  // (b) Escaneo del bloque puro.
  const marcaPuro = '    // PE: recorrido de las once etapas, estado de cada etapa y evaluarPE (Construction II, sexto bloque; CD66 a CD70).';
  const marcaVista = '    // PE: el recorrido y el formulario de la Vista (Construction II, sexto bloque; CD69, CD71 y CD73).';
  const marcaQuitar = '    // PE: quitarElemento (Construction II, quinto bloque';
  const iPuro = html.indexOf(marcaPuro);
  const iVista = html.indexOf(marcaVista);
  const iQuitar = html.indexOf(marcaQuitar);
  exactoPI(esperar, [iPuro > 0, iVista > iPuro, iQuitar > iVista], [true, true, true], '(b) se encontraron los tres marcadores, en orden');
  const sinComentariosPE = (texto) => texto.split('\n').filter((linea) => !/^\s*\/\//.test(linea)).join('\n');
  const puro = sinComentariosPE(html.slice(iPuro, iVista));
  ['document', 'localStorage', 'Persistencia', 'Vista', 'MotorGraficos', 'Math.random', 'Date', 'toLocale', 'this', '.sort(', '.reverse(', '.splice(', '.forEach(', '.map(', '.filter(', '.some(', '.every(', '.reduce('].forEach((prohibido) => {
    exactoPI(esperar, puro.includes(prohibido), false, '(b) el bloque puro no usa ' + prohibido);
  });
  exactoPI(esperar, /for\s*\([^)]*\sof\s/.test(puro), false, '(b) el bloque puro no usa for con of');
  exactoPI(esperar, puro.includes('Object.prototype.hasOwnProperty.call'), true, '(b) el bloque puro usa hasOwnProperty.call');
  ['Validador.listarAdvertencias(', 'MotorCalculo.calcularEvaluacion(', 'MotorCalculo.calcularVariables(', 'MotorCalculo.calcularFLOR(', 'MotorCalculo.calcularValidacion(', 'MotorCalculo.calcularFinales(', 'MotorCalculo.calcularEstadoFinal('].forEach((llamada) => {
    exactoPI(esperar, puro.includes(llamada), true, '(b) el bloque puro contiene ' + llamada);
  });
  // Solo evaluarPE llama a los componentes: fuera de su cuerpo no aparecen.
  const inicioEvaluar = puro.indexOf('function evaluarPE(');
  const finEvaluar = puro.indexOf('function etapaActivaPE(');
  const sinEvaluar = puro.slice(0, inicioEvaluar) + puro.slice(finEvaluar);
  exactoPI(esperar, [inicioEvaluar > 0, finEvaluar > inicioEvaluar, sinEvaluar.includes('Validador'), sinEvaluar.includes('MotorCalculo')], [true, true, false, false], '(b) solo evaluarPE nombra a Validador y a MotorCalculo');
  // (c) Escaneo del bloque de la Vista.
  const bloqueVista = sinComentariosPE(html.slice(iVista, iQuitar));
  ['localStorage', 'Persistencia', 'Math.random', 'Date', 'toLocale', 'Validador', 'MotorCalculo', 'this'].forEach((prohibido) => {
    exactoPI(esperar, bloqueVista.includes(prohibido), false, '(c) el bloque de la Vista no usa ' + prohibido);
  });
  exactoPI(esperar, bloqueVista.includes("el('"), true, '(c) el bloque de la Vista usa el ayudante el');
  exactoPI(esperar, bloqueVista.includes('evaluarPE('), true, '(c) el bloque de la Vista usa evaluarPE');
});

prueba('X.110', 'etapaActivaPE y elegirEtapaPE: la etapa activa, un estado nuevo y todo lo demás compartido (CD70)', (esperar) => {
  // (a) etapaActivaPE.
  const conEtapa = (valor) => conParteAPE(modificarPE((pa) => { pa.etapaActiva = valor; }));
  exactoPI(esperar, app6.etapaActivaPE(conParteAPE(parteARicaPE())), 11, '(a) la rica tiene la etapa 11');
  exactoPI(esperar, app6.etapaActivaPE(app6.estadoVacio()), 1, '(a) el estado limpio tiene la etapa 1');
  [1, 5, 11].forEach((n) => exactoPI(esperar, app6.etapaActivaPE(conEtapa(n)), n, '(a) la etapa guardada ' + n));
  [0, 12, -1, 2.5, '3', null, true, []].forEach((valor) => exactoPI(esperar, app6.etapaActivaPE(conEtapa(valor)), 1, '(a) la etapa guardada ' + JSON.stringify(valor) + ' da 1'));
  const sinClave = conParteAPE(modificarPE((pa) => { delete pa.etapaActiva; }));
  exactoPI(esperar, app6.etapaActivaPE(sinClave), 1, '(a) sin la clave da 1');
  [undefined, null, 0, 'x', [], {}, { datos: { PE: { parteA: 'x' } } }, { datos: [] }].forEach((estado) => exactoPI(esperar, app6.etapaActivaPE(estado), 1, '(a) el estado ' + JSON.stringify(estado) + ' da 1'));
  // (b) elegirEtapaPE con cada número de 1 a 11.
  for (let n = 1; n <= 11; n++) {
    const estado = congelarPE(conParteAPE(parteARicaPE()));
    const antes = JSON.stringify(estado);
    let resultado = null;
    let error = null;
    try { resultado = app6.elegirEtapaPE(estado, n); } catch (e) { error = e; }
    exactoPI(esperar, error === null ? null : error.message, null, '(b) elegir ' + n + ' no lanza');
    if (resultado === null) continue;
    esperar(resultado !== estado && resultado.datos !== estado.datos && resultado.datos.PE !== estado.datos.PE && resultado.datos.PE.parteA !== estado.datos.PE.parteA, '(b) elegir ' + n + ': la raíz, datos, datos.PE y la Parte A son objetos nuevos');
    const esperado = JSON.parse(antes);
    esperado.datos.PE.parteA.etapaActiva = n;
    exactoPI(esperar, JSON.stringify(resultado), JSON.stringify(esperado), '(b) elegir ' + n + ': igual al recibido salvo la etapa activa');
    exactoPI(esperar, Object.keys(estado.datos).filter((k) => k !== 'PE').every((k) => resultado.datos[k] === estado.datos[k]), true, '(b) elegir ' + n + ': los otros módulos de datos se comparten por referencia');
    exactoPI(esperar, Object.keys(estado.datos.PE.parteA).filter((k) => k !== 'etapaActiva').every((k) => resultado.datos.PE.parteA[k] === estado.datos.PE.parteA[k]), true, '(b) elegir ' + n + ': las demás claves de la Parte A se comparten por referencia');
    exactoPI(esperar, Object.keys(resultado.datos.PE.parteA), Object.keys(estado.datos.PE.parteA), '(b) elegir ' + n + ': las claves de la Parte A siguen en el mismo orden');
    exactoPI(esperar, [JSON.stringify(estado) === antes, Object.isFrozen(estado), Object.isFrozen(estado.datos.PE.parteA)], [true, true, true], '(b) elegir ' + n + ': el estado recibido no cambia y sigue congelado');
    exactoPI(esperar, app6.etapaActivaPE(resultado), n, '(b) elegir ' + n + ': etapaActivaPE del resultado');
  }
  const rico = conParteAPE(parteARicaPE());
  const mismo = app6.elegirEtapaPE(rico, 11);
  esperar(mismo !== rico && JSON.stringify(mismo) === JSON.stringify(rico), '(b) elegir la etapa que ya está activa da un objeto nuevo con el mismo JSON');
  const conB = conParteAPE(parteARicaPE());
  conB.datos.PE.parteB = { nota: 'b' };
  const trasB = app6.elegirEtapaPE(conB, 2);
  esperar(trasB.datos.PE.parteB === conB.datos.PE.parteB && JSON.stringify(trasB.datos.PE.parteB) === '{"nota":"b"}', '(b) una parteB agregada se conserva y es el mismo objeto');
  exactoPI(esperar, Object.keys(trasB.datos.PE), ['parteA', 'parteB'], '(b) las claves de datos.PE siguen en su orden');
  // (c) Un número inválido devuelve el mismo objeto.
  [0, 12, -1, 1.5, 2.5, NaN, Infinity, -Infinity, '3', '', null, undefined, true, [], {}, 9007199254740992, 1e21].forEach((n) => {
    const estado = conParteAPE(parteARicaPE());
    let resultado = null;
    let error = null;
    try { resultado = app6.elegirEtapaPE(estado, n); } catch (e) { error = e; }
    exactoPI(esperar, [error === null ? null : error.message, resultado === estado], [null, true], '(c) el número ' + String(n) + ' devuelve el mismo objeto');
  });
  const tres = app6.elegirEtapaPE(conParteAPE(parteARicaPE()), 3.0);
  exactoPI(esperar, app6.etapaActivaPE(tres), 3, '(c) 3.0 es el entero 3 y es válido');
  // (d) Un estado inválido devuelve el mismo valor.
  const parteAMala = conParteAPE(parteARicaPE());
  parteAMala.datos.PE.parteA.mision.criterios[0].peso = true;
  [undefined, null, 5, 'x', [], true, {}, { datos: null }, { datos: {} }, { datos: { PE: null } }, { datos: { PE: {} } }, { datos: { PE: { parteA: {} } } }, parteAMala].forEach((estado, k) => {
    let resultado = 'sin llamar';
    let error = null;
    try { resultado = app6.elegirEtapaPE(estado, 4); } catch (e) { error = e; }
    exactoPI(esperar, [error === null ? null : error.message, resultado === estado], [null, true], '(d) el estado inválido número ' + k + ' devuelve el mismo valor');
  });
  // (e) No lee la variable global estado.
  const otro = app6.estadoVacio();
  otro.matrizActiva = 'MPC';
  app6.fijarEstado(otro);
  const globalAntes = JSON.stringify(app6.leerEstado());
  const elegido = app6.elegirEtapaPE(conParteAPE(parteARicaPE()), 6);
  exactoPI(esperar, [app6.etapaActivaPE(elegido), JSON.stringify(app6.leerEstado()) === globalAntes, app6.leerEstado() === otro], [6, true, true], '(e) con otro estado global el resultado es el de su argumento y el global no cambia');
  exactoPI(esperar, app6.elegirEtapaPE(undefined, 6), undefined, '(e) con un argumento undefined no usa el estado global');
  app6.fijarEstado(null);
  // (f) No guarda.
  const almacen = crearAlmacenPE();
  const conAlmacen = cargarAppEtapasPE({ localStorage: almacen });
  const estadoAlmacen = conAlmacen.estadoVacio();
  conAlmacen.elegirEtapaPE(estadoAlmacen, 5);
  exactoPI(esperar, Object.keys(almacen.datos), [], '(f) elegirEtapaPE no escribe en el almacenamiento');
  exactoPI(esperar, almacen.getItem('mtx.estado'), null, '(f) el almacén sigue sin la clave mtx.estado');
});

prueba('X.111', 'modeloRecorridoPE, recorridoPE y sincronizarRecorridoPE con un DOM simulado (CD69)', (esperar) => {
  const app = cargarAppEtapasPE();
  app.contexto.document = documentoDOMPE();
  // (a) El modelo con todo vacío y la etapa 1 activa.
  const MODELO_JSON = '[{"grupo":"Identidad","etapas":[{"numero":1,"sigla":"A1","nombre":"Objetivos Generales","estado":"vacia","textoEstado":"Vacía","actual":true},{"numero":2,"sigla":"A2","nombre":"Información General","estado":"vacia","textoEstado":"Vacía","actual":false}]},{"grupo":"Misión, Visión y Valores","etapas":[{"numero":3,"sigla":"A3","nombre":"Misión","estado":"vacia","textoEstado":"Vacía","actual":false},{"numero":4,"sigla":"A4","nombre":"Visión","estado":"vacia","textoEstado":"Vacía","actual":false},{"numero":5,"sigla":"A5","nombre":"Valores","estado":"vacia","textoEstado":"Vacía","actual":false}]},{"grupo":"Diagnóstico","etapas":[{"numero":6,"sigla":"A6","nombre":"EFI","estado":"vacia","textoEstado":"Vacía","actual":false},{"numero":7,"sigla":"A7","nombre":"EFE","estado":"vacia","textoEstado":"Vacía","actual":false}]},{"grupo":"Objetivos","etapas":[{"numero":8,"sigla":"A8","nombre":"Objetivos Estratégicos","estado":"vacia","textoEstado":"Vacía","actual":false},{"numero":9,"sigla":"A9","nombre":"ADN de Misión y Visión","estado":"vacia","textoEstado":"Vacía","actual":false},{"numero":10,"sigla":"A10","nombre":"Validación y Alineamiento","estado":"vacia","textoEstado":"Vacía","actual":false},{"numero":11,"sigla":"A11","nombre":"Objetivos Finales","estado":"vacia","textoEstado":"Vacía","actual":false}]}]';
  exactoPI(esperar, JSON.stringify(app.modeloRecorridoPE(etapasDeLetrasPE(TODO_V_PE), 1)), MODELO_JSON, '(a) el modelo con todo vacío y la etapa 1 activa');
  // (b) Estados y etapa activa.
  const MEZCLA = [['A1', 'vacia', 'Vacía'], ['A2', 'conDatos', 'Con datos'], ['A3', 'conAvisos', 'Con avisos'], ['A4', 'vacia', 'Vacía'], ['A5', 'conDatos', 'Con datos'], ['A6', 'conAvisos', 'Con avisos'], ['A7', 'vacia', 'Vacía'], ['A8', 'conDatos', 'Con datos'], ['A9', 'conAvisos', 'Con avisos'], ['A10', 'vacia', 'Vacía'], ['A11', 'conDatos', 'Con datos']];
  const planas = (modelo) => [].concat(...modelo.map((grupo) => grupo.etapas));
  const modelo4 = planas(app.modeloRecorridoPE(etapasDeLetrasPE('VDWVDWVDWVD'), 4));
  exactoPI(esperar, modelo4.map((e) => [e.sigla, e.estado, e.textoEstado]), MEZCLA, '(b) el estado y su texto de cada etapa, en orden');
  exactoPI(esperar, modelo4.map((e) => e.actual), [false, false, false, true, false, false, false, false, false, false, false], '(b) solo la A4 es actual');
  exactoPI(esperar, planas(app.modeloRecorridoPE(etapasDeLetrasPE('VDWVDWVDWVD'), 11)).map((e) => e.actual), [false, false, false, false, false, false, false, false, false, false, true], '(b) con etapaActiva 11 solo la A11');
  [0, 12, 2.5, '3', null, undefined, true, []].forEach((activa) => {
    exactoPI(esperar, planas(app.modeloRecorridoPE(etapasDeLetrasPE('VDWVDWVDWVD'), activa)).every((e) => e.actual === false), true, '(b) con etapaActiva ' + JSON.stringify(activa) + ' ninguna es actual');
  });
  exactoPI(esperar, planas(app.modeloRecorridoPE(etapasDeLetrasPE('VDWVDWVDWVD'), 3)).map((e) => e.actual), [false, false, true, false, false, false, false, false, false, false, false], '(b) con etapaActiva 3 solo la A3');
  // (c) Tolerancia del modelo.
  const todasVacias = (modelo) => planas(modelo).length === 11 && planas(modelo).every((e) => e.estado === 'vacia' && e.textoEstado === 'Vacía');
  [undefined, null, 'x', 5, {}, [], [null, 5, 'x']].forEach((etapas) => {
    let modelo = null;
    let error = null;
    try { modelo = app.modeloRecorridoPE(etapas, 1); } catch (e) { error = e; }
    exactoPI(esperar, [error === null ? null : error.message, modelo !== null && todasVacias(modelo)], [null, true], '(c) con etapas ' + JSON.stringify(etapas) + ' todas salen vacías');
  });
  ['xx', 'constructor', '__proto__', 'toString', 5, null, undefined].forEach((estado) => {
    const etapas = etapasDeLetrasPE(TODO_V_PE).map((e) => Object.assign({}, e, { estado }));
    let modelo = null;
    let error = null;
    try { modelo = app.modeloRecorridoPE(etapas, 1); } catch (e) { error = e; }
    exactoPI(esperar, [error === null ? null : error.message, modelo !== null && todasVacias(modelo)], [null, true], '(c) con el estado ' + String(estado) + ' todas salen vacías');
  });
  const congeladas = congelarPE(etapasDeLetrasPE('VDWVDWVDWVD'));
  const antesModelo = JSON.stringify(congeladas);
  const m1 = app.modeloRecorridoPE(congeladas, 4);
  const m2 = app.modeloRecorridoPE(congeladas, 4);
  exactoPI(esperar, [JSON.stringify(congeladas) === antesModelo, m1 !== m2, m1[0] !== m2[0], m1[0].etapas !== m2[0].etapas, m1[0].etapas[0] !== m2[0].etapas[0]], [true, true, true, true, true], '(c) no modifica sus entradas congeladas y devuelve objetos nuevos en cada llamada');
  // (d) El árbol del recorrido.
  const raiz = app.recorridoPE(etapasDeLetrasPE('VDWVDWVDWVD'), 4);
  const arbol = arbolPE(raiz);
  exactoPI(esperar, [arbol.etiqueta, arbol.className, JSON.stringify(arbol.atributos)], ['div', 'recorrido-pe', '{"role":"group","aria-label":"Etapas de la Parte A"}'], '(d) la raíz');
  exactoPI(esperar, arbol.hijos.map((h) => [h.etiqueta, h.className, JSON.stringify(h.atributos), h.hijos.length - 1]), [['div', 'grupo-pe', '{"data-grupo":"Identidad"}', 2], ['div', 'grupo-pe', '{"data-grupo":"Misión, Visión y Valores"}', 3], ['div', 'grupo-pe', '{"data-grupo":"Diagnóstico"}', 2], ['div', 'grupo-pe', '{"data-grupo":"Objetivos"}', 4]], '(d) cuatro grupos con 2, 3, 2 y 4 botones');
  exactoPI(esperar, arbol.hijos.map((h) => [h.hijos[0].etiqueta, h.hijos[0].textContent, h.hijos[0].hijos.length]), [['h3', 'Identidad', 0], ['h3', 'Misión, Visión y Valores', 0], ['h3', 'Diagnóstico', 0], ['h3', 'Objetivos', 0]], '(d) el primer hijo de cada grupo es un h3 con el nombre del grupo');
  const botones = [].concat(...arbol.hijos.map((h) => h.hijos.slice(1)));
  exactoPI(esperar, botones.length, 11, '(d) once botones');
  const ESTADOS_ATRIBUTO = ['vacia', 'conDatos', 'conAvisos', 'vacia', 'conDatos', 'conAvisos', 'vacia', 'conDatos', 'conAvisos', 'vacia', 'conDatos'];
  botones.forEach((boton, k) => {
    const actual = k === 3 ? 'true' : 'false';
    exactoPI(esperar, [boton.etiqueta, boton.className, JSON.stringify(boton.atributos)], ['button', 'etapa-pe', '{"type":"button","data-accion":"etapaPE","data-etapa":"' + (k + 1) + '","data-estado":"' + ESTADOS_ATRIBUTO[k] + '","aria-current":"' + actual + '"}'], '(d) el botón de A' + (k + 1));
    exactoPI(esperar, boton.hijos.map((s) => [s.etiqueta, s.className, s.textContent, s.hijos.length]), [['span', 'etapa-sigla', MEZCLA[k][0], 0], ['span', 'etapa-nombre', NOMBRES_ETAPAS_PE[k], 0], ['span', 'etapa-estado', MEZCLA[k][2], 0]], '(d) los tres span del botón de A' + (k + 1));
  });
  exactoPI(esperar, JSON.stringify(botones[3].atributos), '{"type":"button","data-accion":"etapaPE","data-etapa":"4","data-estado":"vacia","aria-current":"true"}', '(d) el botón de A4, por ejemplo');
  const todosLosNodos = aplanarPE(arbol);
  exactoPI(esperar, todosLosNodos.some((n) => Object.prototype.hasOwnProperty.call(n.atributos, 'disabled')), false, '(d) ningún nodo tiene el atributo disabled');
  exactoPI(esperar, botones.filter((b) => b.atributos['aria-current'] === 'true').length, 1, '(d) exactamente un botón tiene aria-current "true"');
  exactoPI(esperar, aplanarPE(arbolPE(app.recorridoPE(etapasDeLetrasPE('VDWVDWVDWVD'), 0))).filter((n) => n.atributos['aria-current'] === 'true').length, 0, '(d) con etapaActiva 0 ninguno');
  // (e) La sincronización en el lugar.
  const nodosDe = (r) => ({ botones: r.querySelectorAll('[data-etapa]'), grupos: r.hijos.slice(), h3: r.hijos.map((h) => h.hijos[0]), spans: [].concat(...r.querySelectorAll('[data-etapa]').map((b) => b.hijos)) });
  const raizE = app.recorridoPE(etapasDeLetrasPE(TODO_V_PE), 1);
  const primero = JSON.stringify(arbolPE(raizE));
  const refs = nodosDe(raizE);
  exactoPI(esperar, [refs.botones.length, refs.grupos.length, refs.h3.length, refs.spans.length], [11, 4, 4, 33], '(e) las referencias: once botones, cuatro grupos, cuatro h3 y treinta y tres span');
  const textosFijos = JSON.stringify([refs.h3.map((n) => n.textContent), refs.spans.filter((s) => s.className !== 'etapa-estado').map((s) => s.textContent)]);
  const devuelto = app.sincronizarRecorridoPE(raizE, etapasDeLetrasPE('VDWVDWVDWVD'), 4);
  exactoPI(esperar, devuelto === undefined, true, '(e) devuelve undefined');
  const trasSync = nodosDe(raizE);
  exactoPI(esperar, [trasSync.botones.every((n, k) => n === refs.botones[k]), trasSync.grupos.every((n, k) => n === refs.grupos[k]), trasSync.h3.every((n, k) => n === refs.h3[k]), trasSync.spans.every((n, k) => n === refs.spans[k])], [true, true, true, true], '(e) los botones, grupos, h3 y span siguen siendo los mismos objetos');
  exactoPI(esperar, JSON.stringify(arbolPE(raizE)), JSON.stringify(arbolPE(app.recorridoPE(etapasDeLetrasPE('VDWVDWVDWVD'), 4))), '(e) tras sincronizar el árbol es igual al de un recorrido nuevo');
  exactoPI(esperar, JSON.stringify([trasSync.h3.map((n) => n.textContent), trasSync.spans.filter((s) => s.className !== 'etapa-estado').map((s) => s.textContent)]), textosFijos, '(e) los h3, las siglas y los nombres no cambiaron');
  app.sincronizarRecorridoPE(raizE, etapasDeLetrasPE(TODO_V_PE), 1);
  exactoPI(esperar, JSON.stringify(arbolPE(raizE)), primero, '(e) otra sincronización de vuelta deja el árbol igual al primero');
  // (f) Tolerancia de la sincronización.
  [null, undefined, 5, 'x', {}, { querySelectorAll: 5 }, { querySelectorAll: () => [] }, { querySelectorAll: () => null }, { querySelectorAll: () => undefined }].forEach((raizRara) => {
    let devuelto2 = 'sin llamar';
    let error = null;
    try { devuelto2 = app.sincronizarRecorridoPE(raizRara, etapasDeLetrasPE('VDWVDWVDWVD'), 4); } catch (e) { error = e; }
    exactoPI(esperar, [error === null ? null : error.message, devuelto2 === undefined], [null, true], '(f) la raíz ' + (raizRara === undefined ? 'undefined' : JSON.stringify(raizRara)) + ' no lanza y devuelve undefined');
  });
  let selectorPedido = null;
  app.sincronizarRecorridoPE({ querySelectorAll: (selector) => { selectorPedido = selector; return []; } }, etapasDeLetrasPE(TODO_V_PE), 1);
  exactoPI(esperar, selectorPedido, '[data-etapa]', '(f) pide los botones con el selector [data-etapa]');
  const nodosConEtapa = (cantidad) => { const l = []; for (let i = 0; i < cantidad; i++) { const n = nodoDOMPE('button'); n.setAttribute('data-etapa', String(i + 1)); l.push(n); } return l; };
  const trece = nodosConEtapa(13);
  app.sincronizarRecorridoPE({ querySelectorAll: () => trece }, etapasDeLetrasPE('DDDDDDDDDDD'), 2);
  exactoPI(esperar, trece.map((n) => n.getAttribute('data-estado')), ['conDatos', 'conDatos', 'conDatos', 'conDatos', 'conDatos', 'conDatos', 'conDatos', 'conDatos', 'conDatos', 'conDatos', 'conDatos', null, null], '(f) con trece nodos solo se tocan los primeros once');
  exactoPI(esperar, trece.map((n) => n.getAttribute('aria-current')).slice(0, 3).concat([trece[11].getAttribute('aria-current'), trece[12].getAttribute('aria-current')]), ['false', 'true', 'false', null, null], '(f) y aria-current solo en esos');
  const tres = nodosConEtapa(3);
  app.sincronizarRecorridoPE({ querySelectorAll: () => tres }, etapasDeLetrasPE('WWWWWWWWWWW'), 1);
  exactoPI(esperar, tres.map((n) => [n.getAttribute('data-estado'), n.getAttribute('aria-current')]), [['conAvisos', 'true'], ['conAvisos', 'false'], ['conAvisos', 'false']], '(f) con tres nodos solo se tocan los tres y no lanza');
  const sinEstadoNodo = { atributos: {}, setAttribute(clave, valor) { sinEstadoNodo.atributos[clave] = String(valor); } };
  let errorSinQuery = null;
  try { app.sincronizarRecorridoPE({ querySelectorAll: () => [sinEstadoNodo] }, etapasDeLetrasPE('DVVVVVVVVVV'), 1); } catch (e) { errorSinQuery = e; }
  exactoPI(esperar, [errorSinQuery === null ? null : errorSinQuery.message, sinEstadoNodo.atributos], [null, { 'data-estado': 'conDatos', 'aria-current': 'true' }], '(f) un botón sin querySelector no lanza y recibe sus dos atributos');
  const vacioAzar = nodosConEtapa(11);
  app.sincronizarRecorridoPE({ querySelectorAll: () => vacioAzar }, undefined, undefined);
  exactoPI(esperar, vacioAzar.map((n) => [n.getAttribute('data-estado'), n.getAttribute('aria-current')]), vacioAzar.map(() => ['vacia', 'false']), '(f) con etapas y etapaActiva undefined todos quedan vacía y no actual');
  const conTexto = nodosConEtapa(11);
  conTexto.forEach((n) => { const c = nodoDOMPE('span'); c.className = 'etapa-estado'; c.textContent = 'x'; n.append(c); });
  app.sincronizarRecorridoPE({ querySelectorAll: () => conTexto }, undefined, undefined);
  exactoPI(esperar, conTexto.map((n) => n.hijos[0].textContent), conTexto.map(() => 'Vacía'), '(f) con etapas undefined el texto de estado queda Vacía');
});

prueba('X.112', 'formularioPE, evaluarMatriz y actualizarMatriz con PE y el clic en una etapa (CD70, CD71 y CD72)', (esperar) => {
  const app = cargarAppEtapasPE();
  app.contexto.document = documentoDOMPE();
  const botonesDe = (nodo) => nodo.querySelectorAll('[data-etapa]');
  // (a) formularioPE.
  const rico = app.formularioPE(conParteAPE(parteARicaPE()).datos.PE);
  exactoPI(esperar, [Array.isArray(rico), rico.length], [true, 2], '(a) con la rica devuelve un arreglo de dos nodos');
  exactoPI(esperar, [rico[0].className, botonesDe(rico[0]).length], ['recorrido-pe', 11], '(a) el primero es el recorrido con once botones');
  exactoPI(esperar, botonesDe(rico[0]).map((b) => b.atributos['data-estado']), ['conDatos', 'conDatos', 'conDatos', 'conDatos', 'conDatos', 'conDatos', 'conDatos', 'conDatos', 'conDatos', 'conDatos', 'conAvisos'], '(a) con la rica A1 a A10 con datos y A11 con avisos');
  exactoPI(esperar, botonesDe(rico[0]).map((b) => b.atributos['aria-current']), ['false', 'false', 'false', 'false', 'false', 'false', 'false', 'false', 'false', 'false', 'true'], '(a) con la rica solo la A11 es la actual');
  exactoPI(esperar, [rico[1].etiqueta, rico[1].className, JSON.stringify(rico[1].atributos), rico[1].hijos.length], ['div', 'etapa-pe-cuerpo', '{"data-etapa-activa":"11"}', 1], '(a) el cuerpo con la etapa activa 11');
  exactoPI(esperar, [rico[1].hijos[0].etiqueta, rico[1].hijos[0].className, rico[1].hijos[0].textContent], ['p', 'pendiente', app.TEXTO_ETAPA_SIN_PANTALLA_PE], '(a) el único hijo es el párrafo pendiente con el texto de CD71');
  const vacio = app.formularioPE(app.peVacio());
  exactoPI(esperar, [botonesDe(vacio[0]).map((b) => b.atributos['data-estado']).join(), vacio[1].atributos['data-etapa-activa']], ['vacia,vacia,vacia,vacia,vacia,vacia,vacia,vacia,vacia,vacia,vacia', '1'], '(a) con peVacio los once botones están vacíos y la activa es 1');
  [0, 12, 2.5, '3', null].forEach((valor) => {
    const f = app.formularioPE({ parteA: modificarPE((pa) => { pa.etapaActiva = valor; }) });
    exactoPI(esperar, [vacio[1].atributos['data-etapa-activa'], f[1].atributos['data-etapa-activa'], botonesDe(f[0])[0].atributos['aria-current']], ['1', '1', 'true'], '(a) la etapa guardada ' + JSON.stringify(valor) + ' se normaliza a 1');
  });
  [undefined, null, 5, 'x', []].forEach((datos) => {
    let f = null;
    let error = null;
    try { f = app.formularioPE(datos); } catch (e) { error = e; }
    exactoPI(esperar, error === null ? null : error.message, null, '(a) con datos ' + JSON.stringify(datos) + ' no lanza');
    if (f !== null) exactoPI(esperar, [botonesDe(f[0]).map((b) => b.atributos['data-estado']).join(), f[1].atributos['data-etapa-activa']], ['vacia,vacia,vacia,vacia,vacia,vacia,vacia,vacia,vacia,vacia,vacia', '1'], '(a) con datos ' + JSON.stringify(datos) + ' todo vacío y activa 1');
  });
  // (b) evaluarMatriz con PE.
  app.fijarEstado(conParteAPE(parteARicaPE()));
  const evaluacion = app.evaluarMatriz('PE');
  exactoPI(esperar, [Object.keys(evaluacion), evaluacion.estado, evaluacion.errores], [['estado', 'errores', 'resultado'], 'ok', []], '(b) la evaluación con la rica: claves, estado y errores');
  exactoPI(esperar, JSON.stringify(evaluacion.resultado), JSON.stringify(app.evaluarPE(conParteAPE(parteARicaPE()))), '(b) el resultado es el de evaluarPE con ese estado');
  app.fijarEstado(app.estadoVacio());
  const evaluacionVacia = app.evaluarMatriz('PE');
  exactoPI(esperar, [Object.keys(evaluacionVacia), evaluacionVacia.estado, evaluacionVacia.errores], [['estado', 'errores', 'resultado'], 'ok', []], '(b) la evaluación con la limpia: claves, estado y errores');
  exactoPI(esperar, JSON.stringify(evaluacionVacia.resultado), JSON.stringify(app.evaluarPE(app.estadoVacio())), '(b) el resultado es el de evaluarPE con la limpia');
  app.fijarEstado(null);
  // (c) El clic en una etapa y la sincronización, con un almacén simulado.
  const almacen = crearAlmacenPE();
  const aplicacion = cargarAppEtapasPE({ localStorage: almacen });
  aplicacion.contexto.document = documentoDOMPE();
  const documento = aplicacion.contexto.document;
  const inicial = () => conParteAPE(Object.assign(parteARicaPE(), { etapaActiva: 3 }));
  aplicacion.fijarEstado(inicial());
  const seccion = documento.getElementById('matriz-pe');
  const formulario = () => seccion.querySelector('.formulario');
  const botones = () => botonesDe(formulario().hijos[0]);
  const aria = () => botones().map((b) => b.atributos['aria-current']);
  const textoEstado = () => botones().map((b) => b.querySelector('.etapa-estado').textContent);
  // 1) Dibujar el formulario.
  aplicacion.Vista.renderFormulario('PE');
  exactoPI(esperar, [formulario().hijos.length, botones().length, formulario().hijos[1].atributos['data-etapa-activa']], [2, 11, '3'], '(c1) el formulario tiene el recorrido con once botones y el cuerpo con la etapa 3');
  exactoPI(esperar, aria(), ['false', 'false', 'true', 'false', 'false', 'false', 'false', 'false', 'false', 'false', 'false'], '(c1) solo el botón de A3 es el actual');
  // 2) Actualizar en el lugar.
  const raizAntes = formulario().hijos[0];
  const botonesAntes = botones();
  aplicacion.fijarEstado(conParteAPE(modificarPE((pa) => { pa.etapaActiva = 5; })));
  let error = null;
  try { aplicacion.actualizarMatriz('PE'); } catch (e) { error = e; }
  exactoPI(esperar, error === null ? null : error.message, null, '(c2) actualizarMatriz("PE") no lanza');
  exactoPI(esperar, [formulario().hijos[0] === raizAntes, botones().every((b, k) => b === botonesAntes[k])], [true, true], '(c2) la raíz del recorrido y los once botones siguen siendo los mismos objetos');
  exactoPI(esperar, botones().map((b) => b.atributos['data-estado']).join(), 'vacia,vacia,vacia,vacia,vacia,vacia,vacia,vacia,vacia,vacia,vacia', '(c2) los once estados son vacia');
  exactoPI(esperar, textoEstado().join(), 'Vacía,Vacía,Vacía,Vacía,Vacía,Vacía,Vacía,Vacía,Vacía,Vacía,Vacía', '(c2) los once textos son Vacía');
  exactoPI(esperar, aria(), ['false', 'false', 'false', 'false', 'true', 'false', 'false', 'false', 'false', 'false', 'false'], '(c2) solo el botón de A5 es el actual');
  aplicacion.fijarEstado(inicial());
  aplicacion.actualizarMatriz('PE');
  exactoPI(esperar, [formulario().hijos[0] === raizAntes, botones().every((b, k) => b === botonesAntes[k])], [true, true], '(c2) tras volver al estado inicial siguen los mismos objetos');
  exactoPI(esperar, botones().map((b) => b.atributos['data-estado']), ['conDatos', 'conDatos', 'conDatos', 'conDatos', 'conDatos', 'conDatos', 'conDatos', 'conDatos', 'conDatos', 'conDatos', 'conAvisos'], '(c2) diez conDatos y al final conAvisos');
  exactoPI(esperar, [textoEstado()[0], textoEstado()[10]], ['Con datos', 'Con avisos'], '(c2) el texto de A1 y el de A11');
  exactoPI(esperar, aria(), ['false', 'false', 'true', 'false', 'false', 'false', 'false', 'false', 'false', 'false', 'false'], '(c2) solo el botón de A3 es el actual');
  exactoPI(esperar, ['.errores', '.resultados', '.grafico'].map((clase) => seccion.querySelector(clase).hijos.length), [0, 0, 0], '(c2) errores, resultados y gráfico no tienen hijos');
  // 3) El clic en la etapa 7.
  const clicEn = (boton) => {
    boton.closest = (selector) => (selector === '.matriz' ? seccion : null);
    aplicacion.Vista.despacharEvento({ type: 'click', target: { closest: (selector) => (selector === '[data-accion]' ? boton : null) } });
  };
  const estadoInicial = JSON.stringify(inicial());
  clicEn(botones()[6]);
  const esperadoTras = JSON.parse(estadoInicial);
  esperadoTras.datos.PE.parteA.etapaActiva = 7;
  exactoPI(esperar, aplicacion.leerEstado().datos.PE.parteA.etapaActiva, 7, '(c3) la etapa activa guardada es 7');
  exactoPI(esperar, JSON.stringify(aplicacion.leerEstado()), JSON.stringify(esperadoTras), '(c3) el estado es igual al inicial salvo la etapa activa');
  exactoPI(esperar, JSON.stringify(JSON.parse(almacen.datos['mtx.estado'])), JSON.stringify(aplicacion.leerEstado()), '(c3) el estado se guardó');
  exactoPI(esperar, [documento.getElementById('aviso-guardado').hidden, documento.getElementById('aviso-guardado').textContent], [true, ''], '(c3) el aviso de guardado queda oculto y sin texto');
  exactoPI(esperar, [formulario().hijos.length, formulario().hijos[0] !== raizAntes, formulario().hijos[1].atributos['data-etapa-activa']], [2, true, '7'], '(c3) el formulario se dibujó de nuevo: dos hijos, un recorrido nuevo y el cuerpo con la etapa 7');
  exactoPI(esperar, aria(), ['false', 'false', 'false', 'false', 'false', 'false', 'true', 'false', 'false', 'false', 'false'], '(c3) solo el botón de A7 es el actual');
  // 4) El clic en la etapa que ya es la actual.
  const antes4 = aplicacion.leerEstado();
  const json4 = JSON.stringify(antes4);
  clicEn(botones()[6]);
  exactoPI(esperar, [JSON.stringify(aplicacion.leerEstado()) === json4, aplicacion.leerEstado() !== antes4], [true, true], '(c4) el clic en la etapa actual no cambia el JSON y da un estado nuevo');
  // 5) Un número que elegirEtapaPE rechaza.
  ['99', '0', 'x', ''].forEach((valor) => {
    const antes5 = aplicacion.leerEstado();
    const json5 = JSON.stringify(antes5);
    const boton = botones()[2];
    boton.setAttribute('data-etapa', valor);
    clicEn(boton);
    exactoPI(esperar, [JSON.stringify(aplicacion.leerEstado()) === json5, aplicacion.leerEstado() === antes5, aplicacion.leerEstado().datos.PE.parteA.etapaActiva], [true, true, 7], '(c5) el botón con data-etapa ' + JSON.stringify(valor) + ' no cambia nada y la etapa sigue en 7');
  });
  // (d) mostrarMatriz.
  let errorMostrar = null;
  try { aplicacion.mostrarMatriz('PE'); } catch (e) { errorMostrar = e; }
  exactoPI(esperar, errorMostrar === null ? null : errorMostrar.message, null, '(d) mostrarMatriz("PE") no lanza');
  exactoPI(esperar, aplicacion.MATRICES.map((sigla) => documento.getElementById('matriz-' + sigla.toLowerCase()).hidden), aplicacion.MATRICES.map((sigla) => sigla !== 'PE'), '(d) solo la sección de PE queda visible');
  exactoPI(esperar, documento.getElementById('btn-exportar').disabled, true, '(d) el botón de exportar queda deshabilitado en PE');
  aplicacion.mostrarMatriz('BCG');
  exactoPI(esperar, documento.getElementById('btn-exportar').disabled, false, '(d) mostrarMatriz("BCG") lo habilita');
});

prueba('X.113', 'Anclas del código y del CSS del recorrido de PE y líneas existentes cambiadas (CD72 y CD73)', (esperar) => {
  const cuenta = (texto) => html.split(texto).length - 1;
  const marcaPuro = '    // PE: recorrido de las once etapas, estado de cada etapa y evaluarPE (Construction II, sexto bloque; CD66 a CD70).';
  const marcaVista = '    // PE: el recorrido y el formulario de la Vista (Construction II, sexto bloque; CD69, CD71 y CD73).';
  const lineaEvaluar = "      if (matriz === 'PE') return { estado: 'ok', errores: [], resultado: evaluarPE(estado) };";
  const lineaRender = "          case 'PE': nodos = formularioPE(datos); break;";
  const lineaActualizar = "        if (matriz === 'PE' && evaluacion.resultado) sincronizarRecorridoPE(seccionDe('PE'), evaluacion.resultado.etapas, etapaActivaPE(estado));";
  const casoEtapa = [
    "          case 'etapaPE':",
    '            estado = elegirEtapaPE(estado, Number(boton.dataset.etapa));',
    '            guardarEstado(estado);',
    "            Vista.renderFormulario('PE');",
    "            actualizarMatriz('PE');",
    '            break;',
    "          case 'exportar':"
  ].join('\n');
  const reglasCss = [
    '    /* PE: el recorrido de las once etapas de la Parte A (CD69 y CD73) */',
    '    .recorrido-pe { display: flex; flex-wrap: wrap; gap: 0.75rem; margin: 0 0 1rem; }',
    '    .grupo-pe { flex: 1 1 15rem; border: 1px solid #d9e0e7; border-radius: 4px; padding: 0.5rem 0.75rem; }',
    '    .grupo-pe h3 { margin: 0 0 0.35rem; font-size: 0.95rem; color: #1f4e79; }',
    '    .etapa-pe { display: flex; align-items: baseline; gap: 0.5rem; width: 100%; margin: 0.2rem 0; text-align: left; }',
    '    .etapa-pe[aria-current="true"] { background: #1f4e79; color: #fff; border-color: #1f4e79; }',
    '    .etapa-sigla { font-weight: 600; min-width: 2.5rem; }',
    '    .etapa-nombre { flex: 1; }',
    '    .etapa-estado { font-size: 0.85rem; white-space: nowrap; }',
    '    .etapa-pe[data-estado="conDatos"] .etapa-estado { color: #1e6b34; }',
    '    .etapa-pe[data-estado="conAvisos"] .etapa-estado { color: #7c5e10; }',
    '    .etapa-pe[aria-current="true"] .etapa-estado { color: #fff; }'
  ];
  // (a) Cada ancla aparece exactamente una vez.
  [
    ['la línea de evaluarMatriz', lineaEvaluar],
    ['el comentario de evaluarMatriz', '      // PE: la evaluación de la Parte A la hace evaluarPE (bloque 6).'],
    ['el caso de renderFormulario', lineaRender],
    ['la línea de actualizarMatriz', lineaActualizar],
    ['el caso etapaPE seguido del caso exportar', casoEtapa],
    ['la apertura del bloque puro', marcaPuro],
    ['la apertura del bloque de la Vista', marcaVista]
  ].forEach(([nombre, ancla]) => exactoPI(esperar, cuenta(ancla), 1, '(a) aparece una vez: ' + nombre));
  reglasCss.forEach((regla) => exactoPI(esperar, cuenta(regla), 1, '(a) aparece una vez: ' + regla.trim()));
  exactoPI(esperar, cuenta(reglasCss.join('\n') + '\n  </style>'), 1, '(a) las doce líneas de CSS juntas, justo antes de </style>');
  // (b) Lo que se reemplazó ya no está.
  exactoPI(esperar, cuenta('evaluación provisional hasta evaluarPE'), 0, '(b) el comentario provisional ya no está');
  exactoPI(esperar, cuenta("if (matriz === 'PE') return { estado: 'vacia'"), 0, '(b) la línea provisional ya no está');
  // (c) El orden.
  const pos = (texto) => html.indexOf(texto);
  const iQuitar = pos('    // PE: quitarElemento (Construction II, quinto bloque');
  esperar(pos('    function guardarEstado(estado) {') < pos(marcaPuro) && pos(marcaPuro) < pos(marcaVista) && pos(marcaVista) < iQuitar && iQuitar < pos('    // La Vista es el único orquestador'), '(c) guardarEstado, el bloque puro, el bloque de la Vista, quitarElemento y la Vista, en ese orden');
  esperar(pos("case 'PI': nodos = formularioPI(datos); break;") < pos(lineaRender), '(c) en renderFormulario el caso de PE va después del de PI');
  esperar(pos("case 'etapaPE':") < pos("case 'exportar':"), '(c) en despacharEvento el caso etapaPE va antes del de exportar');
  esperar(pos('.seguimiento-dato { margin: 0.2rem 0; }') < pos(reglasCss[0]) && pos(reglasCss[11]) < pos('</style>'), '(c) el CSS de PE va después de .seguimiento-dato y antes de </style>');
  esperar(pos("if (matriz === 'PI') return evaluarPI(estado).casa;") < pos(lineaEvaluar), '(c) en evaluarMatriz la línea de PE va después de la de PI');
  esperar(pos("if (matriz === 'PI') sincronizarPantallaPI();") < pos(lineaActualizar), '(c) en actualizarMatriz la línea de PE va después de la de PI');
  // (d) Cada función y cada constante se declara una sola vez.
  ['estadoEtapasPE', 'evaluarPE', 'etapaActivaPE', 'elegirEtapaPE', 'modeloRecorridoPE', 'recorridoPE', 'sincronizarRecorridoPE', 'formularioPE'].forEach((nombre) => {
    exactoPI(esperar, cuenta('function ' + nombre + '('), 1, '(d) function ' + nombre + ' se declara una vez');
  });
  ['ETAPAS_PE', 'GRUPOS_PE', 'ESTADOS_ETAPA_PE', 'TEXTO_ETAPA_SIN_PANTALLA_PE'].forEach((nombre) => {
    exactoPI(esperar, cuenta('const ' + nombre + ' = '), 1, '(d) const ' + nombre + ' se declara una vez');
  });
  // (e) El HTML de la página no cambió: las anclas del botón y de la sección de PE las comprueba X.103.
  exactoPI(esperar, [cuenta('data-matriz="PE" title="Plan Estratégico (PE-BSC)">PE</button>'), cuenta('<section id="matriz-pe" class="matriz" data-matriz="PE" hidden>')], [1, 1], '(e) el botón y la sección de PE siguen como estaban');
});

// ---------------------------------------------------------------------------
let fallidas = 0;
resultados.forEach((r) => {
  console.log((r.ok ? 'OK    ' : 'FALLA ') + r.id.padEnd(4) + ' ' + r.descripcion);
  r.fallos.forEach((f) => console.log('        - ' + f));
  if (!r.ok) fallidas++;
});
console.log('\n' + (resultados.length - fallidas) + ' de ' + resultados.length + ' comprobaciones correctas.');
process.exit(fallidas === 0 ? 0 : 1);
