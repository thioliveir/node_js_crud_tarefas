import fs from "node:fs/promises"

// Define o caminho do arquivo db.json relativo a este arquivo
const databasePath = new URL("../db.json", import.meta.url)

export class Database {
    // O # torna a propriedade privada, acessível apenas dentro da classe
    #database = {}

    constructor() {
        this.#load()
    }

    // Tenta ler o arquivo db.json ao iniciar
    async #load() {
        try {
            
            const data = await fs.readFile(databasePath, "utf8")
            this.#database = JSON.parse(data)

        } catch {
            // Se o arquivo não existir, inicia vazio e cria o arquivo
            this.#persist()
        }
    }

    // Escreve os dados atuais no arquivo
    #persist() {
        fs.writeFile(databasePath, JSON.stringify(this.#database))
    }

    select(table, search) {
        let data = this.#database[table] ?? []

        if(search) {
            data = data.filter(row => {
                return Object.entries(search).some(([key, value]) => {

                    // Se o valor da busca for undefined ou vazio, ignoramos essa chave
                    if (!value) return false;

                    // Verifica se a propriedade existe na linha antes de comparar
                    if (!row[key]) return false;

                    return row[key].toLowerCase().includes(value.toLowerCase())
                })
            })
        }
        return data
    }

    insert(table, data) {
        if(Array.isArray(this.#database[table])) {
            this.#database[table].push(data)
        } else {
            this.#database[table] = [data]
        }

        this.#persist()

        return data
    }

    delete(table, id) {
        const rowIndex = this.#database[table].findIndex(row => row.id === id)

        if(rowIndex > -1) {
            this.#database[table].splice(rowIndex, 1)
            this.#persist()
        }
    }

    update(table, id, data) {
        const rowIndex = this.#database[table].findIndex(row => row.id === id)

        if(rowIndex > -1) {
            // Pega os dados atuais da linha
            const row = this.#database[table][rowIndex]

            // Sobrescreve com os dados novos, mantendo o ID e o que não mudou
            this.#database[table][rowIndex] = { id, ...row, ...data }
            this.#persist()
        }
    }
}