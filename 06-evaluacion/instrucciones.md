# 🎯 Evaluación Práctica: Dominio de Visual Studio Code
**Nivel:** Intermedio - Avanzado | **Duración Estimada:** 30 a 45 minutos
**Dirigido a:** Estudiantes de Grado 10° (Programación de Software)

Esta evaluación tiene como objetivo medir la agilidad, precisión y conocimiento técnico adquiridos en el uso de Visual Studio Code tras finalizar el curso de velocidad de codificación. En lugar de evaluar conceptos teóricos de programación, nos enfocaremos en **cómo interactúas con el editor** para resolver tareas cotidianas en una fracción de segundo.

---

## 🛠️ Estructura de la Evaluación

La evaluación está organizada en **5 Módulos Prácticos** que se encuentran distribuidos en dos archivos en esta misma carpeta:
1. [`evaluacion-practica.ts`](file:///d:/Programacion/cavirey/10/vscode/vscode-course-main/src/06-evaluacion/evaluacion-practica.ts) - Ejercicios de TypeScript, multi-cursor, refactorización y tipado rápido.
2. [`evaluacion-practica.html`](file:///d:/Programacion/cavirey/10/vscode/vscode-course-main/src/06-evaluacion/evaluacion-practica.html) - Ejercicios de HTML5, Emmet Wrap, estructuración y velocidad de maquetado.
3. [`datos.json`](file:///d:/Programacion/cavirey/10/vscode/vscode-course-main/src/06-evaluacion/datos.json) - Archivo JSON fuente para la prueba de extensiones.

---

## 📝 Módulos a Evaluar y Rúbrica de Desempeño

### Módulo 1: Edición y Movimiento Rápido de Líneas (20%)
*   **Archivo:** `evaluacion-practica.ts` (Sección 1)
*   **Objetivos:**
    *   Ordenar una lista cronológica usando atajos de movimiento sin cortar y pegar.
    *   Eliminar líneas erróneas o duplicadas de un solo golpe de teclado.
    *   Comentar bloques de código de prueba de forma instantánea.
*   **Atajos Clave (Windows / Mac):**
    *   Mover línea: `Alt + ↑ / ↓`  |  `⌥ + ↑ / ↓`
    *   Borrar línea: `Ctrl + Shift + K`  |  `⇧ + ⌘ + K`
    *   Comentar bloque: `Ctrl + /`  |  `⌘ + /`

### Módulo 2: Multi-Cursor y Formateo Simultáneo (20%)
*   **Archivo:** `evaluacion-practica.ts` (Sección 2)
*   **Objetivos:**
    *   Convertir una lista cruda de strings desordenados en un arreglo de objetos TypeScript estructurado.
    *   Crear múltiples cursores paralelos para agregar comillas, llaves y comas simultáneamente.
    *   Transformar texto seleccionado a Mayúsculas/Minúsculas usando comandos del editor.
*   **Atajos Clave (Windows / Mac):**
    *   Múltiples cursores: `Ctrl + Alt + ↑ / ↓`  |  `⌥ + ⌘ + ↑ / ↓`
    *   Transformar a Mayúsculas: *Configurar atajo* o usar la Paleta (`Ctrl + Shift + P` -> *Transform to Uppercase*).

### Módulo 3: Navegación de Símbolos y Refactorización Inteligente (20%)
*   **Archivo:** `evaluacion-practica.ts` (Sección 3)
*   **Objetivos:**
    *   Navegar rápidamente por los métodos y propiedades de una clase usando el buscador de símbolos del archivo.
    *   Renombrar una clase de forma segura en todo el archivo usando "Rename Symbol" de modo que no altere las cadenas de texto (strings) ni los comentarios del mismo nombre.
*   **Atajos Clave (Windows / Mac):**
    *   Buscador de símbolos en archivo: `Ctrl + Shift + O`  |  `⇧ + ⌘ + O`
    *   Renombrar símbolo de forma segura: `F2`  |  `F2`

### Módulo 4: Snippets de Código Personalizados (20%)
*   **Archivo:** `evaluacion-practica.ts` (Sección 4)
*   **Objetivos:**
    *   Crear o utilizar un snippet personalizado para generar estructuras repetitivas en segundos.
    *   En este ejercicio, los estudiantes deben usar el snippet `clg` para depuración o crear uno rápido para estructurar una clase modelo en TypeScript (`c-class`).
*   **Flujo Esperado:**
    *   Escribir el prefijo del snippet y presionar `Tab` o `Enter` para expandir la estructura predefinida.

### Módulo 5: Emmet Wrap y Extensiones de Productividad (20%)
*   **Archivos:** `evaluacion-practica.html` y `datos.json`
*   **Objetivos:**
    *   Envolver fragmentos de texto existentes en etiquetas HTML dinámicas usando **Emmet: Wrap with Abbreviation**.
    *   Utilizar la extensión **Paste JSON as Code** para generar tipos o interfaces complejas a partir de un archivo JSON (`datos.json`) en un instante.
*   **Atajos Clave (Windows / Mac):**
    *   Paleta de comandos: `Ctrl + Shift + P` -> *Emmet: Wrap with Abbreviation*  |  `⇧ + ⌘ + P`
    *   Pegar JSON como código: `Ctrl + Shift + P` -> *Open Quick Type* o *Paste JSON as Code*.

---

## 📊 Criterios de Evaluación para el Docente

| Nivel de Desempeño | Descripción | Calificación |
| :--- | :--- | :--- |
| **Superior (Avanzado)** | Resuelve todas las tareas utilizando exclusivamente atajos de teclado y herramientas integradas (multi-cursor, F2, Emmet) sin usar el mouse. Finaliza en menos de 25 minutos. | 4.6 - 5.0 |
| **Alto (Intermedio-Alto)**| Resuelve las tareas usando atajos, pero depende ocasionalmente del mouse para clics de cursor. Todo el código queda idéntico al "Objetivo Final". Finaliza entre 25 y 35 minutos. | 4.0 - 4.5 |
| **Básico (Intermedio)** | Resuelve la mayoría de tareas, pero comete algunos errores manuales o edita línea por línea algunas secciones en vez de usar multi-cursor. Tardanza de 35 a 45 minutos. | 3.0 - 3.9 |
| **Bajo (Insuficiente)**  | No logra aplicar los conceptos de multi-cursor ni Emmet Wrap, editando el código de forma manual tradicional. Excede el tiempo límite de 45 minutos. | 1.0 - 2.9 |

---

## 🚀 ¡Instrucciones para iniciar la prueba!
1. Abre esta carpeta en VS Code.
2. Abre los archivos [`evaluacion-practica.ts`](file:///d:/Programacion/cavirey/10/vscode/vscode-course-main/src/06-evaluacion/evaluacion-practica.ts) y [`evaluacion-practica.html`](file:///d:/Programacion/cavirey/10/vscode/vscode-course-main/src/06-evaluacion/evaluacion-practica.html).
3. Lee detalladamente los comentarios y objetivos descritos al inicio de cada sección.
4. **¡Muestra tu destreza técnica minimizando el uso del mouse y maximizando los atajos de teclado!**
