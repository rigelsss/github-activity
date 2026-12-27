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