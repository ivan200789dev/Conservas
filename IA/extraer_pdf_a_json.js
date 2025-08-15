const fs = require('fs');
const pdfParse = require('pdf-parse');

// Script para extraer texto de un PDF y guardarlo como .json
async function extraerYGuardarComoJson(rutaPDF, rutaJson) {
    const dataBuffer = fs.readFileSync(rutaPDF);
    const data = await pdfParse(dataBuffer);
    const texto = data.text;
    fs.writeFileSync(rutaJson, JSON.stringify({ texto }, null, 2), 'utf8');
    console.log('Texto extraído y guardado en', rutaJson);
}

// Cambia las rutas según tu archivo PDF y destino
const rutaPDF = 'assets/recetas.pdf';
const rutaJson = 'IA/recetas_pdf.json';

extraerYGuardarComoJson(rutaPDF, rutaJson);
