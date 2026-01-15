import fs from "node:fs"
import { parse } from "csv-parse"

// Localiza o arquivo CSV na mesma pasta deste script
const csvPath = new URL("./tasks.csv", import.meta.url)

const stream = fs.createReadStream(csvPath)

const csvParse = parse({
    delimiter: ",", // O separador é vírgula
    skip_empty_lines: true,
    from_line: 2 // Pula a primeira linha (cabeçalho)
})

async function run() {
    // Conecta o arquivo lido (stream) com o parser
    const linesParse = stream.pipe(csvParse)

    // Espera cada linha ser processada antes de ir para a próxima
    for await (const line of linesParse) {
        const [ title, description ] = line

        await fetch("http://localhost:3333/tasks", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title, description })
        })

        await new Promise((resolve) => setTimeout(resolve, 100)) // Delay para verificarmos o log acontecendo
        console.log(`Importando: ${title}`)
    }

    console.log("✅ Importação finalizada!")
}

run()