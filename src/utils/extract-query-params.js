export function extractQueryParams(query) {
    return query.substr(1).split("&").reduce((queryParams, param) => {
        const [key, value] = param.split("=")

        // decodeURIComponent serve para transformar %20 em espaços, por exemplo
        queryParams[key] = decodeURIComponent(value)

        return queryParams
    }, {})
}