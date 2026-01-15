export async function json(req, res) {
    const buffers = []

    // Percorre cada pedaço da requisição que chega e guarda no array
    for await (const chunk of req) {
        buffers.push(chunk)
    }

    try {
        // Tenta juntar os pedaços, transformar em string e depois em JSON
        req.body = JSON.parse(Buffer.concat(buffers).toString())
    } catch (error) {
        // Se não tiver corpo (body), define como null
        req.body = null
    }

    // Define que a API sempre devolve JSON
    res.setHeader("Content-Type", "application/json")
}