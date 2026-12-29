import test from 'node:test';
import assert from 'node:assert/strict';
import { ordenarPorData} from '../ordenar.js';

test("ordena do evento mais recente para o mais antigo", () => {
    const eventos = [
        {
            "id": "1",
            "created_at": "2026-12-27T10:00:00Z"
        },
        {
            "id": "2",
            "created_at": "2026-12-27T12:00:00Z"
        },
        {
            "id": "3",
            "created_at": "2026-12-27T11:00:00Z"
        },
    ];
    const eventosOrdenados = ordenarPorData(eventos);
    
    assert.equal(eventosOrdenados[0].id, "2");
    assert.equal(eventosOrdenados[1].id, "3");
    assert.equal(eventosOrdenados[2].id, "1");

});
