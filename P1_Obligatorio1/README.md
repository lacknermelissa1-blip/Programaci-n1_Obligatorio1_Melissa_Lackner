# ArtExpo — Gestor de Exposiciones de Arte

**Estudiante:** Melissa Lackner
**Número de estudiante:** 307163
**Asignatura:** Programación 1
**Instancia:** Obligatorio 1

---

## Descripción del sistema

ArtExpo es un gestor web de exposiciones de arte que permite explorar, filtrar y conocer en detalle las exposiciones disponibles en distintos museos y galerías. El sistema presenta información actualizada sobre fechas, disponibilidad, artistas y temáticas.

---

## Funcionalidades implementadas

### Página de inicio
- Slider de imágenes automático con pausa al pasar el mouse
- Cuenta regresiva a la próxima exposición por abrir
- Sección de exposiciones destacadas seleccionadas aleatoriamente
- Sección de últimas incorporaciones ordenadas por fecha

### Catálogo
- Listado completo de exposiciones generado dinámicamente desde JavaScript
- Filtro en tiempo real por título o artista
- Filtro por museo, temática y tags mediante selects
- Contador de resultados
- Mensaje cuando no hay resultados

### Detalle
- Vista completa de cada exposición cargada dinámicamente según el ID en la URL
- Galería de imágenes con miniaturas seleccionables
- Badge de cupos disponibles basado en la comparación de visitantes y capacidad
- Indicador de apto para toda la familia basado en dato booleano
- Sección de exposiciones relacionadas por temática o museo

### Formulario de sugerencias
- 8 campos de entrada (nombre, email, título, museo, año, valoración, temática, comentario)
- Validación completa mediante JavaScript
- Mensajes de error específicos por campo
- Mensaje de confirmación al enviar correctamente

---

## Regla de negocio

Se comparan los campos `visitantes` y `capacidad` de cada exposición para determinar si hay cupos disponibles. El resultado se muestra visualmente tanto en el catálogo como en el detalle de cada exposición.

---

## Uso de Inteligencia Artificial Generativa

Durante el desarrollo se utilizaron las herramientas **Claude (Anthropic)** y **ChatGPT (OpenAI)** como apoyo en el proceso. Su uso se limitó a consultas puntuales para resolver dudas de sintaxis y estructura. La lógica, estructura general y decisiones de implementación son de autoría propia.
