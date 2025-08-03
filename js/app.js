function formatoNegrita() {
    let textarea = document.getElementById("editor");
    let start = textarea.selectionStart;
    let end = textarea.selectionEnd;
    let texto = textarea.value.substring(start, end);

    if (texto.startsWith("**") && texto.endsWith("**")) {
        texto = texto.slice(2, -2); // Quita negrita
    } else {
        texto = `**${texto}**`; // Aplica negrita
    }

    textarea.setRangeText(texto, start, end, "select");
}

// Función para aplicar o quitar *cursiva*
function formatoCursiva() {
    let textarea = document.getElementById("editor");
    let start = textarea.selectionStart;
    let end = textarea.selectionEnd;
    let texto = textarea.value.substring(start, end);

    if (texto.startsWith("*") && texto.endsWith("*")) {
        texto = texto.slice(1, -1); // Quita cursiva
    } else {
        texto = `*${texto}*`; // Aplica cursiva
    }

    textarea.setRangeText(texto, start, end, "select");
}

// Función para generar vista previa (listas y bloques de código)
function generarVistaPrevia() {
    let texto = document.getElementById("editor").value;
    let lineas = texto.split("\n");
    let resultado = "";
    let enCodigo = false;
    let enLista = false;

    for (let linea of lineas) {
        if (linea.startsWith("```")) {
            if (!enCodigo) {
                resultado += "<pre><code class='highlight'>";
                enCodigo = true;
            } else {
                resultado += "</code></pre>";
                enCodigo = false;
            }
        } else if (enCodigo) {
            resultado += linea + "\n";
        } else if (/^\d+\.\s/.test(linea)) {
            if (!enLista) {
                resultado += "<ol>";
                enLista = true;
            }
            resultado += `<li>${linea.replace(/^\d+\.\s/, "")}</li>`;
        } else {
            if (enLista) {
                resultado += "</ol>";
                enLista = false;
            }
            resultado += `<p>${linea}</p>`;
        }
    }

    if (enLista) resultado += "</ol>";
    if (enCodigo) resultado += "</code></pre>";

    document.getElementById("preview").innerHTML = resultado;
}