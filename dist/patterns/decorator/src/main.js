"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ConcreteComponent_1 = require("./ConcreteComponent");
const ConcreteDecorators_1 = require("./ConcreteDecorators");
function mostrarSaidaDoComponente(componente) {
    console.log(componente.descreverConteudo());
}
function executarExemploDecorator() {
    const componenteSimples = new ConcreteComponent_1.ConcreteComponent();
    const componenteAssinado = new ConcreteDecorators_1.SignatureDecorator(componenteSimples);
    const componenteProtegido = new ConcreteDecorators_1.EncryptionDecorator(componenteAssinado);
    console.log("Decorator: o cliente depende apenas da interface Component.");
    console.log("");
    console.log("Componente simples:");
    mostrarSaidaDoComponente(componenteSimples);
    console.log("");
    console.log("Componente decorado dinamicamente:");
    mostrarSaidaDoComponente(componenteProtegido);
}
executarExemploDecorator();
