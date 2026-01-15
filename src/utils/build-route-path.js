export function buildRoutePath(path) {
    // Encontra tudo que começa com :pontos
    const routeParametersRegex = /:([a-zA-Z]+)/g

    // Substitui :id por um regex que aceita letras, numeros, hifen, etc
    const pathWithParams = path.replaceAll(routeParametersRegex, "(?<$1>[a-z0-9\-_]+)")

    // Cria a regex final
    const pathRegex = new RegExp(`^${pathWithParams}(?<query>\\?(.*))?$`)

    return pathRegex
}