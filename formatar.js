export function formatarEvento(evento) {
    if (evento.type === "WatchEvent") {
        return `- Marcou com estrela ${evento.repo.name}`;
    }
    return "";
}