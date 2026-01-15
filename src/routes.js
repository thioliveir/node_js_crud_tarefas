import { randomUUID } from "node:crypto"
import { Database } from "./database.js"
import { buildRoutePath } from "./utils/build-route-path.js"

const database = new Database()

export const routes = [
    {
        method: "GET",
        path: buildRoutePath("/tasks"),
        handler: (req, res) => {
            const { title, description } = req.query

            const search = title || description ? {
                title,
                description
            }: null

            const tasks = database.select("tasks", search)

            return res.end(JSON.stringify(tasks))
        }
    },
    {
        method: "POST",
        path: buildRoutePath("/tasks"),
        handler: (req, res) => {
            const { title, description } = req.body

            // Se o usuário não mandou título ou descrição, retorna erro
            if(!title || !description) {
                return res.writeHead(400).end(JSON.stringify({ message: "Titulo e descrição são obrigatórios!" }))
            }

            const task = {
                id: randomUUID(),
                title,
                description,
                completed_at: "Não completada",
                created_at: new Date(),
                updated_at: new Date()
            }

            database.insert("tasks", task)

            return res.writeHead(201).end()
        }
    },
    {
        method: "DELETE",
        path: buildRoutePath("/tasks/:id"),
        handler: (req, res) => {
            const { id } = req.params

            const [task] = database.select("tasks").filter(row => row.id === id)

            if(!task) {
                return res.writeHead(404).end(JSON.stringify({ message: "Tarefa não encontrada!" }))
            }

            database.delete("tasks", id)

            return res.writeHead(204).end()
        }
    },
    {
        method: "PUT",
        path: buildRoutePath("/tasks/:id"),
        handler: (req, res) => {
            const { id } = req.params
            const { title, description } = req.body

            if(!title || !description) {
                return res.writeHead(400).end(JSON.stringify({ message: "Titulo e descrição são obrigatórios!" }))
            }

            const [task] = database.select("tasks").filter(row => row.id === id)

            if(!task) {
                return res.writeHead(404).end(JSON.stringify({ message: "Tarefa não encontrada!" }))
            }

            database.update("tasks", id, {
                title: title ?? task.title,
                description: description ?? task.description,
                updated_at: new Date()
            })

            return res.writeHead(204).end()
        }
    },
    {
        method: "PATCH",
        path: buildRoutePath("/tasks/:id/complete"),
        handler: (req, res) => {
            const { id } = req.params

            const [task] = database.select("tasks").filter(row => row.id === id)

            if(!task) {
                return res.writeHead(404).end(JSON.stringify({ message: "Tarefa não encontrada!" }))
            }

            // Se o valor atual for 'completada', vira 'não completada'. Senão, vira 'completada'.
            const completed_at = task.completed_at === "Completada" ? "Não completada" : "Completada"

            database.update("tasks", id, {
                completed_at,
                updated_at: new Date()
            })

            return res.writeHead(204).end()
        }
    },
]