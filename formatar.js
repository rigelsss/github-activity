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


    if(evento.type === "IssuesEvent" && evento.payload.action === "opened") {
        return `- Abriu uma issue em ${evento.repo.name}`;
    }

    if(evento.type === "PullRequestEvent" && evento.payload.action === "opened") {
        return `- Abriu um pull request em ${evento.repo.name}`;
    }


    if(evento.type === "IssuesEvent" && evento.payload.action === "closed") {
        return `- Fechou uma issue em ${evento.repo.name}`;
    }

    if(evento.type === "CreateEvent" && evento.payload.ref_type === "repository") {
        return `- Criou o repositório ${evento.repo.name}`;
    }

    if(evento.type === "CreateEvent" && evento.payload.ref_type === "branch") {
        return `- Criou a branch ${evento.payload.ref} em ${evento.repo.name}`;
    }

    if(evento.type === "CreateEvent" && evento.payload.ref_type === "tag") {
        return `- Criou a tag ${evento.payload.ref} em ${evento.repo.name}`;
    }

    return `- Outra atividade em ${evento.repo.name} (${evento.type})`;
}