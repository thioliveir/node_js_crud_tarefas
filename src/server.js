import http from 'node:http';
import { json } from "./middleware/json.js";
import { routes } from './routes.js';
import { extractQueryParams } from './utils/extract-query-params.js';

const PORT = 3333

const server = http.createServer(async (req, res) => {
    const {method, url} = req

    // Await para esperar o corpo da requisição ser lido totalmente
    await json(req, res)

    // Procura uma rota que bata com o Método e a URL (Regex)
    const route = routes.find(route => {
        return route.method === method && route.path.test(url)
    })

    if(route) {
        // Se achou a rota, extrai os parâmetros (ex: ID)
        const routeParams = req.url.match(route.path)

        //Extraímos a query do regex (que pode vir undefined se não tiver ? na url)
        const { query, ...params } = routeParams.groups

        req.params = params

        // Se tiver query, usamos a função. Se não, é um objeto vazio.
        req.query = query ? extractQueryParams(query): {}

        return route.handler(req, res)
    }

    return res.writeHead(404).end()
})

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})