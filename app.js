const STORAGE_KEY = 'umm_ruta47_registros_v1';
const THEME_KEY = 'umm_tema_oscuro';

const RUTAS = {
  '47': {
    titulo: 'Ruta 47 (Solidaridad) • 11 localidades • CLUES: CCIMB001321',
    localidades: [
      'Solidaridad',
      'Candelaria',
      'Felipe Ángeles',
      'Arroyo el Julubal',
      'Nueva Delicias',
      'El Mirador',
      'Chilam Balam',
      'San Dimas',
      'Los Ángeles',
      'Localidad 10',
      'Localidad 11'
    ]
  },
  '50': {
    titulo: 'Ruta 50 • IMSS-Bienestar Campeche',
    localidades: [
      'Calakmul',
      'Xpujil',
      'Escárcega',
      'Champotón'
    ]
  }
};

let registros = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
let deferredPrompt = null;

// Referencias DOM
const topbar = document.getElementById('topbar');
const subtituloRuta = document.getElementById('subtituloRuta');
const estadoConexion = document.getElementById('estadoConexion');
const selectRuta = document.getElementById('selectRuta');
const selectLocalidad = document.getElementById('selectLocalidad');
const localidadForm = document.getElementById('localidadForm');
const formPaciente = document.getElementById('formPaciente');
const fechaAtencion = document.getElementById('fechaAtencion');
const listaRegistros = document.getElementById('listaRegistros');
const contadorRegistros = document.getElementById('contadorRegistros');
const badgeRegistros = document.getElementById('badgeRegistros');
const statsGrid = document.getElementById('statsGrid');
const totalesPorLocalidad = document.getElementById('totalesPorLocalidad');
const btnTema = document.getElementById('btnTema');
const btnContraer = document.getElementById('btnContraer');
const btnInstalar = document.getElementById('btnInstalar');
const inputCargarJSON = document.getElementById('inputCargarJSON');
const inputCombinarJSON = document.getElementById('inputCombinarJSON');

// Fecha por defecto hoy
fechaAtencion.value = new Date().toISOString().slice(0, 10);

// Estado de red
function actualizarEstadoRed() {
  estadoConexion.textContent = navigator.onLine
    ? 'v1.0 PWA • En línea (Offline listo)'
    : 'v1.0 PWA • Sin conexión (Modo Offline)';
}
window.addEventListener('online', actualizarEstadoRed);
window.addEventListener('offline', actualizarEstadoRed);
actualizarEstadoRed();

// Tema claro / oscuro
if (localStorage.getItem(THEME_KEY) === '1') {
  document.body.classList.add('dark');
  btnTema.textContent = '☀️';
}

btnTema.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark');
  localStorage.setItem(THEME_KEY, isDark ? '1' : '0');
  btnTema.textContent = isDark ? '☀️' : '🌙';
});

// Contraer encabezado
btnContraer.addEventListener('click', () => {
  const collapsed = topbar.classList.toggle('collapsed');
  btnContraer.textContent = collapsed ? '▼ Expandir' : '▲ Contraer';
});

// Pestañas
document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
  });
});

// Localidades por ruta
function cargarLocalidades(rutaId) {
  const config = RUTAS[rutaId] || RUTAS['47'];
  subtituloRuta.textContent = config.titulo;
  const opciones = ['<option value="">Seleccione localidad...</option>']
    .concat(config.localidades.map((loc) => `<option value="${loc}">${loc}</option>`))
    .join('');

  selectLocalidad.innerHTML = opciones;
  localidadForm.innerHTML = opciones;
}

selectRuta.addEventListener('change', (e) => cargarLocalidades(e.target.value));
selectLocalidad.addEventListener('change', (e) => {
  if (e.target.value) localidadForm.value = e.target.value;
});

// Evitar envío accidental con Enter
formPaciente.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') {
    e.preventDefault();
  }
});

// Guardar paciente
formPaciente.addEventListener('submit', (e) => {
  e.preventDefault();

  const nuevo = {
    id: Date.now(),
    ruta: selectRuta.value,
    fechaAtencion: fechaAtencion.value,
    localidad: localidadForm.value,
    apellidoPaterno: document.getElementById('apellidoPaterno').value.trim().toUpperCase(),
    apellidoMaterno: document.getElementById('apellidoMaterno').value.trim().toUpperCase(),
    nombres: document.getElementById('nombres').value.trim().toUpperCase(),
    curp: document.getElementById('curp').value.trim().toUpperCase(),
    sexo: document.getElementById('sexo').value,
    edad: document.getElementById('edad').value
  };

  registros.push(nuevo);
  guardarYRenderizar();

  const fechaActual = fechaAtencion.value;
  const locActual = localidadForm.value;
  formPaciente.reset();
  fechaAtencion.value = fechaActual;
  localidadForm.value = locActual;
});

function guardarYRenderizar() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(registros));
  renderRegistros();
  renderTotales();
}

function eliminarRegistro(id) {
  registros = registros.filter((r) => r.id !== id);
  guardarYRenderizar();
}

function renderRegistros() {
  contadorRegistros.textContent = registros.length;
  badgeRegistros.textContent = registros.length;

  if (registros.length === 0) {
    listaRegistros.innerHTML = '<p class="empty-state">No hay pacientes registrados aún.</p>';
    return;
  }

  listaRegistros.innerHTML = '';
  registros
    .slice()
    .reverse()
    .forEach((r) => {
      const div = document.createElement('div');
      div.className = 'record-item';
      div.innerHTML = `
        <div>
          <strong>${r.apellidoPaterno} ${r.apellidoMaterno || ''} ${r.nombres}</strong>
          <div class="record-meta">
            Ruta ${r.ruta} • ${r.fechaAtencion} • ${r.localidad} • ${r.sexo}${r.edad ? `, ${r.edad} años` : ''}${r.curp ? ` • ${r.curp}` : ''}
          </div>
        </div>
        <button type="button" class="btn-danger-outline">Borrar</button>
      `;
      div.querySelector('button').addEventListener('click', () => eliminarRegistro(r.id));
      listaRegistros.appendChild(div);
    });
}

function renderTotales() {
  const total = registros.length;
  const mujeres = registros.filter((r) => r.sexo === 'F').length;
  const hombres = registros.filter((r) => r.sexo === 'M').length;

  statsGrid.innerHTML = `
    <div class="stat-box"><div class="stat-value">${total}</div><div class="stat-label">Total</div></div>
    <div class="stat-box"><div class="stat-value">${mujeres}</div><div class="stat-label">Femenino</div></div>
    <div class="stat-box"><div class="stat-value">${hombres}</div><div class="stat-label">Masculino</div></div>
  `;

  const conteoLoc = {};
  registros.forEach((r) => {
    const key = r.localidad || 'Sin localidad';
    conteoLoc[key] = (conteoLoc[key] || 0) + 1;
  });

  const entradas = Object.entries(conteoLoc);
  if (entradas.length === 0) {
    totalesPorLocalidad.innerHTML = '<p class="empty-state">Sin datos para resumir.</p>';
    return;
  }

  totalesPorLocalidad.innerHTML = entradas
    .sort((a, b) => b[1] - a[1])
    .map(
      ([loc, count]) =>
        `<div class="record-item"><span>${loc}</span><strong>${count}</strong></div>`
    )
    .join('');
}

// Exportar CSV
document.getElementById('btnExportarCSV').addEventListener('click', () => {
  if (registros.length === 0) return alert('No hay registros para exportar.');

  const headers = ['Ruta', 'Fecha', 'Localidad', 'ApellidoPaterno', 'ApellidoMaterno', 'Nombres', 'CURP', 'Sexo', 'Edad'];
  const rows = registros.map((r) =>
    [r.ruta, r.fechaAtencion, r.localidad, r.apellidoPaterno, r.apellidoMaterno, r.nombres, r.curp, r.sexo, r.edad]
      .map((val) => `"${String(val || '').replace(/"/g, '""')}"`)
      .join(',')
  );

  const csvContent = '﻿' + [headers.join(','), ...rows].join('
');
  descargarArchivo(csvContent, `UMM_Ruta${selectRuta.value}_${new Date().toISOString().slice(0, 10)}.csv`, 'text/csv;charset=utf-8;');
});

// Guardar respaldo JSON
document.getElementById('btnGuardarRespaldo').addEventListener('click', () => {
  descargarArchivo(
    JSON.stringify(registros, null, 2),
    `UMM_respaldo_${new Date().toISOString().slice(0, 10)}.json`,
    'application/json'
  );
});

// Cargar respaldo JSON (reemplaza)
document.getElementById('btnCargarRespaldo').addEventListener('click', () => inputCargarJSON.click());
inputCargarJSON.addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    if (!Array.isArray(data)) throw new Error('Formato inválido');
    registros = data;
    guardarYRenderizar();
    alert(`Se cargaron ${data.length} registros correctamente.`);
  } catch {
    alert('El archivo JSON no es válido.');
  }
  inputCargarJSON.value = '';
});

// Combinar JSON (agrega sin duplicar ID)
document.getElementById('btnCombinarJSON').addEventListener('click', () => inputCombinarJSON.click());
inputCombinarJSON.addEventListener('change', async (e) => {
  const files = Array.from(e.target.files);
  if (files.length === 0) return;
  const existentes = new Set(registros.map((r) => r.id));
  let agregados = 0;

  for (const file of files) {
    try {
      const data = JSON.parse(await file.text());
      if (Array.isArray(data)) {
        data.forEach((item) => {
          if (item && !existentes.has(item.id)) {
            existentes.add(item.id);
            registros.push(item);
            agregados++;
          }
        });
      }
    } catch {
      console.warn('Archivo omitido por error de JSON:', file.name);
    }
  }
  guardarYRenderizar();
  alert(`Combinación lista. Se agregaron ${agregados} registros nuevos.`);
  inputCombinarJSON.value = '';
});

// Limpiar todo
document.getElementById('btnLimpiar').addEventListener('click', () => {
  if (confirm('¿Seguro que quieres borrar todos los registros guardados en este dispositivo?')) {
    registros = [];
    guardarYRenderizar();
  }
});

function descargarArchivo(contenido, nombre, mime) {
  const blob = new Blob([contenido], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = nombre;
  a.click();
  URL.revokeObjectURL(url);
}

// Botón de instalación PWA
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  btnInstalar.classList.remove('hidden');
});

btnInstalar.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  btnInstalar.classList.add('hidden');
});

// Inicializar
cargarLocalidades(selectRuta.value);
renderRegistros();
renderTotales();

// Registrar Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch((err) => {
      console.error('Error al registrar Service Worker:', err);
    });
  });
}
