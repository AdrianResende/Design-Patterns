"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ConcretePrototype_1 = require("./ConcretePrototype");
function mostrarComparacaoDeClone(prototipo) {
    const clone = prototipo.clonar();
    console.log("Original:", prototipo.descrever());
    console.log("Clone:", clone.descrever());
    console.log("Mesmo tipo polimorfico:", clone.constructor.name);
    console.log("Objetos distintos:", prototipo !== clone);
    console.log("-");
}
function executarExemploPrototype() {
    const prototipos = [
        new ConcretePrototype_1.ConcretePrototypeA("Sistema Academico", "cadastro"),
        new ConcretePrototype_1.ConcretePrototypeB("Relatorio de Alunos", "documento", ["pdf", "mensal"]),
    ];
    console.log("Prototype: o cliente trabalha com a abstracao Prototype.");
    console.log("");
    prototipos.forEach(mostrarComparacaoDeClone);
}
executarExemploPrototype();
