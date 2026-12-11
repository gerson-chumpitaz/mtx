'use strict';
// Instantánea de lo que escribe el Exportador a Excel (requisito transversal "formato de las exportaciones a Excel", Construction I, commit 1;
// desde la Construction II, commit 1, con 28 casos). Es la línea base de lo que se escribe: se generó con la librería de hojas anterior (SheetJS
// 0.20.3) y los valores de las celdas siguen siendo los mismos con la actual (xlsx-js-style 1.2.0) y con la capa de estilos de PI (Construction II,
// commit 2; el JSON no se regenera con ella, ver la regla H4 en tests/elaboration1.test.js). Guarda, de cada hoja de cada caso, el rango "!ref", cada celda existente
// con su dirección, su tipo "t" y su valor "v" (y el formato "z" solo si existe), cualquier otra propiedad de la hoja que empiece con "!"
// (por ejemplo "!cols" o "!merges"), el orden de los nombres de hoja y el nombre de archivo que recibe XLSX.writeFile. Una celda sin dato no
// existe en el libro y no se serializa; una celda de texto con valor vacío es un defecto y las pruebas la rechazan.
// Aviso: con la capa de estilos de PI, "--escribir" guardaría también z, !cols, !rows y !merges en los seis casos de PI; el JSON de hoy no los tiene a
// propósito y la suite no los compara en PI. No lo regenere sin decidir antes qué hacer con ellos.
//
// Uso:
//   node tests/instantanea_exportacion.js --escribir   escribe tests/instantanea_exportacion.json (con la librería que tenga index.html)
//   node tests/instantanea_exportacion.js --tabla      imprime la tabla de cobertura (matriz, caso, rango y número de celdas por hoja)
// Desde otro script: require('./instantanea_exportacion').generarInstantanea() devuelve la instantánea completa.
// Sin dependencias: igual que la suite, carga los scripts "sheetjs" y "app" de index.html con vm; el navegador no interviene.
// Los casos se construyen con el estado y la evaluación reales de la aplicación (evaluarMatriz y evaluarExportacionPI), no con objetos
// inventados para el Exportador; la escritura del archivo se sustituye para capturar el libro, como en las pruebas X.4, X.6, X.7 y X.40.

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RUTA_INDEX = path.join(__dirname, '..', 'index.html');
const RUTA_JSON = path.join(__dirname, 'instantanea_exportacion.json');

function scriptPorId(html, id) {
  const coincidencia = html.match(new RegExp('<script id="' + id + '">([\\s\\S]*?)</script>'));
  if (!coincidencia) throw new Error('No se encontró <script id="' + id + '"> en index.html');
  return coincidencia[1];
}

// Carga la librería de hojas y la aplicación en dos contextos, como la suite, y deja la escritura de archivos capturada en memoria.
function cargarEntorno() {
  const html = fs.readFileSync(RUTA_INDEX, 'utf8');
  const contextoXLSX = vm.createContext({ console });
  vm.runInContext(scriptPorId(html, 'sheetjs'), contextoXLSX);
  const capturas = [];
  contextoXLSX.XLSX.writeFile = (libro, nombre) => { capturas.push({ libro, nombre }); };
  const contexto = vm.createContext({ console, XLSX: contextoXLSX.XLSX });
  const app = vm.runInContext(
    scriptPorId(html, 'app') + '\n;({ Exportador, evaluarMatriz, evaluarExportacionPI, piVacio, hojasExportacion, mapaDeEstilos: mapaDeEstilos, aplicarEstilos: aplicarEstilos, ESTILOS_EXPORTACION: ESTILOS_EXPORTACION, sanearNoFinitos: (typeof sanearNoFinitos === "function" ? sanearNoFinitos : undefined), fijarEstado: (nuevo) => { estado = nuevo; } });',
    contexto
  );
  return { app, capturas, XLSX: contextoXLSX.XLSX };
}

// ---------------------------------------------------------------------------
// Serialización de un libro
// ---------------------------------------------------------------------------

// "AB12" -> { c: 27, r: 12 }: propio, para no depender de la librería que se está midiendo.
function posicionDe(direccion) {
  const m = /^([A-Z]+)(\d+)$/.exec(direccion);
  if (!m) throw new Error('Dirección de celda inesperada: ' + direccion);
  let c = 0;
  for (const letra of m[1]) c = c * 26 + (letra.charCodeAt(0) - 64);
  return { c, r: Number(m[2]) };
}

// Copia en JSON con las claves ordenadas, para las propiedades "!" cuyo orden interno puede cambiar de una librería a otra.
function canonico(valor) {
  const plano = JSON.parse(JSON.stringify(valor === undefined ? null : valor));
  const ordenar = (v) => {
    if (Array.isArray(v)) return v.map(ordenar);
    if (v !== null && typeof v === 'object') return Object.keys(v).sort().reduce((salida, k) => { salida[k] = ordenar(v[k]); return salida; }, {});
    return v;
  };
  return ordenar(plano);
}

function serializarHoja(nombre, hoja) {
  if (hoja === undefined) throw new Error('El libro no tiene la hoja "' + nombre + '"');
  const direcciones = Object.keys(hoja).filter((clave) => clave[0] !== '!').sort((a, b) => {
    const pa = posicionDe(a);
    const pb = posicionDe(b);
    return pa.r - pb.r || pa.c - pb.c;
  });
  const celdas = {};
  direcciones.forEach((direccion) => {
    const celda = hoja[direccion];
    if (typeof celda.v === 'number' && !Number.isFinite(celda.v)) throw new Error('Celda ' + direccion + ' de "' + nombre + '" con un número que no es finito');
    const salida = { t: celda.t, v: celda.v === undefined ? null : celda.v };
    if (celda.z !== undefined) salida.z = celda.z;
    celdas[direccion] = salida;
  });
  const extras = {};
  Object.keys(hoja).filter((clave) => clave[0] === '!' && clave !== '!ref').sort().forEach((clave) => { extras[clave] = canonico(hoja[clave]); });
  return { nombre, ref: hoja['!ref'] === undefined ? null : hoja['!ref'], celdas, extras };
}

function serializarLibro(libro, archivo) {
  return { archivo, hojas: libro.SheetNames.map((nombre) => serializarHoja(nombre, libro.Sheets[nombre])) };
}

// ---------------------------------------------------------------------------
// Datos de los casos. Cada fábrica devuelve datos nuevos para que ningún caso contamine a otro.
// Los casos guía repiten los de las pruebas existentes (1.1, 2.1, 2.2, 3.1, 4.1, 5.1, X.6, X.7, X.40); los de borde llevan tildes y eñe, un
// nombre en blanco (que recibe el rótulo por defecto), decimales (también con coma, que aNumero acepta) y un texto largo.
// ---------------------------------------------------------------------------

const TEXTO_LARGO = 'Estrategia de crecimiento sostenido para la región andina, con énfasis en la calidad del servicio. '.repeat(4).trim();
const NOMBRE_ENIE = 'Señalización y publicidad del año pasado: ñandú, cigüeña, camión';

const factoresEFI = () => [
  { nombre: 'Factor 1', tipo: 'fortaleza', peso: 0.20, clasificacion: 4 }, { nombre: 'Factor 2', tipo: 'fortaleza', peso: 0.15, clasificacion: 4 },
  { nombre: 'Factor 3', tipo: 'fortaleza', peso: 0.10, clasificacion: 3 }, { nombre: 'Factor 4', tipo: 'debilidad', peso: 0.25, clasificacion: 1 },
  { nombre: 'Factor 5', tipo: 'debilidad', peso: 0.20, clasificacion: 2 }, { nombre: 'Factor 6', tipo: 'debilidad', peso: 0.10, clasificacion: 1 }
];
const factoresEFE = () => [
  { nombre: 'Factor 1', tipo: 'oportunidad', peso: 0.25, clasificacion: 4 }, { nombre: 'Factor 2', tipo: 'oportunidad', peso: 0.20, clasificacion: 3 },
  { nombre: 'Factor 3', tipo: 'oportunidad', peso: 0.10, clasificacion: 2 }, { nombre: 'Factor 4', tipo: 'amenaza', peso: 0.25, clasificacion: 3 },
  { nombre: 'Factor 5', tipo: 'amenaza', peso: 0.15, clasificacion: 2 }, { nombre: 'Factor 6', tipo: 'amenaza', peso: 0.05, clasificacion: 1 }
];
// Borde de EFI/EFE: pesos decimales (uno con coma) que suman 1, un nombre en blanco, uno con tildes y eñe y uno largo.
const factoresBordeEFI = () => [
  { nombre: NOMBRE_ENIE, tipo: 'fortaleza', peso: '0,125', clasificacion: '4' },
  { nombre: '', tipo: 'fortaleza', peso: '0.375', clasificacion: '3' },
  { nombre: TEXTO_LARGO, tipo: 'debilidad', peso: '0.2', clasificacion: '2' },
  { nombre: 'Rotación de personal', tipo: 'debilidad', peso: 0.3, clasificacion: 1 }
];
const factoresBordeEFE = () => [
  { nombre: 'Tendencia hacia la producción orgánica', tipo: 'oportunidad', peso: '0.175', clasificacion: '4' },
  { nombre: '', tipo: 'oportunidad', peso: '0,325', clasificacion: '3' },
  { nombre: NOMBRE_ENIE, tipo: 'amenaza', peso: '0.1', clasificacion: '2' },
  { nombre: TEXTO_LARGO, tipo: 'amenaza', peso: 0.4, clasificacion: 1 }
];

const datosBCG = () => ({ tamanoPor: 'ingresos', divisiones: [
  { nombre: 'A', ingresos: '500', utilidades: '100', participacionRelativa: '1.80', crecimiento: '15' },
  { nombre: 'B', ingresos: '300', utilidades: '30', participacionRelativa: '0.40', crecimiento: '12' },
  { nombre: 'C', ingresos: '150', utilidades: '60', participacionRelativa: '1.50', crecimiento: '4' },
  { nombre: 'D', ingresos: '50', utilidades: '10', participacionRelativa: '0.30', crecimiento: '2' }
] });
const datosBordeBCG = () => ({ tamanoPor: 'utilidades', divisiones: [
  { nombre: NOMBRE_ENIE, ingresos: '1234,56', utilidades: '210.75', participacionRelativa: '1,25', crecimiento: '-3.5' },
  { nombre: '', ingresos: '0.5', utilidades: '0,125', participacionRelativa: '0.35', crecimiento: '12.25' },
  { nombre: TEXTO_LARGO, ingresos: '980', utilidades: '45.5', participacionRelativa: '2.4', crecimiento: '0' },
  { nombre: 'Camión de reparto', ingresos: '75.333', utilidades: '5', participacionRelativa: '0.9', crecimiento: '10' }
] });

// Nombres que una librería con inferencia de tipos podría convertir en número, fórmula, fecha o booleano, y con caracteres especiales de XML y emoji.
const NOMBRES_ENGANOSOS = ['007', '=1+1', '12/05/2024', 'TRUE', '+5', '1e3', '1,5', 'Tom & Jerry <b>"x"</b> \u{1F600}'];
const datosEnganosoBCG = () => ({ tamanoPor: 'ingresos', divisiones: NOMBRES_ENGANOSOS.map((nombre, i) => ({
  nombre, ingresos: String(100 + i * 25), utilidades: String(10 + i), participacionRelativa: String(0.5 + i * 0.25), crecimiento: String(i * 2 - 3)
})) });

const factoresMPC = (pesos, nombres) => nombres.map((nombre, i) => ({ nombre, peso: pesos[i] }));
const datosMPC = () => ({
  factores: factoresMPC([0.30, 0.25, 0.25, 0.20], ['Participación de mercado', 'Competitividad de precios', 'Calidad del producto', 'Lealtad del cliente']),
  empresas: [
    { nombre: 'Mi empresa', clasificaciones: [3, 2, 4, 3] }, { nombre: 'Competidor A', clasificaciones: [4, 3, 3, 2] }, { nombre: 'Competidor B', clasificaciones: [2, 4, 2, 4] }
  ]
});
const datosBordeMPC = () => ({
  factores: factoresMPC(['0,15', '0.35', 0.3, '0.2'], [NOMBRE_ENIE, '', TEXTO_LARGO, 'Atención posventa']),
  empresas: [
    { nombre: 'Panadería La Peña', clasificaciones: ['3', '4', '2', '1'] },
    { nombre: '', clasificaciones: [4, 1, 3, 2] },
    { nombre: 'Competidor Ñ: ' + TEXTO_LARGO.slice(0, 60), clasificaciones: ['2', '2', '4', '3'] }
  ]
});

const datosPEYEA = () => ({ FF: [5, 4, 4, 3], FI: [4, 5, 3], VC: [-2, -3, -1, -2], EE: [-3, -2, -4, -3, -3] });
const datosBordePEYEA = () => ({
  FF: [{ nombre: NOMBRE_ENIE, valor: '4,5' }, { nombre: '', valor: '3.25' }, { nombre: TEXTO_LARGO, valor: '6' }],
  FI: [{ nombre: 'Barreras de entrada', valor: '1.5' }, { nombre: '', valor: '5' }],
  VC: [{ nombre: 'Participación en el mercado', valor: '-2,75' }, { nombre: '', valor: '-1' }, { nombre: 'Ciclo de vida del producto', valor: -6 }],
  EE: [{ nombre: 'Inflación y tipo de cambio: señales del año', valor: '-3.5' }, { nombre: '', valor: '-4' }]
});

const datosMIE = () => ({ EFI: { factores: factoresEFI() }, EFE: { factores: factoresEFE() } });
// Borde de la MIE: la MIE no tiene nombres ni textos (solo dos totales derivados), así que el borde son totales decimales en otra celda de la matriz.
const datosBordeMIE = () => ({
  EFI: { factores: [
    { nombre: 'Fortaleza ñoña', tipo: 'fortaleza', peso: '0,35', clasificacion: '4' }, { nombre: '', tipo: 'fortaleza', peso: '0.25', clasificacion: '3' },
    { nombre: 'Debilidad única', tipo: 'debilidad', peso: '0.4', clasificacion: '4' }
  ] },
  EFE: { factores: [
    { nombre: 'Oportunidad', tipo: 'oportunidad', peso: '0.15', clasificacion: '2' }, { nombre: '', tipo: 'amenaza', peso: '0,85', clasificacion: '1' }
  ] }
});

const matrizAE1 = () => [[null, 4, 0, 4], [1, null, 2, 4], [0, 1, null, 0], [0, 2, 0, null]];
// 27 variables: la última columna de Datos es la AB (más allá de la Z), para vigilar cómo se escribe el rango y las direcciones de dos letras.
const MARCAS_ANCHO = 27;
const matrizAEAncho = () => Array.from({ length: MARCAS_ANCHO }, (_, i) => Array.from({ length: MARCAS_ANCHO }, (_, j) => (i === j ? null : (i * 7 + j * 3) % 5)));
const matrizAE2 = () => [
  [null, 4, 0, 1, 2],
  [3, null, 4, 0, 0],
  [0, 2, null, 4, 1],
  [4, 0, 3, null, 2],
  [1, 1, 0, 2, null]
];
const enTexto = (matriz) => matriz.map((fila) => fila.map((v) => (v === null ? null : String(v))));
const datosAE = () => ({ variables: ['V1', 'V2', 'V3', 'V4'], matriz: enTexto(matrizAE1()), marcas: ['SI', 'NO', 'NO', 'SI'] });
// Borde de AE: las calificaciones solo pueden ser enteros de 0 a 4 (calificacionAEValida), así que no admite decimales; los decimales de la
// hoja Resultados (motricidad, dependencia y proyecciones) sí se ejercitan. Cinco variables y una sin nombre. Todas llevan marca. El caso de AE sin
// marca (null, el estado normal hasta que el usuario elige SÍ o NO) ya está incluido: son los dos casos de CASOS_AE_SIN_MARCA, más abajo, que
// vigilan que la columna Marca de Resultados no tenga celdas de texto vacías (requisito transversal de formato, Construction II, commit 1).
const datosBordeAE = () => ({
  variables: [NOMBRE_ENIE, '', TEXTO_LARGO, 'Capacitación del año', 'Gestión ñ'],
  matriz: enTexto(matrizAE2()),
  marcas: ['SI', 'NO', 'NO', 'SI', 'NO']
});

// Las cuatro variables y la matriz de la prueba X.6, con las marcas que se indiquen (null = sin marca).
const datosAESinMarca = (marcas) => ({ variables: ['V1', 'V2', 'V3', 'V4'], matriz: enTexto(matrizAE1()), marcas });

const datosAnchoAE = () => ({ variables: Array.from({ length: MARCAS_ANCHO }, () => ''), matriz: enTexto(matrizAEAncho()), marcas: Array.from({ length: MARCAS_ANCHO }, (_, i) => (i % 2 === 0 ? 'SI' : 'NO')) });

// RADAR: las 56 calificaciones como texto, en el orden fijo de los 14 componentes (tamaños 4, 4, 4, 5, 4, 3, 4, 4, 4, 4, 4, 4, 4, 4).
const TAMANOS_RADAR = [4, 4, 4, 5, 4, 3, 4, 4, 4, 4, 4, 4, 4, 4];
function calificacionesRadar(porComponente) {
  const calificaciones = [];
  TAMANOS_RADAR.forEach((tamano, k) => {
    const valores = porComponente[k] || [];
    for (let i = 0; i < tamano; i++) calificaciones.push(i < valores.length && valores[i] !== null ? String(valores[i]) : null);
  });
  if (calificaciones.length !== 56) throw new Error('RADAR debía tener 56 calificaciones');
  return { calificaciones };
}
const datosRadarCompleto = () => calificacionesRadar(TAMANOS_RADAR.map((tamano, k) => Array.from({ length: tamano }, (_, i) => (k * 2 + i * 3 + 1) % 6)));
const datosRadarMixto = () => calificacionesRadar([
  [0, 1, 2, 3], [1, 3], [], [0, 0, 5, 5, 5], [2, 2, 2], [], [5, 4, 3, 2], [], [1], [4, 4, 4, 4], [], [3, 3, 3, 3], [0, 1, 2], [5, 5, 5, 5]
]);
const datosRadarAbc = () => calificacionesRadar([
  [0, 1, 'abc', 3], [1, 2, 3, 4], [], [0, 0, 5, 5, 5], [], [], [], [], [], [], [], [], [], [5, 5, 5, 5]
]);
// Valores numéricos fuera de rango (6 y 2.5), un componente incompleto, el texto abc y componentes vacíos: es el caso de la prueba X.7.
const datosRadarInvalidos = () => calificacionesRadar([
  [0, 1, 2, 6], [1, 3], [], [0, 0, 5, 5, 5], [2.5, 1, 1, 1], [], [], [], [null, 'abc'], [], [], [], [], [5, 5, 5, 5]
]);

// PI: D-PI4, el caso completo de VUP.md (SC-1). Es el estado que exportan CP-176 a CP-181.
const piD4 = () => JSON.parse('{"objetivos":[{"descripcion":"Reducir tiempo de atención","ficha":{"definicion":"","medicion":"","responsables":""},"importancia":"5"},{"descripcion":"Ampliar cobertura","ficha":{"definicion":"Llegar a más clientes\\nSin perder calidad","medicion":"Número de sucursales","responsables":""},"importancia":"3"},{"descripcion":"Mejorar clima laboral","ficha":{"definicion":"","medicion":"","responsables":""},"importancia":"2"}],"iniciativas":[{"descripcion":"Plan de expansión","ficha":{"porQue":"","donde":"","cuando":"","quien":"","como":"","costo":""},"rango":{"inicial":"2026-12-28","final":"2027-01-10"},"actividades":[{"descripcion":"Diseño","responsable":"Ana","inicio":"2026-12-28","duracion":"3","avances":[{"fecha":"2026-12-30","comentario":"Revisión","porcentaje":"20"},{"fecha":"2026-12-28","comentario":"Sin dato","porcentaje":""},{"fecha":"2026-12-29","comentario":"Entrega","porcentaje":"30"}]},{"descripcion":"Desarrollo","responsable":"Luis","inicio":"2026-12-31","duracion":"5","avances":[{"fecha":"2027-01-01","comentario":"Primera entrega","porcentaje":"30"},{"fecha":"2027-01-02","comentario":"Segunda entrega","porcentaje":"45"},{"fecha":"2027-01-04","comentario":"Cierre","porcentaje":"25"}]},{"descripcion":"Pruebas","responsable":"Rosa","inicio":"2027-01-08","duracion":"6","avances":[{"fecha":"2027-01-09","comentario":"Primera","porcentaje":"60"},{"fecha":"2027-01-12","comentario":"Segunda","porcentaje":"70"}]}]},{"descripcion":"Portal autoservicio","ficha":{"porQue":"","donde":"","cuando":"","quien":"","como":"","costo":""},"rango":{"inicial":"2027-02-01","final":"2027-02-10"},"actividades":[{"descripcion":"Otra","responsable":"","inicio":"2027-02-01","duracion":"2","avances":[]}]},{"descripcion":"Capacitación","ficha":{"porQue":"Para elevar el clima laboral","donde":"","cuando":"","quien":"","como":"","costo":"S/ 12000"},"rango":{"inicial":"","final":""},"actividades":[]}],"valoraciones":[[null,"fuerte","debil"],["fuerte","debil",null],[null,null,"fuerte"]],"escala":{"fuerte":9,"moderada":5,"debil":3},"iniciativaElegida":0}');
// CP-180, paso 1: importancia abc en el objetivo 2 (Casa inválida).
const piCP180Paso1 = () => { const pi = piD4(); pi.objetivos[1].importancia = 'abc'; return pi; };
// CP-180, paso 3: importancia 3 de nuevo y Fecha Final 20/12/2026 en la iniciativa 1 (cronograma invertido).
const piCP180Paso3 = () => { const pi = piD4(); pi.iniciativas[0].rango.final = '2026-12-20'; return pi; };
// CP-181: tras un reinicio de datos, un solo objetivo "Reducir tiempo de atención" con importancia 5 (Casa vacía por falta de iniciativas).
const piCP181 = (piVacio) => {
  const pi = piVacio();
  pi.objetivos.push({ descripcion: 'Reducir tiempo de atención', ficha: { definicion: '', medicion: '', responsables: '' }, importancia: '5' });
  pi.valoraciones.push([]);
  return pi;
};

// Casa sin orden (PI.11): sin ninguna valoración, con textos que parecen número, fórmula, fecha o booleano y con caracteres especiales y un salto de línea.
const piSinOrden = () => {
  const pi = piD4();
  pi.valoraciones = pi.valoraciones.map((fila) => fila.map(() => null));
  pi.objetivos[0].descripcion = '007';
  pi.objetivos[1].descripcion = '=1+1';
  pi.objetivos[2].descripcion = '12/05/2024';
  pi.objetivos[0].ficha.medicion = 'TRUE';
  pi.objetivos[2].ficha.responsables = 'Tom & Jerry <b>"x"</b>\nSegunda línea \u{1F600}';
  pi.iniciativas[0].actividades[0].responsable = '+5';
  pi.iniciativas[0].actividades[0].avances[0].comentario = '1e3';
  return pi;
};
// PI.26: datos erróneos en varias partes a la vez, como la prueba X.40: % ejecutado "abc", fecha que no existe, rango invertido y duración "dos".
const piErroresMixtos = () => {
  const pi = piD4();
  pi.iniciativas[0].actividades[1].avances[1].porcentaje = 'abc';
  pi.iniciativas[0].actividades[2].avances[0].fecha = '2027-02-30';
  pi.iniciativas[1].rango = { inicial: '2027-02-10', final: '2027-02-01' };
  pi.iniciativas[0].actividades[0].duracion = 'dos';
  return pi;
};

// ---------------------------------------------------------------------------
// Casos. "datos" arma el estado de la aplicación (estado.datos) o, en PI, los datos de PI. El orden de esta lista es el orden del JSON.
// ---------------------------------------------------------------------------

const MATRICES_CON_DATOS = [
  ['BCG', 'Guía 1.1 (cuatro divisiones, tamaño por ingresos)', () => ({ BCG: datosBCG() })],
  ['BCG', 'Borde (tildes y eñe, nombre en blanco, decimales con coma, negativo, texto largo)', () => ({ BCG: datosBordeBCG() })],
  ['BCG', 'Textos con aspecto de número, fórmula, fecha y booleano; &, <, comillas y emoji', () => ({ BCG: datosEnganosoBCG() })],
  ['EFI', 'Guía 2.1 (seis factores, total 2.45)', () => ({ EFI: { factores: factoresEFI() } })],
  ['EFI', 'Borde (tildes y eñe, nombre en blanco, pesos decimales, texto largo)', () => ({ EFI: { factores: factoresBordeEFI() } })],
  ['EFE', 'Guía 2.2 (seis factores, total 2.90)', () => ({ EFE: { factores: factoresEFE() } })],
  ['EFE', 'Borde (tildes y eñe, nombre en blanco, pesos decimales, texto largo)', () => ({ EFE: { factores: factoresBordeEFE() } })],
  ['MPC', 'Guía 3.1 (tres empresas, cuatro factores)', () => ({ MPC: datosMPC() })],
  ['MPC', 'Borde (tres empresas, cuatro factores, tildes y eñe, nombres en blanco, pesos decimales, texto largo)', () => ({ MPC: datosBordeMPC() })],
  ['PEYEA', 'Guía 4.1 (perfil agresivo, valores negativos en VC y EE)', () => ({ PEYEA: datosPEYEA() })],
  ['PEYEA', 'Borde (tildes y eñe, nombres en blanco, decimales con coma, negativos, texto largo)', () => ({ PEYEA: datosBordePEYEA() })],
  ['MIE', 'Guía 5.1 (totales 2.45 y 2.90, celda central)', () => datosMIE()],
  ['MIE', 'Borde (totales decimales derivados de pesos con coma)', () => datosBordeMIE()],
  ['AE', 'Guía X.6 (cuatro variables, marcas SÍ y NO)', () => ({ AE: datosAE() })],
  ['AE', 'Borde (cinco variables, tildes y eñe, nombre en blanco, texto largo)', () => ({ AE: datosBordeAE() })],
  ['AE', 'Ancho (27 variables, rango hasta la columna AB)', () => ({ AE: datosAnchoAE() })],
  ['RADAR', 'Completo (56 calificaciones)', () => ({ RADAR: datosRadarCompleto() })],
  ['RADAR', 'Mixto (componentes completos, incompletos y vacíos)', () => ({ RADAR: datosRadarMixto() })],
  ['RADAR', 'Una calificación inválida escrita como texto (abc)', () => ({ RADAR: datosRadarAbc() })],
  ['RADAR', 'Valores inválidos de la prueba X.7 (6, 2.5 y abc)', () => ({ RADAR: datosRadarInvalidos() })]
];

const CASOS_PI = [
  ['PI', 'Guía D-PI4 completo', () => piD4()],
  ['PI', 'CP-180 paso 1 (importancia abc, Casa inválida)', () => piCP180Paso1()],
  ['PI', 'CP-180 paso 3 (Fecha Final anterior a la inicial, cronograma invertido)', () => piCP180Paso3()],
  ['PI', 'CP-181 (un solo objetivo, Casa vacía)', null],
  ['PI', 'Casa sin orden, con textos que parecen número, fórmula y fecha, &, < y salto de línea', () => piSinOrden()],
  ['PI', 'Errores mixtos (% abc, fecha inexistente, rango invertido, duración en texto)', () => piErroresMixtos()]
];

// Requisito transversal de formato, Construction II, commit 1: AE con variables sin marca. Se procesan después de CASOS_PI para que el orden de los
// 26 casos anteriores y sus números X.43.1 a X.43.26 no cambien (estos son X.43.27 y X.43.28).
const CASOS_AE_SIN_MARCA = [
  ['AE', 'Sin ninguna marca (cuatro variables, la columna Marca de Resultados sin celdas)', () => ({ AE: datosAESinMarca([null, null, null, null]) })],
  ['AE', 'Marcas mezcladas (SÍ, sin marca, NO, sin marca)', () => ({ AE: datosAESinMarca(['SI', null, 'NO', null]) })]
];

// ---------------------------------------------------------------------------

// Sin argumento: serializa el libro en memoria que recibe writeFile. Con { idaYVuelta: tipo }: escribe ese libro con XLSX.write (type: tipo, por
// ejemplo "binary" o "array"), lo vuelve a leer con XLSX.read de la misma librería y serializa el libro leído, para vigilar el escritor y el
// lector de la librería y no solo lo que arma el Exportador (requisito transversal de formato, Construction I, commit 2).
function generarInstantanea(opciones) {
  const idaYVuelta = opciones && opciones.idaYVuelta ? opciones.idaYVuelta : null;
  const { app, capturas, XLSX } = cargarEntorno();
  const casos = [];

  const exportar = (matriz, caso, datos, resultado) => {
    const antes = capturas.length;
    const nombre = app.Exportador.exportarXLSX(matriz, datos, resultado);
    if (opciones && opciones.alCapturar) opciones.alCapturar({ matriz, caso, datos, resultado, libro: capturas[capturas.length - 1] && capturas[capturas.length - 1].libro, app });
    if (capturas.length !== antes + 1) throw new Error(matriz + ' / ' + caso + ': el Exportador no llamó una vez a XLSX.writeFile');
    const captura = capturas[capturas.length - 1];
    if (captura.nombre !== nombre) throw new Error(matriz + ' / ' + caso + ': el nombre devuelto (' + nombre + ') no es el que recibió writeFile (' + captura.nombre + ')');
    let libro = captura.libro;
    if (idaYVuelta) {
      const escrito = XLSX.write(libro, { bookType: 'xlsx', type: idaYVuelta });
      libro = XLSX.read(escrito, { type: idaYVuelta });
    }
    casos.push(Object.assign({ matriz, caso }, serializarLibro(libro, captura.nombre)));
  };

  const exportarConDatos = ([matriz, caso, fabrica]) => {
    app.fijarEstado({ datos: fabrica() });
    const evaluacion = app.evaluarMatriz(matriz);
    // Solo se incluyen casos que llegan al Exportador: exportarActiva exporta únicamente con el estado "ok".
    if (evaluacion.estado !== 'ok') throw new Error(matriz + ' / ' + caso + ': no llega al Exportador (estado ' + evaluacion.estado + '): ' + JSON.stringify(evaluacion.errores));
    exportar(matriz, caso, evaluacion.datos, evaluacion.resultado);
  };

  MATRICES_CON_DATOS.forEach(exportarConDatos);

  CASOS_PI.forEach(([matriz, caso, fabrica]) => {
    const pi = fabrica ? fabrica() : piCP181(app.piVacio);
    app.fijarEstado({ datos: { PI: pi } });
    const exportacion = app.evaluarExportacionPI(pi);
    if (exportacion.vacio) throw new Error(matriz + ' / ' + caso + ': el módulo está vacío y no se exporta');
    exportar(matriz, caso, pi, exportacion);
  });

  CASOS_AE_SIN_MARCA.forEach(exportarConDatos);

  return { casos };
}

// Los libros que recibe writeFile, sin serializar, de los mismos 28 casos y en el mismo orden, junto con los datos y el resultado con que se
// armaron y la aplicación cargada (para probar las funciones de estilo del Exportador, Construction II, commit 2). No cambia la instantánea.
function generarLibros() {
  const libros = [];
  let app = null;
  generarInstantanea({ alCapturar: (info) => { app = info.app; libros.push({ matriz: info.matriz, caso: info.caso, datos: info.datos, resultado: info.resultado, libro: info.libro }); } });
  return { app, libros };
}

// La instantánea del archivo ya escrito y vuelto a leer (ver generarInstantanea).
function generarInstantaneaArchivo(tipo) {
  return generarInstantanea({ idaYVuelta: tipo || 'binary' });
}

// Texto del JSON: sangría de 2 espacios y salto de línea final. Sin fechas ni rutas.
function serializar(instantanea) {
  return JSON.stringify(instantanea, null, 2) + '\n';
}

function contarCeldas(hoja) {
  return Object.keys(hoja.celdas).length;
}

function tablaDeCobertura(instantanea) {
  const filas = ['| Matriz | Caso | Datos (rango) | Datos (celdas) | Resultados (rango) | Resultados (celdas) |', '|---|---|---|---:|---|---:|'];
  instantanea.casos.forEach((c) => {
    const [datos, resultados] = c.hojas;
    filas.push('| ' + [c.matriz, c.caso, datos.ref, contarCeldas(datos), resultados.ref, contarCeldas(resultados)].join(' | ') + ' |');
  });
  return filas.join('\n');
}

// Identificación de cada caso, en el orden del JSON, sin ejecutarlos: la suite la usa para exigir que el JSON y la regeneración los traigan todos.
const CASOS = MATRICES_CON_DATOS.concat(CASOS_PI, CASOS_AE_SIN_MARCA).map(([matriz, caso]) => ({ matriz, caso }));

module.exports = { generarInstantanea, generarInstantaneaArchivo, generarLibros, cargarEntorno, piD4, serializar, tablaDeCobertura, CASOS, RUTA_JSON };

if (require.main === module) {
  const instantanea = generarInstantanea();
  if (process.argv.includes('--escribir')) {
    fs.writeFileSync(RUTA_JSON, serializar(instantanea), 'utf8');
    console.log('Escrito tests/instantanea_exportacion.json: ' + instantanea.casos.length + ' casos.');
  } else if (process.argv.includes('--tabla')) {
    console.log(tablaDeCobertura(instantanea));
  } else {
    console.log('Uso: node tests/instantanea_exportacion.js --escribir | --tabla');
  }
}
