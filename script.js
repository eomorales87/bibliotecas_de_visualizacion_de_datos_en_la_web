// ===== CONFIGURACIÓN SIMPLE =====
const DEFAULT_CSV = `pais,continente,region,anio,valor
Mexico,Americas,Americas,2018,126190788
Mexico,Americas,Americas,2019,127575529
Mexico,Americas,Americas,2020,128932753
Brazil,Americas,Americas,2018,209288278
Brazil,Americas,Americas,2019,211049527
Brazil,Americas,Americas,2020,212559417
United States,Americas,Americas,2018,327167434
United States,Americas,Americas,2019,328239523
United States,Americas,Americas,2020,331002651
Spain,Europe,Europe,2018,46754778
Spain,Europe,Europe,2019,46733038
Spain,Europe,Europe,2020,46754778
Germany,Europe,Europe,2018,82905782
Germany,Europe,Europe,2019,83783942
Germany,Europe,Europe,2020,83166711
China,Asia,Asia,2018,1392730000
China,Asia,Asia,2019,1397715000
China,Asia,Asia,2020,1402112000
India,Asia,Asia,2018,1354051854
India,Asia,Asia,2019,1366417754
India,Asia,Asia,2020,1380004385
Nigeria,Africa,Africa,2018,195874740
Nigeria,Africa,Africa,2019,200963599
Nigeria,Africa,Africa,2020,206139589
Australia,Oceania,Oceania,2018,25203198
Australia,Oceania,Oceania,2019,25687041
Australia,Oceania,Oceania,2020,25499884`;

// ===== VARIABLES GLOBALES =====
let rawData = [];
let lineChart, pieChart;
let currentRegion = 'all';
let currentChartType = 'line';
let currentYear = 2020;

// ===== UTILIDADES =====
function parseCSV(text) {
  const lines = text.trim().split('\n').map(l => l.trim()).filter(Boolean);
  const headers = lines.shift().split(',').map(h => h.trim());
  return lines.map(line => {
    const cols = line.split(',').map(c => c.trim());
    const obj = {};
    headers.forEach((h, i) => obj[h] = cols[i]);
    return obj;
  });
}

function generateColor(i, alpha = 1) {
  const hues = [220, 10, 140, 260, 30, 200, 45, 330, 80, 120, 300, 60, 180, 40, 280, 100];
  const h = hues[i % hues.length];
  return `hsla(${h}, 60%, 45%, ${alpha})`;
}

function formatNumber(num) {
  return new Intl.NumberFormat('es-ES').format(num);
}

function formatLargeNumber(num) {
  if (num >= 1e9) return `${(num / 1e9).toFixed(1)}B`;
  if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
  if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
  return num.toString();
}

// ===== GESTIÓN DE DATOS =====
function groupByLastYear(data, year = null) {
  const years = [...new Set(data.map(d => +d.anio))].sort((a, b) => a - b);
  const targetYear = year || years[years.length - 1];
  const filtered = data.filter(d => +d.anio === targetYear);
  const agg = {};
  filtered.forEach(d => {
    const cont = d.continente;
    agg[cont] = (agg[cont] || 0) + (+d.valor);
  });
  return { year: targetYear, agg };
}

function prepareSeries(data, regionFilter = 'all', chartType = 'line') {
  let filtered = data.slice();
  if (regionFilter !== 'all') {
    filtered = filtered.filter(d => d.region === regionFilter);
  }
  
  const paises = [...new Set(filtered.map(d => d.pais))].sort();
  const years = [...new Set(filtered.map(d => +d.anio))].sort((a, b) => a - b);
  
  console.log('Países encontrados:', paises);
  console.log('Número de países:', paises.length);
  
  const datasets = paises.map((p, i) => {
    const values = years.map(y => {
      const rec = filtered.find(r => r.pais === p && +r.anio === y);
      return rec ? +rec.valor : null;
    });

    const baseConfig = {
      label: p,
      data: values,
      tension: 0.2,
      fill: false,
      borderWidth: 2,
      borderColor: generateColor(i, 0.9),
      backgroundColor: generateColor(i, 0.25),
      spanGaps: true
    };

    if (chartType === 'bar') {
      return { ...baseConfig, type: 'bar', tension: 0 };
    } else if (chartType === 'area') {
      return { ...baseConfig, fill: true, tension: 0.4 };
    }
    
    return baseConfig;
  });

  return { years, datasets };
}

function calculateStats(data) {
  const countries = [...new Set(data.map(d => d.pais))].length;
  const years = [...new Set(data.map(d => +d.anio))].length;
  const regions = [...new Set(data.map(d => d.region))].length;
  const totalPopulation = data.reduce((sum, d) => sum + (+d.valor), 0);
  const avgPopulation = totalPopulation / data.length;

  console.log('Estadísticas calculadas:', { countries, years, regions });
  return { countries, years, regions, totalPopulation, avgPopulation };
}

// ===== GESTIÓN DE ESTADO =====
function updateStatus(message, isError = false) {
  const statusElement = document.getElementById('status');
  if (!statusElement) return;

  const statusContent = statusElement.querySelector('.status-content');
  if (statusContent) {
    const statusIcon = statusContent.querySelector('.status-icon');
    const statusText = statusContent.querySelector('.status-text');
    
    if (statusIcon) statusIcon.textContent = isError ? '❌' : '✅';
    if (statusText) statusText.textContent = message;
  }

  if (isError) {
    console.error(message);
  } else {
    console.log(message);
  }
}

function updateHeaderStats(stats) {
  const elements = {
    totalCountries: document.getElementById('totalCountries'),
    totalYears: document.getElementById('totalYears'),
    totalRegions: document.getElementById('totalRegions')
  };

  console.log('Actualizando estadísticas del header:', stats);
  
  if (elements.totalCountries) {
    elements.totalCountries.textContent = stats.countries;
    console.log('Países actualizados:', stats.countries);
  }
  if (elements.totalYears) {
    elements.totalYears.textContent = stats.years;
    console.log('Años actualizados:', stats.years);
  }
  if (elements.totalRegions) {
    elements.totalRegions.textContent = stats.regions;
    console.log('Regiones actualizadas:', stats.regions);
  }
}

function updateStatsPanel(stats) {
  const statsGrid = document.getElementById('statsGrid');
  if (!statsGrid) return;

  const statsData = [
    { label: 'Total Población', value: formatLargeNumber(stats.totalPopulation) },
    { label: 'Promedio por País', value: formatLargeNumber(Math.round(stats.avgPopulation)) },
    { label: 'Países', value: stats.countries },
    { label: 'Años', value: stats.years },
    { label: 'Regiones', value: stats.regions }
  ];

  statsGrid.innerHTML = statsData.map(stat => `
    <div class="stat-card">
      <span class="stat-value">${stat.value}</span>
      <span class="stat-label">${stat.label}</span>
    </div>
  `).join('');
}

// ===== GESTIÓN DE GRÁFICOS =====
async function waitForChart(maxMs = 5000) {
  const start = Date.now();
  while (typeof Chart === 'undefined' && (Date.now() - start) < maxMs) {
    await new Promise(r => setTimeout(r, 50));
  }
  return typeof Chart !== 'undefined';
}

function createLineChart(ctx, data, options = {}) {
  const defaultOptions = {
    type: currentChartType === 'area' ? 'line' : currentChartType,
    data: {
      labels: data.years,
      datasets: data.datasets
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: 'index',
        intersect: false
      },
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            boxWidth: 12,
            usePointStyle: true,
            padding: 20
          }
        },
        tooltip: {
          enabled: true,
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          titleColor: '#fff',
          bodyColor: '#fff',
          borderColor: '#2563eb',
          borderWidth: 1,
          callbacks: {
            label: function(context) {
              const value = context.parsed.y;
              return `${context.dataset.label}: ${formatNumber(value)}`;
            }
          }
        }
      },
      scales: {
        y: {
          title: {
            display: true,
            text: 'Población',
            font: { size: 14, weight: 'bold' }
          },
          ticks: {
            callback: function(value) {
              return formatLargeNumber(value);
            }
          }
        },
        x: {
          title: {
            display: true,
            text: 'Año',
            font: { size: 14, weight: 'bold' }
          }
        }
      },
      animation: {
        duration: 1000,
        easing: 'easeInOutQuart'
      }
    }
  };

  if (currentChartType === 'area') {
    defaultOptions.options.plugins.filler = { propagate: false };
  }

  return new Chart(ctx, { ...defaultOptions, ...options });
}

function createPieChart(ctx, data, options = {}) {
  const defaultOptions = {
    type: 'pie',
    data: {
      labels: Object.keys(data.agg),
      datasets: [{
        data: Object.values(data.agg),
        backgroundColor: Object.keys(data.agg).map((_, i) => generateColor(i, 0.7)),
        borderColor: Object.keys(data.agg).map((_, i) => generateColor(i, 1)),
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            usePointStyle: true,
            padding: 20
          }
        },
        tooltip: {
          enabled: true,
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          titleColor: '#fff',
          bodyColor: '#fff',
          borderColor: '#06b6d4',
          borderWidth: 1,
          callbacks: {
            label: function(context) {
              const value = context.parsed;
              const total = context.dataset.data.reduce((a, b) => a + b, 0);
              const percentage = ((value / total) * 100).toFixed(1);
              return `${context.label}: ${formatNumber(value)} (${percentage}%)`;
            }
          }
        }
      },
      animation: {
        duration: 1000,
        easing: 'easeInOutQuart'
      }
    }
  };

  return new Chart(ctx, { ...defaultOptions, ...options });
}

function updateCharts(region, chartType, year) {
  if (!lineChart || !pieChart) {
    updateStatus('Los gráficos aún no están inicializados.', true);
    return;
  }

  const series = prepareSeries(rawData, region, chartType);
  const lastAgg = groupByLastYear(
    region === 'all' ? rawData : rawData.filter(d => d.region === region),
    year
  );

  // Actualizar gráfico de líneas
  lineChart.data.labels = series.years;
  lineChart.data.datasets = series.datasets;
  lineChart.options.scales.y.ticks.callback = function(value) {
    return formatLargeNumber(value);
  };
  lineChart.update('active');

  // Actualizar gráfico de torta
  pieChart.data.labels = Object.keys(lastAgg.agg);
  pieChart.data.datasets[0].data = Object.values(lastAgg.agg);
  pieChart.data.datasets[0].backgroundColor = Object.keys(lastAgg.agg).map((_, i) => generateColor(i, 0.7));
  pieChart.update('active');
}

function destroyChart(chart) {
  if (chart) {
    try {
      chart.destroy();
    } catch (e) {
      console.warn('Error al destruir gráfico:', e);
    }
  }
}

// ===== FUNCIONES DE DESCARGA =====
function downloadChartAsPNG(chart, filename) {
  try {
    console.log('Iniciando descarga de gráfico...');
    
    if (!chart) {
      throw new Error('El gráfico no está disponible');
    }
    
    // Generar imagen
    const canvas = chart.canvas;
    const dataURL = canvas.toDataURL('image/png', 1.0);
    
    console.log('Imagen generada, tamaño:', dataURL.length, 'caracteres');
    
    // Método 1: Usar dataURL directamente
    try {
      const link = document.createElement('a');
      link.href = dataURL;
      link.download = filename;
      link.style.display = 'none';
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      console.log('Descarga exitosa con método directo');
      return true;
    } catch (directError) {
      console.log('Método directo falló, intentando con blob...', directError);
      
      // Método 2: Usar blob
      const byteString = atob(dataURL.split(',')[1]);
      const mimeString = dataURL.split(',')[0].split(':')[1].split(';')[0];
      const ab = new ArrayBuffer(byteString.length);
      const ia = new Uint8Array(ab);
      
      for (let i = 0; i < byteString.length; i++) {
        ia[i] = byteString.charCodeAt(i);
      }
      
      const blob = new Blob([ab], { type: mimeString });
      console.log('Blob creado, tamaño:', blob.size, 'bytes');
      
      const url = URL.createObjectURL(blob);
      console.log('URL del blob creada:', url);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.style.display = 'none';
      
      document.body.appendChild(link);
      link.click();
      
      setTimeout(() => {
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        console.log('Recursos limpiados');
      }, 1000);
      
      console.log('Descarga exitosa con método blob');
      return true;
    }
    
  } catch (error) {
    console.error('Error en downloadChartAsPNG:', error);
    return false;
  }
}

// Función alternativa de descarga
function downloadChartAlternative(chart, filename) {
  try {
    console.log('Intentando descarga alternativa...');
    
    if (!chart || !chart.canvas) {
      throw new Error('Canvas no disponible');
    }
    
    const canvas = chart.canvas;
    
    // Crear un nuevo canvas con las dimensiones correctas
    const newCanvas = document.createElement('canvas');
    const ctx = newCanvas.getContext('2d');
    
    newCanvas.width = canvas.width;
    newCanvas.height = canvas.height;
    
    // Dibujar el contenido del canvas original
    ctx.drawImage(canvas, 0, 0);
    
    // Convertir a blob
    return new Promise((resolve) => {
      newCanvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = filename;
          link.click();
          
          setTimeout(() => {
            URL.revokeObjectURL(url);
            resolve(true);
          }, 100);
        } else {
          resolve(false);
        }
      }, 'image/png');
    });
    
  } catch (error) {
    console.error('Error en descarga alternativa:', error);
    return false;
  }
}

// ===== GESTIÓN DE EVENTOS =====
function setupEventListeners() {
  // Filtro de región
  const regionSelect = document.getElementById('regionSelect');
  if (regionSelect) {
    regionSelect.addEventListener('change', (e) => {
      currentRegion = e.target.value;
      updateCharts(currentRegion, currentChartType, currentYear);
      updateStatus(`Filtro aplicado: ${e.target.selectedOptions[0].textContent}`);
    });
  }

  // Tipo de gráfico
  const chartTypeSelect = document.getElementById('chartTypeSelect');
  if (chartTypeSelect) {
    chartTypeSelect.addEventListener('change', (e) => {
      currentChartType = e.target.value;
      updateCharts(currentRegion, currentChartType, currentYear);
      updateStatus(`Tipo de gráfico cambiado a: ${e.target.selectedOptions[0].textContent}`);
    });
  }

  // Rango de años
  const yearRange = document.getElementById('yearRange');
  const yearValue = document.getElementById('yearValue');
  if (yearRange && yearValue) {
    yearRange.addEventListener('input', (e) => {
      currentYear = parseInt(e.target.value);
      yearValue.textContent = currentYear;
      updateCharts(currentRegion, currentChartType, currentYear);
      updateStatus(`Año seleccionado: ${currentYear}`);
    });
  }

  // Botones de descarga
  const downloadPNG = document.getElementById('downloadPNG');
  if (downloadPNG) {
    downloadPNG.addEventListener('click', async () => {
      console.log('Botón de descarga clickeado');
      console.log('lineChart disponible:', !!lineChart);
      
      if (!lineChart) {
        console.error('lineChart no está disponible');
        updateStatus('El gráfico no está disponible para descargar', true);
        return;
      }
      
      const filename = `grafico_poblacion_${currentRegion === 'all' ? 'todas_regiones' : currentRegion}_${currentYear}.png`;
      console.log('Iniciando descarga con nombre:', filename);
      
      // Intentar método principal primero
      let success = downloadChartAsPNG(lineChart, filename);
      
      if (!success) {
        console.log('Método principal falló, intentando método alternativo...');
        try {
          success = await downloadChartAlternative(lineChart, filename);
        } catch (altError) {
          console.error('Método alternativo también falló:', altError);
        }
      }
      
      if (success) {
        updateStatus('Gráfico descargado como PNG exitosamente');
        console.log('Descarga completada exitosamente');
      } else {
        updateStatus('Error al descargar el gráfico. Intenta con clic derecho en el gráfico y "Guardar imagen como..."', true);
        console.error('Todos los métodos de descarga fallaron');
      }
    });
  } else {
    console.error('Botón downloadPNG no encontrado');
  }

  const downloadData = document.getElementById('downloadData');
  if (downloadData) {
    downloadData.addEventListener('click', () => {
      try {
        if (!rawData || rawData.length === 0) {
          updateStatus('No hay datos disponibles para exportar', true);
          return;
        }
        
        const filteredData = currentRegion === 'all' 
          ? rawData 
          : rawData.filter(d => d.region === currentRegion);
        
        const csv = convertToCSV(filteredData);
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `datos_poblacion_${currentRegion === 'all' ? 'todas_regiones' : currentRegion}_${currentYear}.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
        updateStatus('Datos exportados como CSV exitosamente');
      } catch (err) {
        console.error('Error al exportar datos:', err);
        updateStatus(`Error al exportar datos: ${err.message}`, true);
      }
    });
  }

  // Botón de reset
  const resetFilters = document.getElementById('resetFilters');
  if (resetFilters) {
    resetFilters.addEventListener('click', () => {
      resetAllFilters();
    });
  }
}

function convertToCSV(data) {
  if (!data || data.length === 0) return '';
  
  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map(row => headers.map(header => row[header]).join(','))
  ].join('\n');
  
  return csvContent;
}

function resetAllFilters() {
  // Resetear controles
  const regionSelect = document.getElementById('regionSelect');
  const chartTypeSelect = document.getElementById('chartTypeSelect');
  const yearRange = document.getElementById('yearRange');
  const yearValue = document.getElementById('yearValue');

  if (regionSelect) regionSelect.value = 'all';
  if (chartTypeSelect) chartTypeSelect.value = 'line';
  if (yearRange) yearRange.value = '2020';
  if (yearValue) yearValue.textContent = '2020';

  // Resetear variables
  currentRegion = 'all';
  currentChartType = 'line';
  currentYear = 2020;

  // Actualizar gráficos
  updateCharts(currentRegion, currentChartType, currentYear);
  updateStatus('Filtros restablecidos a valores por defecto');
}

// ===== INICIALIZACIÓN =====
async function init() {
  try {
    updateStatus('Inicializando visualizaciones...');
    
    // Esperar a que Chart.js esté disponible
    const hasChart = await waitForChart(5000);
    if (!hasChart) {
      updateStatus('Chart.js no disponible. Verifica tu conexión a Internet.', true);
      return;
    }

    // Cargar datos
    rawData = parseCSV(DEFAULT_CSV);
    
    // Calcular estadísticas
    const stats = calculateStats(rawData);
    updateHeaderStats(stats);
    updateStatsPanel(stats);

    // Crear gráficos
    await createCharts();

    // Configurar eventos
    setupEventListeners();

    updateStatus('Visualizaciones cargadas correctamente. ¡Explora los datos!');
    
  } catch (error) {
    updateStatus(`Error durante la inicialización: ${error.message}`, true);
    console.error('Error de inicialización:', error);
  }
}

async function createCharts() {
  const ctxLine = document.getElementById('lineChart')?.getContext('2d');
  const ctxPie = document.getElementById('pieChart')?.getContext('2d');

  if (!ctxLine || !ctxPie) {
    throw new Error('No se encontraron los elementos canvas para los gráficos');
  }

  // Destruir gráficos anteriores
  destroyChart(lineChart);
  destroyChart(pieChart);

  // Preparar datos
  const series = prepareSeries(rawData, currentRegion, currentChartType);
  const lastAgg = groupByLastYear(rawData, currentYear);

  // Crear gráficos
  lineChart = createLineChart(ctxLine, series);
  pieChart = createPieChart(ctxPie, lastAgg);
}

// ===== INICIALIZACIÓN AUTOMÁTICA =====
document.addEventListener('DOMContentLoaded', () => {
  init();
});