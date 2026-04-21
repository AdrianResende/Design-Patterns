"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EncryptionDecorator = exports.SignatureDecorator = void 0;
const Decorator_1 = require("./Decorator");
class SignatureDecorator extends Decorator_1.Decorator {
    descreverConteudo() {
        return `${super.descreverConteudo()} | assinatura da secretaria`;
    }
}
exports.SignatureDecorator = SignatureDecorator;
class EncryptionDecorator extends Decorator_1.Decorator {
    descreverConteudo() {
        return `${super.descreverConteudo()} | criptografia ativa`;
    }
}
exports.EncryptionDecorator = EncryptionDecorator;
