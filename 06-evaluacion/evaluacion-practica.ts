// ============================================================================
// 🎯 EVALUACIÓN PRÁCTICA DE VISUAL STUDIO CODE
// Nivel: Intermedio - Avanzado
//
// INSTRUCCIONES:
// - Realiza cada tarea siguiendo las indicaciones de los comentarios.
// - Intenta usar únicamente el teclado (atajos de teclado) para resolverlas.
// - Al finalizar, tu código en cada sección debe coincidir con el "Objetivo final".
// ============================================================================

// ==========================================
// 🚀 TAREA 1: Edición y Movimiento Rápido de Líneas (20%)
//
// Instrucciones:
//   1. Reordena la cronología de consolas de PlayStation para que queden en orden (1, 2, 3, 4, 5).
//      👉 TIP: Usa [ Alt + ↑ / ↓ ] (Windows) o [ ⌥ + ↑ / ↓ ] (Mac). ¡NO uses cortar y pegar!
//   2. Elimina todas las líneas marcadas con "ELIMINAR-LINEA" de un solo golpe.
//      👉 TIP: Usa [ Ctrl + Shift + K ] o [ ⇧ + ⌘ + K ].
//   3. Comenta la sección de código de depuración (líneas de logs) al final de esta tarea.
//      👉 TIP: Selecciona las líneas y usa [ Ctrl + / ] o [ ⌘ + / ].
// ==========================================

// --- INICIO DE LA TAREA 1 ---

// 1. Reordenar y limpiar:
const playstation5 = 'PlayStation 5 (Lanzamiento: 2020)';
const ELIMINAR_1 = 'Esta línea es basura y debe ser eliminada'; // ELIMINAR-LINEA
const playstation1 = 'PlayStation 1 (Lanzamiento: 1994)';
const playstation3 = 'PlayStation 3 (Lanzamiento: 2006)';
const ELIMINAR_2 = 'Esta línea también debe ser borrada'; // ELIMINAR-LINEA
const playstation2 = 'PlayStation 2 (Lanzamiento: 2000)';
const playstation4 = 'PlayStation 4 (Lanzamiento: 2013)';
const ELIMINAR_3 = 'Elimíname por favor'; // ELIMINAR-LINEA

// 2. Comentar esta sección completa de depuración de una sola vez:
console.log('Depurando sistema...');
console.log('Cargando registros temporales...');
console.log('Error controlado en puerto 8080');
console.log('Terminado con código de éxito 0');

// --- FIN DE LA TAREA 1 ---
// 💡 OBJETIVO FINAL ESPERADO (Sin comentarios adicionales ni líneas basura):
// const playstation1 = 'PlayStation 1 (Lanzamiento: 1994)';
// const playstation2 = 'PlayStation 2 (Lanzamiento: 2000)';
// const playstation3 = 'PlayStation 3 (Lanzamiento: 2006)';
// const playstation4 = 'PlayStation 4 (Lanzamiento: 2013)';
// const playstation5 = 'PlayStation 5 (Lanzamiento: 2020)';
// // (Las líneas de depuración comentadas)
// ============================================================================


// ==========================================
// 👥 TAREA 2: Multi-Cursor, Capitalización e Indentación (20%)
//
// Instrucciones:
//   1. Crea múltiples cursores al inicio de cada línea de la lista de abajo.
//      👉 TIP: Usa [ Ctrl + Alt + ↑/↓ ] o [ ⌥ + ⌘ + ↑/↓ ] para crear cursores en vertical.
//   2. Convierte la lista en un arreglo de objetos de TypeScript estructurado.
//   3. Transforma el nombre de cada lenguaje completamente a MAYÚSCULAS.
//      👉 TIP: Selecciona la palabra y usa la paleta de comandos [ Ctrl + Shift + P ] -> "Transform to Uppercase".
// ==========================================

// --- INICIO DE LA TAREA 2 ---
// Transforma esta lista cruda:

typescript
javascript
python
csharp
kotlin

// --- FIN DE LA TAREA 2 ---
// 💡 OBJETIVO FINAL ESPERADO:
// const lenguajes = [
//   { id: 1, nombre: 'TYPESCRIPT' },
//   { id: 2, nombre: 'JAVASCRIPT' },
//   { id: 3, nombre: 'PYTHON' },
//   { id: 4, nombre: 'CSHARP' },
//   { id: 5, nombre: 'KOTLIN' },
// ];
// ============================================================================


// ==========================================
// 🛠️ TAREA 3: Refactorización y Definiciones (Rename Symbol) (20%)
//
// Instrucciones:
//   1. Cambia el nombre de la clase "ComputadoraEscuela" por "ServidorEducativo".
//      👉 ¡ATENCIÓN!: Usa [ F2 ] sobre el nombre de la clase para renombrarla de forma segura.
//      👉 REGLA DE ORO: Las referencias de código deben cambiar, pero los strings de texto y comentarios
//         que dicen "ComputadoraEscuela" NO deben verse alterados.
//   2. Utiliza el buscador de símbolos [ Ctrl + Shift + O ] o [ ⇧ + ⌘ + O ] para ubicar y
//      saltar instantáneamente al método "procesarExamenEstudiante".
// ==========================================

// --- INICIO DE LA TAREA 3 ---

class ComputadoraEscuela {
    marca: string = 'Dell';
    capacidadGb: number = 512;
    activo: boolean = true;

    constructor() {
        console.log('Iniciando dispositivo central...');
    }

    obtenerEstadoFisico() {
        return this.activo;
    }

    // Navega a este método usando la búsqueda de símbolos (Ctrl + Shift + O)
    procesarExamenEstudiante(nombre: string, nota: number) {
        return `Examen de ${nombre} procesado con nota ${nota} en ComputadoraEscuela.`;
    }

    apagarDispositivo() {
        console.log('Apagando ComputadoraEscuela...');
    }
}

// Instanciación de prueba (debe cambiar automáticamente al usar F2)
const terminal1 = new ComputadoraEscuela();
const terminal2 = new ComputadoraEscuela();

function imprimirComentario() {
    // ¡Ojo! Este string de abajo NO debe cambiar a ServidorEducativo, debe seguir diciendo ComputadoraEscuela
    return 'El reporte de ComputadoraEscuela física está listo.';
}

// --- FIN DE LA TAREA 3 ---
// ============================================================================


// ==========================================
// ⚡ TAREA 4: Uso de Snippets Rápidos (20%)
//
// Instrucciones:
//   1. Utiliza un snippet integrado o personalizado para escribir en la línea 141
//      un console.log de la variable "estudiante" y "nota" rápidamente.
//      👉 TIP: Si tienes configurado el snippet "clg" o similar, escríbelo y presiona Tab.
//   2. Alternativamente, escribe la estructura básica de una clase usando tu snippet "c-class" o similar.
// ==========================================

// --- INICIO DE LA TAREA 4 ---

const estudiante = 'Carlos Pérez';
const nota = 4.8;

// Escribe aquí abajo tu console.log veloz usando snippet:


// --- FIN DE LA TAREA 4 ---
// ============================================================================


// ==========================================
// 🔌 TAREA 5: Uso de Extensiones Inteligentes (Paste JSON as Code) (20%)
//
// Instrucciones:
//   1. Abre el archivo "datos.json" y copia todo su contenido al portapapeles (Ctrl + A, luego Ctrl + C).
//   2. Regresa a este archivo y en la línea 165 utiliza la extensión "Paste JSON as Code"
//      para generar las interfaces de TypeScript automáticamente basadas en dicho JSON.
//      👉 TIP: Usa [ Ctrl + Shift + P ] -> "Paste JSON as Code" (o "Open Quick Type"). Nombra la interfaz como "UserResponse".
// ==========================================

// --- INICIO DE LA TAREA 5 ---

// Pega aquí las interfaces de TypeScript generadas automáticamente:


// --- FIN DE LA TAREA 5 ---
// ============================================================================
