"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Invoker = void 0;
class Invoker {
    constructor() {
        this.fila = [];
    }
    agendarComando(comando) {
        this.fila.push(comando);
    }
    executarTodos() {
        const resultados = this.fila.map((comando) => comando.executar());
        this.fila.length = 0;
        return resultados;
    }
}
exports.Invoker = Invoker;
