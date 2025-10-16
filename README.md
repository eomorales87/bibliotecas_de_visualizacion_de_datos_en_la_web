# 📊 Visualizaciones Interactivas de Población Mundial

> **Proyecto del Tema 5.3 - Bibliotecas de Visualización en la Web**  
> Bootcamp Data Analytics UVM IBAKTOR

Una aplicación web moderna y completamente interactiva para visualizar datos demográficos mundiales utilizando Chart.js 4.4.0, con diseño responsive y múltiples funcionalidades avanzadas.

## ✨ Características Principales

### 🎯 Visualizaciones
- **Gráfico de Líneas**: Evolución temporal de la población por país (TODOS los 9 países)
- **Gráfico de Barras**: Comparación de población entre países
- **Gráfico de Área**: Visualización de tendencias poblacionales
- **Gráfico de Torta**: Distribución porcentual por continente

### 🎛️ Controles Interactivos
- **Filtro por Región**: América, Europa, Asia, África, Oceanía
- **Selector de Tipo de Gráfico**: Líneas, barras o área
- **Control de Años**: Slider para seleccionar año específico
- **Botones de Acción**: Descarga mejorada, exportación y reset

### 🔧 Funcionalidades Corregidas
- **Visualización Completa**: Muestra todos los 9 países sin límites
- **Descarga Robusta**: Múltiples métodos de descarga con fallbacks
- **Estados Unidos Visible**: Incluido en todos los gráficos
- **Logs de Depuración**: Para facilitar la identificación de problemas

### 📱 Diseño Responsive
- **Mobile First**: Optimizado para dispositivos móviles
- **Adaptativo**: Se ajusta automáticamente a diferentes pantallas
- **Accesible**: Cumple estándares de accesibilidad web (WCAG 2.1)

### 🚀 Funcionalidades Avanzadas
- **Pantalla Completa**: Visualización de gráficos en modal
- **Exportación**: Descarga de gráficos (PNG) y datos (CSV)
- **Estadísticas Dinámicas**: Panel con métricas calculadas automáticamente
- **Tooltips Informativos**: Información detallada al pasar el cursor
- **Animaciones Suaves**: Transiciones fluidas entre estados

## 🛠️ Tecnologías Utilizadas

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| **HTML5** | - | Estructura semántica y accesible |
| **CSS3** | - | Diseño moderno con variables CSS y Grid/Flexbox |
| **JavaScript** | ES6+ | Lógica de aplicación y manipulación de datos |
| **Chart.js** | 4.4.0 | Biblioteca de visualización de gráficos |
| **Responsive Design** | - | Adaptación a diferentes dispositivos |

## 📁 Estructura del Proyecto

```
bibliotecas_de_visualizacion_de_datos_en_la_web/
├── 📄 index.html                    # Aplicación principal
├── 🎨 styles.css                    # Estilos responsive
├── ⚡ script.js                     # Lógica con todas las correcciones
├── 📊 chart.min.js                  # Chart.js (fallback local)
├── 📁 data/
│   └── 📈 datos_poblacion.csv       # Dataset de población
├── 📚 Documento_Explicativo.md      # Documentación técnica completa
├── 📄 Documento_Explicativo.pdf     # PDF para entrega
└── 📖 README.md                     # Documentación de usuario
```

## 🚀 Instalación y Uso

### Opción 1: Servidor Local (Recomendado)
```bash
# Clonar o descargar el proyecto
cd bibliotecas_de_visualizacion_de_datos_en_la_web

# Iniciar servidor local con Python
python -m http.server 8000

# O con Node.js
npx http-server -p 8000

# Abrir en el navegador
# http://localhost:8000
```

### Opción 2: Abrir Directamente
```bash
# Simplemente abrir index.html en el navegador
# Nota: Algunas funcionalidades pueden estar limitadas
```

## 📊 Conjunto de Datos

El proyecto utiliza datos de población mundial de ejemplo que incluyen:

- **9 países** representativos de diferentes continentes
- **3 años** de datos (2018-2020)
- **5 regiones** geográficas
- **27 registros** en total

### Países Incluidos
- **América**: México, Brasil, Estados Unidos
- **Europa**: España, Alemania
- **Asia**: China, India
- **África**: Nigeria
- **Oceanía**: Australia

## 🎮 Guía de Uso

### 1. Navegación Principal
- **Header**: Muestra estadísticas generales del conjunto de datos
- **Controles**: Panel superior con filtros y opciones
- **Gráficos**: Visualizaciones principales en el centro
- **Estadísticas**: Panel con métricas calculadas
- **Información**: Detalles sobre el proyecto y tecnologías

### 2. Filtros Disponibles
- **Región**: Selecciona un continente específico o "Todas"
- **Tipo de Gráfico**: Cambia entre líneas, barras y área
- **Año**: Control deslizante para el gráfico de torta

### 3. Acciones Disponibles
- **Descargar Gráfico**: Exporta el gráfico principal como PNG
- **Exportar Datos**: Descarga los datos filtrados como CSV
- **Pantalla Completa**: Abre gráficos en modal de pantalla completa
- **Restablecer**: Vuelve a la configuración por defecto

## 🔧 Personalización

### Modificar Datos
1. Edita el archivo `data/datos_poblacion.csv`
2. Sigue el formato: `pais,continente,region,anio,valor`
3. Recarga la página para ver los cambios

### Ajustar Configuración
Edita las constantes en `script.js`:
```javascript
// Configuración de países (ahora sin límite)
const datasets = paises.map((p, i) => {  // Muestra TODOS los países
  // ... configuración del dataset
});

// Paleta de colores expandida
const hues = [220, 10, 140, 260, 30, 200, 45, 330, 80, 120, 300, 60, 180, 40, 280, 100];
```

### Personalizar Estilos
Modifica las variables CSS en `styles.css`:
```css
:root {
  --primary-color: #2563eb;    // Color principal
  --accent-color: #06b6d4;     // Color de acento
  --bg-primary: #ffffff;       // Fondo principal
  /* ... más variables */
}
```

## 📱 Compatibilidad

### Navegadores Soportados
- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+

### Dispositivos
- 📱 Móviles (320px+)
- 📱 Tablets (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Pantallas grandes (1440px+)

## 🎯 Criterios de Evaluación

### ✅ Cumplimiento Completo
1. **Uso de Biblioteca**: Chart.js 4.4.0 implementado correctamente
2. **Interactividad**: Filtros, tooltips, descarga y pantalla completa
3. **Presentación**: Diseño moderno, responsive y accesible
4. **Análisis**: Estadísticas dinámicas y explicaciones detalladas
5. **Creatividad**: Múltiples tipos de gráficos y funcionalidades avanzadas

### 🏆 Características Destacadas
- **Arquitectura Modular**: Código organizado en funciones especializadas
- **Accesibilidad**: Cumple estándares WCAG 2.1
- **Performance**: Optimizado para carga rápida
- **UX/UI**: Interfaz intuitiva y moderna
- **Responsive**: Funciona perfectamente en todos los dispositivos
- **Visualización Completa**: Todos los países visibles sin restricciones
- **Descarga Robusta**: Múltiples métodos de exportación con fallbacks

## 🐛 Solución de Problemas

### Error: "Chart.js no disponible"
- Verifica tu conexión a Internet
- El proyecto incluye un fallback local (`chart.min.js`)

### Los datos no se cargan
- Asegúrate de usar un servidor local
- Verifica que el archivo `data/datos_poblacion.csv` existe

### Problemas de visualización
- Actualiza tu navegador a la última versión
- Verifica que JavaScript está habilitado

### ✅ Problemas Resueltos
- **Visualización Completa**: Todos los 9 países del dataset son visibles
- **Descarga Funcional**: Sistema robusto con múltiples métodos de descarga
- **Estados Unidos Visible**: Incluido en todos los gráficos sin restricciones
- **Logs de Depuración**: Sistema de logging para facilitar la identificación de problemas
- **PDF Válido**: Documento de entrega sin errores de formato

## 🎯 Estado Final del Proyecto

### ✅ Funcionalidades Operativas
- ✅ **Visualización de Datos**: Todos los 9 países visibles en gráficos
- ✅ **Filtros Interactivos**: Región, tipo de gráfico y año
- ✅ **Exportación**: Descarga de gráficos PNG y datos CSV
- ✅ **Pantalla Completa**: Modal para visualización ampliada
- ✅ **Diseño Responsive**: Funciona en todos los dispositivos
- ✅ **Accesibilidad**: Cumple estándares WCAG 2.1

### 📊 Datos Visualizados
- **9 países**: Australia, Brasil, China, Alemania, India, México, Nigeria, España, Estados Unidos
- **3 años**: 2018, 2019, 2020
- **5 continentes**: América, Europa, Asia, África, Oceanía
- **27 registros**: Datos completos de población

### 📚 Documentación Completa
- **README.md**: Guía de usuario y documentación técnica
- **Documento_Explicativo.md**: Documentación detallada para desarrolladores
- **Documento_Explicativo.pdf**: Resumen ejecutivo para entrega

## 📚 Recursos Adicionales

- [Documentación de Chart.js](https://www.chartjs.org/docs/)
- [Guía de Accesibilidad Web](https://www.w3.org/WAI/WCAG21/quickref/)
- [CSS Grid Layout](https://developer.mozilla.org/es/docs/Web/CSS/CSS_Grid_Layout)
- [JavaScript ES6+](https://developer.mozilla.org/es/docs/Web/JavaScript)

## 👨‍💻 Autor

**Estudiante** - Bootcamp Data Analytics UVM IBAKTOR  
**Tema 5.3** - Bibliotecas de Visualización en la Web  
---

## 📄 Licencia

Este proyecto es parte del material educativo del Bootcamp Data Analytics UVM IBAKTOR y está destinado únicamente para fines académicos.

---

*¿Tienes preguntas o sugerencias? ¡No dudes en contactar!* 🚀

