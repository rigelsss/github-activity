export function formatarEvento(evento) {
    if (evento.type === "WatchEvent") {
        return `- Marcou com estrela ${evento.repo.name}`;
    }

    if(evento.type === "ForkEvent") {
        return `- Fez um fork de ${evento.repo.name}`;
    }
    return "";
}