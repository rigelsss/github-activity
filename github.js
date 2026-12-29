export async function buscarEventos(usuario) {
    const url = `https://api.github.com/users/${usuario}/events`;
    
    const resposta = await fetch(url);
    const eventos = await resposta.json();
    return eventos;
}