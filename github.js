export async function buscarEventos(usuario) {
    const url = `https://api.github.com/users/${usuario}/events`;
    
    let resposta;
    try {
        resposta = await fetch(url);
    } catch (erro) {
        throw new Error(`Erro: não foi possível conectar ao GitHub.`);
    }

    if (resposta.status === 404) {
        throw new Error(`Erro: usuário "${usuario}" não encontrado.`);
    }

    if (resposta.status === 403 || resposta.status === 429) {
        throw new Error(`Erro: limite de requisições do GitHub atingido. Tente novamente mais tarde.`);
    }

    if (!resposta.ok) {
        throw new Error(`Erro: o GitHub respondeu com o código ${resposta.status}.`);
    }

    const eventos = await resposta.json();
    return eventos;
}