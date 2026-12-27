export function formatarEvento(evento) {
    if (evento.type === "WatchEvent") {
        return `- Marcou com estrela ${evento.repo.name}`;
    }

    if(evento.type === "ForkEvent") {
        return `- Fez um fork de ${evento.repo.name}`;
    }

    if(evento.type === "PushEvent") {
        return `- Enviou commits para ${evento.repo.name} (branch ${evento.payload.ref.replace("refs/heads/", "")})`;
    }
    return `- Outra atividade em ${evento.repo.name} (${evento.type})`;
}