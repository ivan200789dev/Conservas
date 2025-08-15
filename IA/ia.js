
import { HfInference } from "@huggingface/inference";
import { textoRecetasPDF } from "./recetas_pdf_texto";
const model = "Qwen/Qwen3-4B-Thinking-2507";
const hf = new HfInference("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");

export async function textIA(verdura) {
    
    try {
        // Importa el texto extraído del PDF desde un archivo JS compatible con React Native/Expo
        const textoPDF = textoRecetasPDF;

        const chatResponse = await hf.chatCompletion({
            model: model,
            messages: [
                {
                    role: "system",
                    content:
                        `Eres un chef argentino experto en conservas y nutrición. SOLO puedes usar recetas y datos que estén en el siguiente texto extraído de un PDF:\n\n${textoPDF}\n\nGenera 10 recetas variadas y creativas de conservas usando ${verdura} como ingrediente principal. Incluye opciones dulces, saladas, novedosas y tradicionales (por ejemplo: dulces, pickles, aceitunas en salmuera, morrones en aceite, etc). Escribe todo en español argentino, sin negritas ni formato especial. Para cada receta, incluye una tabla nutricional con: calorías, proteínas, grasas, carbohidratos, fibra y sodio. RESPONDE SOLO EN FORMATO JSON con la estructura: { "recetas": [ { "nombre": "...", "descripcion": "...", "tabla_nutricional": { "calorias": "...", "proteinas": "...", "grasas": "...", "carbohidratos": "...", "fibra": "...", "sodio": "..." } } ] }.`
                },
                { role: "user", content: "" },
            ],
            parameters: { max_new_tokens: 150 }
        });
        console.log("Resultado de la conversación (única):", chatResponse.choices[0].message.content);
    } catch (error) {
        console.error("Error durante la conversación (única):", error);
    }
    
}

