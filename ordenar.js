export function ordenarPorData(eventos) {
    return eventos.toSorted((a, b) => new Date(b.created_at) - new Date(a.created_at));
}