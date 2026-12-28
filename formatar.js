export function formatarEvento(evento) {
    
    const repositorio = evento.repo.name;

    switch (evento.type) {
        case "IssuesEvent":
            if(evento.payload.action === "opened") {
                return `- Abriu uma issue em ${repositorio}`;
            }
            
            if(evento.payload.action === "closed") {
                return `- Fechou uma issue em ${repositorio}`;
            }

            break;

        case "PullRequestEvent":
            if(evento.payload.action === "opened") {
                return `- Abriu um pull request em ${repositorio}`;
            }
            break;
        case "CreateEvent":
            if(evento.payload.ref_type === "repository") {
                return `- Criou o repositório ${repositorio}`;
            }
            
            if(evento.payload.ref_type === "branch") {
                return `- Criou a branch ${evento.payload.ref} em ${repositorio}`;
            }

            if(evento.payload.ref_type === "tag") {
                return `- Criou a tag ${evento.payload.ref} em ${repositorio}`;
            }

            break;
            
        case "WatchEvent":
            return `- Marcou com estrela ${repositorio}`;
        case "ForkEvent":
            return `- Fez um fork de ${repositorio}`;
        case "PushEvent":
            return `- Enviou commits para ${repositorio} (branch ${evento.payload.ref.replace("refs/heads/", "")})`;
        
    }

    return `- Outra atividade em ${repositorio} (${evento.type})`;
}