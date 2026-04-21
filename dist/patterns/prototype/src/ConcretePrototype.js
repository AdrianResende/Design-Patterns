"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConcretePrototypeB = exports.ConcretePrototypeA = void 0;
class ConcretePrototypeA {
    constructor(nome, area) {
        this.nome = nome;
        this.area = area;
    }
    clonar() {
        return new ConcretePrototypeA(this.nome, this.area);
    }
    descrever() {
        return `ConcretePrototypeA => nome: ${this.nome}, area: ${this.area}`;
    }
}
exports.ConcretePrototypeA = ConcretePrototypeA;
class ConcretePrototypeB {
    constructor(titulo, categoria, etiquetas) {
        this.titulo = titulo;
        this.categoria = categoria;
        this.etiquetas = etiquetas;
    }
    clonar() {
        return new ConcretePrototypeB(this.titulo, this.categoria, [...this.etiquetas]);
    }
    descrever() {
        return `ConcretePrototypeB => titulo: ${this.titulo}, categoria: ${this.categoria}, etiquetas: ${this.etiquetas.join(", ")}`;
    }
}
exports.ConcretePrototypeB = ConcretePrototypeB;
