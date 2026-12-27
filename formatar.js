export function formatarEvento(evento) {
    
    const repositorio = evento.repo.name;
    
    if (evento.type === "WatchEvent") {
        return `- Marcou com estrela ${repositorio}`;
    }

    if(evento.type === "ForkEvent") {
        return `- Fez um fork de ${repositorio}`;
    }

    if(evento.type === "PushEvent") {
        return `- Enviou commits para ${repositorio} (branch ${evento.payload.ref.replace("refs/heads/", "")})`;
    }


    if(evento.type === "IssuesEvent" && evento.payload.action === "opened") {
        return `- Abriu uma issue em ${repositorio}`;
    }

    if(evento.type === "PullRequestEvent" && evento.payload.action === "opened") {
        return `- Abriu um pull request em ${repositorio}`;
    }


    if(evento.type === "IssuesEvent" && evento.payload.action === "closed") {
        return `- Fechou uma issue em ${repositorio}`;
    }

    if(evento.type === "CreateEvent" && evento.payload.ref_type === "repository") {
        return `- Criou o repositório ${repositorio}`;
    }

    if(evento.type === "CreateEvent" && evento.payload.ref_type === "branch") {
        return `- Criou a branch ${evento.payload.ref} em ${repositorio}`;
    }

    if(evento.type === "CreateEvent" && evento.payload.ref_type === "tag") {
        return `- Criou a tag ${evento.payload.ref} em ${repositorio}`;
    }

    return `- Outra atividade em ${repositorio} (${evento.type})`;
}