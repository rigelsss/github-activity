import { buscarEventos } from './github.js';
import { formatarEvento } from './formatar.js';

async function main() {
    const args = process.argv;
  
    if (args.length < 3) {
        console.error("uso: node index.js <usuário>");
        process.exit(1);
    }
    const username = args[2];

    try {
        const eventos = await buscarEventos(username);
        if (eventos.length === 0) {
            console.log(`Nenhuma atividade recente encontrada.`);
            return;
        }
        for (const evento of eventos) {
            console.log(formatarEvento(evento));
  }
    } catch (error) {
        console.error(error.message);
        process.exit(1);
    }
  
}


main();