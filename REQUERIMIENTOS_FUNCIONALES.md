# REQUERIMIENTOS FUNCIONALES - SSTMON ¡ATRAPA EL RIESGO! IPERC QUEST

## 📋 Información General del Proyecto

| Aspecto | Descripción |
|--------|------------|
| **Nombre del Sistema** | SSTMON ¡ATRAPA EL RIESGO! IPERC QUEST |
| **Objetivo** | Gamificar la capacitación en Seguridad y Salud en el Trabajo (SST) mediante un juego interactivo tipo Pokémon |
| **Versión** | 1.0 |
| **Fecha de Creación** | 05/05/2026 |

---

## 🎯 Objetivos del Sistema

1. **Gamificación de Capacitación SST**: Transformar la capacitación en SST en una experiencia lúdica y atractiva
2. **Evaluación de Conocimientos**: Evaluar el conocimiento en diferentes áreas de riesgos laborales mediante preguntas específicas
3. **Generación de Certificados**: Emitir certificados de participación a usuarios que aprueben (≥8/10 respuestas correctas)
4. **Administración de Participantes**: Proporcionar un panel administrativo para monitorear y gestionar participantes y resultados

---

## 👥 Actores del Sistema

### 1. **Usuario Participante**
- Persona que participa en el juego/capacitación de SST
- Puede completar una misión una o más veces
- Accede a la página de inicio del juego

### 2. **Administrador**
- Gestiona el sistema de participantes
- Visualiza reportes y estadísticas
- Accede mediante credenciales al portal administrativo
- Descarga certificados y listados de participantes

### 3. **Sistema (Backend)**
- Genera códigos QR únicos
- Almacena datos de participantes y resultados
- Valida respuestas
- Genera certificados

---

## 📱 MÓDULO 1: PANTALLA DE INICIO (USUARIO PARTICIPANTE)

### RF-1.1: Registro Inicial del Participante
**Descripción**: Al ingresar a la aplicación, el usuario debe registrarse con sus datos básicos

**Campos Requeridos**:
- Nombre Completo (texto, obligatorio, máx 100 caracteres)
- Documento de Identidad / DNI (texto, obligatorio, único en sistema, máx 15 caracteres)
- Cargo (dropdown, obligatorio, opciones predefinidas del sistema)
- Foto del participante (imagen opcional, formatos: JPG, PNG)

**Validaciones**:
- El DNI debe ser único (no permitir duplicados)
- Nombre completo debe contener al menos 2 palabras
- Cargo debe ser seleccionado de una lista predefinida
- Los campos obligatorios no pueden estar vacíos

**Criterios de Aceptación**:
- ✅ El formulario captura correctamente los datos
- ✅ Se validan los campos antes de permitir avanzar
- ✅ Se muestra mensaje de error si DNI ya existe
- ✅ Se permite captura opcional de foto del participante

### RF-1.2: Botón "Comenzar Misión"
**Descripción**: Un botón prominente que inicia el proceso de selección de misión

**Funcionalidad**:
- Valida que todos los datos obligatorios estén completos
- Redirige a la pantalla de selección de pokebolas (misiones)
- Si hay errores de validación, muestra mensajes descriptivos

**Criterios de Aceptación**:
- ✅ Botón es claramente visible y funcional
- ✅ Solo se habilita si el formulario es válido
- ✅ Redirige correctamente a selección de misiones

---

## 🎮 MÓDULO 2: SELECCIÓN DE MISIÓN (POKEBOLAS)

### RF-2.1: Visualización de Tres Pokebolas (Misiones)
**Descripción**: Presentar 3 opciones de misiones diferentes, cada una representada por una pokebola

**Misiones Disponibles**:
1. **Misión 1**: Trabajo en Altura
   - Descripción: "Cada la calidad"
   - Foco: Seguridad en trabajos en altura
   
2. **Misión 2**: Trabajos en Vía Pública
   - Descripción: "Cuida el entorno"
   - Foco: Seguridad en espacios públicos y vías
   
3. **Misión 3**: Energías Peligrosas
   - Descripción: "Controla la energía"
   - Foco: Manejo seguro de energías peligrosas

**Presentación Visual**:
- Cada pokebola se muestra como una opción clickeable
- Incluye ícono temático, nombre de misión y descripción corta
- Estado visual diferencia misión seleccionada

**Criterios de Aceptación**:
- ✅ Las 3 misiones se visualizan correctamente
- ✅ Cada misión es seleccionable mediante click
- ✅ La interfaz es intuitiva y atractiva (temática Pokémon)

### RF-2.2: Selección de Misión
**Descripción**: El usuario elige una única misión de las 3 disponibles

**Funcionalidad**:
- Solo permite seleccionar una misión
- Muestra feedback visual de la selección
- Proporciona botón para iniciar la misión seleccionada

**Criterios de Aceptación**:
- ✅ Solo una pokebola puede estar seleccionada al mismo tiempo
- ✅ Se muestra claramente cuál está seleccionada
- ✅ Permite cambiar de selección antes de iniciar

---

## ❓ MÓDULO 3: CUESTIONARIO / PREGUNTAS

### RF-3.1: Presentación de Preguntas por Misión
**Descripción**: Después de seleccionar una misión, se presentan 10 preguntas específicas de esa misión

**Características**:
- **Cantidad**: 10 preguntas por misión
- **Formato**: Opción múltiple con 4 alternativas cada una
- **Identificación**: Numeradas (Pregunta 1 de 10, Pregunta 2 de 10, etc.)
- **Progreso**: Barra de progreso visual indicando avance

**Contenido de Cada Pregunta**:
- Enunciado/Pregunta (texto descriptivo)
- 4 opciones de respuesta (alternativas A, B, C, D)
- Indicador de pregunta actual

**Criterios de Aceptación**:
- ✅ Se muestran exactamente 10 preguntas
- ✅ Cada pregunta tiene 4 alternativas
- ✅ El progreso es visible al usuario
- ✅ El contenido es específico según la misión seleccionada

### RF-3.2: Selección de Respuesta
**Descripción**: El usuario selecciona una alternativa como respuesta

**Funcionalidad**:
- Las alternativas son clickeables
- Muestra feedback visual de la selección (destacado)
- Permite cambiar de respuesta antes de confirmar

**Criterios de Aceptación**:
- ✅ Las alternativas son claramente seleccionables
- ✅ Se puede visualizar cuál está seleccionada
- ✅ Se puede cambiar de opción

### RF-3.3: Validación y Feedback Inmediato
**Descripción**: Tras seleccionar una respuesta, se valida y se muestra feedback

**Comportamiento**:
- **Si es Correcta**:
  - Muestra mensaje de confirmación positivo
  - Destaca la respuesta en color verde
  - Suma 1 punto al total
  
- **Si es Incorrecta**:
  - Muestra mensaje indicando que es incorrecta
  - Destaca la respuesta seleccionada en color rojo
  - Muestra la respuesta correcta en verde
  - NO suma punto
  - Muestra explicación/razón (opcional)

**Criterios de Aceptación**:
- ✅ Feedback inmediato y claro
- ✅ Muestra la respuesta correcta si es incorrecta
- ✅ Contabiliza puntos correctamente
- ✅ Permite continuar a la siguiente pregunta

### RF-3.4: Navegación entre Preguntas
**Descripción**: El usuario avanza entre preguntas

**Funcionalidad**:
- Botón "Siguiente" después de responder
- Botón "Anterior" para revisar preguntas previas (sin cambiar respuesta)
- Deshabilitado el botón "Anterior" en pregunta 1
- Deshabilitado el botón "Siguiente" en pregunta 10

**Criterios de Aceptación**:
- ✅ Navegación entre preguntas es fluida
- ✅ Se mantienen las respuestas seleccionadas
- ✅ Los botones se habilitan/deshabilitan correctamente

---

## 🏆 MÓDULO 4: RESULTADOS Y MEDALLAS

### RF-4.1: Cálculo de Puntaje Final
**Descripción**: Al finalizar las 10 preguntas, el sistema calcula el puntaje total

**Lógica**:
- Respuestas Correctas: 1 punto por respuesta correcta
- Respuestas Incorrectas: 0 puntos
- Puntaje Máximo: 10 puntos
- Puntaje Mínimo para Aprobar: 8 puntos (80%)

**Criterios de Aceptación**:
- ✅ Puntaje se calcula correctamente
- ✅ Se identifica si es aprobado (≥8) o desaprobado (<8)

### RF-4.2: Asignación y Visualización de Medalla
**Descripción**: Según el puntaje final, se asigna una medalla de desempeño

**Escala de Medallas**:
| Puntaje | Medalla | Color | Descripción |
|---------|---------|-------|-------------|
| 10 | EXPLORADOR | Oro | Perfectamente Identificado |
| 9 | ANALISTA | Plata | Evaluado el riesgo |
| 8 | EXPERTO | Bronce | Aplica los controles |
| < 8 | No Aplica* | Gris | No aprobó - Sin medalla |

*Si el usuario no aprueba, no recibe medalla ni certificado, pero sí puede ver su puntaje

**Visualización**:
- Pantalla con resultado destacado
- Medalla mostrada prominentemente con animación
- Puntaje final: X/10 y Porcentaje: Y%
- Mensaje de felicitación personalizado

**Criterios de Aceptación**:
- ✅ Medalla correcta según puntaje
- ✅ Visualización atractiva y motivadora
- ✅ Se muestra claramente el puntaje y porcentaje

### RF-4.3: Resultado de Desaprobación
**Descripción**: Si el usuario obtiene menos de 8 puntos, se muestra pantalla de desaprobación

**Elementos**:
- Mensaje de "No Aprobado"
- Puntaje obtenido (X/10)
- Puntuación necesaria para aprobar (8/10)
- Opción para "Intentar de Nuevo" o "Volver al Inicio"

**Criterios de Aceptación**:
- ✅ Pantalla motiva a intentar nuevamente
- ✅ Permite reintentos sin límite
- ✅ Facilita volver al inicio para cambiar datos o misión

---

## 📜 MÓDULO 5: CERTIFICADO DE PARTICIPACIÓN

### RF-5.1: Previsualización de Certificado
**Descripción**: Para usuarios que aprueban (≥8 puntos), se muestra previsualización del certificado

**Datos Mostrados en Certificado**:
- Nombre del participante
- DNI del participante
- Fecha de certificación (fecha actual)
- Misión completada (nombre de la pokebola/misión)
- Puntaje obtenido
- Porcentaje alcanzado
- Medalla lograda
- Código de Certificado: 6 dígitos aleatorios alfanuméricos
- Sello institucional

**Diseño**:
- Formato horizontal (landscape)
- Colores temáticos de SST y Pokémon
- Logo y sello de institución
- Firma digital/sello de autenticidad

**Criterios de Aceptación**:
- ✅ Previsualización es clara y legible
- ✅ Todos los datos se muestran correctamente
- ✅ Diseño es profesional pero lúdico

### RF-5.2: Generación de Código Único de Certificado
**Descripción**: Sistema genera un código único para cada certificado

**Especificaciones del Código**:
- Formato: 6 caracteres alfanuméricos (A-Z, 0-9)
- Ejemplo: ABC123, X5K9P2
- Único en el sistema (no se repite entre participantes)
- Generado automáticamente al aprobar
- Mostrado en el certificado para identificación

**Validación**:
- Antes de generar, verifica que no exista en BD
- Si existe, regenera automáticamente
- Algoritmo: Generador de códigos aleatorios con validación de duplicados

**Criterios de Aceptación**:
- ✅ Código de 6 caracteres generado correctamente
- ✅ Códigos son únicos (no hay duplicados)
- ✅ Formato es consistente
- ✅ Se asocia correctamente al participante

### RF-5.3: Descarga del Certificado
**Descripción**: Usuario puede descargar el certificado como PDF

**Funcionalidad**:
- Botón "Descargar Certificado" en PDF
- Nombre de archivo: `Certificado_SSTMON_[DNI]_[FECHA].pdf`
- Incluye código QR con información del certificado (opcional)
- Resolución: 300 DPI para impresión

**Criterios de Aceptación**:
- ✅ PDF se genera correctamente
- ✅ Nombre de archivo es descriptivo
- ✅ Documento es imprimible y legible
- ✅ Incluye código QR si está implementado

---

## 👨‍💼 MÓDULO 6: PORTAL ADMINISTRATIVO

### RF-6.1: Acceso Administrativo (/login)
**Descripción**: Acceso seguro al portal administrativo mediante credenciales

**Requisitos**:
- URL: `/login` o `/admin/login`
- Autenticación con Usuario y Contraseña
- Validación de credenciales contra BD
- Sesión de administrador protegida por JWT/token
- Timeout de sesión: 30 minutos de inactividad

**Criterios de Aceptación**:
- ✅ Login funciona correctamente
- ✅ Rechaza credenciales inválidas
- ✅ Sesión se mantiene segura
- ✅ Logout funciona

### RF-6.2: Dashboard Administrativo
**Descripción**: Pantalla principal del panel administrativo con resumen de estadísticas

**Métricas Mostradas**:
1. **Total de Participantes**: Número total de usuarios que han participado
2. **Total de Aprobados**: Cantidad de participantes con puntaje ≥8
3. **Total de Desaprobados**: Cantidad de participantes con puntaje <8
4. **Porcentaje de Aprobación**: Cálculo automático (Aprobados / Total * 100)
5. **Promedio de Puntaje**: Promedio de todas las puntuaciones
6. **Participantes por Misión**: Desglose de participantes por cada misión
7. **Participantes por Cargo**: Desglose de participantes por cargo

**Visualización**:
- Tarjetas con números grandes y destacados
- Gráficos (pastel, barras) para visualización
- Fechas de actualización
- Filtros por rango de fechas (opcional)

**Criterios de Aceptación**:
- ✅ Las métricas se calculan correctamente
- ✅ Datos se actualizan en tiempo real
- ✅ Gráficos se muestran claramente
- ✅ Información es precisa

### RF-6.3: Listado de Participantes
**Descripción**: Tabla completa de todos los participantes con sus resultados

**Columnas de Tabla**:
| Columna | Descripción |
|---------|------------|
| ID | Identificador único del participante |
| Nombre Completo | Nombre del participante |
| DNI | Documento de identidad |
| Cargo | Puesto del participante |
| Misión | Misión que realizó |
| Puntaje | Resultado (X/10) |
| Porcentaje | Porcentaje de aciertos |
| Estado | Aprobado / Desaprobado |
| Medalla | Medalla obtenida (si aplica) |
| Código Certificado | Código único (si aprobó) |
| Fecha Participación | Fecha y hora de realización |
| Acciones | Botones: Ver Certificado, Descargar, Eliminar |

**Funcionalidades**:
- **Búsqueda**: Por nombre, DNI, cargo
- **Filtros**: Por estado (aprobado/desaprobado), misión, rango de fechas
- **Ordenamiento**: Por cualquier columna
- **Paginación**: 10, 25, 50 registros por página
- **Exportar**: Opción para descargar tabla en Excel

**Criterios de Aceptación**:
- ✅ Tabla muestra todos los participantes
- ✅ Búsqueda y filtros funcionan correctamente
- ✅ Datos son precisos y actualizados
- ✅ Exportación genera archivo válido

### RF-6.4: Visualización de Certificados
**Descripción**: Vista previa de certificados emitidos

**Funcionalidad**:
- En el listado de participantes, opción "Ver Certificado"
- Abre modal con previsualización del certificado
- Incluye botón para descargar en PDF
- Permite compartir mediante link (opcional)

**Criterios de Aceptación**:
- ✅ Certificado se visualiza claramente
- ✅ Datos son correctos
- ✅ Descarga funciona
- ✅ Modal es responsive

### RF-6.5: Reportes Administrativos
**Descripción**: Generación de reportes para análisis

**Reportes Disponibles**:
1. **Reporte de Aprobación**: Aprobados vs Desaprobados por misión
2. **Reporte por Cargo**: Análisis de desempeño por puesto
3. **Reporte Histórico**: Seguimiento temporal de participación
4. **Reporte de Medallas**: Distribución de medallas obtenidas

**Formatos de Exportación**:
- PDF
- Excel (.xlsx)
- CSV

**Criterios de Aceptación**:
- ✅ Reportes se generan correctamente
- ✅ Datos son precisos y completos
- ✅ Exportación en múltiples formatos funciona
- ✅ Diseño es legible

---

## 💾 MÓDULO 7: ALMACENAMIENTO DE DATOS

### RF-7.1: Base de Datos
**Descripción**: Estructura de datos del sistema

**Tablas Principales**:

#### Tabla: Participantes
```
- id (PK, UUID)
- nombre_completo (VARCHAR)
- dni (VARCHAR, UNIQUE)
- cargo (VARCHAR)
- foto_url (VARCHAR, NULL)
- fecha_registro (TIMESTAMP)
- estado (ACTIVO/INACTIVO)
```

#### Tabla: Resultados
```
- id (PK, UUID)
- participante_id (FK)
- mision_id (FK)
- puntaje_total (INT 0-10)
- porcentaje (DECIMAL 0-100)
- estado (APROBADO/DESAPROBADO)
- medalla (VARCHAR, NULL)
- codigo_certificado (VARCHAR, UNIQUE)
- fecha_participacion (TIMESTAMP)
- respuestas_detalle (JSON)
```

#### Tabla: Misiones
```
- id (PK, UUID)
- nombre (VARCHAR)
- descripcion (VARCHAR)
- tipo (TRABAJO_ALTURA/VIA_PUBLICA/ENERGIAS_PELIGROSAS)
```

#### Tabla: Preguntas
```
- id (PK, UUID)
- mision_id (FK)
- enunciado (TEXT)
- opcion_a (VARCHAR)
- opcion_b (VARCHAR)
- opcion_c (VARCHAR)
- opcion_d (VARCHAR)
- respuesta_correcta (CHAR: A,B,C,D)
- explicacion (TEXT, NULL)
```

#### Tabla: Administradores
```
- id (PK, UUID)
- usuario (VARCHAR, UNIQUE)
- password_hash (VARCHAR)
- email (VARCHAR)
- fecha_creacion (TIMESTAMP)
- estado (ACTIVO/INACTIVO)
```

**Criterios de Aceptación**:
- ✅ Estructura soporta todos los requisitos
- ✅ Índices en columnas de búsqueda frecuente
- ✅ Integridad referencial mediante FKs
- ✅ Datos sensibles encriptados

---

## 🔒 MÓDULO 8: SEGURIDAD Y VALIDACIONES

### RF-8.1: Validaciones de Entrada
**Descripción**: Validación de datos ingresados por usuarios

**Validaciones**:
- **Nombre Completo**: Mínimo 2 palabras, máximo 100 caracteres, solo letras y espacios
- **DNI**: Máximo 15 caracteres, números válidos, no duplicados
- **Cargo**: Selección de lista predefinida
- **Respuestas**: Solo acepta A, B, C, o D

**Criterios de Aceptación**:
- ✅ Valida formato de entrada
- ✅ Rechaza datos inválidos
- ✅ Muestra mensajes de error claros

### RF-8.2: Prevención de Duplicados (DNI)
**Descripción**: No permite registrar dos participantes con el mismo DNI

**Funcionalidad**:
- Verifica DNI contra BD antes de registrar
- Si existe, muestra error y permite actualizar datos
- O permite reintentar con otro DNI

**Criterios de Aceptación**:
- ✅ No hay duplicados de DNI
- ✅ Mensaje de error es claro

### RF-8.3: Protección de Sesión Administrativa
**Descripción**: Sesión de administrador protegida

**Medidas**:
- Token JWT con expiración
- Logout automático después de 30 min inactividad
- Contraseñas almacenadas con hash (bcrypt)
- HTTPS para transmisión de datos sensibles

**Criterios de Aceptación**:
- ✅ Sesión no se puede acceder sin login
- ✅ Token expira correctamente
- ✅ Logout funciona

---

## 📊 MÓDULO 9: REPORTES Y AUDITORÍA

### RF-9.1: Auditoría de Participaciones
**Descripción**: Registro de todas las participaciones para auditoría

**Datos Auditados**:
- Fecha y hora de participación
- Participante (DNI, nombre)
- Misión realizada
- Respuestas dadas
- Puntaje obtenido
- Certificado generado (si aplica)

**Criterios de Aceptación**:
- ✅ Todos los datos se registran correctamente
- ✅ Historial es inmutable
- ✅ Se puede filtrar por rango de fechas

---

## 🎨 MÓDULO 10: INTERFAZ DE USUARIO

### RF-10.1: Diseño Responsive
**Descripción**: La aplicación se adapta a diferentes dispositivos

**Soportados**:
- Desktop (1920x1080 en adelante)
- Tablets (768px a 1024px)
- Móviles (320px a 767px)

**Criterios de Aceptación**:
- ✅ Interfaz es usable en todos los tamaños
- ✅ Elementos se ajustan correctamente
- ✅ Texto es legible

### RF-10.2: Temática Visual (Pokémon SST)
**Descripción**: Interfaz con temática de Pokémon adaptada a SST

**Elementos Visuales**:
- Colores característicos de Pokémon (rojo, amarillo, azul)
- Personajes/Pokémon temáticos de SST (Pikasst, Squirtlesst, etc.)
- Animaciones lúdicas y atractivas
- Íconos temáticos para cada misión
- Medallas con diseño de badges

**Criterios de Aceptación**:
- ✅ Diseño es atractivo y coherente
- ✅ Temática es evidente
- ✅ No interfiere con usabilidad

---

## ⚡ MÓDULO 11: PERFORMANCE Y ESCALABILIDAD

### RF-11.1: Tiempo de Carga
**Descripción**: Sistema debe responder rápidamente

**Objetivos**:
- Página de inicio: < 2 segundos
- Carga de preguntas: < 1 segundo
- Cálculo de resultados: < 500ms
- Descarga de certificado: < 3 segundos

**Criterios de Aceptación**:
- ✅ Tiempos están dentro de límites
- ✅ Se optimizan consultas y assets

### RF-11.2: Escalabilidad
**Descripción**: Sistema puede manejar múltiples participantes simultáneamente

**Capacidad**:
- Mínimo 1000 participantes simultáneos
- Máximo 100 participantes por minuto

**Criterios de Aceptación**:
- ✅ No hay degradación de performance
- ✅ BD maneja volumen de datos

---

## 🔄 FLUJOS DE USUARIO

### Flujo 1: Participante - Inicio a Certificado
```
1. Usuario ingresa a aplicación
2. Completa formulario (Nombre, DNI, Cargo)
3. Hace clic en "Comenzar Misión"
4. Selecciona una de 3 pokebolas (misiones)
5. Responde 10 preguntas (feedback inmediato)
6. Ve resultado con medalla (si aplica)
7. Si aprueba (≥8), visualiza certificado
8. Descarga certificado en PDF
```

### Flujo 2: Administrador - Login a Dashboard
```
1. Accede a /login
2. Ingresa credenciales
3. Ve dashboard con métricas
4. Puede filtrar listado de participantes
5. Visualiza certificados específicos
6. Genera reportes y exporta datos
7. Hace logout
```

---

## 📋 CRITERIOS DE ACEPTACIÓN GLOBALES

- ✅ Sistema funciona en navegadores modernos (Chrome, Firefox, Safari, Edge)
- ✅ Datos se guardan correctamente en BD
- ✅ Reportes se generan sin errores
- ✅ No hay pérdida de datos durante participación
- ✅ Certificados se generan correctamente
- ✅ Códigos de certificado son únicos
- ✅ Admin puede ver todos los datos de participantes
- ✅ Interfaz es intuitiva y atractiva
- ✅ Sistema es responsive en todos los dispositivos
- ✅ Performance es adecuado

---

## 🚫 EXCLUSIONES Y LIMITACIONES

- **No incluye**: Sistema de pagos
- **No incluye**: Integración con redes sociales
- **No incluye**: Múltiples idiomas (solo español)
- **No incluye**: Sistema de notificaciones por email
- **Limitación**: Un participante completa una misión por vez
- **Limitación**: Certificados solo para aprobados (≥8 puntos)

---

## 📅 CRONOGRAMA ESTIMADO

| Fase | Duración | Actividades |
|------|----------|------------|
| Diseño | 1 semana | Mockups, arquitectura, BDD |
| Desarrollo Backend | 2 semanas | API, BD, lógica |
| Desarrollo Frontend | 2 semanas | Interfaz, juego, admin |
| Testing | 1 semana | QA manual y automatizado |
| Deploy | 1 semana | Preparación y lanzamiento |
| **Total** | **~7 semanas** | |

---

## 📌 NOTAS IMPORTANTES

1. **Diseño Gamificado**: Mantener atracción lúdica sin sacrificar profesionalismo
2. **Accesibilidad**: Seguir estándares WCAG 2.1 nivel AA
3. **Datos Sensibles**: Proteger información de participantes (DNI, datos personales)
4. **Certificados**: Implementar mecanismo para evitar falsificación
5. **Reintentabilidad**: Permitir participantes intentar múltiples veces
6. **Retroalimentación**: Mostrar respuesta correcta cuando falla (educativo)
7. **Motivación**: Diseño debe motivar a completar y mejorar

---

**Documento versión 1.0 | Fecha: 05/05/2026 | Estado: Aprobado para desarrollo**
