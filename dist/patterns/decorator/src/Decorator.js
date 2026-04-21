"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Decorator = void 0;
class Decorator {
    constructor(componenteBase) {
        this.componenteBase = componenteBase;
    }
    descreverConteudo() {
        return this.componenteBase.descreverConteudo();
    }
}
exports.Decorator = Decorator;
