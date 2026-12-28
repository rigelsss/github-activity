import test from 'node:test';
import assert from 'node:assert/strict';
import { formatarEvento } from '../formatar.js';

test("formata o evento de estrela", () => {
    const evento = {
        type: "WatchEvent",
        repo: {name: "rigelsss/github-activity"},
    };

    const resultado = formatarEvento(evento);
    assert.equal(resultado, "- Marcou com estrela rigelsss/github-activity");

});

test("formata o evento de fork", () => {
    const evento = {
        type: "ForkEvent",
        repo: {name: "nodejs/node"},
    };

    const resultado = formatarEvento(evento);
    assert.equal(resultado, "- Fez um fork de nodejs/node");

});


test("formata o evento de envio de commits", () => {
    const evento = {
        type: "PushEvent",
        repo: {name: "rigelsss/github-activity"},
        payload: { ref: "refs/heads/main" },
    };
    const resultado = formatarEvento(evento);
    assert.equal(resultado, "- Enviou commits para rigelsss/github-activity (branch main)");
});


test("mostra o nome completo da branch com barra", () => {
    const evento = {
        type: "PushEvent",
        repo: {name: "rigelsss/github-activity"},
        payload: { ref: "refs/heads/feature/login" },
    };
    const resultado = formatarEvento(evento);
    assert.equal(resultado, "- Enviou commits para rigelsss/github-activity (branch feature/login)");
});


test("usa a frase generica para tipos desconhecidos", () => {
    const evento = {
        type: "DeleteEvent",
        repo: {name: "nodejs/node"},
    };
    const resultado = formatarEvento(evento);
    assert.equal(resultado, "- Outra atividade em nodejs/node (DeleteEvent)");
});




test("formata a abertura de uma issue", () => {
    const evento = {
        type: "IssuesEvent",
        repo: { name: "nodejs/node" },
        payload: { action: "opened" },
};
    const resultado = formatarEvento(evento);
    assert.equal(resultado, "- Abriu uma issue em nodejs/node");
});



test("formata o fechamento de uma issue", () => {
    const evento = {
        type: "IssuesEvent",
        repo: { name: "nodejs/node" },
        payload: { action: "closed" },
    };
    const resultado = formatarEvento(evento);
    assert.equal(resultado, "- Fechou uma issue em nodejs/node");
})



test("formata a abertura de um pull request", () => {
    const evento = {
        type: "PullRequestEvent",
        repo: { name: "nodejs/node" },
        payload: { action: "opened" },
    };
    const resultado = formatarEvento(evento);
    assert.equal(resultado, "- Abriu um pull request em nodejs/node");
})


test("formata a criacao de um repositorio", () => {
    const evento = {
        type: "CreateEvent",
        repo: { name: "nodejs/node" },
        payload: {ref_type: "repository"}
    };
    const resultado = formatarEvento(evento);
    assert.equal(resultado, "- Criou o repositório nodejs/node");
})


test("formata a criacao de uma branch", () => {
    const evento = {
        type: "CreateEvent",
        repo: { name: "nodejs/node" },
        payload: {ref_type: "branch", ref: "dev"}
    };
    const resultado = formatarEvento(evento);
    assert.equal(resultado, "- Criou a branch dev em nodejs/node");
})



test("formata a criacao de uma tag", () => {
    const evento = {
        type: "CreateEvent",
        repo: { name: "nodejs/node" },
        payload: { ref_type: "tag", ref: "v1.0" },
    };
    const resultado = formatarEvento(evento);
    assert.equal(resultado, "- Criou a tag v1.0 em nodejs/node");
});


test("usa a frase generica para outras acoes de issue", () => {
    const evento = {
        type: "IssuesEvent",
        repo: { name: "nodejs/node" },
        payload: { action: "labeled" },
    };
    const resultado = formatarEvento(evento);
    assert.equal(resultado, "- Outra atividade em nodejs/node (IssuesEvent)");
});