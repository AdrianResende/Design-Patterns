import { ConcretePrototypeA, ConcretePrototypeB } from "./ConcretePrototype";
import { Prototype } from "./Prototype";

function mostrarComparacaoDeClone(prototipo: Prototype): void {
  const clone = prototipo.clonar();

  console.log("Original:", prototipo.descrever());
  console.log("Clone:", clone.descrever());
  console.log("Mesmo tipo polimorfico:", clone.constructor.name);
  console.log("Objetos distintos:", prototipo !== clone);
  console.log("-");
}

function executarExemploPrototype(): void {
  const prototipos: Prototype[] = [
    new ConcretePrototypeA("Sistema Academico", "cadastro"),
    new ConcretePrototypeB("Relatorio de Alunos", "documento", ["pdf", "mensal"]),
  ];

  console.log("Prototype: o cliente trabalha com a abstracao Prototype.");
  console.log("");

  prototipos.forEach(mostrarComparacaoDeClone);
}

executarExemploPrototype();